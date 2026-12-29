import React from 'react';
import {AbsoluteFill,Composition,OffthreadVideo,registerRoot,Sequence,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import cuts from './timing.json';
import './art.js';
import {CaptionTest, CaptionPair} from './CaptionTest';

const font='-apple-system, BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';
const mono='Menlo,Consolas,monospace';
const num=(n:number)=>String(n).padStart(2,'0');
const titles=['电脑快满了，先查哪里？', 'GitHub Copilot 简介','第一次用，装哪个就够了？', '一句话，怎么把事情说清楚？', '换个对话，还要从头讲吗？', '怎样让它按我的方法查论文？', '评估与策划 · 30 秒短片，先做哪一镜？', 'Agent 比较 · 做这段视频，选哪一个？', '弹出“允许执行”，能点吗？', '下载了代码，怎么跑起来？', '听说新技术更快，值得换吗？', '做个能转、能撤销的魔方', '一条线怎么变成一只瓶子？', '两小时的作业，一小时就能写完？', '石家河里 · 2046'];
const film:Record<number,string[]>={
 9:['换个角度看','按相反顺序转回来','打乱 16 步','撤销一步','倒着走回去','没有记录怎么办？'],
 10:['画半边轮廓','转一圈','瓶壁厚 3 毫米','磨圆瓶口','上釉','看反光'],
 12:['两馆上空','稻田低飞','博物馆入口','朱家泊水岸','石北路街铺','东河夜景']
};
const ease=(x:number)=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3);
const Section=({id}:{id:number})=>{
 const f=useCurrentFrame(), {width}=useVideoConfig(), c=cuts[id-1];
 const j=c.shots.reduce((n,x,k)=>f>=x.start?k:n,0), line=c.shots[j];
 const caption=line.subs.find(v=>v.fromFrame<=f&&v.toFrame>f);
 const key=Number(c.id)||c.id;
 const local=f-line.start,p=local/line.n,enter=ease(local/13), filme=film[Number(key)];
 const plate=(globalThis as any).coursePlate;
 return <AbsoluteFill style={{background:'#0c1624',fontFamily:font,color:'#f3f8fc',overflow:'hidden'}}>
 {filme&&<OffthreadVideo src={staticFile('footage/'+c.id+'.mp4')} muted style={{position:'absolute',width:'100%',height:'100%'}}/>}
 <div style={{width:1920,height:1080,position:'absolute',transformOrigin:'top left',transform:'scale('+width/1920+')'}}>
 {filme?<><AbsoluteFill style={{background:'linear-gradient(180deg,rgba(6,14,25,0.55),transparent 19%,transparent 76%,rgba(6,14,25,0.68))'}}/>
 {key===9?<div style={{position:'absolute',left:0,top:0,width:1920,height:99,background:'#0d1928'}}/>:null}
 <div style={{position:'absolute',left:76,top:key===9?26:55,display:'flex',alignItems:'center',fontSize:32,fontWeight:600,textShadow:'0 1px 6px #0009'}}>
 <span>{titles[id-1]}</span><span style={{margin:'0 28px',width:1,height:31,background:'#f3f7f9a8'}}/>
 <span style={{fontFamily:mono,fontSize:26,marginRight:20}}>{num(j+1)} / 06</span>
 <span style={{opacity:enter,transform:'translateX('+((1-enter)*14)+'px)'}}>{filme[j]}</span></div>
 <div style={{position:'absolute',right:76,top:key===9?47:76,display:'flex',gap:8}}>{filme.map((_,k)=><div key={k} style={{height:5,width:48,background:'#ffffff55'}}><div style={{height:5,background:'white',width:100*(k===j?p:k<j?1:0)+'%'}}/></div>)}</div></>:
 <><div style={{position:'absolute',left:93,top:58,right:93,display:'flex',alignItems:'center',gap:28}}>
 <span style={{fontFamily:mono,fontSize:35,color:'#71dbd1'}}>{c.id}</span><span style={{fontSize:47,fontWeight:600}}>{titles[id-1]}</span>
 <span style={{marginLeft:'auto',fontFamily:mono,fontSize:24,color:'#a2b7cd'}}>TERATEAMS　 /　 COPILOT</span></div>
 {key==='05B'&&(j===0||j===6)
  ?<Sequence from={line.start} durationInFrames={line.n}><CaptionPair result={j===6}/></Sequence>
  :<div style={{position:'absolute',top:158,left:92,width:1736,height:718,opacity:ease((f+5)/18)}} dangerouslySetInnerHTML={{__html:plate(key,j,p)}}/>}
 <div style={{position:'absolute',top:907,left:92,right:92,display:'flex',gap:9}}>{c.shots.map((_,k)=><div key={k} style={{height:4,flex:1,background:'#293d52'}}><div style={{height:4,background:'#66d7c9',width:100*(j>k?1:j===k?p:0)+'%'}}/></div>)}</div></>}
 {caption&&<div style={{position:'absolute',bottom:56,left:60,right:60,display:'flex',justifyContent:'center'}}>
 <div style={{fontSize:46,fontWeight:550,letterSpacing:1.5,lineHeight:1.4,padding:'7px 23px 9px',background:filme?'rgba(4,13,23,0.78)':'transparent',borderRadius:6}}>{caption.text}</div></div>}
 </div>
 {c.shots.map(s=><Sequence from={s.start+s.offset} durationInFrames={s.n-s.offset} key={s.file}><Audio src={staticFile(s.file)}/></Sequence>)}
 </AbsoluteFill>
};
const Course=()=> <AbsoluteFill>{cuts.map((s,k)=><Sequence key={k} from={s.start} durationInFrames={s.n}><Section id={k+1}/></Sequence>)}</AbsoluteFill>
const base={fps:30,width:1920,height:1080};
const Root=()=> <>
 <Composition {...base} id="CaptionA" component={CaptionTest} defaultProps={{bottom:false}} durationInFrames={150}/>
 <Composition {...base} id="CaptionB" component={CaptionTest} defaultProps={{bottom:true}} durationInFrames={150}/>
 {cuts.map((c,k)=><Composition key={k} {...base} {...(c.id==='12'?{width:3840,height:2160}:{})} id={'Part'+c.id} component={Section} defaultProps={{id:k+1}} durationInFrames={c.n}/>)}
 <Composition {...base} id="Course" component={Course} durationInFrames={cuts.reduce((s,c)=>s+c.n,0)}/>
 </>;
registerRoot(Root);
