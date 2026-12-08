# v1.0.0 portfolio release audit

Date: **2026-12-08** (America/New_York). Decision: **READY WITH NOTES** for owner
release approval. The automated checks pass; no confirmed critical/high security
or correctness blocker remains. Native Safari, physical projector readability,
and independently measured classroom timing are outside this verification.
The owner reports the project completed and presented.

This is release preparation, not publication. No public NTP request, OS clock
change, deployment, push, tag creation, or GitHub Release publication was made.
The original Google Slides deck and existing social-preview artwork/settings
were preserved.

Fresh evidence: [test/build output](evidence/release-2026-12-08/validation.txt),
[verification summary](evidence/release-2026-12-08/verification.json), and
[dependency audit results](evidence/release-2026-12-08/dependency-audits.json).
Only machine-specific path prefixes were normalized in published logs.

## Repository and implementation audit

The starting checkout was clean on `main` at
`c6e83113c2dc295255f86b2a6b94031bd8f3a30a`, matching `origin/main`. There were no
local/remote tags and no GitHub Releases. Work is prepared on
`chore/portfolio-release-v1.0.0`. No unrelated local edits were present.

The existing separation is coherent: exact calculations and protocol processing
in `core`, network/clock adapters behind injected interfaces, experiment services,
CLI and FastAPI adapters, and a React/TypeScript frontend. Tests and docs remain
separate. The CLI has no third-party runtime dependency; the optional web groups
and frontend manifest declare their dependencies. MIT metadata agrees with the
existing license. Local environments, IDE state, build output, and test artifacts
are ignored and untracked. No implementation redesign was necessary.

Source review and the existing regression suite verify:

- Four-timestamp server-minus-client offset and network RTT, subtracting integer
  timestamps before exact fraction division; within-clock ordering and negative
  RTT rejection.
- Integer NTP epoch/era handling and ties-to-even conversion; exact originate-byte
  and peer checks, version/mode validation, reserved/unsynchronized strata,
  zero-timestamp handling, and stratum-zero controls.
- Asymmetry bias `(forward - reverse) / 2`, known truth confined to models,
  unknown live truth/error retained as null, and preserved replay provenance.
- A modeled single virtual step with exact before/after snapshots; no OS clock
  setter, drift/slew model, or duplicate frontend estimator.
- Shared CLI/API serialization, fixtures, and calculations; three-tab workflows,
  error preservation, cooldowns, exports, and reset isolation.

The only application-source edit is the FastAPI application's displayed version.
Package versions, CI references, and documentation are the other changes; existing
UI, scientific behavior, fixtures, and tests are preserved.

## Change manifest

| Files | Reason |
| --- | --- |
| `README.md` | Clear portfolio positioning, current verification, presentation/release links, and collective attribution |
| `CONTRIBUTING.md` | Replace stale first-CI wording with current verification guidance |
| `docs/README.md`, `docs/evidence/README.md` | Index the presentation, release notes, and fresh evidence |
| `docs/ARCHITECTURE.md`, `docs/IMPLEMENTATION_PLAN.md` | Label old approval boundaries as historical while retaining the planning record |
| `docs/DEMO_RUNBOOK.md`, `docs/PRESENTATION_CHECKLIST.md` | Record owner-reported classroom completion without inventing rehearsal attestations |
| `docs/FRONTEND.md` | Distinguish historical build sizes and completed integration from current evidence |
| `docs/images/README.md` | Record configured Social Preview and remove redundant upload instructions |
| `docs/presentation/NTP_Sync_Lab_Presentation.pdf` | Archive the entire original four-slide deck |
| `docs/presentation/README.md` | Record export provenance, visual/privacy checks, and archive integrity |
| `docs/releases/v1.0.0.md` | Provide the complete proposed English GitHub Release description |
| `docs/releases/python-validation-constraints.txt` | Preserve the exact tested Python dependency resolution |
| `docs/evidence/release-2026-12-08/validation.txt` | Preserve fresh test/type/format/build/browser output with local paths normalized |
| `docs/evidence/release-2026-12-08/verification.json` | Record machine-readable counts, environment, artifact checks, and scan scope |
| `docs/evidence/release-2026-12-08/dependency-audits.json` | Preserve actual advisory scan results |
| `docs/RELEASE_AUDIT.md` | Record the final decision, evidence, limits, and owner release procedure |
| `pyproject.toml`, `frontend/package.json`, `frontend/package-lock.json`, `src/ntp_sync_lab/api/app.py` | Align application metadata at `1.0.0`, preserving dependency resolution and API/schema compatibility |
| `.github/workflows/validation.yml` | Pin the existing official action versions to verified commit SHAs |

