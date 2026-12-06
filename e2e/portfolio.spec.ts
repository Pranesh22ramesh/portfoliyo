import { expect, test } from '@playwright/test';

test('professional portfolio, isolated game assets, and recruiter flows',async({page,request})=>{
  const errors:string[]=[];
  const gameRequests:string[]=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('request',resource=>{if(/\/world\/|\.glb(?:\?|$)|\.hdr(?:\?|$)/.test(resource.url()))gameRequests.push(resource.url());});
  await page.goto('/');
  await expect(page.getByRole('heading',{level:1})).toContainText('Engineer');
  await expect(page.locator('.folio-intro .folio-kicker')).toContainText('PRANESH B R · SOFTWARE ENGINEER');
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect(page.getByRole('link',{name:'Open hosted sign-in'})).toHaveAttribute('href',/certificate-generator-three-omega\.vercel\.app/);
  await expect(page.getByRole('link',{name:'View GitHub repository for Bouquet Shop'})).toHaveAttribute('href',/github\.com\/Pranesh22ramesh\/Bouquit-shop-Website/);
  const orbit=page.locator('.hero-orbit');
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(orbit).toHaveCSS('animation-duration','1e-05s');
  await page.emulateMedia({reducedMotion:'no-preference'});
  await expect(orbit).toHaveCSS('animation-duration','1.5s');
  for(const width of [320,390,768,1024,1440]){
    await page.setViewportSize({width,height:900});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
  }
  const nav=page.getByRole('navigation',{name:'Main navigation'});
  const about=page.getByRole('region',{name:'Learning by building.'});
  await nav.getByRole('link',{name:'Experience',exact:true}).click();
  await expect(about).toContainText('2023–2028');
  await expect(about).toContainText(/7\.18\s*\/\s*10/);
  await expect(about).toContainText('Twincord');
  const skills=page.getByRole('region',{name:'Tools for the whole stack.'});
  await skills.getByRole('button',{name:/Databases/}).click();
  await expect(skills).toContainText('SQL Server');
  await expect(page.getByRole('region',{name:'Risk, put in context.'})).toContainText('0.786');
  await expect(page.locator('body')).not.toContainText(/IGBC Domain|AI Knowledge Engineer|Explainable Software Defect Prediction/);
  await expect(page.getByRole('link',{name:'Explore Developer World'})).toHaveAttribute('href','/world');
  expect(gameRequests).toEqual([]);
  const theme=page.getByRole('button',{name:'Dark theme'});
  await theme.click();
  await expect(theme).toHaveAttribute('aria-pressed','true');
  await page.reload();
  await expect(theme).toHaveAttribute('aria-pressed','true');
  const downloadPromise=page.waitForEvent('download');
  await page.getByRole('banner').getByRole('link',{name:'Resume',exact:true}).click();
  expect((await downloadPromise).suggestedFilename()).toBe('resume.pdf');
  await page.getByLabel('Filter by issuer').selectOption('Cisco Networking Academy');
  const certifications=page.getByRole('region',{name:'Proof of curiosity.'});
  await expect(certifications.getByRole('article')).toHaveCount(2);
  await certifications.getByRole('link',{name:'Cyber Threat Management',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('data-folio-theme','dark');
  await expect(page.getByRole('link',{name:'Verify credential'})).toHaveAttribute('href',/credly\.com/);
  await page.getByRole('button',{name:'Fullscreen preview'}).click();
  await expect(page.getByRole('button',{name:'Exit fullscreen'})).toBeVisible();
  await page.getByRole('button',{name:'Exit fullscreen'}).click();
  for(const id of ['forensiq','Certificate_Generator','Bouquit-shop-Website','rice_shop_amount_notebook','api_downtime_anlyzes','sign-language-translator']){
    const response=await page.goto('/projects/'+id);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading',{name:'My contribution'})).toBeVisible();
    await expect(page.getByRole('list',{name:'Architecture flow'})).toBeVisible();
  }
  expect((await request.get('/projects/explainable-defect-prediction')).status()).toBe(404);
  expect((await request.get('/opengraph-image')).headers()['content-type']).toMatch('image/png');
  expect(errors).toEqual([]);
});

test('sculptures start on posters and share one interactive canvas', async ({ page }) => {
  await page.goto('/');
  const mark = page.getByRole('figure', { name: 'Machined PR monogram' });
  const processor = page.getByRole('figure', { name: 'Processor assembly' });
  await expect(mark.getByRole('img')).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);
  await mark.getByRole('button', { name: 'Explore 3D' }).click();
  await expect(mark).toHaveAttribute('data-viewer-state', 'live');
  await mark.getByRole('button', { name: 'Rotate machined PR monogram' }).click();
  await processor.getByRole('button', { name: 'Explore 3D' }).click();
  await expect(processor).toHaveAttribute('data-viewer-state', 'live');
  await expect(mark).toHaveAttribute('data-viewer-state', 'poster');
  await expect(page.locator('canvas')).toHaveCount(1);
  await processor.getByRole('button', { name: 'Assemble', exact: true }).click();
  await expect(processor.getByRole('button', { name: 'Explode', exact: true })).toBeVisible();
  await processor.getByRole('button', { name: 'Close 3D' }).click();
  await expect(processor.getByRole('img')).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);
});

test('sculpture poster stays visible when WebGL is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value(this: HTMLCanvasElement, context: string, ...args: unknown[]) {
        if (context.startsWith('webgl')) return null;
        return Reflect.apply(getContext, this, [context, ...args]);
      },
    });
  });
  await page.goto('/');
  const mark = page.getByRole('figure', { name: 'Machined PR monogram' });
  await mark.getByRole('button', { name: 'Explore 3D' }).click();
  await expect(mark.getByRole('status')).toContainText('WebGL unavailable');
  await expect(mark.getByRole('img')).toBeVisible();
});
