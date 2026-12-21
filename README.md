# S&S Transportation Services — Website Concept

Independent website demonstration by Summit Marketing Group for Sterlyn & Sons Transport Ltd. This repository is a private client-presentation concept. The demo quote form stores nothing and transmits no data.

## Getting started

Install [Bun](https://bun.sh/), then run:

```sh
bun install --frozen-lockfile
bun run dev
```

Open http://localhost:3000. To verify the production build, run `bun run typecheck`, `bun run lint`, `bun run build` and `bunx playwright install chromium` followed by `bun run test`.

The service catalogue, contact information and source links live in `lib/business.ts`. See [business research](docs/BUSINESS_RESEARCH.md) for evidence and outstanding decisions. Photography is either sourced from the company’s Instagram for private concept review or clearly identified as illustrative. Obtain client approval and usage rights before any public use.

See [implementation and verification](docs/IMPLEMENTATION.md) for the implemented pages, motion features, test results and launch requirements.
