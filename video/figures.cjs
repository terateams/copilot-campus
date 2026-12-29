// Run in video/ to rebuild the offline SVG plates.
const fs=require('node:fs'),{execFileSync}=require('node:child_process');
require('./src/art.js');
fs.mkdirSync('../figures',{recursive:true});
const cuts=require('./src/timing.json');
const num=n=>String(n).padStart(2,'0');
for(const {id} of cuts){
 const i=Number(id)||id;
 const frames=[10,12].includes(i)?Array.from({length:6},(_,j)=>'data:image/jpeg;base64,'+execFileSync('ffmpeg',['-v','error','-ss',String(j*5+3.65),'-i','public/footage/'+num(i)+'.mp4','-vf','scale=640:360','-q:v','3','-frames:v','1','-f','image2pipe','-vcodec','mjpeg','pipe:1']).toString('base64')):[];
 const xml=globalThis.coursePlate(i,undefined,undefined,frames).replace('width="100%" height="100%"','width="1040" height="428"');
 fs.writeFileSync('../figures/'+num(i)+'.svg',xml);
 if(id==='01A'){
  for(const [slug,y,h] of [['copilot',0,200],['agent',203,225]]){
   const part=globalThis.coursePlate(id,undefined,undefined,[],slug)
    .replace('viewBox="0 0 1040 428"','viewBox="0 '+y+' 1040 '+h+'"')
    .replace('width="100%" height="100%"','width="1040" height="'+h+'"');
   fs.writeFileSync('../figures/'+id+'-'+slug+'.svg',part);
  }
 }
}
fs.writeFileSync('../src/times.js','const chapterIds = '+JSON.stringify(cuts.map(c=>c.id))+';\nconst times = '+JSON.stringify(cuts.map(c=>c.n))+';\n');
