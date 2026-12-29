// Run from the repository root after installing playwright-core locally.
const {chromium}=require('playwright-core');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:1600,height:900}});
  await page.goto('file://'+path.resolve('guide/atlas.html'));
  await page.emulateMedia({media:'print'});
  await page.evaluate(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images,i=>i.decode()))});
  const issues=await page.evaluate(()=>[...document.querySelectorAll('section')].map((s,i)=>({
   i:i+1,overflow:s.scrollHeight-s.clientHeight,end:s.querySelector('footer').getBoundingClientRect().bottom-s.getBoundingClientRect().top,
   space:s.querySelector('aside').getBoundingClientRect().top-s.querySelector('dl:last-child').getBoundingClientRect().bottom
  })).filter(m=>m.overflow>0||m.end>875||m.space<10));
  if(issues.length||await page.locator('section').count()!==15)throw new Error('Check page layout '+JSON.stringify(issues));
  await page.pdf({path:'guide/atlas.pdf',printBackground:true,preferCSSPageSize:true,tagged:true});
 }finally{await browser.close()}
})()
