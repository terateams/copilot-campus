"""python3 -m pip install markdown. Run from the project root."""
from pathlib import Path
import re,html,json
import markdown
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
inventory=json.loads(Path('cases/cutmac/inventory.json').read_text())
Path('src/inventory.js').write_text('const sampleInventory = '+json.dumps(inventory,ensure_ascii=False,indent=2)+';\n')
skill=Path('.github/skills/assess-and-plan/SKILL.md')
with ZipFile('cases/planning/assess-and-plan.zip','w') as archive:
 info=ZipInfo(skill.as_posix())
 info.external_attr=0o100644 << 16
 archive.writestr(info,skill.read_bytes(),compress_type=ZIP_DEFLATED)
styles="""
*{box-sizing:border-box} body{background:#fff;color:#132438;font:16px/1.75 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;margin:0;overflow-wrap:anywhere}
article{max-width:1020px;padding:35px 5vw 72px;margin:auto}h1,h2,h3{line-height:1.35}h1{font-size:1.9em}h2{margin-top:1.65em;padding-top:.9em;border-top:1px solid #cad6e3}h3{color:#194982}
a{color:#1659ac;text-underline-offset:4px}a.top{text-decoration:none;font-weight:700}blockquote{border-left:3px solid #3477c3;padding:.65em 1.1em;background:#f1f6fc;margin:1em 0}
details{border-top:1px solid #cbd6e3;margin:16px 0;padding:12px 0}summary{cursor:pointer;color:#1556a8;font-weight:600}summary p{margin:0}img{max-width:100%;height:auto;border-radius:6px}pre{border-radius:6px;padding:1em 1.4em;white-space:pre-wrap;background:#142440;color:#fff;line-height:1.55;overflow-wrap:anywhere}
code{font: .9em/1.65 Menlo,Consolas,monospace}table{border-collapse:collapse;width:100%;font-size:.9em;line-height:1.5}td,th{padding:.6em .8em;text-align:left;border-bottom:1px solid #ccd2de}th{background:#f1f5fa}tr{break-inside:avoid}li{margin:.4em 0}hr{border:none;border-bottom:1px solid #adb4bd}h1,h2,h3{break-after:avoid}article>div,details>div{overflow:auto}
@media(max-width:600px){body{font-size:16px}h1{font-size:1.65em}td,th{min-width:72px;padding:.5em}table{font-size:14px}article{padding:22px 16px}}
@media print{body{background:white;font-size:11pt}article{max-width:none;padding:0}pre{color:black;background:#eee}div{overflow:visible}a.top{display:none}}
"""
files=[*Path('cases').rglob('*.md'),Path('guide/setup.md'),Path('guide/teacher.md'),Path('video/README.md'),*Path('.github/skills').glob('*/SKILL.md')]
targets={'research-audit':'research','assess-and-plan':'planning'}
chapters={'agents':'05B','cube':'09','cutmac':'01','github':'08','environment':'07','knowledge':'04','modeling':'10','planning':'05A','research':'11','shijiahe':'12'}
for path in files:
 if 'node_modules' in path.parts or '.venv' in path.parts:continue
 name=str(path.with_suffix(''))
 output=path.with_suffix('.html')
 if path.name=='SKILL.md':
  name='cases/'+targets[path.parent.name]+'/skill'
  output=Path(name+'.html')
 root='../'*name.count('/')
 chapter=chapters.get(Path(name).parent.name,{'guide/setup':'02','video/README':'10'}.get(name,''))
 back='#'+chapter if chapter else ''
 source=path.read_text()
 if source.startswith('---'):source='# '+('评估与策划' if path.parent.name=='assess-and-plan' else '研究与引用核查')+'\n\n```markdown\n'+source+'\n```'
 source=source.replace('<details>', '<details markdown="1">')
 doc=markdown.markdown(source,extensions=['tables','fenced_code','sane_lists','md_in_html'])
 if name=='guide/teacher':
  doc=re.sub(r'<h2>([^<]*<a href="../index.html#([0-9AB]+)">)',r'<h2 id="chapter-\2">\1',doc)
 def replace(m):
  href=m[1]
  clean=href.split('#')[0]
  for key,folder in targets.items():
   if clean.endswith('.github/skills/'+key+'/SKILL.md'):return 'href="'+root+'cases/'+folder+'/skill.html"'
  if clean.startswith('http') or not clean.endswith('.md'):return m[0]
  if (path.parent/clean).with_suffix('.html').exists() or (path.parent/clean).is_file():return 'href="'+href.replace('.md','.html')+'"'
  return m[0]
 doc=re.sub(r'href="([^"]+)"',replace,doc).replace('<table>','<div><table>').replace('</table>','</table></div>')
 title=html.escape(source.splitlines()[0].strip('# '))
 output.write_text(f'<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><style>{styles}</style><link rel="stylesheet" href="{root}src/terms.css?v=9"><script defer src="{root}src/terms-data.js?v=8"></script><script defer src="{root}src/terms.js?v=9"></script><article><button class="terms-open" type="button" title="术语图解 (G)" data-glossary>术语图解</button><a class="top" href="{root}index.html{back}">← GitHub Copilot　/　工程实践课</a>{doc}</article></html>')
