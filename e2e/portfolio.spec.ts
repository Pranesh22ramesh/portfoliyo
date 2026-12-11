import { expect, test } from '@playwright/test';

const caseStudies = ['forensiq', 'Certificate_Generator', 'Bouquit-shop-Website', 'rice_shop_amount_notebook', 'api_downtime_anlyzes', 'sign-language-translator'];

test('the full name fits on one line across desktop and phone layouts', async ({ page }) => {
  await page.goto('/');
  const title = page.getByRole('heading', { level: 1, name: 'Pranesh B R' });
  await expect(title).toBeVisible();
  await page.evaluate(() => document.fonts.ready);

  for (const [width, height] of [[1440, 900], [1024, 768], [390, 844], [320, 480], [568, 320]]) {
    await page.setViewportSize({ width, height });
    const layout = await title.evaluate(element => ({
      lines: element.getBoundingClientRect().height / Number.parseFloat(getComputedStyle(element).lineHeight),
      overflow: element.scrollWidth - element.clientWidth,
    }));
    expect(layout.lines).toBeCloseTo(1, 1);
    expect(layout.overflow).toBeLessThanOrEqual(1);
  }
});

test('recruiters can reach the work, résumé and credential evidence', async ({ page, request }) => {
  const errors: string[] = [];
  const gameRequests: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', resource => {
    if (/\/world\/|\.glb(?:\?|$)|\.hdr(?:\?|$)/.test(resource.url())) gameRequests.push(resource.url());
  });

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Pranesh B R');
  await expect(page.getByText('Full stack developer', { exact: true })).toBeVisible();
  await expect(page.getByRole('img', { name: 'Portrait of Pranesh B R' })).toBeVisible();
  await page.locator('.trail-directory summary').click();
  await expect(page.getByRole('navigation', { name: 'Journey checkpoints' }).getByRole('link')).toHaveCount(6);
  await expect(page.getByRole('link', { name: 'Drive the 3D city' })).toHaveAttribute('href', '/world');
  await page.keyboard.press('Escape');
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect(page.getByRole('link', { name: /hosted sign-in|live storefront/ })).toHaveCount(2);
  await expect(page.getByRole('link', { name: 'Open hosted sign-in' })).toHaveAttribute('href', 'https://certificate-generator-three-omega.vercel.app');
  await expect(page.getByRole('link', { name: 'View live storefront' })).toHaveAttribute('href', 'https://karurflowershop.vercel.app/shop');
  await expect(page.getByRole('link', { name: 'GitHub source for Bouquet Shop' })).toHaveAttribute('href', /github\.com\/Pranesh22ramesh\/Bouquit-shop-Website/);
  await expect(page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'Bouquet Shop' }) })).toContainText('PostgreSQL');

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }

  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await nav.getByRole('link', { name: 'Journey', exact: true }).click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(nav.getByRole('link', { name: 'Journey', exact: true })).toHaveAttribute('aria-current', 'location');
  const career = page.getByRole('region', { name: 'Experience & education' });
  await expect(career).toContainText('2023–2028');
  await expect(career).toContainText('7.18/10');
  await expect(career).toBeInViewport({ ratio: .95 });
  await page.getByRole('link', { name: 'Next stop' }).click();
  const internships = page.getByRole('region', { name: 'Internships' });
  await expect(internships).toContainText('Twincord');
  await expect(internships).toBeInViewport({ ratio: .95 });
  await expect(page.getByRole('region', { name: 'Technical skills' })).toContainText('SQL Server');
  await nav.getByRole('link', { name: 'Research', exact: true }).click();
  const observatory = page.locator('[data-world-district="research"]');
  await expect(observatory.locator('img')).toHaveAttribute('src', '/journey/research-observatory.webp');
  await expect(observatory).toHaveAttribute('data-district-visible');
  await page.getByRole('link', { name: 'View the results' }).click();
  await expect(page.getByRole('region', { name: 'Research results' })).toContainText('0.786');
  await page.getByText('Method and limitations', { exact: true }).click();
  await expect(page.getByRole('img', { name: 'Package risk study evaluation flow' })).toBeVisible();

  await expect(page.locator('body')).not.toContainText(/IGBC Domain|AI Knowledge Engineer|Explainable Software Defect Prediction/);
  expect(gameRequests).toEqual([]);

  const theme = page.getByRole('button', { name: 'Light theme' });
  await theme.click();
  await expect(theme).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(theme).toHaveAttribute('aria-pressed', 'true');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('banner').getByRole('link', { name: 'Résumé' }).click();
  expect((await downloadPromise).suggestedFilename()).toBe('resume.pdf');

  await page.locator('.trail-directory summary').click();
  await page.getByRole('navigation', { name: 'Journey checkpoints' }).getByRole('link', { name: 'Credentials' }).click();
  const credentials = page.getByRole('region', { name: 'Credentials', exact: true });
  await credentials.getByLabel('Filter by issuer').selectOption('Cisco Networking Academy');
  await expect(credentials.getByRole('article')).toHaveCount(2);
  await credentials.getByRole('link', { name: /Cyber Threat Management$/ }).click();
  await expect(page.locator('html')).toHaveAttribute('data-folio-theme', 'light');
  await expect(page.getByRole('link', { name: 'Verify credential' })).toHaveAttribute('href', /credly\.com/);
  await page.getByRole('button', { name: 'Fullscreen preview' }).click();
  await expect(page.getByRole('button', { name: 'Exit fullscreen' })).toBeVisible();
  await page.getByRole('button', { name: 'Exit fullscreen' }).click();

  for (const id of caseStudies) {
    const response = await page.goto('/projects/' + id);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { name: 'My contribution' })).toBeVisible();
    await expect(page.getByRole('list', { name: 'Architecture flow' })).toBeVisible();
  }
  expect((await request.get('/projects/explainable-defect-prediction')).status()).toBe(404);
  expect((await request.get('/opengraph-image')).headers()['content-type']).toMatch('image/png');
  expect(errors).toEqual([]);
});

