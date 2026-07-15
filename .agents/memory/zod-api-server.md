---
name: Zod in api-server
description: Requirements for using zod in the Express API server routes
---

**Rule:** `zod` must be listed as a direct dependency in `artifacts/api-server/package.json`. It is NOT automatically available from workspace transitive deps because esbuild bundles only explicitly declared deps.

**Why:** The api-server uses esbuild to bundle into `dist/index.mjs`. During bundling, esbuild resolves imports from the package's own `node_modules`. Transitive zod from `@workspace/api-zod` is not on the api-server's resolution path. Without an explicit dep, esbuild throws "Could not resolve 'zod'".

**How to apply:** Any time you add a new direct import (e.g. `import { z } from "zod"`) to an api-server route, ensure `"zod": "catalog:"` is in `artifacts/api-server/package.json` dependencies and run `pnpm install`.

**Also:** Never use `import { z } from "zod/v4"` in api-server source files — esbuild cannot resolve the `/v4` subpath export. Use `import { z } from "zod"` instead.
