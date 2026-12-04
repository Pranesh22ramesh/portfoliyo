import { existsSync, mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const url=process.env.PLAYWRIGHT_BASE_URL??'http://127.0.0.1:3000/world';
const dir=process.env.WORLD_QA_DIR??'artifacts/visual-qa';
const prefix=process.argv[2]??'local';
mkdirSync(dir,{recursive:true});
const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe';
const browser=await chromium.launch({executablePath:existsSync(chrome)?chrome:undefined});
const destinations=['Home','Garage','Project Lab','Skill Workshop','University','IT Park','Achievement Museum','Research Center','Post Office','Fun Park'];
for(const mobile of [false,true]){
  const context=await browser.newContext(mobile?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1440,height:900}});
  await context.addInitScript(()=>localStorage.setItem('developer-world-preferences-v1',JSON.stringify({seenIntro:true,light:'day'})));
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
  await page.goto(url);
  await page.getByRole('button',{name:'Exit car'}).waitFor({timeout:25000});
  const release=await page.locator('main').getAttribute('data-release');
  if(process.env.WORLD_EXPECT_RELEASE&&release!==process.env.WORLD_EXPECT_RELEASE)throw new Error(`Expected ${process.env.WORLD_EXPECT_RELEASE}, received ${release}`);
  await page.locator('canvas[data-roadster="gltf"]').waitFor({timeout:15000});
  if(process.env.WORLD_EXPECT_STREET){
    const assets=process.env.WORLD_EXPECT_STREET.split(' ');
    await page.waitForFunction(names=>{
      const installed=document.querySelector('canvas')?.getAttribute('data-street-assets')?.split(' ')??[];
      return names.every(name=>installed.includes(name));
    },assets,{timeout:30000});
  }
  await page.evaluate(()=>window.scrollTo(500,500));
  const overflow=await page.evaluate(()=>scrollX||scrollY||document.documentElement.scrollHeight!==innerHeight||document.documentElement.scrollWidth!==innerWidth);
  if(overflow)throw new Error('The game page scrolls.');
  await page.waitForTimeout(650);
  await page.screenshot({path:dir+'/'+prefix+(mobile?'-mobile':'-street')+'.png'});
  if(!mobile){
    const dialog=page.getByRole('dialog');
    await page.getByRole('button',{name:'Settings',exact:true}).click();
    const cockpit=dialog.getByRole('button',{name:'Cockpit camera'});
    if(await cockpit.count()){
      await cockpit.click();
      await dialog.getByRole('button',{name:'Close panel'}).click();
      await page.waitForTimeout(400);
      await page.screenshot({path:dir+'/'+prefix+'-cockpit.png'});
      await page.getByRole('button',{name:'Settings',exact:true}).click();
      await cockpit.click();
    }
    await dialog.getByRole('button',{name:'Close panel'}).click();
    if(process.env.WORLD_EXPECT_STREET){
      await page.getByRole('button',{name:'Exit car',exact:true}).click();
      await page.getByRole('button',{name:'Enter car',exact:true}).waitFor();
      await page.waitForTimeout(450);
      await page.screenshot({path:dir+'/'+prefix+'-player.png'});
      await page.getByRole('button',{name:'Enter car',exact:true}).click();
      await page.getByRole('button',{name:'Exit car',exact:true}).waitFor();
    }
  }
  const phone=page.getByRole('button',{name:'Field phone',exact:true});
  if(await phone.count()){
    await phone.click();
    const dialog=page.getByRole('dialog');
    await dialog.getByRole('heading',{name:'Field phone'}).waitFor();
    const mission=dialog.getByRole('listitem').filter({hasText:'First build'});
    await mission.getByRole('button',{name:'Set mission GPS'}).waitFor();
    await page.screenshot({path:dir+'/'+prefix+(mobile?'-mobile':'')+'-phone.png'});
    await dialog.getByRole('button',{name:'Close panel'}).click();
  }
  if(!mobile){
    const dialog=page.getByRole('dialog');
    for(const name of destinations){
      await page.getByRole('button',{name:'Open city map'}).click();
      await dialog.getByRole('button',{name,exact:true}).last().click();
      await dialog.getByRole('button',{name:'Fast travel'}).click();
      await page.getByRole('button',{name:'Talk',exact:true}).waitFor();
      if(name==='Fun Park'||name==='University'||name==='Garage'||name==='Research Center'){
        await page.getByRole('button',{name:'Photo mode'}).click();
        await dialog.getByRole('slider').first().fill(name==='Fun Park'?'2.8':'2.4');
        await page.waitForTimeout(450);
        const request=page.waitForEvent('download');
        await dialog.getByRole('button',{name:'Download photo'}).click();
        await (await request).saveAs(dir+'/'+prefix+'-'+name.toLowerCase().replaceAll(' ','-')+'.png');
        if(name==='Garage'&&await dialog.getByRole('slider',{name:'Camera zoom'}).count()){
          await dialog.getByRole('slider',{name:'Camera zoom'}).fill('2.15');
          await page.waitForTimeout(450);
          const closeup=page.waitForEvent('download');
          await dialog.getByRole('button',{name:'Download photo'}).click();
          await (await closeup).saveAs(dir+'/'+prefix+'-roadster-closeup.png');
        }
        await dialog.getByRole('button',{name:'Close panel'}).click();
      }
      await page.getByRole('button',{name:'Talk',exact:true}).click();
      await dialog.getByRole('heading',{name,exact:true}).waitFor();
      const interior=dialog.getByRole('button',{name:'Enter building'});
      if(await interior.count()){
        await interior.click();
        const exit=page.getByRole('button',{name:'Exit building'});
        await exit.waitFor();
        await page.waitForTimeout(500);
        await page.screenshot({path:dir+'/'+prefix+'-'+name.toLowerCase().replaceAll(' ','-')+'-interior.png'});
        await exit.click();
        await page.getByRole('button',{name:'Exit car'}).waitFor();
      }else await dialog.getByRole('button',{name:'Close panel'}).click();
    }
    await page.getByRole('button',{name:'Exit car'}).click();
    await page.getByRole('button',{name:'Enter car'}).waitFor();
    await page.getByRole('button',{name:'Photo mode'}).click();
    await dialog.getByRole('slider').first().fill('4.1');
    await page.waitForTimeout(450);
    const walkingPhoto=page.waitForEvent('download');
    await dialog.getByRole('button',{name:'Download photo'}).click();
    await (await walkingPhoto).saveAs(dir+'/'+prefix+'-walking.png');
    await dialog.getByRole('button',{name:'Close panel'}).click();
    await page.getByRole('button',{name:'Settings'}).click();
    await dialog.getByLabel('Lighting',{exact:true}).selectOption('night');
    await dialog.getByRole('button',{name:'Close panel'}).click();
    await page.waitForTimeout(400);
    await page.screenshot({path:dir+'/'+prefix+'-night.png'});
    const fullscreen=await page.getByRole('button',{name:'Destination directory'}).count();
    const directory=new URL(url);
    directory.hash=fullscreen?'portfolio':'recruiter';
    await page.goto(directory.href);
    await page.getByRole('searchbox').waitFor();
    await page.screenshot({path:dir+'/'+prefix+(fullscreen?'-directory.png':'-recruiter.png')});
  }
  console.log(prefix,mobile?'mobile':'desktop',await page.title(),{release,errors});
  if(errors.length)process.exitCode=1;
  await context.close();
}
await browser.close();
