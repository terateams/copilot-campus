// 1040 × 428 shared drawing surface. Omit the frame parameters for the print plate.
globalThis.coursePlate = function (id, step, position, frames = []) {
  const W=1040,H=428,bg='#0d1928',panel='#142439',grid='#2a4057',mid='#a3b7cc',white='#edf5ff',blue='#89b8ff',mint='#61dfc7',amber='#ffbf82';
  const still=step===undefined, j=still?3:step, p=still?1:position, ramp=x=>1-(1-Math.max(0,Math.min(1,x)))**3;
  const e=ramp(p*3.2), travel=(j+p)/4;
  const mono="Menlo,Consolas,monospace";
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const t=(x,y,s,c=white,size=23,w=500,a='start',font='')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" font-weight="'+w+'" text-anchor="'+a+'" '+(font?'font-family="'+font+'"':'')+'>'+esc(s)+'</text>';
  const m=(x,y,s,c=mid,size=18,a='start')=>t(x,y,s,c,size,500,a,mono);
  const rect=(x,y,w,h,c,r=0,stroke='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+stroke+'"/>';
  const dot=(x,y,c=blue,r=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const path=(d,c=grid,w=1.6,fill='none',attr='')=>'<path d="'+d+'" stroke-linecap="round" stroke-linejoin="round" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'" '+attr+'/>';
  const line=(x,y,X,Y,c=grid,w)=>path('M'+x+' '+y+'L'+X+' '+Y,c,w);
  const tri=(x,y,c=mid)=>path('M'+(x-7)+' '+(y-6)+'l7 6 -7 6',c,2);
  const arrow=(x,y,X,c=mid)=>line(x,y,X,y,c,2)+tri(X,y,c);
  const g=(k,svg,dim=.16)=>'<g opacity="'+(still||k<j?1:k===j?dim+(1-dim)*e:dim)+'" transform="translate(0 '+(!still&&j===k?(1-e)*6:0)+')">'+svg+'</g>';
  const type=(s,a=0,b=.5)=>still||p>=b?s:s.slice(0,Math.floor(Math.max(0,(p-a)/(b-a))*s.length));
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const cube=(x,y,z,turn=0)=>{
    const proj=(u,v,w)=>[x+z*(u-v)*.866,y+z*((u+v)*.5+w)];
    let s='';
    for(let side=0;side<3;side++)for(let i=0;i<3;i++)for(let l=0;l<3;l++) {
      const pt=(u,v)=>side===0?proj(u,v,0):side===1?proj(u,3,v):proj(3,u,v);
      const c=['#edf4ff','#10b893','#e74d48','#ffce46','#3c81eb','#ff8a4b'];
      const color=side===2?2:i!==2?side:side===0?[0,1,3,4][turn]:[1,3,4,0][turn];
      s+=path('M'+[pt(i,l),pt(i+1,l),pt(i+1,l+1),pt(i,l+1)].join('L')+'Z',bg,2.8,c[color]);
    }
    return s;
  };
  let s='';
  if(id===1){
    s+=t(42,51,'同一个按钮，两次检查',blue,23,600);
    s+=t(433,51,'按一次',white,22,600,'middle')+t(703,51,'按四次',white,22,600,'middle')+line(41,73,998,73);
    s+=line(42,211,998,211)+t(42,150,'按钮正常',mint,24,600)+g(1,t(42,291,'按钮坏了',amber,24,600));
    s+=g(0,cube(703,90,17.5,0)+t(805,150,'回到原样',white,23));
    s+=g(1,cube(703,231,17.5,0)+t(805,291,'还是原样',white,23));
    s+=g(2,cube(433,231,17.5,0)+arrow(516,283,621,mid)+t(239,291,'没动',amber,23));
    s+=g(3,cube(433,90,17.5,1)+arrow(516,142,621,mid)+t(239,150,'转了',mint,23)+rect(39,361,962,48,panel,6)+t(61,393,'问 Copilot',mint,21,600)+t(224,393,'第一次按下去，正面右上角那一块，应该转到哪儿？',white,21));
  }
  if(id===2){
    s+=rect(34,137,254,153,panel,9,grid)+t(59,184,'GitHub 账号',white,28,600)+t(59,227,'可以先用免费版',blue,22)+t(59,262,'认证后再开通学生版',mid,20);
    s+=path('M288 214H341 M341 77V351',blue,2);
    [['VS Code','已有编辑器','选几行代码，让它解释','读代码'],['Copilot App','先装 Git，再打开文件夹','问它从哪儿开始看','找文件'],['Copilot CLI','在终端输入 copilot','让它把程序跑一遍','跑程序']].forEach(([h,l,r,k],i)=>{
     const y=77+i*137;
     s+=g(i+1,arrow(341,y,402,blue)+dot(341,y,blue,4)+rect(413,y-53,592,106,panel,7,grid)+t(438,y-9,h,white,24,600)+m(977,y-9,k,mint,19,'end')+t(438,y+29,l,mid,20)+t(723,y+29,r,mid,20),.42);
    });
  }
  if(id===3){
    s+=m(34,55,'同一个问题，两种问法',blue)+t(35,103,'“帮我修好这个魔方。”',mid,24)+g(1,line(36,95,282,95,amber,2)+t(333,102,'只看这句话，谁也不知道哪里坏了',amber,21));
    s+=g(2,rect(34,131,970,63,panel,6,grid)+t(55,171,'“我点了一次 R，右上角那块没动。帮我看看，是哪儿出了问题？”',white,24,600));
    s+=g(3,seq(5,k=>cube(117+201*k,226,19,k%4)+t(117+201*k,386,['没按之前','按一下','按两下','按三下','第四下，回到原样'][k],k===4?mint:mid,19,500,'middle')+(k===4?'':arrow(185+201*k,284,244+201*k,k<=p*4?mint:grid))),.4);
  }
  if(id===4){
    s+=rect(30,26,451,375,panel,8,grid)+m(56,65,'我电脑上的魔方项目',mint,21);
    s+=path('M68 92V348 M68 121H97 M68 177H97 M68 232H97 M68 287H97 M68 348H97',mid,1.5);
    [['README.md','先读哪一页'],['cases/','做过的例子'],['.github/skills/','常用的做法'],['decisions/','为什么这么选'],['tests/','怎么检查']].forEach(([a,b],i)=>{s+=g(i<3?1:2,m(110,128+i*56,a,white,20)+t(456,128+i*56,b,mid,19,450,'end'),.45)});
    s+=m(534,60,'GitHub   →   本地文件夹',blue)+t(533,106,'两周后再打开，能接着做吗？',white,25,600);
    s+=line(548,166,548,344,grid,3)+line(548,166,548,166+178*travel,mint,3);
    [['上次做了什么？','试了两种画魔方的办法'],['结果怎么样？','两种都能转，也都能复原'],['这次接着做什么？','还没比速度，先在同一台电脑上测']].forEach(([a,b],i)=>{s+=g(i+1,dot(548,166+i*89,bg,12)+dot(548,166+i*89,mint,7)+t(578,173+i*89,a,blue,19)+t(578,204+i*89,b,white,22),.4)});
  }
  if(id===5){
    s+=rect(32,30,453,313,panel,8,grid)+rect(555,30,453,313,panel,8,grid);
    s+=m(57,73,'SKILL',blue,23)+m(581,73,'MCP',mint,23)+t(57,118,'照我的习惯查论文',white,25,600)+t(581,118,'接上查笔记的工具',white,25,600);
    s+=line(58,148,459,148)+line(581,148,981,148)+arrow(495,188,544,mint);
    s+=g(1,m(57,193,'research-audit/SKILL.md',blue,19)+t(57,240,'什么时候用？写综述、查数字',white,21)+t(57,289,'怎么查？读原文，找反例，自己算',mid,20));
    s+=g(2,m(580,193,'get_evidence(paper_id)',mint,19)+t(580,240,'给它论文编号，它就能查笔记',white,21)+t(580,289,'笔记里有页码和原文链接',mid,20));
    s+=g(3,t(38,392,'最后一步',mint,21,600)+line(156,383,197,383,mint)+t(223,392,'它说“第 2 页，图 1”。打开论文，看看图上写的是谁花了多少时间。',white,21));
  }
  if(id===6){
    s+=m(36,53,'CUTMAC   /   5.7 GB',blue,20)+t(1004,53,'举个例子　·　只看清单',mid,19,500,'end');
    let cursor=36;
    [3.2,.6,1.8,.1].forEach((v,i)=>{const w=968*v/5.7;s+=rect(cursor,79,w-3,33,[mint,blue,'#647f9f','#e6c391'][i],2);cursor+=w});
    ['是什么','占多大','放了多久','怎么办','为什么'].forEach((v,i)=>s+=t([38,210,370,537,728][i],162,v,mid,19));
    [['A　缓存','3.2 GB','120 天','先看看','超过 90 天'],['B　日志','0.6 GB','32 天','保留','还不到 90 天'],['C　聊天记录','1.8 GB','210 天','保留','可能有重要内容'],['D　设置','0.1 GB','180 天','保留','删了可能要重配']].forEach((r,k)=>{
      const y=208+k*48;
      s+=line(35,y-32,1005,y-32)+g(k===0?1:2,r.map((v,i)=>t([38,210,370,537,728][i],y,v,i===3?(k?mid:mint):white,21)).join(''),.35);
    });
    s+=g(3,m(37,400,'0 GB',mint,21)+t(116,400,'到现在还没删东西',mint,20)+t(1000,400,'先列清单  →  自己确认  →  再查一遍  →  移到废纸篓',mid,19,500,'end'));
  }
  if(id===7){
    s+=rect(25,23,990,382,'#091320',9,grid)+line(26,81,1014,81)+m(54,61,'>_   GitHub Copilot CLI',mint,21)+t(983,61,'助手在终端里做了三件事',mid,19,500,'end');
    let rows=[['$ python3 --version','Python 3.15.1'],['$ python3 -m venv .venv','[exit 0]'],['$ python3 verify.py','.venv/bin/python -m unittest -v']];
    rows.forEach(([a,b],k)=>{
     let y=127+82*k;
     if(j<k)return;
     s+=m(56,y,j===k?type(a,.04,.48):a,white,23);
     if(j>k||p>.56)s+=m(80,y+34,b,blue,21);
     if(j===k&&p<=.56)s+=rect(58+13.85*type(a,.04,.48).length,y-19,11,24,mint);
     if(j>k||p>.56)s+=t(980,y,['电脑上有 Python','建好单独的环境','用它跑测试'][k],mint,20,500,'end');
    });
    if(j===3)s+=m(80,375,type('test_duration ... ok     Ran 1 test in 0.000s     OK',0,.43),mint,21);
  }
  if(id===8){
    s+=t(35,57,'让 Copilot 搜一下',mint,21)+t(266,57,'谁改过 Three.js？哪一版能用？',white,22)+m(998,57,'WebGL  /  WebGPU',blue,19,'end');
    s+=line(36,81,1005,81);
    const nodes=[['#29156','提出问题'],['#29404','两种画法分开用'],['#29644','修好插件'],['r171','这一版有了']];
    s+=path('M80 185H934 M80 185C164 185 140 136 235 136H678C753 136 731 185 816 185',grid,3);
    s+=path('M80 185C164 185 140 136 235 136H678C753 136 731 185 816 185',blue,3,'none','pathLength="100" stroke-dasharray="'+(still?100:Math.min(100,travel*210))+' 100"');
    nodes.forEach(([a,b],k)=>{const x=[80,340,600,866][k],y=k===1||k===2?136:185;s+=g(k?1:0,dot(x,y,bg,17)+dot(x,y,k===3?mint:blue,10)+m(x,230,a,white,22,'middle')+t(x,262,b,mid,20,500,'middle'),.4)});
    s+=g(2,rect(35,290,968,54,panel,5)+t(55,325,'实际试试',mint,21,600)+t(220,325,'用新版　/　用旧版　/　自动切回旧版',white,21)+t(978,325,'都能复原',mint,20,500,'end'));
    s+=g(3,t(38,391,'写清问题  →  单独试改  →  请人看代码  →  在自己的电脑上试',white,21)+t(1001,391,'快了多少？还没测',amber,19,500,'end'));
  }
  if(id===9){
    s+=m(39,51,'THREE.JS   /   3 × 3 × 3',blue,18)+cube(199,88,43,1)+m(198,386,'按 R，右面转 90°',mint,20,'middle');
    s+=line(383,38,383,390);
    ['怎么试','应该看到','再查一遍'].forEach((v,i)=>s+=t([422,646,824][i],67,v,mid,19));
    [['按一次 R','右面转了','看右上角'],['连按四次 R','回到原样','看六面颜色'],['打乱再撤销','16 → 15 步','看记录少哪步'],['逆序复原','剩下 0 步','看背面和底面']].forEach((r,k)=>{
     const y=133+k*76;s+=line(419,y-42,1004,y-42)+r.map((a,i)=>t([422,646,824][i],y,a,[white,mint,mid][i],21)).join('');
    });
  }
  if(id===10||id===12){
    const labels=id===10?['画半边轮廓','绕着中线转一圈','瓶壁厚 3 毫米','磨圆瓶口','上釉','转一转，看反光']:['晨光两馆','稻田低飞','博物馆入口','朱家泊水岸','石北路街铺','东河夜景'];
    labels.forEach((h,k)=>{
     const x=22+k%3*337,y=18+Math.floor(k/3)*205;
     s+='<image x="'+x+'" y="'+y+'" width="321" height="151" preserveAspectRatio="xMidYMid slice" href="'+(frames[k]||'')+'"/>';
     s+=m(x+2,y+180,String(5*k).padStart(2,'0')+' s',mint,18)+t(x+82,y+180,h,white,20);
    });
  }
  if(id===11){
    s+=t(36,50,'用了编程助手，时间省了吗？',white,25,600)+t(1000,50,'往左是省时间，往右是多花时间',mid,18,500,'end');
    s+=line(35,76,1005,76)+line(743,115,743,321,mid,1.3)+m(743,104,'0%',mid,16,'middle');
    const data=[['第一篇　做同一道编程题','只看做完的人，约 71 分钟和 161 分钟',-55.8,mint],['第二篇　老手改自己的项目','允许用 AI 的任务，估计更费时',19,amber]];
    data.forEach(([a,b,value,c],i)=>{
     const y=161+108*i,width=5.5*Math.abs(value)*(j===i+1?e:1);
     s+=g(i+1,t(36,y-3,a,white,22,600)+t(36,y+32,b,mid,17)+rect(value<0?743-width:744,y-20,width,37,c,3)+m(value<0?722-width:758+width,y+8,(value>0?'+':'')+value+'%',c,23,value<0?'end':'start'),.32);
    });
    s+=g(3,rect(33,344,973,60,panel,6)+t(55,382,'下笔之前',blue,20,600)+t(200,382,'先交代谁做了什么、用了什么工具，再写节省了多少时间。',white,21));
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" width="100%" height="100%" style="display:block;font-family:-apple-system,BlinkMacSystemFont,PingFang SC,Microsoft YaHei,sans-serif;font-variant-numeric:tabular-nums">'+rect(0,0,W,H,bg)+s+'</svg>';
};