test('keyboard navigation and reduced motion work on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();

  await expect(page.locator('[data-trail]')).not.toHaveAttribute('data-pinned');
  await expect(page.locator('.trail-runner')).toBeHidden();
  await expect(page.getByRole('link', { name: 'Start the journey' })).toBeVisible();
  await expect(page.locator('[data-trail-run-control]')).toBeHidden();
  await expect(page.locator('.folio-scroll-progress')).toHaveCSS('display', 'none');
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('[data-trail]')).toHaveAttribute('data-pinned');
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'smooth');
  await page.getByRole('link', { name: 'View selected work' }).click();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Work', exact: true })).toHaveAttribute('aria-current', 'location');
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('region', { name: 'ForensIQ', exact: true })).toBeInViewport({ ratio: .95 });

  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/#achievements');
  const readingArea = page.locator('#achievements > .trail-stop-scroll');
  await expect(readingArea).toHaveAttribute('tabindex', '0');
  await readingArea.focus();
  await page.keyboard.press('ArrowDown');
  await expect.poll(() => readingArea.evaluate(element => element.scrollTop)).toBeGreaterThan(0);
});

test('scroll moves through the same world in both directions without snapping to a stop', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const stage = page.locator('[data-trail-window]');
  const runner = page.locator('.trail-runner');
  const readingStop = stage.locator('[data-stop-reading]');
  const roadside = stage.locator('[data-world-roadside]');
  const campus = stage.locator('[data-world-district="experience"]');
  await expect(page.locator('[data-trail-count]')).toHaveText('01 / 17');
  await expect(runner).toHaveCount(1);
  await expect(readingStop).toHaveCount(1);
  await expect(runner.locator('.trail-sprite')).toHaveAttribute('src', '/journey/runner-sprite.webp');
  const start = (await runner.boundingBox())!;
  const startRoad = await roadside.getAttribute('style');

  await page.mouse.move(1420, 850);
  await page.mouse.wheel(0, 122);
  await expect(stage).toHaveAttribute('data-direction', 'forward');
  await expect(stage).toHaveAttribute('data-running');
  await expect(runner.locator('.trail-sprite')).toHaveCSS('animation-name', 'trail-stride');
  await expect(stage).not.toHaveAttribute('data-running');
  expect(await page.evaluate(() => window.scrollY)).toBe(122);
  await expect(readingStop).toHaveAttribute('id', 'start');
  expect(await roadside.getAttribute('style')).not.toBe(startRoad);
  const campusAtFirstScroll = (await campus.boundingBox())!.x;

  await page.mouse.wheel(0, 93);
  await expect(stage).toHaveAttribute('data-running');
  await expect(stage).not.toHaveAttribute('data-running');
  expect(await page.evaluate(() => window.scrollY)).toBe(215);
  await expect(readingStop).toHaveCount(0);
  await expect(campus).toHaveAttribute('data-district-visible');

  await page.mouse.wheel(0, 97);
  await expect(stage).toHaveAttribute('data-running');
  await expect(stage).not.toHaveAttribute('data-running');
  expect(await page.evaluate(() => window.scrollY)).toBe(312);
  await expect(readingStop).toHaveAttribute('id', 'experience');
  await expect(page.locator('[data-trail-count]')).toHaveText('02 / 17');
  expect((await campus.boundingBox())!.x).toBeLessThan(campusAtFirstScroll);
  await expect(stage.locator('[data-world-district="start"]')).toHaveAttribute('data-district-visible');
  await expect(stage.locator('[data-route-stop="experience"]')).toHaveAttribute('data-here');
  const forward = (await runner.boundingBox())!;
  expect(forward.x).toBeGreaterThan(start.x);
  expect(forward.y).toBe(start.y);

  await page.mouse.wheel(0, -312);
  await expect(stage).toHaveAttribute('data-direction', 'backward');
  await expect(page.locator('[data-trail-count]')).toHaveText('01 / 17');
  await expect(page.locator('#start')).toBeInViewport({ ratio: .99 });
  await expect(stage).not.toHaveAttribute('data-running');
  expect((await runner.boundingBox())!.x).toBeCloseTo(start.x, 1);
});

