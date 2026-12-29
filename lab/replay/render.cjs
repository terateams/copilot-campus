// Node.js + playwright-core + FFmpeg. 只读取已经核对的终端记录。
const { chromium } = require('playwright-core')
const { spawn } = require('node:child_process')
const { once } = require('node:events')
const { pathToFileURL } = require('node:url')
const path = require('node:path')
const fs = require('node:fs')
const commands = require('./commands.json')
const FPS = 25, duration = 10
const out = path.resolve(process.argv[2] || 'terminal.mp4')
const preview = process.argv[3] === '--preview'

function getFrame(n, t) {
  const rows = [], states=Array(n<2?8:3).fill('')
  let score = null, cursor = false
  for (const [idx, block] of commands[n].entries()){
    const start = idx===0? 0 : (n===2?3550:1980)
    if(t<start)break
    const typed = Math.floor((t-start)/40)
    rows.push([block.cmd.slice(0,typed),true])
    cursor = true
    const enter = start + block.cmd.length*40 + 240
    if(t<enter)break
    cursor=false
    for(const [i,[delay,text]] of block.rows.entries()){
      const hold = n===3?1200:n===2?105:140
      if (t<enter+delay+i*hold)break
      rows.push([text,false])
      if (n<2 && idx===1 && i<8)states[i]=text.startsWith('PASS')?'yes':'no'
      if (n===2 && idx===0 && [3,4,5].includes(i))states[i-3]='yes'
      if (n===3)states[i]='yes'
      if (idx===commands[n].length-1 && i===block.rows.length-1)
        score = n<2?text.split('/')[0]:n===2?text:JSON.parse(text.substring(text.indexOf('{'))).count
    }
  }
  return {n,rows,states,score,cursor}
}
async function main(){
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || undefined})
  let enc
  try{
    const page=await browser.newPage({viewport:{width:1920,height:1080}})
    await page.goto(pathToFileURL(path.join(__dirname,'screen.html')).href)
    await page.evaluate(()=>document.fonts.ready)
    if(!preview)enc=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-vcodec','png','-framerate',String(FPS),'-i','-','-an','-c:v','libx264','-preset','veryfast','-crf','14','-threads','6','-pix_fmt','yuv420p','-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']})
    if(enc)enc.stdin.on('error',()=>{})
    for(let n=0;n<commands.length;n++){
      let last, png
      for(let f=0;f<duration*FPS;f++){
        if(preview&&f!==FPS*8)continue
        const state=getFrame(n,1000*f/FPS)
        if(f>=8*FPS&&state.score==null)throw Error('结果未出现，请检查命令耗时')
        const key=JSON.stringify(state)
        if(key!==last){
          await page.evaluate(s=>paint(s),state)
          png=await page.screenshot({type:'png'})
          if(preview)fs.writeFileSync(out+'.'+n+'.png',png)
          last=key
        }
        if(enc && !enc.stdin.write(png))await once(enc.stdin,'drain')
      }
      console.log('完成第 '+(n+1)+' 幕')
    }
    if(enc){
      enc.stdin.end()
      if((await once(enc,'close'))[0]!==0)throw Error('ffmpeg 编码失败')
    }
  }finally{
    if(enc&&enc.exitCode===null)enc.kill()
    await browser.close()
  }
}
main().catch(error=>{console.error(error);process.exitCode=1})
