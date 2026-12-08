# Contributing

NTP Sync Lab explains how clock estimates behave under controlled conditions.
Useful contributions make the experiments clearer, preserve exact calculations,
or improve interoperability within the documented NTPv4 profile.

Start with the [README](README.md), [learning guide](docs/LEARNING_GUIDE.md), and
[architecture](docs/ARCHITECTURE.md). For a defect, include the command or tab,
inputs, expected result, and observed result. A small offline scenario or native
JSON export is especially useful; remove machine-specific paths before sharing.

## Development setup

Use Python 3.11+ and Node.js 22.12+ on macOS/Linux. From the repository root:

```sh
python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install -e '.[test,web,web-test]'
npm --prefix frontend ci
```

The [frontend guide](docs/FRONTEND.md) covers local servers. Before submitting:

```sh
.venv/bin/python -m pytest -ra
npm --prefix frontend run test
npm --prefix frontend run types:check
npm --prefix frontend run format:check
npm --prefix frontend run build
cd frontend
npx playwright install chromium
npm run test:e2e
```

The browser harness owns ports 8000, 5173, and 8001. Stop other local lab servers
first. On Linux, Playwright may require `npx playwright install --with-deps chromium`.
The [validation workflow](.github/workflows/validation.yml) runs these checks on
GitHub Actions. See the [release audit](docs/RELEASE_AUDIT.md) for the latest
local verification and the separate historical CI result.

## Preserve the experiment contract

- Keep calculations in Python. React displays the API's results; CLI and API
  must agree. Use integer nanoseconds and exact fractions, including JSON strings.
- Keep LIVE, SIMULATION, and REPLAY provenance visible. Unknown live ground truth
  and accuracy stay `null`; simulated truth does not establish real accuracy.
- Use fake clocks/transports or loopback responders in tests. Automated tests
  must not contact public NTP servers or change the operating system clock.
- Preserve archived public capture bytes and metadata. New manual live evidence
  belongs in a separate, dated artifact and must respect polling policy.
- Add focused regression coverage for changed behavior. If the API schema
  changes, run `npm --prefix frontend run types:generate` and review the diff.

Keep pull requests focused and explain the problem, resulting behavior, and
checks performed. Include a screenshot for visible UI changes and retain the
large presentation typography. Source, documentation, and original project
visuals are covered by the repository's [MIT license](LICENSE).
