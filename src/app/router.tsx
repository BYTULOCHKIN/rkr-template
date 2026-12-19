import type { QueryClient } from '@tanstack/react-query';
import type { RouterHistory } from '@tanstack/react-router';
import { createRouter, Link } from '@tanstack/react-router';
import { Button } from '@/components/Button/Button';
import { routeTree } from '../routeTree.gen';

export const makeRouter = (queryClient: QueryClient, history?: RouterHistory) =>
    createRouter({
        routeTree,
        history,
        basepath: import.meta.env.BASE_URL,
        context: { queryClient },
        defaultPreload: 'intent',
        defaultPreloadStaleTime: 0,
        scrollRestoration: true,
        defaultPendingMs: 150,
        defaultPendingMinMs: 250,
        defaultPendingComponent: () => <div role="status">Loading…</div>,
        defaultNotFoundComponent: () => (
            <main id="main" tabIndex={-1}>
                <h1>Page not found</h1>
                <Link to="/">Go home</Link>
            </main>
        ),
        defaultErrorComponent: ({ reset }) => (
            <main id="main" tabIndex={-1}>
                <div role="alert">
                    <h1>Something went wrong</h1>
                </div>
                <Button onClick={reset}>Try again</Button> <Link to="/">Go home</Link>
            </main>
        ),
    });
declare module '@tanstack/react-router' {
    interface Register {
        router: ReturnType<typeof makeRouter>;
    }
}
