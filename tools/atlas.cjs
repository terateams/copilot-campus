// Run from the repository root after installing playwright-core locally.
const {chromium}=require('playwright-core');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:1600,height:900}});
  await page.goto('file://'+path.resolve('guide/atlas.html'));
  // Keep the slides, lectern sheet, instructor notes and video controls in sync.
  const schedule=await page.evaluate(()=>{
   let start=0;
   const slots=lessons.map(({time,demo,cue,stills=[],qa},i)=>{
    const id=chapterIds[i];
    if(!cue||qa.length!==3||stills.some(([s])=>s<0||s*30>=times[i]))throw new Error('Review chapter '+id);
    const end=start+time+demo;
    const slot=pad(start)+'–'+pad(end);
    start=end;
    return [id,slot];
   });
   if(start!==85||lessons.reduce((sum,l)=>sum+l.time,0)!==60)throw new Error('Check 90-minute schedule');
   return slots;
  });
  const fs=require('node:fs');
  const notes=fs.readFileSync('guide/teacher.html','utf8');
  const sheet=fs.readFileSync('guide/lectern.html','utf8');
  for(const [id,slot] of schedule){
   if(!notes.includes('id="chapter-'+id+'">'+slot)||!sheet.includes(slot+'</td><td><span class="num">'+id+'</span>'))throw new Error('Inconsistent timing '+id);
  }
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