## Python verification

A fresh Python 3.11.14 environment was created outside the checkout, leaving the
owner's `.venv` intact. The tested third-party resolution is recorded in
[python-validation-constraints.txt](releases/python-validation-constraints.txt).
It is a validation snapshot, not a claim that every permitted dependency version
or platform combination was tested. Project version: `1.0.0`.

Exact final commands (from the repository root):

```sh
uv venv /tmp/ntp-sync-release-audit/validation --python .venv/bin/python
uv pip install --python /tmp/ntp-sync-release-audit/validation/bin/python \
  -c docs/releases/python-validation-constraints.txt -e '.[test,web,web-test]'
/tmp/ntp-sync-release-audit/validation/bin/python -m pytest -ra \
  --junitxml=/tmp/ntp-sync-release-audit/pytest-final.xml
```

Result: **649 passed, 0 failed, 0 skipped**, 6.19 s. This is a fresh run, not
the historical P3.4 count reused as evidence. It includes unit/integration tests,
IPv4/IPv6 loopback UDP, CLI/API parity, exact arithmetic, packet/clock validation,
polling persistence, replay corruption, and static-serving boundaries.

For portable reproduction, create any fresh Python 3.11+ virtual environment,
install the same extras with the constraints file, and run `python -m pytest -ra`.
Key tested versions: pytest 9.2.0, FastAPI 0.165.2, Starlette 1.10.0, Pydantic
2.14.4, AnyIO 4.16.0, Uvicorn 0.56.0, HTTPX 0.29.0.

## Frontend verification

Node **26.5.0**, npm **11.17.0**, React 19.3.1, TypeScript 5.9.3, Vite 7.3.8,
Vitest 4.1.12. The existing npm dependency resolution is preserved; only root
application version fields changed in the lockfile.

```sh
npm --prefix frontend ci
npm --prefix frontend run test
NTP_LAB_PYTHON=/tmp/ntp-sync-release-audit/validation/bin/python \
  npm --prefix frontend run types:check
npm --prefix frontend run format:check
npm --prefix frontend run build
```

Results: **40 tests passed in 3 files; 0 failed; 0 skipped**. Generated API
declarations match the actual Python OpenAPI schema. Prettier passes. TypeScript
and Vite production build pass. Output: 278.83 kB JS / 84.86 kB gzip, 24.23 kB CSS /
5.63 kB gzip. These are build sizes, not performance benchmarks.

`npm ci` reports two install scripts without an explicit npm allowScripts policy
(esbuild and optional fsevents). The documented build and acceptance tests pass
without changing that policy. No dependency or major-version upgrade was made.

## Browser verification

Playwright **1.65.1**, Chromium, one worker, no retries:

```sh
NTP_LAB_PYTHON=/tmp/ntp-sync-release-audit/validation/bin/python \
  npm --prefix frontend run test:e2e
```

Result: **56 passed, 0 failed, 0 skipped**, 33.1 s: 28 development-proxy and 28 built-app
cases. Coverage includes the three-tab journey, explicit operation boundaries,
preserved in-flight state and failures, cooldown expiry without retry, keyboard
tabs, reduced motion, mobile/projector viewport wrapping, selected Axe states,
exports, and foreign-origin rejection through both serving paths. The existing
API subprocess audit hook permits only loopback network use. Public measurement
requests in browser cases are intercepted fixtures. One offline workflow also
blocks all external browser destinations. No network-boundary assertion failed.

The harness owns loopback ports 8000, 5173, and 8001 and leaves no server running
when complete. The environment emits a NO_COLOR/FORCE_COLOR warning; this is not
an application failure. Native Safari/WebKit and actual projector viewing were
**not executed** and are not certified by Chromium results.

## Distribution verification

