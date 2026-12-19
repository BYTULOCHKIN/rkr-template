import type { QueryClient } from '@tanstack/react-query';
import type { RouterHistory } from '@tanstack/react-router';
import { createRouter, Link } from '@tanstack/react-router';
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
            <main>
                <h1>Page not found</h1>
                <Link to="/">Go home</Link>
            </main>
        ),
        defaultErrorComponent: ({ reset }) => (
            <main role="alert">
                <h1>Something went wrong</h1>
                <button onClick={reset}>Try again</button> <Link to="/">Go home</Link>
            </main>
        ),
    });
declare module '@tanstack/react-router' {
    interface Register {
        router: ReturnType<typeof makeRouter>;
    }
}
