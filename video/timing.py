"""Recalculate cue boundaries from the edited speech files (30 fps)."""
from pathlib import Path
import json, re, math, subprocess
chapters = []
srt = []
clock = 0
def tc(frame):
    n=round(frame*1000/30)
    return f'{n//3600000:02}:{n//60000%60:02}:{n//1000%60:02},{n%1000:03}'
order='01 01A 02 03 04 05 05A 05B 06 07 08 09 10 11 12'.split()
texts=Path('script.txt').read_text().strip().split('\n\n')
assert len(texts)==len(order)
for key,text in zip(order,texts):
    i=int(key) if key.isdigit() else key
    shots=[]
    starts=([0,150,300,480,570,780,900] if i==9 else list(range(0,901,150)) if i in (10,12) else [])
    for j,line in enumerate(text.splitlines()):
        name=f'voice/{key}-{j+1}.mp3'
        seconds=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','public/'+name]))
        n=math.ceil(seconds*30)
        start=starts[j] if starts else sum(s['n'] for s in shots)
        dur=(starts[j+1]-start if starts else n+24)
        assert dur>n,(name,n,dur)
        offset=min(23, max(0,(dur-n)//2))
        parts=[]
        while len(line)>(27 if key=='05B' and 'Codex' in line else 22):
            choices = [m.end() for m in re.finditer(r'[，。？！]',line) if 6<=m.end()<=22 and len(line)-m.end()>=5]
            if key=='05A' and line.startswith('我要用 Remotion'):
                choices=[line.index('动画，')+3]
            k=min(choices,key=lambda z:abs(z-min(len(line)/2,19))) if choices else 17
            parts.append(line[:k])
            line=line[k:]
        parts.append(line)
        a=0
        subs=[]
        for k,piece in enumerate(parts):
            b=round(n*sum(len(x) for x in parts[:k+1])/sum(map(len,parts)))
            sub=piece.rstrip("，。")
            first=start+offset+a
            last=start+offset+b+(min(11,dur-offset-b-1) if k+1==len(parts) else 0)
            subs.append(dict(fromFrame=first,toFrame=last,text=sub))
            srt.append(f'{len(srt)+1}\n{tc(clock+first)} --> {tc(clock+last)}\n{sub}\n')
            a=b
        shots.append(dict(start=start,n=dur,offset=offset,file=name,subs=subs))
    total=sum(x['n'] for x in shots)
    assert total < 1800
    print(f'{key}',total,total/30)
    chapters.append(dict(id=key,n=total,start=clock,shots=shots))
    clock+=total
Path('src/timing.json').write_text(json.dumps(chapters,ensure_ascii=False,indent=2)+'\n')
Path('../media/course.srt').write_text('\n'.join(srt))
