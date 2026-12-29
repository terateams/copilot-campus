// Shared offline glossary. Text nodes only, so links, code, and copyable prompts stay intact.
(() => {
 const data = window.campusTerms;
 const byId = new Map(data.map(item => [item.id,item]));
 const sorted = data.flatMap(t=>t.aliases.map(a=>[a,t.id])).sort(([a],[b])=>b.length-a.length);
 const escape = value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const escRE = s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const pattern = new RegExp(sorted.map(([s])=> (/^[.A-Za-z]/.test(s)?'(?<![A-Za-z0-9_./-])':'')+escRE(s)+(/[A-Za-z]$/.test(s)?'(?![A-Za-z0-9_/-])':'')).join('|'),'g');
 const aliases = new Map(sorted);
 const dialog=document.createElement('dialog');
 dialog.className='lexicon';dialog.setAttribute('aria-labelledby','term-heading');
 document.body.append(dialog);
 const related=[['codex','claude','opencode','agent','copilot-api'],['dsh','pi','harness','plugin','copilot-api'],['copilot-api','provider','api','sdk','copilot'],['env','venv','dotenv','dependency','python'],['skill','mcp','agent','acp','api','sdk'],['api','sdk','mcp','acp'],['repo','git','github','clone','branch','commit'],['issue','pr','ci','branch','commit'],['agent','skill','mcp','prompt','llm'],['vscode','cli','terminal','python'],['three','webgpu','webgl','blender'],['remotion','render','fps','blender'],['test','acceptance','crosscheck'],['cache','log','json','dotenv']];
 let phrase='',previous='',fromList=false;
 function mark(root) {
  if(!root)return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const nodes=[];let node;
  while((node=walker.nextNode())){
   if(!node.parentElement.closest('a,button,code,pre,script,style,textarea,svg,kbd,label,summary,[data-no-terms],#taskText,.lexicon')&&node.data.trim())nodes.push(node);
  }
  for(const n of nodes){
   const hits=[...n.data.matchAll(pattern)];if(!hits.length)continue;
   const frag=document.createDocumentFragment(),done=new Set();let prev=0;
   for(const hit of hits){
    const label=hit[0],id=aliases.get(label);
    if(!id||done.has(id))continue;
    done.add(id);
    const b=document.createElement('button');
    b.type='button';b.className='term-ref';b.dataset.term=id;b.textContent=label;
    b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-label',label+'，查看图解');
    b.title='查看 '+byId.get(id).name+' 图解';
    frag.append(n.data.slice(prev,hit.index),b);prev=hit.index+label.length;
   }
   frag.append(n.data.slice(prev));n.replaceWith(frag);
  }
 }
 function show(title,html){
   dialog.innerHTML='<div class="lex-bar"><strong id="term-heading" tabindex="-1">'+title+'</strong><button type="button" data-lex-close aria-label="关闭解释" title="关闭 (Esc)">×</button></div>'+html;
   if(!dialog.open)dialog.showModal();
   dialog.scrollTop=0;dialog.querySelector('strong').focus({preventScroll:true});
 }
 function find(q){
   phrase=q;const text=q.trim().toLowerCase();
   function rank(t){
     const [name,...names]=[t.name,t.full,...t.aliases].map(x=>x.toLowerCase());
     if(name===text)return 0;
     if(names.includes(text))return 1;
     if(name.startsWith(text))return 2;
     if([name,...names].some(v=>v.includes(text)))return 3;
     return [t.group,t.meaning].some(v=>v.toLowerCase().includes(text))?4:Infinity;
   }
   const results=text?data.map(t=>[t,rank(t)]).filter(([,r])=>isFinite(r)).sort((a,b)=>a[1]-b[1]).map(([t])=>t):data;
   const groups=[...new Set(results.map(t=>t.group))];
   dialog.querySelector('.lex-results').innerHTML=groups.map(g=>'<div><h3>'+escape(g)+'</h3><div class="lex-items">'+results.filter(t=>t.group===g).map(t=>'<button type="button" data-term="'+t.id+'">'+escape(t.name)+'</button>').join('')+'</div></div>').join('')||'<p>没找到这个词。试试中文名或缩写。</p>';
 }
 function index(){
   fromList=true;
   show('术语图解　·　'+data.length+' 个','<div class="lex-body"><input type="search" aria-label="搜索术语" placeholder="输入术语或缩写，例如 MCP、Skill、Env"><div class="lex-results"></div></div>');
   const input=dialog.querySelector('input');input.value=phrase;find(phrase);
   input.addEventListener('input',()=>find(input.value));input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&input.value.trim())dialog.querySelector('.lex-items button')?.click()});
   if(!matchMedia('(pointer:coarse)').matches)input.focus();
 }
 function explain(id) {
   const t=byId.get(id);if(!t)return;
   const rel=related.find(a=>a[0]===id)||related.find(a=>a.includes(id))||data.filter(i=>i.group===t.group).map(i=>i.id);
   const links=[...new Set([previous,...rel])].filter(x=>x&&x!==id&&byId.has(x)).slice(0,4);
   previous=id;
   const item=(a,i)=>'<div class="lex-node"><span class="lex-no">0'+(i+1)+'</span><b>'+escape(a[0])+'</b><span>'+escape(a[1])+'</span></div>';
   const connector='<svg aria-hidden="true" width="32" height="20" viewBox="0 0 32 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M0 10h29m-8-8 8 8-8 8"/></svg>';
   show(escape(t.name)+(t.name===t.full?'':'<small>'+escape(t.full)+'</small>'),
    '<div class="lex-body"><p class="lex-desc">'+escape(t.meaning)+'</p><div class="lex-graph">'+t.steps.map(item).join(connector)+'</div>'+
    '<div class="lex-copy"><b>这门课里</b><span>'+escape(t.example)+'</span><b>记住一点</b><span>'+escape(t.tip)+'</span></div></div>'+
    '<div class="lex-foot"><button type="button" data-glossary>'+(fromList?'← 返回词表':'全部术语')+'</button>'+links.map(k=>'<button type="button" data-term="'+k+'">'+escape(byId.get(k).name)+'</button>').join('')+'</div>');
 }
 dialog.addEventListener('close',()=>{phrase='';previous='';fromList=false});
 document.addEventListener('click',e=>{
   const b=e.target.closest('[data-term],[data-glossary],[data-lex-close]');
   if(b){if(b.hasAttribute('data-glossary'))index();else if(b.dataset.term)explain(b.dataset.term);else dialog.close()}
   if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
 });
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&dialog.open){e.preventDefault();e.stopPropagation();dialog.close()}
 },true);
 window.courseTerms={mark,index,explain};
 const article=document.querySelector('article');
 if(article){
   mark(article);
   document.addEventListener('keydown',e=>{
    if(e.key.toLowerCase()==='g'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&!dialog.open&&!e.target.closest('input,textarea,select,[contenteditable]')){e.preventDefault();index()}
   });
 }
})();
