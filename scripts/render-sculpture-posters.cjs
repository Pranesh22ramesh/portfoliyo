const { chromium } = require('@playwright/test');
const sharp = require('sharp');

async function main() {
  const base = process.argv[2] || 'http://localhost:3000/';
  const browser = await chromium.launch({
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });
  try {
    for (const [kind, height] of [['mark', 550], ['processor', 465]]) {
      const page = await browser.newPage({
        viewport: { width: 1440, height: 1000 },
        deviceScaleFactor: 1.5,
        reducedMotion: 'reduce',
      });
      // Export at studio resolution even on the headless software renderer.
      await page.addInitScript(() => {
        const getExtension = WebGL2RenderingContext.prototype.getExtension;
        WebGL2RenderingContext.prototype.getExtension = function (name) {
          return name === 'WEBGL_debug_renderer_info' ? null : getExtension.call(this, name);
        };
      });
      await page.goto(base);
      const figure = page.locator(`.sculpture-${kind}`);
      await figure.getByRole('button', { name: 'Explore 3D' }).click();
      await page.locator(`.sculpture-${kind}[data-viewer-state="live"]`).waitFor();
      await page.addStyleTag({ content: `
        html,body,.folio,.folio-dark,.hero-machine,.sculpture-processor {background:transparent!important}
        body * {visibility:hidden!important}
        .sculpture-canvas {visibility:visible!important}
        .sculpture-stage {width:660px;height:${height}px;max-width:none}
        .hero-machine,.sculpture-processor {width:660px;max-width:none}
      ` });
      await page.waitForFunction(() => {
        const canvas = document.querySelector('canvas');
        return canvas && Math.abs(canvas.width - 660 * 1.4) < 2;
      });
      const shot = await figure.locator('canvas').screenshot({ omitBackground: true });
      await sharp(shot).resize(920).webp({ quality: 88, alphaQuality: 94 })
        .toFile(`public/images/sculpture-${kind}.webp`);
      await page.close();
    }
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
