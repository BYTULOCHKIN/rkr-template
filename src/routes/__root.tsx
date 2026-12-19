import React from 'react';
import { createRootRoute, Outlet } from '@tanstack/react-router';

const Tools =
    import.meta.env.DEV && import.meta.env.MODE !== 'test'
        ? React.lazy(async () => {
              return { default: (await import('@tanstack/react-router-devtools')).TanStackRouterDevtools };
          })
        : null;
const QueryTools =
    import.meta.env.DEV && import.meta.env.MODE !== 'test'
        ? React.lazy(async () => {
              return { default: (await import('@tanstack/react-query-devtools')).ReactQueryDevtools };
          })
        : null;
export const Route = createRootRoute({
    component: () => {
        return (
            <>
                <Outlet />
                <React.Suspense>
                    {Tools && <Tools position="bottom-right" />}
                    {QueryTools && <QueryTools initialIsOpen={false} />}
                </React.Suspense>
            </>
        );
    },
});
