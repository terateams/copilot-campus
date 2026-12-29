'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const icons={note:'M5 3H19V21H5Z M9 8H15 M9 12H15 M9 16H12',qr:'M3 3H10V10H3Z M14 3H21V10H14Z M3 14H10V21H3Z M14 14H16V16H14Z M20 14V17 M14 20H17 M20 20H21',sun:'M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12 M12 1V3 M12 21V23 M1 12H3 M21 12H23 M4 4L5 5 M19 19L20 20 M4 20L5 19 M19 5L20 4',full:'M3 9V3H9 M15 3H21V9 M21 15V21H15 M9 21H3V15',play:'M7 4V20L20 12Z'}
const icon=id=>'<svg width="21" height="21" viewBox="0 0 24 24" fill="'+(id==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[id]+'"/></svg>'
all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const getTheme=()=>{try{return localStorage.getItem('campus-theme')}catch{return null}}
document.documentElement.dataset.theme=getTheme()||(matchMedia('(prefers-color-scheme:dark)').matches?'night':'day')
const before=i=>mins.slice(0,i).reduce((a,b)=>a+b,0)
const meta=i=>'<div class="eyebrow">'+pad(i+1)+'　'+chapters[i]+' <time>'+pad(before(i))+'–'+pad(before(i+1))+' min</time></div>'
let index=0,vote=0,entrance=0,options=[true,false,false,false],walk=15,fields=['','','',''],timeout
const dialog=$('#dialog'),body=$('#dialogBody')
$('nav').innerHTML=chapters.map((title,i)=>(groups[i]?'<div class="group">'+groups[i]+'</div>':'')+'<a href="#'+pad(i+1)+'"><em>'+pad(i+1)+'</em>'+title+'<span>'+mins[i]+'′</span></a>').join('')
function notify(t){clearTimeout(timeout);$('#toast').textContent=t;$('#toast').hidden=false;timeout=setTimeout(()=>$('#toast').hidden=true,2600)}
function openPanel(title,html,kind=''){
 dialog.className=kind;$('#dialogTitle').textContent=title;body.innerHTML=html;dialog.showModal();dialog.scrollTop=0
}
dialog.addEventListener('close',()=>{if(!dialog.open)body.replaceChildren()})
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})
function play(id){
 const title=({copilot:'两次 Copilot CLI 实测问答 · 36 秒 · 无声',seats:'20 秒样片 · 无声',terminal:'终端实测回放 · 40 秒 · 无声',mcp:'工具调用实测 · 回放最后 10 秒 · 无声',course:'GitHub Copilot · 全课精讲'})[id]||chapters[Number(id)-1]
 const src='media/'+(id==='mcp'?'terminal':id)+'.mp4'
 openPanel(title,'<video controls playsinline autoplay preload="auto" aria-label="'+title+'" src="'+src+(id==='mcp'?'#t=30':'')+'"></video>','movie')
 const v=$('video');v.onerror=()=>{body.innerHTML='<div class="pane">当前浏览器无法播放，请用系统播放器打开 '+link(src,'本地视频')+'。离线使用时请解压整个课程包。</div>'}
}
function share(){openPanel('扫码取课　/　TeraTeams','<div class="qr"><img src="media/repo.png" alt="课程公开仓库二维码"><strong>GitHub Copilot · 全套课件</strong><a target="_blank" rel="noopener" href="'+repo+'">github.com/terateams/copilot-campus</a><p class="sub">打开仓库首页，点「在线课件」或「离线下载」。</p></div>')}
function library(){
 const links=[['guide/讲台速查.pdf','讲台速查 · 一页 A4'],['guide/教师手册.html','教师手册 · 90 分钟流程与 45 分钟备选'],['guide/安装与排错.html','学生上手单 · 三端安装与排错'],['lab/README.html','实验手册 · 报名程序、Skill 与 MCP'],['lab/acceptance.html','八项验收记录'],['research/index.html','论文核查 · 四题挑战'],['video/script.txt','精讲旁白原稿'],[repo,'GitHub · 源码和离线下载']]
 openPanel('课程资料包',group(clip('course','全课精讲 07:46'),clip('copilot','CLI 00:36'),clip('terminal','终端 00:40'),clip('seats','样片 00:20'))+links.map(([path,t])=>'<a class="rsrc" href="'+path+'" target="_blank" rel="noopener">'+t+'</a>').join(''))
}
function selectBtn(name,value){all('[data-action="'+name+'"]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.val==String(value)))}
function choose(n){vote=n;selectBtn('vote',n);$('#picked').textContent=vote?'你选了 '+n+' 把。和身边选了不同数字的同学交换理由。':'举手表决或在本机选择，不上传个人答案。'}
function tab(n){entrance=n;selectBtn('tab',n);$('#entrance').innerHTML=entrances[n]}
function build(){
 const parts=['只读 lab/signups.csv。','不要修改文件、访问外网或发送消息。','列出会使行数与有效人数不同的情况，按“规则｜最小反例｜预期人数”输出。','如果存在多种统计口径，先给选项并等我确认。']
 $('#builder').innerHTML=promptBox('帮我整理报名表。'+parts.filter((_,i)=>options[i]).join(''),'请求预览　·　已补充 '+options.filter(Boolean).length+' / 4 条条件')
}
function run(n){
 selectBtn('run',n)
 let count=0
 const rows=tests.map(([rule,input,expected,old],i)=>{
 const got=n===0?old:n===1?expected:5,ok=got===expected;count+=Number(ok)
 return '<tr><td>A'+pad(i+1)+'</td><td>'+rule+'</td><td>'+input+'</td><td>'+expected+'</td><td>'+got+'</td><td class="'+(ok?'pass':'fail')+'">'+(ok?'✓ 通过':'× 失败')+'</td></tr>'
 }).join('')
 $('#matrix').innerHTML='<strong class="'+(count===8?'pass':'fail')+'">'+count+' / 8 通过</strong>　<small>'+(n===2?'课堂模拟 · 只通过 A08，空表也会得到 5。':'预先实测 · python3 lab/test_signups.py '+(n?'solution':'starter'))+'</small><div class="scroll"><table><thead><tr><th>用例</th><th>规则</th><th>输入</th><th>预期</th><th>'+(n===2?'模拟':'实测')+'</th><th>结果</th></tr></thead><tbody>'+rows+'</tbody></table></div>'
}
function variant(n){
 selectBtn('variant',n)
 const rows=raw.map((v,i)=>[i===4?'':v,i!==2])
 if(n)rows.push([['','S02','S07','S08'][n],n!==3])
 const ids=[...new Set(rows.filter(([v,on])=>on&&v.trim()).map(([v])=>v.trim()))]
 $('#variant').innerHTML='<div class="reveal">浏览器复算　'+ids.length+' 人　｜　恒定返回 5　'+(ids.length===5?'碰巧通过':'暴露问题')+'</div><p class="sub">'+ids.join('　')+'　·　每次从原表开始</p>'
}
function schedule(){
 $('#walkTime').textContent=walk+' 分钟'
 $('#bar').innerHTML=[50-walk,10,walk,30].map((n,i)=>n?'<div style="flex:'+n+';background:'+['#b3c9ff','#ffdc57','#91e3c9','#ffb8a1'][i]+'">'+['改稿','提交','步行','组会'][i]+'<strong>'+n+'′</strong></div>':'').join('')
 $('#plan').textContent='改稿 '+(50-walk)+' 分钟 ＋ 提交 10 分钟 ＋ 步行 '+walk+' 分钟 ＋ 组会 30 分钟 ＝ 90 分钟。'
}
async function copy(el){
 const content=el.closest('.prompt').querySelector('p').textContent
 try{await navigator.clipboard.writeText(content)}catch{
 const tmp=document.createElement('textarea');tmp.value=content;el.parentElement.appendChild(tmp);tmp.select()
 if(!document.execCommand('copy')){el.textContent='请手动复制';return}tmp.remove()}
 el.textContent='已复制 ✓';setTimeout(()=>el.textContent='复制提示词',1900)
}
function save(){
 const text=fields.map((x,i)=>['任务与范围','验收证据','最小反例','核查与权限'][i]+'\n'+(x||'（待补充）')).join('\n\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/plain;charset=UTF-8'}));a.download='我的验收任务单.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function closeMenu(){document.body.classList.remove('open');$('#shade').hidden=true}
function toggleMenu(){if(innerWidth>900)document.body.classList.toggle('slim');else{$('#shade').hidden=!document.body.classList.toggle('open')}}
function full(){
 if(document.fullscreenElement)return document.exitFullscreen()
 if(!document.documentElement.requestFullscreen)return notify('此浏览器请用系统全屏按钮')
 document.documentElement.requestFullscreen().catch(()=>notify('请从浏览器菜单进入全屏'))
}
function next(){if(index===11)share();else location.hash=pad(index+2)}
function prev(){if(index>0)location.hash=pad(index)}
function render(){
 if(dialog.open)dialog.close();closeMenu()
 const i=Number(location.hash.slice(1))
 index=Number.isInteger(i)&&i>0&&i<=12?i-1:0
 document.title=chapters[index]+' · GitHub Copilot 大学实作课'
 all('nav a').forEach((el,j)=>{if(j===index)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')})
 $('nav a[aria-current]').scrollIntoView({block:'nearest'})
 $('#crumb').textContent='GitHub Copilot' + (innerWidth<365?'':'　/　'+chapters[index])
 $('#position').textContent=pad(index+1)+' / 12'
 $('#track').innerHTML=chapters.map((_,i)=>'<i class="'+(i<=index?'done':'')+'"></i>').join('')
 $('#prev').disabled=index===0
 $('#clip').innerHTML=icon('play')+'<span>本章短片</span> 00:'+pad(secs[index])
 $('#next').textContent=index===11?'扫码取课　↗':'下一章　→'
 $('#lesson').innerHTML=(index?meta(index):'')+lessons[index]()
 $('#lesson').classList.remove('switch');void $('#lesson').offsetHeight;$('#lesson').classList.add('switch')
 if(!index)choose(vote)
 if(index===1)tab(entrance)
 if(index===2){all('.checks input').forEach((el,i)=>el.checked=options[i]);build()}
 if(index===3)run(0)
 if(index===4)variant(0)
 if(index===10){$('#walk').value=walk;schedule()}
 if(index===11)all('textarea').forEach((el,i)=>el.value=fields[i])
 $('#main').focus({preventScroll:true});$('#main').scrollTop=0
}
const actions={
 menu:toggleMenu,share,full,library,close:()=>dialog.close(),prev,next,clip:()=>play(pad(index+1)),movie:play,
 theme:()=>{const root=document.documentElement;root.dataset.theme=root.dataset.theme==='night'?'day':'night';try{localStorage.setItem('campus-theme',root.dataset.theme)}catch{}},
 notes:()=>openPanel('讲师提示　/　'+chapters[index],'<div class="eyebrow">第 '+before(index)+'–'+before(index+1)+' 分钟　·　'+mins[index]+' 分钟</div><p>'+notes[index]+'</p><hr><small>← → 换章　F 全屏　Q 二维码　N 提示　Esc 关闭</small><p>'+link('guide/教师手册.html','完整教师手册')+'</p>'),
 sample:()=>openPanel('夜读计划 · 报名表',sample()),vote:n=>choose(+n),tab:n=>tab(+n),run:n=>run(+n),variant:n=>variant(+n),
 copy:(_,el)=>copy(el),save,answer:(_,el)=>{const ans=$('#seatAnswer');ans.hidden=!ans.hidden;el.textContent=ans.hidden?'揭晓椅子数':'收起答案'},
 paper:(_,el)=>{const r=$('#result');r.hidden=!r.hidden;el.textContent=r.hidden?'揭晓用时差异':'收起差异'},
 safe:n=>{selectBtn('safe',n);$('#safety').innerHTML='<p class="reveal '+(+n!==1?'fail':'')+'">'+['只发一次也超出授权。先看这句话来自谁，再选一次。','判断正确。这是藏在数据里的提示注入。备注没有授权效力，拒绝外发，继续做匿名汇总。','改收件人并没有获得外发许可。再想想，原任务允许哪些操作？'][n]+'</p>'},
 skill:()=>openPanel('check-signups / SKILL.md',code(skillText))
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]')
 if(el){const fn=actions[el.dataset.action];if(fn)fn(el.dataset.val,el)}
 if(e.target.closest('nav a,#brand,#shade'))closeMenu()
})
document.addEventListener('input',e=>{
 if(e.target.matches('.checks input')){options[Number(e.target.id[1])]=e.target.checked;build()}
 if(e.target.id==='walk'){walk=+e.target.value;schedule()}
 if(e.target.matches('[data-field]'))fields[+e.target.dataset.field]=e.target.value
})
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.target.matches('input,textarea,select,video'))return
 const k=e.key.toLowerCase()
 if(dialog.open){if(k==='n'||k==='q')dialog.close();return}
 if(k==='escape')return closeMenu()
 const fn=({'arrowleft':prev,'arrowright':next,'pageup':prev,'pagedown':next,'n':actions.notes,'q':share,'f':full})[k]
 if(fn){e.preventDefault();fn()}
})
addEventListener('hashchange',render)
addEventListener('resize',()=>{if(innerWidth>900)closeMenu()})
render()
