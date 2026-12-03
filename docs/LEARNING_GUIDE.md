# A small investigation of time

**Question:** if two network paths have the same round-trip delay, do they give
the same clock estimate?

Use the [quick start](../README.md#quick-start) to open the local app, or run the
CLI equivalents below. All examples in this guide run offline after setup.
Predict each outcome before running it; then inspect the timestamps and worked
calculations to explain what changed.

![Three simulated paths with the same 80 ms RTT produce different NTP estimates when their one-way delays differ.](images/asymmetry.svg)

## 1. Read a real observation

In **Real NTP Exchange**, select **Load captured exchange**.

```sh
ntp-sync-lab replay --scenario captured-public-ntp
```

Find the REPLAY label, original LIVE source, and original capture date. Inspect
T1–T4, estimated offset **+81.0434325 ms**, and network RTT **78.664213 ms**.
The estimate says the server clock appears ahead of the client. It does not tell
you the true error: the clocks' actual offset and one-way delays were unknown.
Check that ground truth and estimation error remain `null` in JSON output.

T1/T4 belong to the client; T2/T3 belong to the server. Timestamp order across
different clocks alone cannot establish a malformed exchange. The animation is
illustrative, not a measurement of the one-way path.

## 2. Separate latency from asymmetry

Open **Network Delay & Accuracy**. Start with a true offset of **+100 ms**,
forward/reverse delays **20/20 ms**, and server processing **5 ms**.
The symmetric preset adds the same delay to both directions for comparison:

```sh
ntp-sync-lab delay --preset symmetric-low
ntp-sync-lab delay --preset asymmetric-forward
ntp-sync-lab delay --round-trip-ms 80 --sweep-points 5
```

The first command compares symmetric paths; the last holds network RTT at 80 ms
while moving delay from one direction to the other. Its five points include the
0/80 and 80/0 ms endpoints; match these three interior points in its output:

| Forward / reverse | Network RTT | True offset | Estimated offset | Estimation error |
| --- | --- | --- | --- | --- |
| 20 / 60 ms | 80 ms | +100 ms | +80 ms | −20 ms |
| 40 / 40 ms | 80 ms | +100 ms | +100 ms | 0 ms |
| 60 / 20 ms | 80 ms | +100 ms | +120 ms | +20 ms |

For these inputs, take client T1 as 0 ms for hand calculation. With true offset
100 ms, forward 60 ms, processing 5 ms, and reverse 20 ms:

```text
T1 =   0 ms   client sends
T2 = 160 ms   server receives: 0 + 60 + 100
T3 = 165 ms   server sends:   160 + 5
T4 =  85 ms   client receives: 60 + 5 + 20

Estimated offset = ((160 − 0) + (165 − 85)) / 2 = 120 ms
Network RTT      = (85 − 0) − (165 − 160)      =  80 ms
Estimation error = 120 − 100                   = +20 ms
```

The application uses full epoch nanoseconds; these relative millisecond values
make the same arithmetic easier to inspect. More symmetric latency increases
RTT without biasing this ideal model. Asymmetry adds bias equal to
`(forward − reverse) / 2`; equal RTT does not establish equal accuracy.

## 3. Apply a biased estimate

Open **Clock Synchronization**. Set initial client error to **+120 ms**. Measure,
inspect the estimate, and apply the correction. Repeat after reset:

```sh
ntp-sync-lab sync --client-offset-ms 120 --forward-ms 20 --reverse-ms 20
ntp-sync-lab sync --client-offset-ms 120 --forward-ms 60 --reverse-ms 20
ntp-sync-lab sync --client-offset-ms 120 --forward-ms 20 --reverse-ms 60
```

| Forward / reverse | NTP offset estimate | Applied correction | Residual client error |
| --- | --- | --- | --- |
| 20 / 20 ms | −120 ms | −120 ms | 0 ms |
| 60 / 20 ms | −100 ms | −100 ms | +20 ms |
| 20 / 60 ms | −140 ms | −140 ms | −20 ms |

NTP offset means **server minus client**. Client error means **client minus
reference**. These signs are intentionally different: a client 120 ms ahead
needs a negative correction. A biased estimate leaves a residual after the
virtual step. The host operating system clock never changes.

## 4. Save an explanation someone else can inspect

```sh
ntp-sync-lab delay --preset asymmetric-forward --format json --output artifacts/delay.json
ntp-sync-lab replay --file artifacts/delay.json
```

The export carries exact values, inputs, assumptions, timestamps, and provenance.
It is ignored by Git under `artifacts/`; keep a deliberately reviewed teaching
fixture in `docs/examples/` if it should become part of the project. Existing
exports are protected unless `--overwrite` is explicit.

When discussing a result, state the source, prediction, observation, calculation,
and limitation. These experiments isolate ideal clocks with equal rates and
constant offsets during an exchange. They do not model drift or gradual clock
discipline. Nanosecond representation preserves arithmetic precision; it does
not prove nanosecond measurement accuracy.

Continue with [simulation details](SIMULATIONS.md), the
[architecture](ARCHITECTURE.md), or the [original interoperability evidence](INTEROPERABILITY.md).
