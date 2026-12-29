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
      const c=['#e0ebff','#337dd3','#32bda9','#ff905d','#ec5464','#ffcb63'];
      const color=side===2?2:i!==2?side:side===0?[0,1,3,4][turn]:[1,3,4,0][turn];
      s+=path('M'+[pt(i,l),pt(i+1,l),pt(i+1,l+1),pt(i,l+1)].join('L')+'Z',bg,2.8,c[color]);
    }
    return s;
  };
  let s='';
  if(id===1){
    s+=rect(23,20,561,388,'#101f31',9,grid)+m(49,58,'PROJECT   /   cube',blue)+line(24,80,583,80);
    const rows=[['01','读懂项目','定位控制转层的函数'],['02','提出修改','让右面每次转动 90°'],['03','执行测试','连续转动四次，比较状态'],['04','人工审查','看差异，查背面和底面']];
    s+=line(62,124,62,368,'#334c66',2)+line(62,124,62,124+Math.min(1,travel*1.26)*244,mint,2);
    rows.forEach(([n,h,b],i)=>{const y=128+i*80;
     s+=g(i,dot(62,y-7,bg,13)+dot(62,y-7,i<3?blue:mint,7)+t(94,y,h,white,23,600)+t(231,y,b,mid,21),.40);
     if(i<3)s+=line(94,y+31,556,y+31);
    });
    s+=m(626,55,'R  ×  4',mint,22)+m(989,55,'STATE TEST',mid,17,'end');
    s+=path('M620 225H1000M810 82V342',grid,1,'none','stroke-dasharray="4 6"');
    s+=cube(810,89,41,still?0:Math.floor(travel*4.8)%4);
    s+=path('M917 138 C982 177 982 262 921 299 M923 280 L921 299 L940 295',mint,2.4);
    s+=g(3,line(625,357,997,357)+dot(638,385,mint)+m(658,392,'54 / 54',mint,20)+t(788,393,'色片位置与朝向一致',white,20));
  }
  if(id===2){
    s+=rect(34,137,254,153,panel,9,grid)+t(59,184,'GitHub 账号',white,28,600)+t(59,227,'Free 先试用',blue,22)+t(59,262,'学生认证后激活权益',mid,20);
    s+=path('M288 214H341 M341 77V351',blue,2);
    [['VS Code','打开文件夹','选中函数，问代码','Chat'],['Copilot App','先安装 Git','按项目管理会话','Sessions'],['Copilot CLI','安装后运行 copilot','在终端建环境、跑测试','/login']].forEach(([h,l,r,k],i)=>{
     const y=77+i*137;
     s+=g(i+1,arrow(341,y,402,blue)+dot(341,y,blue,4)+rect(413,y-53,592,106,panel,7,grid)+t(438,y-9,h,white,24,600)+m(977,y-9,k,mint,19,'end')+t(438,y+29,l,mid,20)+t(723,y+29,r,mid,20),.42);
    });
  }
  if(id===3){
    s+=m(34,55,'01   /   INPUT',blue)+t(35,103,'“帮我修好这个魔方。”',mid,24)+g(1,line(36,95,282,95,amber,2)+t(333,102,'缺少能复现问题的动作',amber,21));
    s+=g(2,rect(34,131,970,63,panel,6,grid)+t(55,171,'“右面转四次，应该回到原样。请找出哪一块没有归位。”',white,24,600));
    s+=g(3,seq(5,k=>cube(117+201*k,226,19,k%4)+m(117+201*k,386,['START','R','R²','R³','R⁴ = I'][k],k===4?mint:mid,20,'middle')+(k===4?'':arrow(185+201*k,284,244+201*k,k<=p*4?mint:grid))),.4);
  }
  if(id===4){
    s+=rect(30,26,451,375,panel,8,grid)+m(56,65,'~/cube-lab',mint,21);
    s+=path('M68 92V348 M68 121H97 M68 177H97 M68 232H97 M68 287H97 M68 348H97',mid,1.5);
    [['README.md','项目入口'],['cases/','复现案例'],['.github/skills/','研究步骤'],['decisions/','取舍依据'],['tests/','回归检查']].forEach(([a,b],i)=>{s+=g(i<3?1:2,m(110,128+i*56,a,white,20)+t(456,128+i*56,b,mid,19,450,'end'),.45)});
    s+=m(534,60,'GITHUB   ⇄   LOCAL',blue)+t(533,106,'克隆项目，保留每次决策',white,25,600);
    s+=line(548,166,548,344,grid,3)+line(548,166,548,166+178*travel,mint,3);
    [['第一次提交','魔方先用 WebGL 2'],['实验分支','切换 WebGPU 做对照'],['写回结论','两条路径都测，保留回退']].forEach(([a,b],i)=>{s+=g(i+1,dot(548,166+i*89,bg,12)+dot(548,166+i*89,mint,7)+t(578,173+i*89,a,blue,19)+t(578,204+i*89,b,white,22),.4)});
  }
  if(id===5){
    s+=rect(32,30,453,313,panel,8,grid)+rect(555,30,453,313,panel,8,grid);
    s+=m(57,73,'SKILL',blue,23)+m(581,73,'MCP',mint,23)+t(57,118,'写清研究步骤',white,25,600)+t(581,118,'提供可调用的查询',white,25,600);
    s+=line(58,148,459,148)+line(581,148,981,148)+arrow(495,188,544,mint);
    s+=g(1,m(57,193,'research-audit/SKILL.md',blue,19)+t(57,240,'触发　核查论文中的数字',white,21)+t(57,289,'步骤　找原文、找反例、复算',mid,20));
    s+=g(2,m(580,193,'get_evidence(paper_id)',mint,19)+t(580,240,'输入　指定论文的编号与版本',white,21)+t(580,289,'返回　页码、口径、论文链接',mid,20));
    s+=g(3,t(38,392,'审阅结果',mint,21,600)+line(156,383,197,383,mint)+t(223,392,'自己打开原文，核对证据卡里的数字和结论是否一致。',white,21));
  }
  if(id===6){
    s+=m(36,53,'CUTMAC   /   5.7 GB',blue,20)+t(1004,53,'教学样本　·　只读预览',mid,19,500,'end');
    let cursor=36;
    [3.2,.6,1.8,.1].forEach((v,i)=>{const w=968*v/5.7;s+=rect(cursor,79,w-3,33,[mint,blue,'#647f9f','#e6c391'][i],2);cursor+=w});
    ['文件类型','占用','距今','处置','判断依据'].forEach((v,i)=>s+=t([38,210,370,537,728][i],162,v,mid,19));
    [['A　缓存','3.2 GB','120 天','待审阅','超过 90 天'],['B　日志','0.6 GB','32 天','保留','仍在保留期'],['C　会话','1.8 GB','210 天','保留','排除全部会话'],['D　配置','0.1 GB','180 天','保留','保护用户设置']].forEach((r,k)=>{
      const y=208+k*48;
      s+=line(35,y-32,1005,y-32)+g(k===0?1:2,r.map((v,i)=>t([38,210,370,537,728][i],y,v,i===3?(k?mid:mint):white,21)).join(''),.35);
    });
    s+=g(3,m(37,400,'0 GB',mint,21)+t(116,400,'实际释放',mint,20)+t(1000,400,'候选清单  →  人工确认  →  文件复核  →  废纸篓',mid,19,500,'end'));
  }
  if(id===7){
    s+=rect(25,23,990,382,'#091320',9,grid)+line(26,81,1014,81)+m(54,61,'>_   GitHub Copilot CLI',mint,21)+t(983,61,'实际命令回放',mid,19,500,'end');
    let rows=[['$ python3 --version','Python 3.15.1'],['$ python3 -m venv .venv','[exit 0]'],['$ python3 verify.py','.venv/bin/python -m unittest -v']];
    rows.forEach(([a,b],k)=>{
     let y=127+82*k;
     if(j<k)return;
     s+=m(56,y,j===k?type(a,.04,.48):a,white,23);
     if(j>k||p>.56)s+=m(80,y+34,b,blue,21);
     if(j===k&&p<=.56)s+=rect(58+13.85*type(a,.04,.48).length,y-19,11,24,mint);
     if(j>k||p>.56)s+=m(980,y,'0  ✓',mint,19,'end');
    });
    if(j===3)s+=m(80,375,type('test_duration ... ok     Ran 1 test in 0.000s     OK',0,.43),mint,21);
  }
  if(id===8){
    s+=m(35,57,'gh search prs',mint,20)+t(248,57,'mrdoob/three.js',white,22)+m(998,57,'WebGL  /  WebGPU',blue,19,'end');
    s+=line(36,81,1005,81);
    const nodes=[['#29156','原始问题'],['#29404','拆分入口'],['#29644','修正插件'],['r171','确认发布']];
    s+=path('M80 185H934 M80 185C164 185 140 136 235 136H678C753 136 731 185 816 185',grid,3);
    s+=path('M80 185C164 185 140 136 235 136H678C753 136 731 185 816 185',blue,3,'none','pathLength="100" stroke-dasharray="'+(still?100:Math.min(100,travel*210))+' 100"');
    nodes.forEach(([a,b],k)=>{const x=[80,340,600,866][k],y=k===1||k===2?136:185;s+=g(k?1:0,dot(x,y,bg,17)+dot(x,y,k===3?mint:blue,10)+m(x,230,a,white,22,'middle')+t(x,262,b,mid,20,500,'middle'),.4)});
    s+=g(2,rect(35,290,968,54,panel,5)+t(55,325,'魔方验证',mint,21,600)+t(220,325,'WebGPU　/　WebGL 2　/　自动回退',white,21)+t(978,325,'三条路径可复原',mint,20,500,'end'));
    s+=g(3,t(38,391,'Issue  →  实验分支  →  PR  →  自动测试  →  人工审查',white,21)+t(1001,391,'性能收益待测',amber,19,500,'end'));
  }
  if(id===9){
    s+=m(39,51,'THREE.JS   /   3 × 3 × 3',blue,18)+cube(199,88,43,1)+m(198,386,'R  /  90°',mint,20,'middle');
    s+=line(383,38,383,390);
    ['操作','预期','复核'].forEach((v,i)=>s+=t([422,646,824][i],67,v,mid,19));
    [['R × 4','回到原位','54 片状态一致'],['R U U′ R′','互相抵消','看六面颜色'],['打乱再撤销','16 → 15','核对最后一步'],['逆序复原','记录归零','检查背面底面']].forEach((r,k)=>{
     const y=133+k*76;s+=line(419,y-42,1004,y-42)+r.map((a,i)=>t([422,646,824][i],y,a,[white,mint,mid][i],21)).join('');
    });
  }
  if(id===10||id===12){
    const labels=id===10?['半剖面','绕轴旋转','加厚 3 mm','瓶口倒角','青釉反射','环绕检查']:['晨光两馆','稻田低飞','博物馆入口','朱家泊水岸','石北路街铺','东河夜景'];
    labels.forEach((h,k)=>{
     const x=22+k%3*337,y=18+Math.floor(k/3)*205;
     s+='<image x="'+x+'" y="'+y+'" width="321" height="151" preserveAspectRatio="xMidYMid slice" href="'+(frames[k]||'')+'"/>';
     s+=m(x+2,y+180,String(5*k).padStart(2,'0')+' s',mint,18)+t(x+82,y+180,h,white,20);
    });
  }
  if(id===11){
    s+=t(36,50,'允许使用 AI 后，任务耗时如何变化？',white,25,600)+t(1000,50,'各研究分别以对照组为基准',mid,18,500,'end');
    s+=line(35,76,1005,76)+line(743,115,743,321,mid,1.3)+m(743,104,'0%',mid,16,'middle');
    const data=[['Peng 等  /  2023','统一编程题 · 仅完成者',-55.8,mint],['Becker 等  /  2025','熟悉的仓库 · 调整后估计',19,amber]];
    data.forEach(([a,b,value,c],i)=>{
     const y=161+108*i,width=5.5*Math.abs(value)*(j===i+1?e:1);
     s+=g(i+1,t(36,y-3,a,white,22,600)+t(36,y+32,b,mid,19)+rect(value<0?743-width:744,y-20,width,37,c,3)+m(value<0?722-width:758+width,y+8,(value>0?'+':'')+value+'%',c,23,value<0?'end':'start'),.32);
    });
    s+=g(3,rect(33,344,973,60,panel,6)+t(55,382,'交叉核验',blue,20,600)+t(200,382,'第二篇原始均值差为 +33.67%，按论文模型复算为 +18.84%。',white,21));
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" width="100%" height="100%" style="display:block;font-family:-apple-system,BlinkMacSystemFont,PingFang SC,Microsoft YaHei,sans-serif;font-variant-numeric:tabular-nums">'+rect(0,0,W,H,bg)+s+'</svg>';
};
