import { QueryClient } from '@tanstack/react-query';
import { delay, http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { afterAll, afterEach, beforeAll, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { createSession } from './session';

const denied = () => new HttpResponse(null, { status: 401 });
const server = setupServer(
    http.get('*/me', ({ request }) =>
        request.headers.get('Authorization') === 'Bearer fresh' ? HttpResponse.json('user') : denied()
    )
);
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
it.each([true, false])('shares a refresh, success=%s', async (ok) => {
    const client = new QueryClient();
    client.setQueryData(['private'], 1);
    const ended = vi.fn();
    const session = createSession(client, () => 'csrf', ended);
    let calls = 0;
    server.use(
        http.post('*/refresh', async () => {
            calls++;
            await delay(30);
            return ok ? HttpResponse.json({ accessToken: 'fresh' }) : denied();
        })
    );
    const results = await Promise.allSettled([session.get('me', z.string()), session.get('me', z.string())]);
    expect(calls).toBe(1);
    expect(results.map((r) => r.status)).toEqual(Array(2).fill(ok ? 'fulfilled' : 'rejected'));
    if (ok) {
        server.use(http.post('*/logout', () => new HttpResponse(null, { status: 204 })));
        await session.logout();
    }
    expect(client.getQueryData(['private'])).toBeUndefined();
    expect(ended).toHaveBeenCalledExactlyOnceWith('/');
});
it('ends a session after one rejected replay', async () => {
    const end = vi.fn();
    const session = createSession(new QueryClient(), () => 'csrf', end);
    server.use(http.post('*/refresh', () => HttpResponse.json({ accessToken: 'expired' })));
    await expect(session.get('me', z.string())).rejects.toThrow();
    expect(end).toHaveBeenCalledTimes(1);
});
it('accepts a login, then clears credentials even if logout fails', async () => {
    const end = vi.fn();
    const session = createSession(new QueryClient(), () => 'csrf', end);
    server.use(
        http.post('*/login', () => HttpResponse.json({ accessToken: 'fresh' })),
        http.post('*/logout', () => new HttpResponse(null, { status: 500 }))
    );
    await session.login('user@example.org', 'example');
    expect(await session.get('me', z.string())).toBe('user');
    await expect(session.logout()).rejects.toThrow();
    await expect(session.get('me', z.string())).rejects.toThrow('Session ended');
    expect(end).toHaveBeenCalledTimes(1);
});
