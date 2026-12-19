import type { QueryClient } from '@tanstack/react-query';
import { HTTPError } from 'ky';
import { z } from 'zod';
import { endpoint, http, request } from '@/lib/http';

const tokens = z.object({ accessToken: z.string().min(1) });
const unauthorized = (error: unknown) => error instanceof HTTPError && error.response.status === 401;
export function createSession(client: QueryClient, csrf: () => string, onEnd: (base: string) => void) {
    let access: string | undefined;
    let refresh: Promise<void> | undefined;
    let generation = 0;
    let ended = false;
    const options = () => ({ method: 'POST', credentials: 'include' as const, headers: { 'X-CSRF-Token': csrf() } });
    function clear() {
        generation++;
        if (ended) return;
        ended = true;
        access = undefined;
        refresh = undefined;
        client.clear();
        onEnd(import.meta.env.BASE_URL);
    }
    async function authenticate(path: string, json?: { email: string; password: string }) {
        const current = generation;
        const result = await request(path, tokens, { ...options(), json });
        if (current !== generation) throw new Error('Session changed');
        access = result.accessToken;
    }
    return {
        async login(email: string, password: string) {
            generation++;
            ended = true;
            access = undefined;
            refresh = undefined;
            client.clear();
            await authenticate('login', { email, password });
            ended = false;
        },
        async logout() {
            try {
                await http(endpoint('logout'), options());
            } finally {
                clear();
            }
        },
        async get<T>(path: string, schema: z.ZodType<T>, signal?: AbortSignal) {
            if (ended) throw new Error('Session ended');
            const current = generation;
            const initial = access;
            const read = async () => {
                const value = await request(path, schema, {
                    signal,
                    credentials: 'omit',
                    headers: access ? { Authorization: 'Bearer ' + access } : {},
                });
                if (current !== generation) throw new Error('Session changed');
                return value;
            };
            try {
                return await read();
            } catch (error) {
                if (!unauthorized(error) || current !== generation) throw error;
                if (initial === access) {
                    refresh ??= authenticate('refresh')
                        .catch((reason) => {
                            if (current === generation) clear();
                            throw reason;
                        })
                        .finally(() => {
                            if (current === generation) refresh = undefined;
                        });
                    await refresh;
                }
                if (current !== generation) throw error;
                try {
                    return await read();
                } catch (reason) {
                    if (unauthorized(reason) && current === generation) clear();
                    throw reason;
                }
            }
        },
    };
}