```sh
uv build --python .venv/bin/python --out-dir /tmp/ntp-sync-release-audit/dist
uv venv /tmp/ntp-sync-release-audit/wheel --python .venv/bin/python
uv pip install --python /tmp/ntp-sync-release-audit/wheel/bin/python --no-deps \
  /tmp/ntp-sync-release-audit/dist/ntp_sync_lab-1.0.0-py3-none-any.whl
uv build /tmp/ntp-sync-release-audit/dist/ntp_sync_lab-1.0.0.tar.gz --wheel \
  --python .venv/bin/python --out-dir /tmp/ntp-sync-release-audit/from-sdist
```

Source and wheel builds passed, including rebuilding the wheel from the sdist.
The wheel contains the MIT license, scenario catalog, historical capture, CLI
entry point, and `1.0.0` metadata. The React bundle remains separate as documented.
No generated binary distribution is committed.

Seven installed-wheel commands succeeded from outside the checkout with Python
isolated mode and the repository's loopback-only audit hook loaded: help, JSON
scenario catalog, historical replay, symmetric/asymmetric delay, and the two
README virtual-correction cases. The last five are the documented offline CLI
walkthrough with `--format json`; none sent public NTP traffic.

## Presentation archive

[NTP_Sync_Lab_Presentation.pdf](presentation/NTP_Sync_Lab_Presentation.pdf) is the
native Google Slides PDF export, **667353 bytes, exactly four pages**, each
720 × 405 pt (16:9). Authenticated Drive metadata/export succeeded. The source
deck was not edited or recreated. All four pages were rendered with Poppler and
visually inspected; no export-related clipping, missing font, broken equation,
or damaged diagram was observed. All five font subsets are embedded. Team
credits, citations, and AI-assisted figure disclosures are visible.

`pdfinfo`, `pdffonts`, `pdftotext -layout`, and a strict pypdf read verified the
document. Metadata is limited to the deck title and Google creator. There are
no attachments, forms, JavaScript, or exposed speaker notes in the inspected PDF;
the only page annotation is the public repository link. See
[archive provenance and SHA-256](presentation/README.md).

## Security and privacy review

**Confirmed findings: 0 critical, 0 high, 0 moderate, 0 low vulnerabilities.**
This is a focused local-release review and advisory snapshot, not a security
certification or exhaustive penetration test.

### Secrets and history

All **21 reachable pre-release commits** and their **161 distinct text blobs**
were inspected using detect-secrets 1.5.0 (`scan --all-files --no-verify`) over
materialized Git blobs, plus location-only searches for provider tokens, private
keys, personal filesystem paths, email addresses, and private IPv4 addresses.
The history scan raised one entropy candidate: the preserved raw NTP response
datagram. The final staged scan raised four: the two copies of that same public
datagram, the starting commit SHA, and the presentation SHA-256. Each was reviewed
as intentional technical data; **no credential was found**. Location-only searches
found no sensitive text matches. Verification calls to credential providers were
disabled. The final staged text was also scanned.
No `.env`, credentials, virtual environment, IDE state, or accidental build
output is tracked. Historical evidence and original capture bytes are retained.

Historical application screenshots were visually inspected for accidental
personal data. Public NTP peer/port, raw packet bytes, capture dates, loopback
addresses, and known simulated inputs are intentional technical evidence.
Team names/roles, the existing copyright identity, and Git author attribution
are intentionally public. No additional private contact or ownership data was
introduced. No rotation or history rewrite is indicated by the observed results.

Scope excludes unreachable/deleted commits, unavailable remote refs, private
external sources, and exhaustive steganographic/OCR analysis of binary content.
Secret scanners are heuristic; absence of a finding is not proof of absence.

### Dependencies and supply chain

```sh
/tmp/ntp-sync-release-audit/venv/bin/python -m pip_audit \
  --no-deps --disable-pip -r docs/releases/python-validation-constraints.txt \
  --format json --output /tmp/ntp-sync-release-audit/pip-audit-final.json
npm --prefix frontend audit --json
```

pip-audit **2.10.1** reports no known vulnerabilities for all **22** pinned
third-party validation dependencies, with no package skipped in this final scan.
The first environment audit also covered scanner/build
tooling; the local project itself is not a PyPI advisory target and was reviewed
through source and tests. npm audit reports **0 vulnerabilities at every
severity** across the lockfile resolution. No advisory fix or exploit-relevance
exception is outstanding. Broader manifest ranges can resolve differently in
the future; use the validation snapshot to reproduce this pass and re-audit
before a future release.

