import {Cli} from './Cli'
import React from 'react'
import {AbsoluteFill,Sequence,Composition,registerRoot,useCurrentFrame,staticFile} from 'remotion'
import {Audio} from '@remotion/media'
import {boards,titles} from './boards'
import {Visual} from './Visual'
import {Pocket,paper,ink,blue,family,ramp} from './Seats'
import shots from './timing.json'
import cuts from '../cuts.json'
const num=(i:number)=>String(i+1).padStart(2,'0')
const ChapterShot=({id}:{id:number})=>{
 const frame=useCurrentFrame(),b=boards[id],ch=Math.floor(id/4),shot=shots[id]
 const subs=shot.subs.filter(([at])=>Number(at)<=frame)
 return <AbsoluteFill style={{fontFamily:family,color:ink,background:paper,padding:'60px 105px 0',fontVariantNumeric:'tabular-nums'}}>
 <Sequence from={6}><Audio src={staticFile(shot.f)}/></Sequence>
 <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',height:66,borderBottom:'3px solid '+ink,paddingBottom:27,fontWeight:800,fontSize:32}}>
 <div style={{display:'flex',alignItems:'center',gap:22}}><span style={{color:blue,fontFamily:'Menlo,monospace',fontSize:40}}>&gt;_</span> GitHub Copilot　/　大学实作课</div>
 <span style={{color:blue}}>{num(ch)}　{titles[ch]}　　 {id%4+1} / 4</span></div>
 <div style={{fontSize:86,lineHeight:1.28,fontWeight:900,marginTop:45,letterSpacing:-2,translate:'0 '+(1-ramp(frame,0,13))*14+'px'}}>{b[0]}</div>
 <div style={{fontWeight:600,color:blue,fontSize:41,marginTop:12}}>{b[1]}</div>
 <div style={{height:535,display:'flex',justifyContent:'center',flexDirection:'column',marginTop:4}}><Visual id={id} n={shot.n}/></div>
 <div style={{position:'absolute',left:0,top:911,right:0,bottom:0,background:ink,display:'flex',alignItems:'center',justifyContent:'center',fontSize:49,fontWeight:650,color:'white',paddingBottom:12}}>{subs.length?subs[subs.length-1][1]:''}</div>
 <div style={{position:'absolute',height:12,bottom:0,left:0,width:((id%4+frame/shot.n)*25)+'%',background:'#ffda44'}}/>
 </AbsoluteFill>
}
const Lesson=({chapter=0}:{chapter?:number})=><AbsoluteFill>{shots.map((s,i)=>chapter&&Math.floor(i/4)!==chapter-1?null:<Sequence key={i} from={s.start-(chapter?cuts[chapter-1][0]:0)} durationInFrames={s.n} name={boards[i][0]}><ChapterShot id={i}/></Sequence>)}</AbsoluteFill>
const base={fps:30,width:1920,height:1080}
const Root=()=> <>
 <Composition id="Course" component={Lesson} {...base} durationInFrames={shots.reduce((a,b)=>a+b.n,0)} defaultProps={{chapter:0}}/>
 {cuts.map(([,n],i)=><Composition id={'Lesson-'+num(i)} key={i} component={Lesson} durationInFrames={n} {...base} defaultProps={{chapter:i+1}}/>)}
 <Composition id="CopilotReplay" component={Cli} {...base} durationInFrames={1080}/>
 <Composition id="Seats" component={Pocket} {...base} durationInFrames={600}/>
</>
registerRoot(Root)
