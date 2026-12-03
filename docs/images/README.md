# README screenshots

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
