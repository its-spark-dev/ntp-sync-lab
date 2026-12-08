# Evidence index

These artifacts support documented claims. Dates and original source labels are
retained; historical evidence does not establish current server availability.

| Artifact | What it supports |
| --- | --- |
| [Release verification summary](release-2026-12-08/verification.json), [test/build logs](release-2026-12-08/validation.txt), and [dependency audits](release-2026-12-08/dependency-audits.json) | Fresh 2026-12-08 v1.0.0 checks. Local path prefixes in logs are normalized; results are unchanged. Scope and exact commands are in the [release audit](../RELEASE_AUDIT.md). |
| [p1.3-public-ntp.json](p1.3-public-ntp.json) | Original live interoperability attempts and saved exchange, including raw packets and unknown live ground truth. The packaged replay recording is byte-identical. |
| [p1.7-cli-acceptance.json](p1.7-cli-acceptance.json) | Recorded clean-environment CLI acceptance checks, exit codes, and execution times. Machine-local temporary directory prefixes are replaced with `<validation-dir>` for publication; check outcomes are unchanged. |
| [p1.7-cli-rehearsal.txt](p1.7-cli-rehearsal.txt) | Human-readable offline CLI rehearsal. |
| [p1.7-loopback-measure.txt](p1.7-loopback-measure.txt) | A controlled local UDP exchange; not public-server evidence. |
| `p3.2-*.png`, `p3.3-*.png` | Historical browser review screenshots, including mobile and projector layouts. Current portfolio screenshots live in [images](../images/README.md). |

The raw P1.3 capture's SHA-256 is:

```text
42a57bc9023c5015e382e0b32d2c89557e5c95c6b1c94a6884aec7418d6d6cb0
```

Measurement truth, packet bytes, and original capture metadata were not altered
during publication cleanup. The CLI log's path normalization is presentation
cleanup, not a new acceptance run. The Git history intentionally retains the
original development commits; it was not rewritten.
