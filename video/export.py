"""Render the Remotion compositions and make a continuous 1080p master."""
from pathlib import Path
import json,subprocess as sp,sys,os
os.chdir(Path(__file__).parent)
def run(*argv): sp.run([str(a) for a in argv],check=True)
cuts=json.loads(Path('src/timing.json').read_text())
inputs=[]
parts=[]
dest=Path('../media')
dest.mkdir(exist_ok=True)
for i,c in enumerate(cuts,1):
    name=c['id']
    output=dest/f'{name}.mp4'
    if '--assemble' not in sys.argv:
        extra=['--video-bitrate=15M','--concurrency=5'] if name=='12' else ['--crf=18','--concurrency=8']
        run('npx','remotion','render','src/index.tsx','Part'+name,output,'--overwrite','--audio-bitrate=160k',*extra)
    inputs+=['-i',str(output)]
    k=i-1
    frames=c['n']
    parts.extend([f'[{k}:v]scale=1920:1080:flags=lanczos,setsar=1,trim=end_frame={frames},setpts=PTS-STARTPTS[v{k}]',
                  f'[{k}:a]aresample=48000,apad,atrim=end_sample={frames*1600},asetpts=PTS-STARTPTS[a{k}]'])
parts.append(''.join(f'[v{k}][a{k}]' for k in range(len(cuts)))+f'concat=n={len(cuts)}:v=1:a=1[v][a]')
run('ffmpeg','-v','warning','-stats','-y',*inputs,'-filter_complex',';'.join(parts),'-map','[v]','-map','[a]','-r','30','-c:v','libx264','-pix_fmt','yuv420p','-preset','fast','-crf','19','-maxrate','5200k','-bufsize','8M','-c:a','aac','-b:a','160k','-movflags','+faststart',dest/'course.mp4')
