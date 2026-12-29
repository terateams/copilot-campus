"""python3 -m pip install markdown. Run from the project root."""
from pathlib import Path
import re,html,json
import markdown
styles="""
*{box-sizing:border-box} body{background:#fbf9f1;color:#152541;font:18px/1.8 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;margin:0;overflow-wrap:anywhere}
article{max-width:1020px;padding:35px 5vw 72px;margin:auto}h1,h2,h3{line-height:1.35}h1{font-size:2.05em}h2{margin-top:1.65em;padding-top:.9em;border-top:2px solid #182440}h3{color:#244ccc}
a{color:#184acc;text-underline-offset:4px}a.top{text-decoration:none;font-weight:700}blockquote{border-left:6px solid #244fe7;padding:.65em 1.1em;background:#e5edff;margin:1em 0}
pre{border-radius:12px;padding:1em 1.4em;white-space:pre-wrap;background:#142440;color:#fff;line-height:1.55;overflow-wrap:anywhere}
code{font: .9em/1.65 Menlo,Consolas,monospace}table{border-collapse:collapse;width:100%;font-size:.9em;line-height:1.5}td,th{padding:.6em .8em;text-align:left;border-bottom:1px solid #ccd2de}th{background:#e1e9fe}tr{break-inside:avoid}li{margin:.4em 0}hr{border:none;border-bottom:1px solid #adb4bd}h1,h2,h3{break-after:avoid}div{overflow:auto}
@media(max-width:600px){body{font-size:16px}h1{font-size:1.65em}td,th{min-width:72px;padding:.5em}table{font-size:14px}article{padding:22px 16px}}
@media print{body{background:white;font-size:11pt}article{max-width:none;padding:0}pre{color:black;background:#eee}div{overflow:visible}a.top{display:none}}
"""
for name in ['guide/setup','guide/teacher','lab/README','lab/acceptance','research/evidence','research/answer','research/README','lab/copilot/README','video/README','lab/replay/README']:
 path=Path(name+'.md')
 root='../'*name.count('/')
 doc=markdown.markdown(path.read_text(),extensions=['tables','fenced_code','sane_lists'])
 def replace(m):
  href=m[1]
  clean=href.split('#')[0]
  if clean.startswith('http') or '.github/' in clean or not clean.endswith('.md'):return m[0]
  if (path.parent/clean).with_suffix('.html').exists() or (path.parent/clean).is_file():return 'href="'+href.replace('.md','.html')+'"'
  return m[0]
 doc=re.sub(r'href="([^"]+)"',replace,doc).replace('<table>','<div><table>').replace('</table>','</table></div>')
 title=html.escape(path.read_text().splitlines()[0].strip('# '))
 path.with_suffix('.html').write_text(f'<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><style>{styles}</style><article><a class="top" href="{root}index.html">← GitHub Copilot　/　大学实作课</a>{doc}</article></html>')
p=Path('src/lessons.js')
p.write_text(p.read_text().split('const skillText=')[0]+'const skillText='+json.dumps(Path('.github/skills/check-signups/SKILL.md').read_text(),ensure_ascii=False)+'\n')
