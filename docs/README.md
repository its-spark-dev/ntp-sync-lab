# Documentation map

The README is the product overview. These guides let readers follow a result
from the interface to its assumptions, implementation, and supporting evidence.

| Start here if you want to… | Read |
| --- | --- |
| Review the final classroom presentation | [Original four-slide PDF](presentation/NTP_Sync_Lab_Presentation.pdf) and [archive provenance](presentation/README.md) |
| Assess the stable release candidate | [Release audit](RELEASE_AUDIT.md) and [v1.0.0 release notes](releases/v1.0.0.md) |
| Run the app or CLI | [Quick start](../README.md#quick-start) |
| Understand the experiment and explain its results | [Learning guide](LEARNING_GUIDE.md) |
| Inspect equations, signs, and simulation assumptions | [Simulations](SIMULATIONS.md) |
| Understand layers, precision, and protocol decisions | [Architecture](ARCHITECTURE.md) |
| Use the HTTP interface | [API guide](API.md) |
| Work on the React interface | [Frontend guide](FRONTEND.md) |
| Reproduce the automated checks or contribute | [Contributing](../CONTRIBUTING.md) |
| Assess integrated behavior and known limits | [Integration validation](INTEGRATION_VALIDATION.md) |
| Rehearse a demo with an offline fallback | [Demo runbook](DEMO_RUNBOOK.md) and [presentation checklist](PRESENTATION_CHECKLIST.md) |

## Evidence and development history

[Interoperability](INTEROPERABILITY.md) describes the original public-server
checks. [Evidence](evidence/README.md) distinguishes raw measurements, acceptance
logs, and historical UI captures. [Current image provenance](images/README.md)
covers the README gallery and explanatory figure.

The [implementation plan](IMPLEMENTATION_PLAN.md),
[backend validation](BACKEND_VALIDATION.md), and [team review](TEAM_REVIEW.md)
retain the project's development and review history. Phase-specific stop
conditions describe the point when each report was written; they are not a
statement that later, approved work is still pending. Current setup belongs in
the README, API guide, and frontend guide.
