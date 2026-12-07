import { expect, test } from '@playwright/test';

const caseStudies = ['forensiq', 'Certificate_Generator', 'Bouquit-shop-Website', 'rice_shop_amount_notebook', 'api_downtime_anlyzes', 'sign-language-translator'];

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
  await expect(page.getByRole('navigation', { name: 'Journey checkpoints' }).getByRole('link')).toHaveCount(6);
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
  await expect(career).toContainText('Twincord');
  await expect(page.getByRole('region', { name: 'Technical skills' })).toContainText('SQL Server');
  await expect(page.getByRole('region', { name: 'Research', exact: true })).toContainText('0.786');
  await page.getByText('Method and limitations', { exact: true }).click();
  await expect(page.getByRole('img', { name: 'Package risk study evaluation flow' })).toBeVisible();

  await expect(page.locator('body')).not.toContainText(/IGBC Domain|AI Knowledge Engineer|Explainable Software Defect Prediction/);
  await expect(page.getByRole('link', { name: /Developer World/ })).toHaveCount(0);
  expect(gameRequests).toEqual([]);

  const theme = page.getByRole('button', { name: 'Light theme' });
  await theme.click();
  await expect(theme).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(theme).toHaveAttribute('aria-pressed', 'true');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('banner').getByRole('link', { name: 'Résumé' }).click();
  expect((await downloadPromise).suggestedFilename()).toBe('resume.pdf');

  await page.getByLabel('Filter by issuer').selectOption('Cisco Networking Academy');
  const credentials = page.getByRole('region', { name: 'Credentials & recognition' });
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

  await expect(page.locator('.hero-copy')).toHaveCSS('animation-name', 'none');
  await expect(page.locator('.folio-scroll-progress')).toHaveCSS('display', 'none');
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('.hero-copy')).toHaveCSS('animation-name', 'arcade-arrival');
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'smooth');
  const hero = page.locator('.arcade-hero');
  await page.evaluate(() => window.scrollTo({ top: 180, behavior: 'instant' }));
  await expect.poll(() => hero.evaluate(element => Number(getComputedStyle(element).getPropertyValue('--walk-distance')))).toBeGreaterThan(0);
  await page.getByRole('link', { name: 'View selected work' }).click();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Work', exact: true })).toHaveAttribute('aria-current', 'location');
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
