const q=s=>document.querySelector(s);
const icons={
 glossary:'M4 4h15a1 1 0 0 1 1 1v15H6a2 2 0 0 1-2-2zM4 18a2 2 0 0 1 2-2h14M9 4v7l2.5-2 2.5 2V4',
 left:'M14 5l-7 7 7 7',right:'M9 5l7 7-7 7',
 full:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
 notes:'M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h3',book:'M12 6Q8 3 2 5v15q6-2 10 0 4-2 10 0V5q-6-2-10 1v14',
 qr:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM21 14v3m-7 4h3m3 0h1',
 git:'M8 21v-3c-4 1-4-2-6-2m14 5v-4a3 3 0 0 0-.8-2.1C18 14.6 21 13.5 21 8.6a5.1 5.1 0 0 0-1.4-3.4A5 5 0 0 0 19.5 2c-1.3-.2-3.5 1-4.2 1.5a13 13 0 0 0-6.6 0A8 8 0 0 0 4.5 2a5 5 0 0 0-.1 3.2A5.1 5.1 0 0 0 3 8.6c0 4.9 3 6 5.8 6.3A3 3 0 0 0 8 17v4',
 folder:'M2 5h7l2 3h11v12H2z',menu:'M3 6h18M3 12h18M3 18h18',movie:'M3 4h18v16H3zM10 9l5 3-5 3z',
 close:'M6 6l12 12M6 18 18 6',play:'M6 4l13 8-13 8z',out:'M6 18 18 6M7 6h11v11',zoom:'M16 16l5 5M7 10h6m-3-3v6M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0Z',prompt:'M4 6l6 6-6 6m8 0h8',clock:'M12 7v5l3 2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Z'
};
const icon=n=>'<svg viewBox="0 0 24 24" width="18" height="18" fill="'+(n==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+icons[n]+'"/></svg>';
const pad=n=>String(n).padStart(2,'0');
const duration=n=>Math.floor(Math.round(n/30)/60)+':'+pad(Math.round(n/30)%60);
const a=([name,path])=>'<a href="'+path+'" target="_blank" rel="noopener">'+name+icon('out')+'</a>';
const box=q('#box');
let current=0;
const fileLink=(path,label)=>location.protocol==='file:'
 ?'<a target="_blank" rel="noopener" href="'+path+'">打开本地 '+label+icon('out')+'</a>'
 :'<a download href="'+path+'">下载 '+label+'</a>';
const repo='https://github.com/terateams/copilot-campus';
document.querySelectorAll('[data-icon]').forEach(v=>v.outerHTML=icon(v.dataset.icon));
q('#total').textContent=duration(times.reduce((s,n)=>s+n));
q('#topics').innerHTML=lessons.map(({group,label},i)=>(i===0||group!==lessons[i-1].group?'<h2>'+groups[group]+'</h2>':'')+'<a href="#'+chapterIds[i]+'"><b>'+chapterIds[i]+'</b>'+label+'</a>').join('');
function closeMenu(){document.body.classList.remove('open');q('#shade').hidden=true}
function draw(){
 q('.lexicon[open]')?.close();
 closeMenu();if(box.open)box.close();
 const key=location.hash.slice(1).toUpperCase();
 current=Math.max(0,chapterIds.indexOf(({INTRO:'01A',AGENTS:'05B',PLAN:'05A'})[key]||key.padStart(2,'0')));
 const no=chapterIds[current], l=lessons[current];
 document.title=no+' '+l.title+' · GitHub Copilot';
 q('#crumb').innerHTML='<span>课程文档</span><em>/</em>'+groups[l.group]+'<em>/</em><b>'+no+'</b>';
 q('#page').innerHTML='<div class="head"><div><h1>'+l.title+'</h1><p>'+l.lead+'</p></div><button data-cmd="clip" class="primary" title="播放本节短片 (V)">'+icon('play')+(no==='12'?'4K 短片':'本节短片')+'<span>'+duration(times[current])+'</span></button></div>'+
 '<figure><button class="diagram" title="放大信息图" data-cmd="diagram"><img class="art" src="figures/'+no+'.svg?v=8" alt="'+l.figure+'"></button><figcaption><span>图 '+no+'</span>'+'<span class="caption-text">'+l.figure+'</span><button data-cmd="diagram">'+icon('zoom')+' 放大</button></figcaption></figure>'+
 '<section class="check"><h2>核心问题</h2><dl>'+l.qa.map(([x,y],k)=>'<div><dt><b>'+pad(k+1)+'</b><span>'+x+'</span></dt><dd>'+y+'</dd></div>').join('')+'</dl></section>'+
 '<div class="refs"><button data-cmd="task">'+icon('prompt')+'可以这样问</button>'+l.links.map(a).join('')+'</div>';
 if(l.diagrams){
  const pair=document.createElement('div');
  pair.className='diagram-pair';
  pair.innerHTML=l.diagrams.map(([key,title],idx)=>'<button class="diagram" data-cmd="diagram" data-part="'+idx+'" title="放大 · '+title+'"><img class="art" alt="'+title+'" src="figures/'+no+'-'+key+'.svg?v=8"></button>').join('');
  q('#page .diagram').replaceWith(pair);
 }
 if(no==='05A')q('#page a[href="cases/planning/sample.mp4"]').dataset.cmd='sample';
 if(no==='05B')mountCompare(q('#page'));
 courseTerms.mark(q('#page'));
 q('#prev').disabled=current===0;
 const last=current===lessons.length-1;
 q('#next').dataset.cmd=last?'qr':'next';
 q('#next').innerHTML=last?'分享课件'+icon('qr'):'下一节'+icon('right');
 document.querySelectorAll('#topics a').forEach((v,i)=>i===current?v.setAttribute('aria-current','page'):v.removeAttribute('aria-current'));
 const on=q('#topics a[aria-current]');
 if(on.offsetTop+on.clientHeight>q('#topics').scrollTop+q('#topics').clientHeight||on.offsetTop<q('#topics').scrollTop)on.scrollIntoView({block:'nearest'});
 q('#track').innerHTML='<span>'+pad(current+1)+' / '+lessons.length+'</span>'+lessons.map((s,i)=>'<a class="'+(i<=current?'read':'')+'" href="#'+chapterIds[i]+'" title="'+s.title+'" aria-label="'+s.title+'"></a>').join('');
 window.scrollTo(0,0);
}
function popup(title,detail,kind=''){
 box.className=kind;
 q('#boxTitle').textContent=title;
 q('#detail').innerHTML=detail;
 if(!kind&&q('#detail>p')&&!q('#taskText'))courseTerms.mark(q('#detail>p'));
 if(!box.open)box.showModal();
 box.scrollTop=0;
}
const switchPage=n=>{if(n>=0&&n<lessons.length)location.hash=chapterIds[n]};
function cmd(action,part){
 const l=lessons[current],no=chapterIds[current];
 if(action==='prev'||action==='next')return switchPage(current+(action==='prev'?-1:1));
 if(action==='close')return box.close();
 if(action==='menu'){document.body.classList.add('open');q('#shade').hidden=false;return}
 if(action==='full'){
  if(document.fullscreenElement)document.exitFullscreen();
  else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>document.body.classList.toggle('focus'));
  else document.body.classList.toggle('focus');return
 }
 if(action==='copy'){
  const btn=q('#copy');
  const fallback=()=>{const r=document.createRange();r.selectNodeContents(q('#taskText'));const s=window.getSelection();s.removeAllRanges();s.addRange(r);btn.textContent=document.execCommand('copy')?'已复制':'已选中，请复制'};
  if(navigator.clipboard)navigator.clipboard.writeText(q('#taskText').textContent).then(()=>btn.textContent='已复制').catch(fallback);else fallback();return
 }
 if(action==='diagram'){
  const [suffix,title]=l.diagrams?.[part]||['',l.figure];
  const name='figures/'+no+(suffix?'-'+suffix:'')+'.svg';
  popup('图 '+no+'　'+title,'<div class="large"><img src="'+name+'?v=8" alt="'+title+'"></div><div class="links">'+fileLink(name,'SVG 信息图')+'</div>','wide');return;
 }
 if(action==='sample'){
  popup('青釉瓶 · 第 3 镜　10–15 秒','<video controls playsinline loop muted src="cases/planning/sample.mp4"></video><div class="links"><span>循环播放 · 打开声音可听原解说</span>'+a(['看 30 秒成片','media/10.mp4'])+'</div>','wide film');
  q('video').play().catch(()=>{});return;
 }
 if(action==='freeze'){
  const v=q('#detail video');
  v.pause();
  v.controls=false;
  v.currentTime=Number(part);
  q('[data-cmd=resume]').hidden=false;
  for(const btn of box.querySelectorAll('[data-cmd=freeze]'))btn.setAttribute('aria-pressed',String(btn.dataset.part===part));
  return;
 }
 if(action==='resume'){
  const v=q('#detail video');
  v.controls=true;
  v.focus({preventScroll:true});
  v.play().catch(()=>{});
  return;
 }
 if(['clip','course','hd'].includes(action)){
  closeMenu();
  const all=action!=='clip',start=action==='hd'?chapterIds.indexOf('12'):0;
  const filename='media/'+(all?'course':no)+'.mp4';
  const src=filename+(location.protocol.startsWith('http')?'?v=8':'');
  const marks=lessons.map((_,i)=>times.slice(0,i).reduce((a,b)=>a+b,0)/30);
  const picker='<select id="scene" aria-label="选择回放章节">'+lessons.map((s,i)=>'<option value="'+i+'">'+chapterIds[i]+'　'+s.label+'</option>').join('')+'</select>';
  const stops=(l.stills||[]).map(([sec,label])=>'<button data-cmd="freeze" aria-pressed="false" data-part="'+sec+'" title="定格到第 '+sec+' 秒">'+sec+' 秒 · '+label+'</button>').join('');
  const extra=all?picker+fileLink('media/course.srt','字幕 SRT'):stops+(no==='12'?'<button data-cmd="hd">改播 1080p</button>':'');
  if(q('video'))q('video').pause();
  popup(all?'GitHub Copilot · 短片合集':no+'　'+l.title,'<video playsinline controls preload="auto" src="'+src+'"></video><div class="links">'+extra+fileLink(src,(no==='12'&&!all?'4K':'1080p')+(all?' 合辑':' 视频'))+'<a target="_blank" href="video/README.html">制作说明</a></div>','wide film');
  const video=q('video'),select=q('#scene');
  if(!all&&stops){
   const resume=document.createElement('button');
   resume.dataset.cmd='resume';resume.hidden=true;resume.innerHTML=icon('play')+'继续播放';
   Array.from(box.querySelectorAll('[data-cmd=freeze]')).at(-1).after(resume);
   video.addEventListener('play',()=>{
    video.controls=true;resume.hidden=true;
    for(const btn of box.querySelectorAll('[data-cmd=freeze]'))btn.setAttribute('aria-pressed','false');
   });
   video.addEventListener('click',()=>{if(!video.controls)cmd('resume')});
  }
  if(all){
   select.value=String(start);
   select.onchange=()=>{video.currentTime=marks[select.selectedIndex];video.play().catch(()=>{})};
   video.ontimeupdate=()=>{if(!video.seeking)select.selectedIndex=marks.filter(t=>t<=video.currentTime+.02).length-1};
   if(start)video.addEventListener('loadedmetadata',()=>video.currentTime=marks[start],{once:true});
  }
  video.focus({preventScroll:true});video.play().catch(()=>{});return
 }
 if(action==='note'){
  const start=lessons.slice(0,current).reduce((s,v)=>s+v.time+v.demo,0);
  const timing=pad(start)+'–'+pad(start+l.time+l.demo)+' 分钟';
  const allocation='讲解 '+l.time+' 分钟'+(l.demo?'　可选演示 '+l.demo+' 分钟':'');
  popup(no+'　讲稿 · '+timing,'<div class="cue"><b>'+allocation+'</b><div>'+l.cue+'</div></div><p>'+l.note+'</p><div class="links">'+a(['教师手册 · 本节','guide/teacher.html#chapter-'+no])+a(['讲台速查 PDF','guide/lectern.pdf'])+a(['图解 PDF','guide/atlas.pdf#page='+(current+1)])+'</div>');
 }
 if(action==='task'){
  const sample=no==='02';
  popup('可以这样问　/　'+l.label,'<p id="taskText"></p><div class="links"><button id="copy" data-cmd="copy" class="primary">'+(sample?'复制问题和清单':'复制这句话')+'</button>'+l.links.map(a).join('')+'</div>');
  const text=q('#taskText');
  text.textContent=l.task;
  if(sample){
   const rows=[['编号','类型','天数','占用空间'],...sampleInventory.map(r=>[r.id,r.type,r.days+' 天',r.gb+' GB'])];
   text.append('\n');
   for(const cells of rows){
    const row=document.createElement('span');row.className='sample-row';
    cells.forEach((value,i)=>{
     const cell=document.createElement('span');cell.textContent=value;
     if(i)row.append('\t');
     row.append(cell);
    });
    text.append('\n',row);
   }
  }
 }
 if(action==='qr'){
  const code=part==='repo',url=code?repo:'https://terateams.github.io/copilot-campus/';
  const alt=code?'GitHub 仓库':'在线课件';
  const tabs=['在线课件','GitHub 仓库'].map((name,i)=>'<button data-cmd="qr" data-part="'+(i?'repo':'course')+'" aria-pressed="'+(Boolean(i)===code)+'">'+name+'</button>').join('');
  popup('分享课件','<div class="qr"><div class="qr-tabs" role="group" aria-label="选择二维码">'+tabs+'</div><img src="media/'+(code?'repo':'course')+'.png" alt="'+alt+'二维码"><a href="'+url+'" target="_blank" rel="noopener">'+url.replace('https://','')+'</a><p>'+(code?'扫码查看项目源码、案例和视频素材。':'扫码直接打开课件，手机上也能看短片和术语图解。')+'</p><div class="links">'+a(['图解 PDF','guide/atlas.pdf'])+a(['下载离线 ZIP',repo+'/archive/refs/heads/main.zip'])+'</div></div>');
  if(part)q('.qr-tabs [aria-pressed=true]').focus({preventScroll:true});
 }

}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-cmd]');
 if(b){e.preventDefault();cmd(b.dataset.cmd,b.dataset.part)}
 if(e.target.closest('nav a,.brand')||e.target===q('#shade'))closeMenu();
 if(e.target===box){const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()}
});
box.addEventListener('close',()=>{if(box.open)return;const v=box.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}q('#detail').innerHTML=''});
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
 if(document.querySelector('dialog[open]')){
  if(e.code==='Space'&&box.open&&!q('.lexicon[open]')&&q('video')&&!q('video').controls){
   e.preventDefault();cmd('resume');
  }
  return;
 }
 if(e.key.toLowerCase()==="g"){e.preventDefault();courseTerms.index();return}
 if(e.key==='Escape'){closeMenu();document.body.classList.remove('focus');return}
 const act={ArrowLeft:'prev',ArrowRight:'next',PageDown:'next',PageUp:'prev',n:'note',q:'qr',f:'full',v:'clip'}[e.key]||({F:'full',N:'note',Q:'qr',V:'clip'})[e.key];
 if(act){e.preventDefault();cmd(act)}
});
window.addEventListener('hashchange',draw);draw();
