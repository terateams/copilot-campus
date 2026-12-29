import React from 'react';
import {AbsoluteFill, Freeze, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import cuts from './timing.json';

const shot=cuts.find(c=>c.id==='10')!.shots[2];
const face='-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';
export const CaptionTest=({bottom,spoken=true}:{bottom:boolean;spoken?:boolean})=>{
  const frame=useCurrentFrame();
  // Both renders use the same 150 frames and spoken line. Only the caption moves.
  const place=bottom?{bottom:48,left:625}:{top:288,right:68};
  return <AbsoluteFill style={{width:1920,height:1080,background:'#0d1928',fontFamily:face}}>
    <OffthreadVideo muted trimBefore={shot.start} src={staticFile('footage/10.mp4')} style={{width:1920,height:1080}}/>
    {frame>=shot.offset && <div style={{position:'absolute',...place,width:670,padding:'12px 14px',background:'rgba(5,15,25,0.9)',color:'white',borderRadius:9,fontSize:50,lineHeight:1.36,fontWeight:550,textAlign:'center'}}>
      从上面看，瓶壁得有厚度。<br/>这里加三毫米。
    </div>}
    {spoken&&<Sequence from={shot.offset}><Audio src={staticFile(shot.file)}/></Sequence>}
  </AbsoluteFill>;
};

export const CaptionPair=({result}:{result:boolean})=>{
  const frame=useCurrentFrame();
  return <AbsoluteFill style={{fontFamily:face}}>
    <div style={{position:'absolute',left:92,top:187,fontSize:39,fontWeight:560,color:'#c6dbec'}}>{result?'同一帧对照　/　看瓶口右边的尺寸标记':'第三镜　/　两版各 5 秒，只换字幕位置'}</div>
    {[false,true].map((bottom,i)=><div key={i} style={{position:'absolute',left:92+i*888,top:285,width:848}}>
      <div style={{position:'relative',height:477,overflow:'hidden',borderRadius:10}}>
        <div style={{position:'absolute',transformOrigin:'top left',transform:'scale('+(848/1920)+')',width:1920,height:1080}}>
          <Freeze frame={shot.n-1} active={frame>=shot.n}><CaptionTest bottom={bottom} spoken={false}/></Freeze>
        </div>
      </div>
      <div style={{display:'flex',justifyContent:'space-between',paddingTop:23,fontSize:34,fontWeight:540,color:'#e5effc'}}>
        <span>{bottom?'B　字幕放底部':'A　字幕放右侧'}</span>
        {result&&frame>85&&<span style={{color:bottom?'#61dfc7':'#ffbf82'}}>{bottom?'标线和数字都看得清':'字幕盖住了数字'}</span>}
      </div>
    </div>)}
  </AbsoluteFill>;
};
