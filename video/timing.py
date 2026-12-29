"""Run from video/. Rebuild the frame map, SRT and clip offsets after editing script.txt or replacing audio."""
from pathlib import Path
import json,math,subprocess,re
fps=30
lines=[x for x in Path('script.txt').read_text().splitlines() if x]
assert len(lines)==48
def stamp(frame):
 t=round(1000*frame/fps)
 return f'{t//3600000:02}:{t//60000%60:02}:{t//1000%60:02},{t%1000:03}'
out=[]; srt=[]; start=0; cuts=[]
for i,txt in enumerate(lines):
 f=f'voice/{i:02}.mp3'
 sec=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','public/'+f]))
 n=math.ceil(sec*fps)+17
 if i%4==0: cuts.append([start,0])
 cuts[-1][1]+=n
 parts=re.findall(r'[^，。！？]+[，。！？]?',txt)
 chunks=[]
 for a in parts:
  if chunks and len(chunks[-1]+a)<=23:chunks[-1]+=a
  else:chunks.append(a)
 def weight(x):return len(re.sub('[a-zA-Z]+', '字字字',x))
 ws=sum(map(weight,chunks)); cur=0;subs=[]
 for chunk in chunks:
  t=round((n-17)*cur/ws)+6
  cur+=weight(chunk)
  end=round((n-17)*cur/ws)+6
  subs.append([t,chunk])
  srt.append(f'{len(srt)+1}\n{stamp(start+t)} --> {stamp(start+end)}\n{chunk}\n')
 out.append(dict(start=start,n=n,f=f,subs=subs)); start+=n
assert max(n for _,n in cuts)<60*fps,cuts
Path('src/timing.json').write_text(json.dumps(out,ensure_ascii=False,indent=2))
Path('cuts.json').write_text(json.dumps(cuts))
Path('../media/course.srt').write_text('\n'.join(srt))
print(start,round(start/fps,2),[round(x[1]/fps,2) for x in cuts])
