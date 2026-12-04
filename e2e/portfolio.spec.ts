import { expect, test } from '@playwright/test';

test('professional portfolio, isolated game assets, and recruiter flows',async({page,request})=>{
  const errors:string[]=[];
  const gameRequests:string[]=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('request',resource=>{if(/\/world\/|\.glb(?:\?|$)|\.hdr(?:\?|$)/.test(resource.url()))gameRequests.push(resource.url());});
  await page.goto('/');
  await expect(page.getByRole('heading',{level:1})).toContainText('Pranesh');
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect(page.getByRole('link',{name:'Open hosted sign-in'})).toHaveAttribute('href',/certificate-generator-three-omega\.vercel\.app/);
  await expect(page.getByRole('link',{name:'View GitHub repository for Bouquet Shop'})).toHaveAttribute('href',/github\.com\/Pranesh22ramesh\/Bouquit-shop-Website/);
  const headline=page.getByRole('heading',{level:1});
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(headline).toHaveCSS('animation-name','none');
  await page.emulateMedia({reducedMotion:'no-preference'});
  await expect(headline).toHaveCSS('animation-name','folio-arrive');
  for(const width of [320,390,768,1440]){
    await page.setViewportSize({width,height:900});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
  }
  const nav=page.getByRole('navigation',{name:'Main navigation'});
  const about=page.getByRole('region',{name:'Experience.'});
  await nav.getByRole('link',{name:'Experience',exact:true}).click();
  await expect(about).toContainText('2023–2028');
  await expect(about).toContainText('7.18/10');
  await expect(about).toContainText('Twincord');
  await expect(page.getByRole('region',{name:'Technical skills.'})).toContainText('SQL Server');
  await expect(page.getByRole('region',{name:'Research.'})).toContainText('0.786');
  await expect(page.locator('body')).not.toContainText(/IGBC Domain|AI Knowledge Engineer|Explainable Software Defect Prediction/);
  await expect(page.getByRole('link',{name:'Explore Developer World'})).toHaveAttribute('href','/world');
  expect(gameRequests).toEqual([]);
  const theme=page.getByRole('button',{name:'Dark theme'});
  await theme.click();
  await expect(theme).toHaveAttribute('aria-pressed','true');
  await page.reload();
  await expect(theme).toHaveAttribute('aria-pressed','true');
  const downloadPromise=page.waitForEvent('download');
  await page.getByRole('link',{name:'Resume',exact:true}).click();
  expect((await downloadPromise).suggestedFilename()).toBe('resume.pdf');
  await page.getByLabel('Filter by issuer').selectOption('Cisco Networking Academy');
  const certifications=page.getByRole('region',{name:'Certifications.'});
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
