![NTP Sync Lab — Measure time. Understand the error. Simulation showing how asymmetric network delays produce a +20 ms estimation error.](docs/images/social-preview.png)

# NTP Sync Lab — Network Measurement & Clock Synchronization Laboratory

A full-stack networking laboratory featuring real NTPv4 UDP exchanges,
precision-aware timestamp processing, deterministic network-delay simulations,
and virtual clock synchronization.

[![Validate lab CI](https://github.com/its-spark-dev/ntp-sync-lab/actions/workflows/validation.yml/badge.svg?branch=main&event=push)](https://github.com/its-spark-dev/ntp-sync-lab/actions/workflows/validation.yml)
[![Python 3.11+](https://img.shields.io/badge/Python-3.11%2B-3776AB?logo=python&logoColor=white)](pyproject.toml)
[![React + TypeScript](https://img.shields.io/badge/React-TypeScript-3178C6?logo=react&logoColor=white)](frontend/package.json)
[![Offline examples](https://img.shields.io/badge/Demo-Offline%20ready-0f766e)](#explore-the-three-experiments)
[![MIT License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

[Quick start](#quick-start) · [Experiments](#explore-the-three-experiments) · [Learning guide](docs/LEARNING_GUIDE.md) · [Engineering](#how-its-built) · [CLI](#quick-review-commands) · [Contribute](CONTRIBUTING.md)

![Real NTP Exchange interface showing a preserved public NTP capture, its four timestamps, estimated offset, and RTT. The result is labeled REPLAY, original LIVE.](docs/images/exchange.png)

*Actual application screenshot. The first tab replays a real exchange captured on
2026-11-15; viewing it sends no new NTP request. [Full image](docs/images/exchange.png).*

NTP estimates clock offset from four timestamps—but network asymmetry can bias
that estimate. This project makes the relationship visible through three
interactive experiments, a standalone CLI, and one shared Python calculation
engine. The web interface is designed for a short classroom demonstration, with
large values, inspectable calculations, and explicit data-source labels.

Completed and presented for **CSE 3461** by **Jiho, Sumanth, Sang, and Sean**.
[Final project presentation (PDF)](docs/presentation/NTP_Sync_Lab_Presentation.pdf).

## Explore the Three Experiments

| Experiment | Interaction | What to observe |
| --- | --- | --- |
| **Real NTP Exchange** | Inspect a recorded exchange, play its illustrative packet flow, or explicitly measure a configured server. | T1–T4, estimated offset, and network RTT. Live true offset and accuracy remain **unknown**. |
| **Network Delay & Accuracy** | Change one-way delays; compare symmetric paths or sweep asymmetry at fixed RTT. | The model's true offset, NTP estimate, and signed estimation error. |
| **Clock Synchronization** | Measure a virtual clock, apply the estimate, and reset. | Before/after snapshots at one reference instant, including any residual error. |

<table>
<tr>
<td width="50%"><a href="docs/images/delay.png"><img src="docs/images/delay.png" alt="Network Delay and Accuracy simulation: 60/20 ms delays give true offset +100 ms, estimate +120 ms, and error +20 ms." width="100%"></a></td>
<td width="50%"><a href="docs/images/synchronization.png"><img src="docs/images/synchronization.png" alt="Virtual clock simulation: initial error +120 ms, correction minus 100 ms, residual error +20 ms after applying the step." width="100%"></a></td>
</tr>
<tr>
<td><strong>Asymmetry changes the estimate.</strong><br>60/20 ms paths produce a +20 ms estimation error.</td>
<td><strong>Correction preserves measurement bias.</strong><br>A −100 ms correction leaves the virtual client +20 ms ahead.</td>
</tr>
</table>

Both screenshots are **SIMULATION** with known model truth. Click an image for
full resolution. [Screenshot provenance](docs/images/README.md) records how the
images were captured; results were not retouched.

**LIVE** is an actual UDP exchange. **SIMULATION** uses controlled model inputs.
**REPLAY** preserves an original saved result and its date. Packet animation is
illustrative; its speed and geometry do not claim known one-way transit times.

## One Question to Investigate

**Does the same round-trip delay mean the same clock accuracy?** Hold the true
offset at +100 ms and RTT at 80 ms, then change the balance of the two paths:

![Three ideal simulations with an 80 ms RTT: 20/60 ms paths estimate +80 ms, 40/40 ms paths estimate +100 ms, and 60/20 ms paths estimate +120 ms.](docs/images/asymmetry.svg)

The timestamp formula cannot recover unknown one-way delays from RTT alone.
The simulations expose that ambiguity with known truth; the archived live result
keeps truth unknown. Follow the [learning guide](docs/LEARNING_GUIDE.md) to
predict, measure, calculate, correct, and export an explanation—entirely offline.

## Quick Start

Requirements: **Python 3.11+**, **Node.js 22.12+**, npm, and Git. Commands below use
macOS/Linux shell syntax; the validated environment is macOS. Install dependencies
while online. After setup, the packaged replay and simulations need no Internet.

```sh
git clone https://github.com/its-spark-dev/ntp-sync-lab.git
cd ntp-sync-lab

python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install -e '.[web]'

npm --prefix frontend ci
npm --prefix frontend run build
NTP_LAB_WEB_DIST="$PWD/frontend/dist" python -m uvicorn ntp_sync_lab.api.web:create_web_app --factory --host 127.0.0.1 --port 8000 --workers 1
```

Open **http://127.0.0.1:8000** and select **Load captured exchange**. Then explore
the two simulation tabs. No experiment runs automatically. Keep the server
terminal open; stop it with Ctrl-C. API documentation is at
**http://127.0.0.1:8000/docs**. Use one worker and loopback binding.

If your Python executable is `python3`, verify it reports 3.11+ and substitute it
for `python3.11`. Windows live polling is not implemented because the shared
cooldown guard requires POSIX file locking.

<details>
<summary><strong>Development mode — Python API + Vite</strong></summary>

After installation, run the API in terminal 1 from the repository:

```sh
source .venv/bin/activate
python -m uvicorn ntp_sync_lab.api.app:app --host 127.0.0.1 --port 8000 --workers 1
```

Run Vite in terminal 2:

```sh
cd frontend
npm run dev
```

Open **http://127.0.0.1:5173**. A fixed local proxy connects React to the API;
there is no permissive CORS configuration. Do not start a second server on port
8000 while the built-app server is running. [Development guide](docs/FRONTEND.md).

</details>

## How It's Built

```mermaid
flowchart LR
    Web[React + TypeScript] --> API[FastAPI adapter]
    API --> Services[Python experiment services]
    CLI[Standalone CLI] --> Services
    Services --> Core[Exact calculation core]
    Services --> IO[Clock / UDP / polling adapters]
```

- **One calculation engine.** CLI and HTTP responses use the same Python models,
  services, and serializers. React renders results and chart positions; it does
  not implement a second NTP estimator or virtual correction algorithm.
- **Exact data contracts.** Integer Unix nanoseconds and `Fraction` arithmetic
  retain precision. JSON carries exact timestamp/offset strings; unknown live
  truth/error is `null`. TypeScript declarations are generated from the API's
  OpenAPI schema and checked for drift.
- **A bounded protocol boundary.** The integer NTP timestamp codec handles the
  1900 epoch and era rollover. Response validation checks the exact originate
  bytes, peer, version/mode, server status, and within-clock timing relationships.
- **Intentional network behavior.** Explicit live actions send at most one UDP
  request, with a shared destination cooldown, timeout backoff, and control-reply
  handling. Browser navigation, replay, and simulations do not trigger probes.
- **Inspectable experiments.** Results retain T1–T4, formula substitutions,
  provenance, and assumptions. Replay validates internal consistency while
  preserving original capture metadata. Only virtual time changes in correction.

The base Python CLI uses the standard library. FastAPI/Uvicorn are optional web
dependencies; React/TypeScript/Vite live in `frontend/`. No database or background
polling service is required. [Architecture and contracts](docs/ARCHITECTURE.md).

## Validation

The final release verification on **2026-12-08** passed the following checks:

| Area | Result | Evidence |
| --- | --- | --- |
| Python engine, protocol, CLI, API | **649 tests passed** | [Release audit](docs/RELEASE_AUDIT.md#python-verification) |
| React unit/component behavior | **40 tests passed** | [Release audit](docs/RELEASE_AUDIT.md#frontend-verification) |
| Chromium development + built release | **56 tests passed** | [Release audit](docs/RELEASE_AUDIT.md#browser-verification) |
| Production build, API type drift, formatting | **Passed** | [Commands and environment](docs/RELEASE_AUDIT.md) |

These are documented local validation results. The [GitHub Actions workflow](.github/workflows/validation.yml)
runs the Python, React, contract, formatting, build, and browser checks on pushes
and pull requests; a hosted result is available only after the workflow runs.
Tests use fake clocks/transports and loopback UDP responders. Browser coverage checks
three-tab workflows, failures, cooldown, reset isolation, keyboard/reduced-motion
behavior, responsive layouts, and selected Axe accessibility states. Public NTP
requests are prohibited during automated tests.

<details>
<summary><strong>Run the checks locally</strong></summary>

From the activated repository environment:

```sh
python -m pip install -e '.[test,web,web-test]'
python -m pytest -ra
npm --prefix frontend run test
npm --prefix frontend run types:check
npm --prefix frontend run format:check
npm --prefix frontend run build
```

For browser tests, install Chromium once, then run the existing harness:

```sh
cd frontend
npx playwright install chromium
npm run test:e2e
```

Stop local servers using ports 8000/5173/8001 before browser tests; the harness
starts its own audited servers. See the report for the tested versions and
remaining manual checks.

</details>

## Quick Review Commands

Prefer the terminal? Install the standalone CLI with `python -m pip install -e .`
in an activated Python 3.11+ environment. Node is not needed for these commands.
Both `ntp-sync-lab` and `python -m ntp_sync_lab` use the same entry point.

```sh
# 1. Previously captured real NTP exchange
ntp-sync-lab replay --scenario captured-public-ntp

# 2. Symmetric delay
ntp-sync-lab delay --preset symmetric-low

# 3. Asymmetric delay
ntp-sync-lab delay --preset asymmetric-forward

# 4. Clock correction without residual error
ntp-sync-lab sync --client-offset-ms 120 \
  --forward-ms 20 --reverse-ms 20

# 5. Clock correction with residual error
ntp-sync-lab sync --client-offset-ms 120 \
  --forward-ms 60 --reverse-ms 20
```

Expected: saved exchange **+81.0434325 ms offset / 78.664213 ms RTT**; symmetric
model **0 ms error**; asymmetric model **+20 ms error**; virtual correction
residuals **0 ms / +20 ms**. These commands are offline and leave the OS clock
unchanged. Start with the result/conclusion sections; exact inputs and worked
calculations remain available above them.

<details>
<summary><strong>Equations, signs, and JSON export</strong></summary>

T1/T4 belong to the client; T2/T3 belong to the server.

```text
Estimated NTP offset = ((T2 − T1) + (T3 − T4)) / 2
Network RTT          = (T4 − T1) − (T3 − T2)
```

Offset means **server minus client**. Virtual client error means **client minus
reference**, with the opposite sign. In the model, estimation bias is
`(forward delay − reverse delay) / 2`.

```sh
ntp-sync-lab delay --round-trip-ms 80 --sweep-points 3
ntp-sync-lab delay --preset asymmetric-forward --format json --output artifacts/delay.json
ntp-sync-lab replay --file artifacts/delay.json
```

Exports protect existing paths unless `--overwrite` is explicit. JSON stdout is
separate from diagnostic stderr. Replay validates consistency, not authenticity.
[API guide](docs/API.md) · [Simulation details](docs/SIMULATIONS.md).

</details>

## Scope and Limits

This is a local educational NTPv4 lab, with a validated CLI and three web
experiments. The supported wire profile is a 48-byte mode-3/mode-4 exchange;
extensions and other versions/modes are reported as unsupported. There is no
NTS or cryptographic authentication. Nanosecond representation does not establish
measurement accuracy, and live one-way delays/true offset remain unknown.

Era inference requires a nearby reference date within about 68 years. Live
polling assumes cooperating processes sharing local POSIX state and stable wall
time across invocations. System DNS/filesystem waits are outside the UDP timeout.
Virtual experiments assume equal-rate ideal clocks and apply a single step;
drift, gradual discipline, and host-clock control are outside scope.

A new public request is optional and explicit:

```sh
ntp-sync-lab measure --server pool.ntp.org --count 1 --timeout-seconds 3
```

Respect the **64-second minimum destination interval**, persisted timeout backoff,
and control blocks. Do not reset polling state to force a retry. A failed request
stays visible until the user explicitly chooses another action. See the
[original interoperability evidence](docs/INTEROPERABILITY.md).

Native Safari and physical projector readability are not certified by the
automated checks. Classroom completion is owner-reported; no measured rehearsal
timing is claimed. [Demo runbook](docs/DEMO_RUNBOOK.md) ·
[Presentation checklist](docs/PRESENTATION_CHECKLIST.md).

## Documentation

| Guide | Contents |
| --- | --- |
| [Final project presentation (PDF)](docs/presentation/NTP_Sync_Lab_Presentation.pdf) | Original four-slide team presentation, archived from Google Slides |
| [Release audit](docs/RELEASE_AUDIT.md) / [v1.0.0 release notes](docs/releases/v1.0.0.md) | Current verification, security review, version policy, and proposed release |
| [Learning guide](docs/LEARNING_GUIDE.md) | Predictions, worked timestamps, expected outcomes, and offline commands |
| [Frontend](docs/FRONTEND.md) | Development/release setup, design, and generated API types |
| [Simulations](docs/SIMULATIONS.md) | Delay comparisons, virtual correction, and expected values |
| [HTTP API](docs/API.md) | Endpoints, validation, errors, and network boundaries |
| [Integrated validation](docs/INTEGRATION_VALIDATION.md) | Results, environment, corrected defects, and remaining limits |
| [Architecture](docs/ARCHITECTURE.md) | Layer boundaries, timestamp conventions, and design decisions |
| [Implementation history](docs/IMPLEMENTATION_PLAN.md) | Development phases and review gates |

[Browse all documentation](docs/README.md) · [Inspect evidence and provenance](docs/evidence/README.md) · [Contribute](CONTRIBUTING.md)

## Team and Attribution

This is a four-person university project by **Jiho, Sumanth, Sang, and Sean**.
The archived presentation records the team's presentation roles. Repository
commit authorship alone does not establish individual implementation ownership;
engineering credit is collective. Existing copyright and license notices are
preserved. Presentation citations and AI-assisted diagram disclosures remain
visible in the original slides.

## License

[MIT](LICENSE) · Copyright © 2026 Sang Park
