const q=s=>document.querySelector(s);
const icons={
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
const repo='https://github.com/terateams/copilot-campus';
document.querySelectorAll('[data-icon]').forEach(v=>v.outerHTML=icon(v.dataset.icon));
q('#total').textContent=duration(times.reduce((s,n)=>s+n));
q('#topics').innerHTML=lessons.map(({group,label},i)=>(i===0||group!==lessons[i-1].group?'<h2>'+groups[group]+'</h2>':'')+'<a href="#'+pad(i+1)+'"><b>'+pad(i+1)+'</b>'+label+'</a>').join('');
function closeMenu(){document.body.classList.remove('open');q('#shade').hidden=true}
function draw(){
 closeMenu();if(box.open)box.close();
 current=Math.min(11,Math.max(0,(parseInt(location.hash.slice(1),10)||1)-1));
 const no=pad(current+1), l=lessons[current];
 document.title=no+' '+l.title+' · GitHub Copilot';
 q('#crumb').innerHTML='<span>课程文档</span><em>/</em>'+groups[l.group]+'<em>/</em><b>'+no+'</b>';
 q('#page').innerHTML='<div class="head"><div><h1>'+l.title+'</h1><p>'+l.lead+'</p></div><button data-cmd="clip" class="primary">'+icon('play')+(current===11?'4K 短片':'本节短片')+'<span>'+duration(times[current])+'</span></button></div>'+
 '<figure><button class="diagram" title="放大信息图" data-cmd="diagram"><img class="art" src="figures/'+no+'.svg?v=3" alt="'+l.figure+'"></button><figcaption><span>图 '+no+'</span>'+l.figure+'<button data-cmd="diagram">'+icon('zoom')+' 放大</button></figcaption></figure>'+
 '<section class="check"><h2>核心问题</h2><dl>'+l.qa.map(([x,y],k)=>'<div><dt><b>'+pad(k+1)+'</b>'+x+'</dt><dd>'+y+'</dd></div>').join('')+'</dl></section>'+
 '<div class="refs"><button data-cmd="task">'+icon('prompt')+'可以这样问</button>'+l.links.map(a).join('')+'</div>';
 q('#prev').disabled=current===0;q('#next').disabled=current===11;
 document.querySelectorAll('#topics a').forEach((v,i)=>i===current?v.setAttribute('aria-current','page'):v.removeAttribute('aria-current'));
 const on=q('#topics a[aria-current]');
 if(on.offsetTop+on.clientHeight>q('#topics').scrollTop+q('#topics').clientHeight||on.offsetTop<q('#topics').scrollTop)on.scrollIntoView({block:'nearest'});
 q('#track').innerHTML='<span>'+no+' / 12</span>'+lessons.map((s,i)=>'<a class="'+(i<=current?'read':'')+'" href="#'+pad(i+1)+'" title="'+s.title+'" aria-label="'+s.title+'"></a>').join('');
 window.scrollTo(0,0);
}
function popup(title,detail,kind=''){
 box.className=kind;
 q('#boxTitle').textContent=title;
 q('#detail').innerHTML=detail;
 if(!box.open)box.showModal();
}
const switchPage=n=>{if(n>=0&&n<12)location.hash=pad(n+1)};
function cmd(action){
 const l=lessons[current],no=pad(current+1);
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
  if(navigator.clipboard)navigator.clipboard.writeText(l.task).then(()=>btn.textContent='已复制').catch(fallback);else fallback();return
 }
 if(action==='diagram'){
  popup('图 '+no+'　'+l.figure,'<div class="large"><img src="figures/'+no+'.svg?v=3" alt="'+l.figure+'"></div><div class="links"><a download href="figures/'+no+'.svg">下载 SVG 信息图</a></div>','wide');return;
 }
 if(['clip','course','hd'].includes(action)){
  const all=action!=='clip',start=action==='hd'?11:0;
  const filename='media/'+(all?'course':no)+'.mp4';
  const src=filename+(location.protocol.startsWith('http')?'?v=3':'');
  const marks=lessons.map((_,i)=>times.slice(0,i).reduce((a,b)=>a+b,0)/30);
  const picker='<select id="scene" aria-label="选择回放章节">'+lessons.map((s,i)=>'<option value="'+i+'">'+pad(i+1)+'　'+s.label+'</option>').join('')+'</select>';
  const extra=all?picker+'<a download href="media/course.srt">字幕 SRT</a>':(current===11?'<button data-cmd="hd">改播 1080p</button>':'');
  if(q('video'))q('video').pause();
  popup(all?'GitHub Copilot · 全课回放':no+'　'+l.title,'<video playsinline controls preload="auto" src="'+src+'"></video><div class="links">'+extra+'<a download href="'+src+'">下载 '+(current===11&&!all?'4K':'1080p')+(all?' 合辑':' 视频')+'</a><a target="_blank" href="video/README.html">制作说明</a></div>','wide film');
  const video=q('video'),select=q('#scene');
  if(all){
   select.value=String(start);
   select.onchange=()=>{video.currentTime=marks[select.selectedIndex];video.play().catch(()=>{})};
   video.ontimeupdate=()=>{if(document.activeElement!==select&&!video.seeking)select.selectedIndex=marks.filter(t=>t<=video.currentTime+.02).length-1};
   if(start)video.addEventListener('loadedmetadata',()=>video.currentTime=marks[start],{once:true});
  }
  video.play().catch(()=>{});return
 }
 if(action==='note')popup(no+'　讲稿 · '+l.time+' 分钟','<p>'+l.note+'</p><div class="links">'+a(['完整教师手册','guide/teacher.html'])+a(['讲台速查 PDF','guide/lectern.pdf'])+a(['图解 PDF','guide/atlas.pdf'])+'</div>');
 if(action==='task')popup('可以这样问　/　'+l.label,'<p id="taskText">'+l.task+'</p><div class="links"><button id="copy" data-cmd="copy" class="primary">复制这句话</button>'+l.links.map(a).join('')+'</div>');
 if(action==='qr')popup('获取课程项目','<div class="qr"><img width="254" height="254" src="media/repo.png" alt="GitHub 仓库二维码"><a href="'+repo+'" target="_blank">github.com/terateams/copilot-campus</a><p>在线阅读，或下载 ZIP 解压后打开 index.html。</p><div class="links">'+a(['图解 PDF','guide/atlas.pdf'])+a(['在线课件','https://terateams.github.io/copilot-campus/'])+a(['下载 ZIP',repo+'/archive/refs/heads/main.zip'])+'</div></div>');
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-cmd]');
 if(b)cmd(b.dataset.cmd);
 if(e.target.closest('nav a,.brand')||e.target===q('#shade'))closeMenu();
 if(e.target===box){const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()}
});
box.addEventListener('close',()=>{if(box.open)return;const v=box.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}q('#detail').innerHTML=''});
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||box.open)return;
 if(e.key==='Escape'){closeMenu();document.body.classList.remove('focus');return}
 const act={ArrowLeft:'prev',ArrowRight:'next',PageDown:'next',PageUp:'prev',n:'note',q:'qr',f:'full'}[e.key]||({F:'full',N:'note',Q:'qr'})[e.key];
 if(act){e.preventDefault();cmd(act)}
});
window.addEventListener('hashchange',draw);draw();
