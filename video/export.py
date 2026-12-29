"""Render Course + Seats, then encode chapter MP4s on precise frame boundaries."""
import os,subprocess,json,pathlib
p=pathlib.Path
def run(*args):
 subprocess.run(args,check=True)
def render(comp,name):
 extra=['--browser-executable='+os.environ['BROWSER_BIN']] if os.environ.get('BROWSER_BIN') else []
 run('node_modules/.bin/remotion' + ('.cmd' if os.name=='nt' else ''),'render','src/index.tsx',comp,'../media/'+name+'.mp4','--concurrency='+os.getenv('JOBS','6'),'--crf=19','--audio-bitrate=160k','--overwrite',*extra)
render('Seats','seats')
render('CopilotReplay','copilot')
render('Course','course')
for i,(s,n) in enumerate(json.loads(p('cuts.json').read_text())):
 run('ffmpeg','-loglevel','error','-y','-ss',str(s/30),'-i','../media/course.mp4','-t',str(n/30),'-c:v','libx264','-threads','8','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',f'../media/{i+1:02}.mp4')
