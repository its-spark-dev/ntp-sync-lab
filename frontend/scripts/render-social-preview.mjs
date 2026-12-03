// Render the editable repository artwork; this does not access any network.
import { chromium } from '@playwright/test';
import { fileURLToPath } from 'node:url';

const source = new URL('../../docs/images/social-preview.svg', import.meta.url);
const output = fileURLToPath(new URL('../../docs/images/social-preview.png', import.meta.url));
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 640 },
    deviceScaleFactor: 1,
  });
  await page.route('**/*', (route) => {
    if (new URL(route.request().url()).protocol !== 'file:') {
      throw new Error('Social preview rendering must stay offline');
    }
    return route.continue();
  });
  await page.goto(source.href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: output, animations: 'disabled' });
  console.log(`Rendered 1280 × 640 social preview: ${output}`);
} finally {
  await browser.close();
}
