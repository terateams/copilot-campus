import React from 'react'
import {Img,staticFile,useCurrentFrame} from 'remotion'
import {Seats,ink,blue,yellow,ramp,red} from './Seats'
import {boards,designs} from './boards'
const accent=['#bed2ff',yellow,'#99ebce','#ffac94']
const box={border:'4px solid '+ink,borderRadius:22,boxShadow:'0 10px 0 '+ink}
export const Visual=({id,n}:{id:number,n:number})=>{
 const f=useCurrentFrame()
 const t=f/n
 const items=boards[id].slice(2)
 id=designs[id]
 const show=(i:number)=>({opacity:ramp(f-5-i*n*.19),translate:'0 '+(1-ramp(f-5-i*n*.19))*23+'px'})
 if([0,3,32,44,47].includes(id))return <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'0 90px 0 38px'}}>
 <div style={{display:'flex',flexDirection:'column',gap:18}}>{items.map((v,i)=><div key={v} style={{...show(i),fontSize:id===0?82:60,backgroundColor:i===2?yellow:'transparent',fontWeight:850,padding:'3px 25px',width:'fit-content',rotate:i===2?'-1deg':''}}>{v}</div>)}</div>
 <Img src={staticFile('study.svg')} style={{height:530,translate:'0 '+(Math.sin(f/40)*9)+'px',scale:1+.035*t}}/></div>
 if(id===12||id===13)return <div style={{paddingTop:52}}><Seats phase={id===12?0:Math.min(3,Math.floor(t*5))}/><div style={{fontSize:43,textAlign:'center',marginTop:74,fontWeight:700,color:blue}}>{id===12?'先看报名状态，再核对编号。':'有效报名　S01　S02　S04　S05　S06'}</div></div>
 if([7,16,18,21,26,27,38].includes(id))return <div style={{...box,background:ink,color:'#fcfaf0',padding:'37px 64px',fontFamily:'Menlo,Consolas,monospace',fontWeight:550}}>
 <div style={{display:'flex',gap:14,marginBottom:24}}>{['#ff7053',yellow,'#8be6c8'].map(col=><div key={col} style={{width:22,height:22,borderRadius:50,background:col}}/>)}</div>
 {items.map((v,i)=><div key={i} style={{...show(i),lineHeight:1.65,fontSize:49,color:i===items.length-1?yellow:i===0?'#8be6c8':'white',whiteSpace:'pre'}}>{v.slice(0,Math.ceil(ramp(f-7-i*n*.19,0,Math.min(n*.18,32))*v.length))}<span style={{opacity:(f%30<16&&i===Math.min(items.length-1,Math.floor((f-7)/(n*.19))))?1:0}}>▏</span></div>)}</div>
 if(id===33||id===34||id===15)return <div style={{display:'flex',gap:62,alignItems:'center'}}>
 <div style={{flex:1}}>{items.slice(0,2).map((v,i)=><div key={v} style={{...show(i),marginBlock:29,fontSize:47,fontWeight:750}}>{v}
 <div style={{height:68,borderRadius:8,background:'#dbe3f1',overflow:'hidden',display:'flex'}}>
 <div style={{width:(id===34?50:0)+'%'}}>{i===0&&id===34&&<div style={{height:'100%',marginLeft:'auto',background:blue,width:ramp(f-6,0,40)*90+'%'}}/>}</div>
 {!(id===34&&i===0)&&<div style={{height:'100%',background:i===0?blue:id===34?red:'#22ab88',width:ramp(f-6-i*n*.19,0,40)*((id===15?[25,100]:id===33?[100,44.24]:[0,42.75])[i])+'%'}}/>}</div></div>)}</div>
 <div style={{...box,...show(2),width:544,padding:'52px 16px',background:yellow,textAlign:'center',fontWeight:800,fontSize:54}}>{items[2]}<div style={{fontSize:34,fontWeight:600,marginTop:28}}>{id===33?'95 名职业开发者 · 只比较完成者':id===34?'估计的用时变化':'预期、实测、证据逐项对照'}</div></div></div>
 if([37,40,41,42,43].includes(id)){
 const spans=id===37?[4,10,6]:id===40?[50,10,30]:id===41?[45,15,30]:id===42?[35,10,15,30]:[25,10,25,30]
 return <div><div style={{display:'flex',gap:4,position:'relative'}}>{items.map((v,i)=><div key={v} style={{background:accent[i],flex:spans[i],height:151,display:'grid',placeItems:'center',fontSize:40,fontWeight:800,border:'3px solid '+ink}}>{spans[i]} {id===37?'秒':'分'}</div>)}<div style={{position:'absolute',top:-26,bottom:-26,width:7,background:ink,left:t*100+'%'}}/></div>
 <div style={{display:'flex',justifyContent:'space-between',fontSize:40,marginTop:65,fontWeight:700}}>{items.map((v,i)=><div key={v} style={{...show(i),borderBottom:'10px solid '+accent[i],paddingBottom:16}}>{v}</div>)}</div></div>
 }
 if([1,8,10,14,19,24,25,30,35,39,46].includes(id))return <div style={{display:'flex',gap:50,alignItems:'center'}}>{items.map((v,i)=><div key={v} style={{...box,...show(i),flex:1,background:accent[i],height:328,display:'flex',padding:38,justifyContent:'space-between',flexDirection:'column',fontSize:51,fontWeight:850}}><span style={{fontFamily:'Menlo,monospace',fontSize:42}}>0{i+1} {i<2?'→':'✳'}</span>{v}</div>)}</div>
 return <div style={{display:'flex',gap:19,flexDirection:'column',width:'100%'}}>{items.map((v,i)=><div key={v} style={{...show(i),display:'flex',gap:36,alignItems:'center',padding:'10px 26px 10px 18px',borderBottom:'3px solid '+ink,fontSize:52,fontWeight:750,background:i===2?yellow:'transparent',minHeight:110}}>
 <div style={{fontSize:31,color:'white',background:i===2&&[28,29,45].includes(id)?red:blue,padding:'9px 16px',fontFamily:'Menlo,monospace',borderRadius:12}}>0{i+1}</div>{v}</div>)}</div>
}