test('the runner advances from the first landmark to the finish and can pause or replay', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const stage = page.locator('[data-trail-window]');
  const runner = stage.locator('.trail-runner');
  await expect(page.locator('[data-trail-count]')).toHaveText('01 / 17');
  await expect(stage).not.toHaveAttribute('data-running');
  const start = (await runner.boundingBox())!;

  await page.getByRole('link', { name: 'Run full route' }).click();
  const pause = page.getByRole('button', { name: 'Pause run' });
  await expect(pause).toBeFocused();
  await expect(stage).toHaveAttribute('data-running');
  await expect.poll(async () => (await runner.boundingBox())!.x).toBeGreaterThan(start.x + 20);

  await page.keyboard.press('Space');
  const resume = page.getByRole('button', { name: 'Resume run' });
  await expect(resume).toBeFocused();
  await expect(stage).not.toHaveAttribute('data-running');
  const paused = (await runner.boundingBox())!;
  expect(paused.x).toBeGreaterThan(start.x + 20);
  expect(paused.y).toBe(start.y);

  await resume.click();
  await expect(pause).toBeVisible();
  await expect.poll(async () => (await runner.boundingBox())!.x, { timeout: 24_000 }).toBeGreaterThan(start.x + 435);
  await expect(stage).toHaveAttribute('data-running');
  const replay = page.getByRole('button', { name: 'Run again' });
  await expect(replay).toBeVisible({ timeout: 25_000 });
  await expect(stage).not.toHaveAttribute('data-running');
  await expect(stage.locator('[data-stop-reading]')).toHaveAttribute('id', 'contact');
  await expect(stage.locator('.trail-finish')).toBeVisible();
  const flag = stage.locator('[data-world-waypoint="contact"]');
  await expect(flag).toHaveAttribute('data-waypoint-visible');
  await expect(page.locator('[data-trail-count]')).toHaveText('17 / 17');
  const finish = (await runner.boundingBox())!;
  const finishFlag = (await flag.boundingBox())!;
  expect(finish.x - start.x).toBeGreaterThan(880);
  expect(finish.y).toBe(start.y);
  expect(finishFlag.x - finish.x - finish.width).toBeGreaterThan(0);
  expect(finishFlag.x - finish.x - finish.width).toBeLessThan(finish.width / 2);

  await replay.click();
  await expect(pause).toBeVisible();
  await expect(page.locator('[data-trail-count]')).toHaveText('01 / 17');
  await page.mouse.move(1410, 840);
  await page.mouse.wheel(0, 92);
  await expect(resume).toBeVisible();
});

