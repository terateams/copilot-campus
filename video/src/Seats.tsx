import React from "react"
import {AbsoluteFill,interpolate,useCurrentFrame} from "remotion"
export const ink='#142340',blue='#244fe7',yellow='#ffda44',paper='#faf8f0',red='#c93d28'
export const family='"PingFang SC","Microsoft YaHei","Noto Sans CJK SC", sans-serif'
export const ramp=(n:number,a=0,b=14)=>interpolate(n,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})
const Seat=({on}:{on:boolean})=><svg width="128" height="124" viewBox="0 0 120 120" fill="none" stroke={ink} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
<path d="M25 66V99M74 75V110M102 62V88M47 52V85" />
<path d="M22 64V28q0-9 9-7l37 10q9 2 9 11v35Z" fill={on?'#a5baff':'#ccd0d0'}/>
<path d="M22 64 52 48 103 61 74 77Z" fill={on?yellow:'#eee'}/>
<path d="m22 64 52 13 29-16v9L74 86 22 73Z" fill={on?'#ffae25':'#ddd'}/>
<path d="M22 41V22q0-8 8-6l37 10q8 2 8 11v16Z" fill={on?blue:'#bbb'}/>
</svg>
export const Seats=({phase}:{phase:number})=>{
 const data=['S01','S02','S03','S02','—','S04','S05','S06']
 const order=[2,4,3]
 return <div style={{display:'flex',gap:18,alignItems:'center',justifyContent:'center'}}>
 {data.map((d,i)=>{
 const j=order.indexOf(i),off=j>=0&&j<phase
 return <div key={i} style={{width:185,height:284,display:'flex',alignItems:'center',justifyContent:'center',gap:7,flexDirection:'column',fontSize:40,fontWeight:800,backgroundColor:off?'#fde7da':'white',border:'4px solid '+ink,borderRadius:16,translate:'0 '+(off?22:0)+'px',boxShadow:'0 9px 0 '+ink}}>
 <div style={{textDecoration:off?'line-through':'none'}}>{d}</div><Seat on={!off}/><div style={{color:off?red:blue,fontSize:30}}>{off?['已取消','空编号','重复'][j]:i===2?'取消':'ACTIVE'}</div></div>
 })}</div>
}
export const Pocket=()=>{
 const f=useCurrentFrame(),i=f<120?0:f<220?1:f<320?2:3
 return <AbsoluteFill style={{fontFamily:family,color:ink,background:paper,padding:105}}>
 <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',fontWeight:800,fontSize:42}}><span>夜读计划　/　自习室预约</span><span style={{color:blue}}>00:{String(Math.floor(f/30)).padStart(2,'0')}　/　00:20</span></div>
 <div style={{fontSize:112,fontWeight:900,margin:'65px 0 55px'}}>{f>=420?'今晚，预留五把椅子。':['八条记录，几把椅子？','第 3 行，已经取消','第 5 行，缺少编号','第 4 行，同一人报了两遍'][i]}</div>
 <div style={{translate:'0 '+(1-ramp(f))*32+'px'}}><Seats phase={i}/></div>
 <div style={{marginTop:94,display:'flex',alignItems:'center',justifyContent:'space-between',fontSize:54,fontWeight:700}}><span>{f<420?'有效状态　→　编号非空　→　同一编号只算一次':'有效报名 5 人　·　到场人数需要签到记录'}</span><b style={{padding:'15px 42px',background:yellow,fontSize:70}}>{8-i} {i===3?'人':'条'}</b></div>
 <div style={{position:'absolute',bottom:0,left:0,height:20,width:(f+1)/6+'%',backgroundColor:blue}}/>
 </AbsoluteFill>
}
