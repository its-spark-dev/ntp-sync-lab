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

## Social preview

`social-preview.svg` is the editable source for `social-preview.png`, an opaque
1280 × 640 share card using the README's palette, type style, and modeled values.
It is original explanatory artwork, not an application screenshot. The example
is visibly labeled SIMULATION: 60/20 ms delays, 80 ms network RTT, true offset
+100 ms, estimate +120 ms, and estimation error +20 ms. No live accuracy is claimed.

Regenerate the PNG after installing frontend development dependencies and Chromium:

```sh
node frontend/scripts/render-social-preview.mjs
```

Rendering stays offline. System fonts can change slightly between operating
systems; the checked PNG is the upload artifact and should be reviewed visually.
GitHub recommends [1280 × 640 PNG/JPG/GIF under 1 MB](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview).
Uploading this file is a separate repository setting: open
[Settings → General](https://github.com/its-spark-dev/ntp-sync-lab/settings),
then **Social preview → Edit → Upload an image…**, and choose `social-preview.png`.
Adding the file to Git alone does not configure the share image. Verify the
repository page's `og:image` after upload; individual sharing services can cache
their previous preview.