test('keyboard movement, jumps and collectible tokens respond on the trail', async ({ page }) => {
  await page.setViewportSize({ width: 1360, height: 850 });
  await page.goto('/#experience');
  const stage = page.getByRole('region', { name: 'Portfolio trail' });
  const runner = stage.locator('.trail-runner');
  const sprite = runner.locator('.trail-pixel-clip');
  await expect(stage.locator('#experience')).toHaveAttribute('data-stop-reading');
  await stage.focus();
  const initialX = (await runner.boundingBox())!.x;

  await page.keyboard.down('d');
  await expect.poll(async () => (await runner.boundingBox())!.x).toBeGreaterThan(initialX + 12);
  await page.keyboard.up('d');
  await expect(stage).not.toHaveAttribute('data-running');
  const forwardX = (await runner.boundingBox())!.x;

  await page.keyboard.down('a');
  await expect(stage).toHaveAttribute('data-direction', 'backward');
  await expect.poll(async () => (await runner.boundingBox())!.x).toBeLessThan(forwardX - 8);
  await page.keyboard.up('a');

  const token = stage.locator('[data-trail-token="experience"]');
  await page.evaluate(() => {
    const step = (document.documentElement.scrollHeight - innerHeight) / 16;
    scrollTo({ top: step * 1.32, behavior: 'instant' });
  });
  await expect(token).toHaveAttribute('data-token-visible');
  await expect.poll(async () => {
    const [item, character] = await Promise.all([token.boundingBox(), runner.boundingBox()]);
    return Math.abs(item!.x + item!.width / 2 - character!.x - character!.width / 2);
  }).toBeLessThan(10);
  await expect(stage).not.toHaveAttribute('data-running');
  const ground = (await sprite.boundingBox())!.y;
  await page.keyboard.press('Space');
  await expect(runner).toHaveAttribute('data-jumping');
  await expect.poll(async () => (await sprite.boundingBox())!.y).toBeLessThan(ground - 16);
  await expect(stage.locator('[data-trail-token-count]')).toHaveText('1/5');
  await expect(token).toHaveAttribute('data-token-collected');
  await expect(runner).not.toHaveAttribute('data-jumping');
  expect((await sprite.boundingBox())!.y).toBe(ground);

  await page.getByRole('link', { name: 'Pranesh B R, home' }).click();
  await page.getByRole('link', { name: 'Run full route' }).click();
  await expect(stage.locator('[data-trail-token-count]')).toHaveText('0/5');
  await expect(token).not.toHaveAttribute('data-token-collected');
});

