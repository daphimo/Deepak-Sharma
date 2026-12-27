# Offline redirect validator CLI

This local Node.js command uses the same TypeScript parser and graph analyzer as the browser resource. It reads only the CSV path you provide and does not make HTTP requests, send data, or access cookies, credentials, proxies, Shopify APIs or remote hosts.

```powershell
node tools/redirect-validator/cli.mjs --input .\redirects.csv
node tools/redirect-validator/cli.mjs --input .\redirects.csv --json .\qa-report.json
node tools/redirect-validator/cli.mjs --input .\redirects.csv --old-origin https://old.example --new-origin https://new.example
```

Add `--shopify-csv .\reviewed-import.csv` to write rows that have no reported issues. The output file must not already exist. Review the report and CSV before any manual Shopify import. The command never flattens chains or picks a conflicting destination. `--check-live` and `--allow-host` are deliberately unsupported; live verification is not implemented.

Requires the repository development dependencies, including the pinned TypeScript compiler. The original offline CLI and its analyzer dependency are licensed under MIT; see [LICENSE-MIT.md](./LICENSE-MIT.md). The license does not apply to the CodeNirmata project, the website or UI, other repository files, Shopify or client materials, or third-party assets.
