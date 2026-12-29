// 1040 × 428 shared drawing surface. Omit the frame parameters for the print plate.
globalThis.coursePlate = function (id, step, position, frames = [], part) {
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
    if(!still && j<2) {
      // A small editing timeline below the preview lets the disk warning interrupt the export.
      const x=315+Math.min(1,p*1.85+(j?1:0))*587;
      const campus=(x,y,w,h,k)=>{
        const tilt=(k%3)*26;
        return '<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="0 0 480 200" preserveAspectRatio="xMidYMid slice">'+
          rect(0,0,480,200,['#6996ba','#829cb7','#d59d74'][k%3])+dot(352-tilt,46+tilt/4,'#ffebbb',25)+
          path('M0 145L82 83L120 115L232 62L310 126L450 60L480 85V200H0Z','none',0,'#527491')+
          '<g transform="translate('+(-tilt-16*p)+',0)">'+rect(112,80,244,86,'#b76f53')+rect(88,74,292,7,'#f7d3a9')+
          seq(8,i=>rect(125+i*28,93,17,20,'#394e62')+rect(125+i*28,126,17,20,'#394e62'))+
          rect(192,47,90,122,'#f6d9ad')+rect(185,42,104,7,'#f7ddb7')+dot(237,75,'#a46950',17)+dot(237,75,'#f6dfb5',14)+line(237,67,237,76,'#785047',2)+line(237,76,244,79,'#785047',2)+
          rect(220,107,35,63,'#385068')+seq(9,i=>dot(2+i*65,i%2?155:147,i%2?'#386965':'#2c5457',i===4?0:25))+'</g>'+
          path('M0 174L480 163V200H0Z','none',0,'#336458')+path('M210 166L260 166L343 200H130Z','none',0,'#bfad94')+'</svg>';
      };
      s+=rect(25,20,990,386,panel,9,grid)+line(26,73,1014,73)+line(256,74,256,294)+line(26,294,1014,294);
      s+=t(49,54,'校园短片　/　课程作业',white,21,600)+rect(875,30,111,33,blue,5)+t(930,54,'导出',bg,19,600,'middle');
      s+=t(48,108,'原始素材',mid,18)+m(951,277,'00:02:18',mid,16,'end');
      for(let i=0;i<3;i++){
        s+=campus(47,124+54*i,74,41,i)+m(135,150+54*i,'0'+(i+1)+'.mov',j?mint:white,18);
      }
      s+=campus(267,83,736,172,Math.min(2,Math.floor((j?1:p)*3)))+t(49,330,'画面',mid,18)+t(49,378,'声音',mid,18);
      s+=seq(7,k=>rect(123+124*k,309,120,31,k%3===0?'#446998':'#2e507b',3)+m(134+124*k,331,'0'+(k%3+1)+'.mov',white,16));
      s+=rect(123,354,864,35,'#255356',3)+seq(216,k=>{const h=1+Math.abs(Math.sin(k*.7)*Math.cos(k*.16))*12; return line(125+k*4,371-h,125+k*4,371+h,mint,1.7)});
      s+=line(x,299,x,399,amber,2)+path('M'+(x-6)+' 295h12l-6 10Z',amber,1,amber);
      const a=j?1:ramp((p-.4)*7);
      s+='<g opacity="'+a+'" transform="translate(0 '+((1-a)*12)+')">'+rect(260,74,751,217,'#0a1822ac')+rect(413,108,445,146,bg,7,grid)+t(443,151,'导出失败',white,24,600)+line(442,171,827,171)+t(443,218,'磁盘空间不足',mid,22)+t(828,218,'还差 2 GB',amber,25,600,'end')+'</g>';
      if(j===1)s+=rect(37,116,202,165,'none',5,mint)+t(232,108,'保留',mint,18,600,'end');
    } else {
      const sorted=still||j>3?1:j<3?0:ramp((p-.18)*2.8);
      const rows=[['A','缓存',3.2],['B','日志',.6],['C','聊天记录',1.8],['D','软件配置',.1]];
      s+=t(36,51,'CutMac',mint,24,600)+t(157,51,'课堂模拟清单',mid,20)+t(1004,51,'导出视频还差 2 GB',amber,22,600,'end')+line(36,74,1004,74);
      s+=t(36,112,'文件类型',mid,18)+t(281,112,'占用空间',mid,18)+m(1004,112,'GB',mid,18,'end');
      rows.forEach(([key,label,gb],k)=>{
        const y=153+52*(k+(k===1?sorted:k===2?-sorted:0));
        const color=k===0&&(j>=4||still)?mint:blue;
        const n=!still&&j===2?ramp((p-.06*k)*2.1):1;
        s+=m(37,y+8,key,mid,19)+t(79,y+8,label,white,22)+rect(281,y-9,584,19,panel,2)+rect(281,y-9,gb*182.5*n,19,color,2)+m(1004,y+8,gb.toFixed(1),color,22,'end');
      });
      s+=path('M646 125V335',amber,1.6,'none','stroke-dasharray="5 5"')+m(646,112,'2 GB',amber,18,'middle');
      const msg=still||j===4?'这份缓存是谁存的？能重新生成吗？':j===3?'按占用从大到小排一下。先别删。':'只给它看这四条记录，不用发原片。';
      s+=rect(34,351,974,56,panel,6)+t(54,387,still||j===4?'先查 A':'问 Copilot',mint,21,600)+t(216,387,!still&&j===3?type(msg,0,.58):msg,white,22)+t(984,387,'已腾出 0 GB',mid,19,500,'end');
    }
  }
  if(id===2){
    s+=rect(34,137,254,153,panel,9,grid)+t(59,184,'GitHub 账号',white,28,600)+t(59,227,'可以先用免费版',blue,22)+t(59,262,'认证后再开通学生版',mid,20);
    s+=path('M288 214H341 M341 77V351',blue,2);
    [['VS Code','在编辑器里登录','拖入清单，问哪项最大','读文件'],['Copilot App','先装 Git，再打开文件夹','请它找出那张清单','找文件'],['Copilot CLI','在终端输入 copilot','让它把程序跑一遍','跑程序']].forEach(([h,l,r,k],i)=>{
     const y=77+i*137;
     s+=g(i+1,arrow(341,y,402,blue)+dot(341,y,blue,4)+rect(413,y-53,592,106,panel,7,grid)+t(438,y-9,h,white,24,600)+m(977,y-9,k,mint,19,'end')+t(438,y+29,l,mid,20)+t(723,y+29,r,mid,20),.42);
    });
  }
  if(id===3){
    s+=t(36,58,'“帮我清理一下电脑。”',mid,24)+g(1,arrow(321,48,383,blue)+t(421,58,'准备腾多少地方？哪些东西还要用？',amber,22));
    s+=line(36,92,1004,92);
    [['我想做什么','导出视频还差 2 GB。'],['先做哪一步','只看这张表，帮我找找，先查哪一项？'],['哪些不能动','原片和聊天记录得留着，别删文件。']].forEach(([a,b],i)=>{
      const y=143+i*82;
      s+=g(i===2?3:2,m(38,y+5,'0'+(i+1),blue,20)+t(93,y+5,a,mid,21)+line(255,y-26,255,y+16,grid,2)+t(295,y+5,b,white,25,600),.18);
    });
    s+=g(3,rect(34,354,971,52,panel,6)+t(54,388,'接下来',mint,20,600)+t(188,388,'先看那 3.2 GB 缓存。原片不动，老师的修改意见也留着。',white,21));
  }
  if(id===4){
    s+=rect(30,26,451,375,panel,8,grid)+m(56,65,'cases/cutmac/',mint,23);
    s+=path('M68 92V348 M68 121H97 M68 177H97 M68 232H97 M68 287H97 M68 348H97',mid,1.5);
    [['README.md','怎么练习'],['demo.html','课堂演示'],['inventory.json','四条清单记录'],['review.mjs','检查程序'],['decision.md','上次的记录']].forEach(([a,b],i)=>{s+=g(i===4?2:1,m(110,128+i*56,a,i===4?mint:white,20)+t(455,128+i*56,b,mid,19,450,'end'),.45)});
    s+=m(534,60,'GitHub   →   本地文件夹',blue)+t(533,106,'上次那份缓存，删了没有？',white,25,600);
    s+=line(548,166,548,344,grid,3)+line(548,166,548,166+178*travel,mint,3);
    [['上次查到什么？','缓存最大，占了 3.2 GB'],['动过文件吗？','只列了清单，没删文件'],['下一步查什么？','哪个软件存的，能不能重新生成']].forEach(([a,b],i)=>{s+=g(i+1,dot(548,166+i*89,bg,12)+dot(548,166+i*89,mint,7)+t(578,173+i*89,a,blue,19)+t(578,204+i*89,b,white,22),.4)});
  }
  if(id===5){
    s+=rect(32,30,453,313,panel,8,grid)+rect(555,30,453,313,panel,8,grid);
    s+=m(57,73,'SKILL',blue,23)+m(581,73,'MCP',mint,23)+t(57,118,'照我的习惯查论文',white,25,600)+t(581,118,'接上查笔记的工具',white,25,600);
    s+=line(58,148,459,148)+line(581,148,981,148)+arrow(495,188,544,mint);
    s+=g(1,m(57,193,'research-audit/SKILL.md',blue,19)+t(57,240,'什么时候用？写综述、查数字',white,21)+t(57,289,'怎么查？读原文，找反例，自己算',mid,20));
    s+=g(2,m(580,193,'get_evidence(paper_id)',mint,19)+t(580,240,'给它论文编号，它就能查笔记',white,21)+t(580,289,'笔记里有页码和原文链接',mid,20));
    s+=g(3,t(38,392,'最后一步',mint,21,600)+line(156,383,197,383,mint)+t(223,392,'它说“职业程序员”。打开论文第 3 页，看看作者请了谁。',white,21));
  }
  if(id==='01A'){
    // The HTML handout can enlarge the two parts separately. The movie reveals each in turn.
    let top='', bottom='';
    top+=t(32,40,'GitHub Copilot 能帮我做什么？',white,24,650)+line(32,57,1008,57);
    top+=rect(32,82,203,93,panel,7,grid)+t(133,117,'我的问题和材料',white,21,600,'middle')+t(133,151,'这四条记录',mid,19,450,'middle');
    top+=arrow(236,128,294,blue)+rect(306,82,222,93,'#143448',7,'#347c85')+t(417,117,'GitHub Copilot',mint,24,650,'middle')+t(417,151,'AI 编程助手',white,19,500,'middle');
    top+=path('M528 128H576 M576 84V172',blue,2);
    [['补全代码','接着写排序函数'],['回答问题','解释这段程序'],['用 Agent 做事','排好清单，再检查']].forEach(([a,b],i)=>{
      const y=84+i*44, c=i===2?mint:blue;
      top+=g(i===2?2:1,dot(576,y,c,4)+arrow(578,y,621,c)+t(646,y+7,a,c,21,600)+t(1003,y+7,b,white,20,500,'end'),.36);
    });
    bottom+=t(32,241,'Agent 怎样一步步做完？',white,24,650)+t(1003,241,'任务范围　/　只读清单，不删文件',amber,19,500,'end');
    const boxes=[['读懂要求','按占用从大到小排'],['模型选下一步','先拿到四条记录'],['调用工具','读清单、排序'],['检查结果','条数、顺序都对吗？'],['交给我核对','A → C → B → D']];
    const xs=[32,248,460,640,865],ws=[180,174,142,189,143];
    boxes.forEach(([a,b],k)=>{
      const x=xs[k],w=ws[k],cx=x+w/2,y=310,c=k===4?mint:k===1?blue:white;
      bottom+=g(k<1?2:k<4?3:4,(k?arrow(xs[k-1]+ws[k-1]+4,y,x-7,k===4?mint:mid):'')+
       rect(x,266,w,88,panel,6,k===4?'#36776e':grid)+t(cx,301,a,c,21,600,'middle')+t(cx,333,b,k===4?mint:mid,18,500,'middle'),.28);
    });
    bottom+=g(4,path('M735 355V377Q735 394 718 394H352Q335 394 335 377V357 M329 364L335 357L341 364',amber,2)+rect(418,373,238,41,bg)+t(537,401,'漏了一条？回去查原因',amber,19,550,'middle'),.28);
    if(!still&&j===3){
      const z=482+Math.min(1,p*1.2)*330;
      bottom+=line(482,349,z,349,mint,3);
    }
    s+=part==='copilot'?top:part==='agent'?bottom:'<g id="copilot-overview">'+top+'</g>'+rect(0,200,1040,3,grid)+'<g id="agent-loop">'+bottom+'</g>';
  }
  if(id==='05A'){
    s+=t(35,47,'用 Remotion 做一段 30 秒的建模动画',white,24,630)+t(1003,47,'已有模型和素材　/　今晚 2 小时',amber,20,500,'end')+line(35,68,1005,68);
    const labels=['画轮廓','转一圈','加厚','磨圆','上釉','看反光'];
    labels.forEach((v,k)=>{
      const x=35+164*k,pick=k===2&&(still||j>=1),c=pick?mint:mid;
      s+=rect(x,87,148,53,pick?'#133b41':panel,6,pick?'#3d9489':grid)+m(x+15,121,'0'+(k+1),c,18)+t(x+96,121,v,pick?mint:white,21,560,'middle');
      if(pick)s+=path('M431 140V159H335V186',mint,2)+dot(335,187,mint,4);
    });
    const thick=still||j>2?1:j===2?ramp((p-.34)*1.85):0;
    s+=g(1,t(35,194,'第 3 镜最难看清',mint,21,620)+t(35,233,'从瓶口往下看',white,22,600)+t(35,270,'看得出往里加厚吗？',mid,19)+dot(335,235,'#7399ae',57)+dot(335,235,mint,54)+dot(335,235,bg,53-17*thick),.62);
    s+=g(2,path('M'+(388-17*thick)+' 235H419L443 207H480',mint,1.8)+dot(388-17*thick,235,white,4)+m(440,195,(3*thick).toFixed(1)+' mm',mint,21,'middle')+t(439,277,'俯视示意',mid,16,450,'middle'),.2);
    s+=line(524,168,524,298)+g(1,t(558,194,'按顺序剪',white,21,600)+t(708,194,'可能剪到一半才发现看不清',mid,19),.38);
    s+=g(2,t(558,243,'先试 5 秒',mint,21,600)+t(708,243,'先调角度，再配解说和字幕',white,19)+t(558,290,'静音重看，能看清瓶壁加厚的方向吗？',mint,20,550),.33);
    [[35,120,'15 分钟','试第 3 镜',blue],[176,585,'75 分钟','剪完六镜，配音、上字幕',mint],[767,238,'30 分钟','导出，换台电脑试播',amber]].forEach(([x,w,a,b,c],k)=>{
      s+=g(k===0?2:3,rect(x,323,w,5,c,2)+t(x+1,362,a,c,20,600)+t(x+1,397,b,white,20,500),.36);
    });
  }
  if(id==='05B'){
    const agents=[
      ['搭一个自己的工作台','DSH','插件组合',blue,1],
      ['在终端里加一个命令','Pi','小工具与扩展',mint,2],
      ['先看计划，再改文件','OpenCode','Plan / Build',mint,3],
      ['写个脚本，跑一遍验证','Codex','改代码、跑测试',amber,4],
      ['按我的方法反复核对','Claude','项目规则与技能',amber,4]
    ];
    s+=t(38,49,'同样查论文，我想怎么用？',white,23,600)+t(349,49,'选一个助手',mid,20)+t(1000,49,'怎么接 GitHub Copilot？',mint,21,600,'end')+line(36,72,1004,72);
    agents.forEach(([a,b,c,color,k],i)=>{
      const y=110+i*54;
      if(!still&&j===k)s+=rect(29,y-23,625*e,46,'#1d334c',5);
      s+=t(38,y+7,a,white,20)+g(k,arrow(268,y,322,color)+t(347,y+7,b,color,21,650)+t(638,y+7,c,mid,18,500,'end'),.5);
      let dest=[110,191,191,299,299][i];
      s+=g(k,path('M656 '+y+' C721 '+y+' 701 '+dest+' 765 '+dest,color,1.9)+dot(656,y,color,4),.35);
    });
    [[110,'社区插件',blue,1],[191,'选作模型来源',mint,2],[299,'GitHub 上派任务',amber,4]].forEach(([y,a,c,k])=>{
      s+=g(k,tri(769,y,c)+rect(785,y-23,216,46,panel,6,grid)+t(893,y+7,a,c,21,600,'middle'),.48);
    });
    if(!still&&j>=4){
      s+=line(36,365,1004,365)+g(4,t(38,404,'账号和仓库允许时',amber,20,600)+m(278,404,'GitHub',white,20)+arrow(391,397,463,mid)+m(504,404,'Agents',white,20)+arrow(622,397,694,mid)+t(737,404,'选择 Codex 或 Claude',white,20));
    } else s+=line(36,365,1004,365)+g(3,t(38,404,'以 OpenCode 为例',mint,20,600)+m(287,404,'/connect',white,20)+arrow(427,397,486,mid)+m(526,404,'GitHub Copilot',white,20)+arrow(745,397,805,mid)+t(839,405,'浏览器授权',white,20),.32);
  }
  if(id===6){
    s+=t(36,52,'允许它执行这一步吗？',white,24,600)+t(1005,52,'权限示例　/　清理电脑',mid,19,500,'end')+line(36,79,1004,79);
    const examples=[
      ['只读这份清单','inventory.json','可以','四条模拟记录'],
      ['读取整个文件夹','Downloads/','拒绝','里面还有私人文件'],
      ['删除旧聊天记录','C   /   210 天','拒绝','可能有老师的批注'],
      ['把文件发到网上','↑   上传资料','拒绝','清点大小用不着上传']
    ];
    examples.forEach(([a,b,c,d],i)=>{
      const y=122+i*66, color=i?amber:mint;
      s+=g(i,t(36,y+6,a,white,22)+m(317,y+6,b,blue,20)+rect(572,y-24,92,43,i?'#402f28':'#10413d',6)+t(618,y+5,c,color,20,600,'middle')+t(724,y+6,d,mid,21),.3)+line(36,y+32,1004,y+32);
    });
    s+=g(3,t(36,400,'看不懂命令就先停下',mint,20,600)+t(316,400,'问它会读哪里、改什么、有没有东西要发出去。',white,21));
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
    const ask=still||j>0?1:ramp((p-.35)*3);
    const step=(v,svg)=>'<g opacity="'+(still||j>v?1:j===v?e:.10)+'">'+svg+'</g>';
    s+=t(38,55,'我的课程作业',mid,22)+m(242,55,'2',white,30)+t(272,55,'小时',white,22)+arrow(353,46,440,blue)+
       '<g opacity="'+ask+'">'+t(480,55,'用上 Copilot，1 小时就够了？',amber,24,600)+'</g>'+line(36,83,1004,83);
    if(!still&&j===0){
      s+=t(38,136,'原来的安排',blue,20)+m(1000,136,'19:00 – 21:00',mid,18,'end');
      const labels=['查资料','写代码','写报告'];
      const colors=['#2a4b76','#17524f','#2e496a'];
      for(let k=0;k<3;k++){
        const x=[38,289,701][k],w=[246,407,301][k];
        s+=rect(x,163,w,66,colors[k],6)+t(x+w/2,205,labels[k],white,23,500,'middle');
      }
      const end=38+482*ramp((p-.26)*2.4);
      s+=line(38,260,1002,260)+seq(9,k=>line(38+k*120.5,261,38+k*120.5,k%4===0?277:269,mid,1.5))+
         m(38,306,'19:00',mid,18)+m(520,306,'20:00',amber,18,'middle')+m(1002,306,'21:00',mid,18,'end')+
         line(38,260,end,260,amber,3)+dot(end,260,amber,5);
      s+='<g opacity="'+ask+'">'+line(520,320,520,345,amber,2)+t(520,383,'能提前一小时交作业吗？',amber,24,600,'middle')+'</g>';
    }else if(!still&&j===1){
      s+=rect(36,105,967,292,panel,8,grid)+t(64,150,'找到一篇论文',blue,21,600)+t(970,150,'Peng 等，2023　/　第 5 页',mid,18,500,'end');
      s+=t(64,195,'The Impact of AI on Developer Productivity: Evidence from GitHub Copilot',white,23,550);
      s+=line(64,224,972,224)+rect(60,249,270*ramp((p-.2)*3),43,'#1a514e',3);
      s+=t(69,280,'平均用时减少了 55.8%',mint,24,600)+t(64,356,'先往前翻两页。参加实验的是谁？他们做了什么？',white,22);
    }else{
    s+=rect(35,105,563,216,panel,8,grid)+rect(621,105,383,216,panel,8,grid);
    s+=step(1,t(59,147,'论文测了什么',blue,21,600)+t(575,147,'Peng 等，2023',mid,18,450,'end'));
    s+=step(2,t(59,194,'职业程序员做同一道编程题',white,23,600)+t(575,194,'第 3 页',mid,18,450,'end'));
    s+=step(3,line(59,215,573,215)+t(59,252,'只比较做完的人',mid,20)+t(575,252,'第 5 页',mid,18,450,'end')+
      t(59,293,'允许用 Copilot 的一组平均用时少了',white,21)+m(567,293,'55.8%',mint,24,'end'));
    s+=t(645,147,'我的作业还要做什么',blue,21,600);
    ['查资料','写报告'].forEach((a,i)=>{
      const y=201+i*64;
      s+=step(4,(i?line(646,230,979,230):'')+t(645,y,a,white,23,600)+t(976,y,'论文没测',amber,20,500,'end'));
    });
    s+=step(4,t(36,387,'写进论文时',mint,22,600)+line(191,378,233,378,mint,2)+t(262,387,'可以引用这道题的结果，不能据此说整份作业能省一半时间。',white,22));
    }
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" width="100%" height="100%" style="display:block;font-family:-apple-system,BlinkMacSystemFont,PingFang SC,Microsoft YaHei,sans-serif;font-variant-numeric:tabular-nums">'+rect(0,0,W,H,bg)+s+'</svg>';
};