test('the touch run keeps its place through rotation and finishes on a short phone screen', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 568, height: 320 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 1,
  });
  try {
    const page = await context.newPage();
    await page.goto('/');
    const stage = page.locator('[data-trail-window]');
    const controls = page.getByRole('navigation', { name: 'Journey controls' });
    const runner = stage.locator('.trail-runner');
    const count = stage.locator('[data-trail-count]');
    const progress = () => page.locator('.folio-scroll-progress').evaluate(element =>
      new DOMMatrixReadOnly(getComputedStyle(element).transform).a,
    );

    await expect(count).toHaveText('01 / 17');
    await expect(runner).toBeInViewport({ ratio: .99 });
    await expect(page.getByRole('link', { name: 'View selected work' })).toBeInViewport({ ratio: .95 });
    const start = controls.getByRole('button', { name: 'Run full route' });
    await expect(start).toBeInViewport({ ratio: .99 });
    await start.tap();
    await expect(stage).toHaveAttribute('data-trail-playback', 'running');
    await controls.getByRole('button', { name: 'Jump' }).tap();
    await expect(runner).toHaveAttribute('data-jumping');
    await expect(stage).toHaveAttribute('data-trail-playback', 'running');
    await expect.poll(progress, { timeout: 8_000 }).toBeGreaterThan(.075);
    const beforeRotation = await progress();

    await page.setViewportSize({ width: 390, height: 700 });
    await expect(stage).toHaveAttribute('data-trail-playback', 'running');
    await expect.poll(progress).toBeGreaterThan(beforeRotation + .025);
    await controls.getByRole('button', { name: 'Pause run' }).tap();
    await expect(stage).toHaveAttribute('data-trail-playback', 'paused');
    await expect(stage).not.toHaveAttribute('data-running');
    const beforeResize = await progress();

    await page.setViewportSize({ width: 320, height: 480 });
    const resume = controls.getByRole('button', { name: 'Resume run' });
    await expect(resume).toBeInViewport({ ratio: .99 });
    await expect.poll(progress).toBeCloseTo(beforeResize, 2);
    await resume.tap();
    await expect(controls.getByRole('button', { name: 'Run again' })).toBeInViewport({ ratio: .99, timeout: 42_000 });
    await expect(count).toHaveText('17 / 17');
    await expect(stage.locator('#contact[data-stop-reading]')).toHaveCSS('opacity', '1');
    await expect(stage.locator('[data-world-waypoint="contact"]')).toBeInViewport({ ratio: .9 });
    await expect(runner).toBeInViewport({ ratio: .99 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  } finally {
    await context.close();
  }
});

test('time trial pauses, rewards a timed jump and saves a completed run', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 780 });
  await page.clock.install();
  await page.goto('/');
  const stage = page.getByRole('region', { name: 'Portfolio trail' });
  const clock = stage.locator('[data-trial-clock]');
  const hits = stage.locator('[data-trial-hits]');
  const coursePosition = () => page.locator('.folio-scroll-progress').evaluate(element =>
    new DOMMatrixReadOnly(getComputedStyle(element).transform).a * 16,
  );
  const record = () => page.evaluate(() => localStorage.getItem('portfolio-trail-best-v1:challenge'));

  await expect(stage.locator('#start')).toHaveAttribute('data-stop-reading');
  await page.getByRole('button', { name: 'Time trial', exact: true }).click();
  await expect(stage).toHaveAttribute('data-trial-state', 'countdown');
  await expect(stage).toBeFocused();
  await expect(stage.locator('[data-trial-countdown]')).toHaveText('3');
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  await page.clock.runFor(3_200);
  await expect(stage).toHaveAttribute('data-trial-state', 'racing');

  await page.keyboard.press('Escape');
  await expect(stage).toHaveAttribute('data-trial-state', 'paused');
  const timeWhenPaused = await clock.textContent();
  await page.clock.runFor(1_500);
  await expect(clock).toHaveText(timeWhenPaused!);
  await page.keyboard.press('Escape');
  await expect(stage).toHaveAttribute('data-trial-state', 'racing');

  // Approach the first barrier on the actual course, then jump shortly before crossing it.
  let position = await coursePosition();
  for (let attempt = 0; position < 2.26 && attempt < 36; attempt++) {
    await page.clock.runFor(position < 1.95 ? 240 : 50);
    position = await coursePosition();
  }
  expect(position).toBeGreaterThanOrEqual(2.26);
  expect(position).toBeLessThan(2.36);
  await expect(stage.locator('[data-trial-barrier="2.5"]')).toBeVisible();
  await page.keyboard.press('ArrowUp');
  await page.clock.runFor(420);
  await expect(stage.locator('.trail-runner')).toHaveAttribute('data-jumping');
  expect(await coursePosition()).toBeGreaterThan(2.5);
  await expect(hits).toHaveText('0 hits');

  await page.clock.runFor(25_000);
  await expect(stage).toHaveAttribute('data-trial-state', 'results');
  await expect(stage.getByRole('heading', { name: 'Time trial complete' })).toBeVisible();
  await expect(stage.locator('[data-trial-summary]')).toContainText('5 hits');
  await expect(stage.locator('[data-trial-best]')).toHaveText(/^New personal best \d{2}:\d{2}\.\d$/);
  const storedBest = await record();
  expect(Number(storedBest)).toBeGreaterThan(0);
  await page.clock.resume();
  await page.reload();
  expect(await record()).toBe(storedBest);
  await expect(stage).not.toHaveAttribute('data-trial-state');
});