The official `actions/checkout`, `actions/setup-python`, and `actions/setup-node`
v7 refs were resolved through GitHub and pinned to their full commit SHAs;
GitHub reports verified signatures for each. Existing `contents: read`,
`persist-credentials: false`, timeout, and concurrency controls remain intact.
These pins freeze the previously selected action versions. CI on this new local
commit has **not run**. The starting commit's hosted
[validation run passed](https://github.com/its-spark-dev/ntp-sync-lab/actions/runs/47017037822),
which is historical context rather than proof of these final changes.

### Application boundary

Documented Uvicorn commands and Vite dev/preview bind to `127.0.0.1`; one API
worker is required. Trusted Host and same-origin mutation checks remain in
place, and CORS is not enabled. The development proxy has one fixed loopback
upstream and preserves foreign origins for rejection. Unexpected exceptions
return a generic error. Tests cover bounded inputs and controlled failure paths.

Only explicit measurement actions reach the NTP adapter; startup, health,
catalogs, replay, and simulations do not probe public hosts. The persisted
64-second destination guard, timeout backoff, control blocks, concurrency slot,
and disconnect shielding are preserved. Virtual correction never invokes an
OS clock setter. No deployment model changed. Loopback binding is an operational
requirement, not a promise that Uvicorn cannot be manually rebound to a public
interface. The API is unauthenticated and unsupported for public serving.

## Documentation verification

Local Markdown links, image references, HTML gallery links, and heading anchors
were checked against the final checkout. Referenced screenshots/assets and the
presentation exist. README Markdown was submitted to GitHub's GFM renderer and
the resulting structure was inspected. Existing screenshots, equations, Mermaid
architecture, and useful links remain. External reference sites were not all
crawled; no public NTP request was used to validate a documentation URL.

GitHub GraphQL confirms `usesCustomOpenGraphImage: true`. The configured image
URL is present; its remote image could not be opened through the web tool, so
pixel-for-pixel equivalence was not certified. The owner-reported correct preview
and checked-in artwork were left unchanged. PNG SHA-256 remains
`51906d993ef17f1e54164ccea1ce260d5c1e9ff98883d2952f775c9a55b33b21`.

Historical validation reports and numerical evidence were not rewritten. Current
guides now distinguish completed classroom work from unrecorded manual checks;
old phase approval text is explicitly labeled historical. Team credit is
collective; presentation roles do not establish individual code ownership.

## Version policy and owner release procedure

The repository release tag `v1.0.0`, Python distribution `1.0.0`, private frontend
package `1.0.0`, and FastAPI application/OpenAPI info version `1.0.0` identify
the same release. Future software releases should update these together using
semantic versioning for the documented application behavior. No npm publication
is intended (`private: true`).

`/api/v1` is the HTTP compatibility path, JSON `schema_version: "1"` is the
recording contract, and NTPv4 is the wire protocol. They are independent of the
software release and remain unchanged. Historical `0.1.0` references in archived
reports remain historically correct.

The intended tag target is the final release-preparation commit containing this
report on `chore/portfolio-release-v1.0.0`; its full SHA is supplied in the final
handoff. The working tree must be clean after that commit. No final tag exists.
[Complete proposed GitHub Release notes](releases/v1.0.0.md) are ready to use;
no remote draft was created against an unpushed commit.

After owner approval of the final commit, publication can use:

```sh
# Owner-authorized steps only. Replace APPROVED_COMMIT_SHA with the reviewed SHA.
git tag -a v1.0.0 APPROVED_COMMIT_SHA \
  -m 'NTP Sync Lab v1.0.0 — completed educational networking laboratory'
git push origin v1.0.0
gh release create v1.0.0 --verify-tag --draft \
  --title 'NTP Sync Lab v1.0.0' --notes-file docs/releases/v1.0.0.md
```

Publish only after the owner-approved commit has been pushed/merged and hosted
validation succeeds. Review the draft before publishing. Creating an annotated
tag, pushing commits/tags, and publishing a release were not performed by this
preparation pass.
