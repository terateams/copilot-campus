import React from 'react'
import {AbsoluteFill,useCurrentFrame} from 'remotion'
import {ink,blue,paper,yellow,family,ramp} from './Seats'
import record from './cli.json'
const titles=['值班同学问，有效报名几人？','答对了。可是，问题藏了答案','撤掉暗示，开一个新会话','两次都答对，证据足够了吗？']
const prompts=['只计 ACTIVE，编号去掉两端普通空格后排空、去重。','第二行说明不计入的三条数据行序号和原因','先给总数，再逐行说明每一条排除记录的数据行号和理由','两次问答共用同一张表。现在换方法，核对数据和口径。']
const foot=['第一轮　/　要求只返回三行，不输出完整名单。','找到了吗？“三条”已经告诉了助手要排除多少行。','第二轮　/　只给判断规则，没有指定异常数量。','独立实现仍共享业务规则。再问一次，取消是否覆盖旧记录？']
export const Cli=()=>{
 const f=useCurrentFrame(),i=Math.floor(f/270),local=f%270
 const text=[record.table,record.first,record.second,'$ python3 lab/check_sql.py\n5\n\n手工核对　→　去掉第 3、4、5 行'][i]
 const prompt=prompts[i]
 return <AbsoluteFill style={{fontFamily:family,color:ink,background:paper,padding:'60px 105px'}}>
 <div style={{display:'flex',justifyContent:'space-between',fontSize:36,fontWeight:800,color:blue}}><span>GitHub Copilot CLI　/　两次真实问答 · 动画回放</span><span>0{i+1} / 04</span></div>
 <h1 style={{fontSize:75,margin:'36px 0'}}>{titles[i]}</h1>
 <div style={{fontSize:43,fontWeight:700,lineHeight:1.5,display:'flex',alignItems:'center',gap:25}}><span style={{padding:'8px 21px',background:yellow}}>{i===3?'复核':'提问摘录'}</span><span>{i===1?<>{prompt.split('三条')[0]}<b style={{background:local>=110?'#ffab85':'transparent'}}>三条</b>{prompt.split('三条')[1]}</>:prompt}</span></div>
 <div style={{marginTop:38,height:445,borderRadius:22,background:ink,color:'white',padding:'32px 58px',fontWeight:650}}>
 <div style={{fontSize:31,color:'#8fe8cb',fontFamily:'Menlo,monospace',marginBottom:26}}>{['INPUT    /    signups.csv    ·    8 ROWS','OUTPUT   /    copilot   ·   01','OUTPUT   /    copilot   ·   02','CHECK    /    SQLite'][i]}</div>
 {i===0?<div style={{display:'grid',gridAutoFlow:'column',gridTemplateRows:'repeat(4,1fr)',gap:19,fontSize:40,fontFamily:'Menlo,monospace'}}>{record.table.split('\n').slice(1).map((row,n)=><div style={{opacity:ramp(local-n*9)}} key={n}><span style={{color:'#acc5ff'}}>0{n+1}　</span>{row}</div>)}</div>:<div style={{whiteSpace:'pre-wrap',fontSize:49,lineHeight:1.66}}>{text.slice(0,Math.ceil(ramp(local,9,123)*text.length))}<span style={{color:yellow,opacity:local%30<16?1:0}}>▏</span></div>}
 </div>
 <div style={{fontSize:42,fontWeight:750,marginTop:49,color:blue,opacity:ramp(local,112,128)}}>{foot[i]}</div>
 <div style={{position:'absolute',bottom:0,left:0,height:16,width:100*(f+1)/1080+'%',backgroundColor:blue}}/>
 </AbsoluteFill>
}