test('a short phone screen keeps the time trial controls and Work navigation available', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 568, height: 320 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 1,
  });
  try {
    const page = await context.newPage();
    await page.clock.install();
    await page.goto('/');
    const stage = page.getByRole('region', { name: 'Portfolio trail' });
    await expect(stage.locator('#start')).toHaveAttribute('data-stop-reading');
    await page.getByRole('button', { name: 'Time trial', exact: true }).tap();
    await expect(stage).toHaveAttribute('data-trial-state', 'countdown');
    const jump = stage.getByRole('button', { name: 'Jump' });
    await expect(jump).toBeInViewport({ ratio: .99 });
    await expect(stage.getByRole('button', { name: 'Exit time trial' })).toBeInViewport({ ratio: .99 });
    await expect(stage.getByRole('button', { name: 'Game sound' })).toHaveAttribute('aria-pressed', 'false');
    await page.clock.runFor(3_200);
    await expect(stage).toHaveAttribute('data-trial-state', 'racing');
    await jump.tap();
    await expect(stage.locator('.trail-runner')).toHaveAttribute('data-jumping');
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Work' }).tap();
    await expect(stage).not.toHaveAttribute('data-trial-state');
    await expect(page).toHaveURL(/#work$/);
    await expect(stage.locator('#work')).toHaveAttribute('data-stop-reading');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(568);
  } finally {
    await context.close();
  }
});

test('the workflow graphic follows keyboard selection and respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/#workflows');
  const explorer = page.getByRole('region', { name: 'Follow the workflow' });
  const certificate = explorer.getByRole('radio', { name: 'Certificate Generator' });
  const forensiq = explorer.getByRole('radio', { name: 'ForensIQ' });
  const bouquet = explorer.getByRole('radio', { name: 'Bouquet Shop' });
  await expect(certificate).toBeChecked();
  await expect(explorer.getByRole('list', { name: 'Certificate Generator workflow' }).getByRole('listitem')).toHaveCount(4);

  await certificate.focus();
  await page.keyboard.press('ArrowRight');
  await expect(forensiq).toBeChecked();
  await expect(forensiq).toBeFocused();
  const evidenceFlow = explorer.getByRole('list', { name: 'ForensIQ workflow' });
  await expect(evidenceFlow).toContainText('Timeline review');
  await expect(evidenceFlow.locator('.workflow-node').first()).toHaveCSS('animation-name', 'settle-workflow-node');
  await expect(explorer.getByRole('link', { name: 'Read the full case study for ForensIQ' })).toHaveAttribute('href', '/projects/forensiq');
  await expect(explorer.getByRole('list', { name: 'Certificate Generator workflow' })).toHaveCount(0);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.keyboard.press('ArrowRight');
  await expect(bouquet).toBeChecked();
  const bouquetFlow = explorer.getByRole('list', { name: 'Bouquet Shop workflow' });
  await expect(bouquetFlow).toContainText('Prisma and PostgreSQL');
  await expect(bouquetFlow.locator('.workflow-node').first()).toHaveCSS('animation-name', 'none');
});

test('core content and case studies work with JavaScript disabled', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('[data-trail]')).not.toHaveAttribute('data-pinned');
    const portrait = page.getByRole('img', { name: 'Portrait of Pranesh B R' });
    await expect(portrait).toBeVisible();
    expect(await portrait.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    const explorer = page.getByRole('region', { name: 'Follow the workflow' });
    await explorer.locator('label').filter({ hasText: 'Bouquet Shop' }).click();
    await expect(explorer.getByRole('radio', { name: 'Bouquet Shop' })).toBeChecked();
    await expect(explorer.getByRole('list', { name: 'Bouquet Shop workflow' })).toBeVisible();
    await page.getByRole('link', { name: 'Case study: ForensIQ' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('ForensIQ');
    await expect(page.getByRole('link', { name: /hosted sign-in|live storefront/ })).toHaveCount(0);
  } finally {
    await context.close();
  }
});
