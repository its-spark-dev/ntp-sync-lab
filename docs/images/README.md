# README visuals

## Application screenshots

Captured from the built local app in Chromium at 1440 × 1040 CSS pixels.
No compositing, image generation, or numerical retouching was used.

- exchange.png: packaged historical public capture, visibly labeled REPLAY;
  original capture date retained. No new public NTP request.
- delay.png: 60/20 ms simulated path, true +100 ms, estimate +120 ms, error +20 ms.
- synchronization.png: +120 ms virtual error on a 60/20 ms path, correction
  −100 ms, residual +20 ms. Only virtual time changes.

API subprocess used the existing loopback-only test audit guard. Browser requests
were restricted to this localhost server; /measurements was prohibited.
The three POSTs were replay, delay simulation, and sync simulation.
Images are viewport captures, not full-page screenshots; additional controls and
tables continue below the viewport. Source/provenance badges remain visible.

## Explanatory figure

`asymmetry.svg` is an original, editable vector diagram, not an application
screenshot or live measurement. Bar lengths encode ideal one-way delay at the
same scale in all three panels. Network RTT is 80 ms and true server-minus-client
offset is +100 ms; changing forward/reverse delays from 20/60 through 40/40 to
60/20 ms gives estimates +80, +100, and +120 ms. Values follow the four-timestamp
equation derived in the [learning guide](../LEARNING_GUIDE.md).

The SVG includes a descriptive title and text alternative. The same numbers are
available as a table in the guide. All project visuals use the [MIT license](../../LICENSE).
