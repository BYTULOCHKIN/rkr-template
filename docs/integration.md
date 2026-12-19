# Integration guide

## Data and errors

Create a query key per resource and parameter set. Pass the signal supplied by TanStack Query to the transport. For example, with the default API base this reads /api/items.

```ts
import { queryOptions } from '@tanstack/react-query'
import { z } from 'zod'
import { request } from '@/lib/http'

export const items = queryOptions({
    queryKey: ['items'],
    queryFn: ({ signal }) => request('items', z.array(z.object({ id: z.number() })), { signal }),
})
```

Ky times out after 15 seconds. Query retries network and server errors once. Cached results stay visible after failed background refreshes. Initial failures reach the route error boundary. Use pure optimistic updaters because the hook replays surviving changes. Invalidate the exact resource when the batch settles.

## Optional sessions

When generated with --auth, create one session per Query client with createSession(client, getCsrfToken, onEnd). Wire onEnd to your signed-out screen using the supplied deployment base. Login takes email and password. Protected GET requests take a path relative to the API base, a Zod schema and an optional signal.

The server accepts POST login with JSON email and password, POST refresh and POST logout. Login and refresh return JSON with a nonempty accessToken. Logout invalidates the session and may respond with 204. The browser holds only the access token in memory. The server manages the refresh cookie with HttpOnly, Secure and an appropriate SameSite policy. Validate the X-CSRF-Token header and origin on credentialed requests. Restrict credentialed CORS to trusted application origins.

Concurrent unauthorized reads share one refresh and retry once. Session termination clears the Query client. Mutating requests need an explicit idempotency policy before any replay. MSW verifies the sample contract locally. Test against your identity provider before release.

## Delivery

CI checks pull requests and main. Configure required checks in repository settings. Dependabot checks npm and Actions weekly. The starter budget is 220,000 bytes of gzipped JavaScript and 20,000 bytes of gzipped CSS across chunks. Adjust it consciously when adding features.

With the optional Pages workflow, choose GitHub Actions as the Pages source and either dispatch manually or set DEPLOY_PAGES to true for main. Override VITE_BASE with / for a root domain. The default path uses the repository name. The fallback page allows client routing after a reload but GitHub may still return HTTP 404 for deep links. On other hosts rewrite application routes to index.html.
