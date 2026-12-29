// Display one view at a time so the lecturer can switch without losing the current question.
function mountCompare(root){
 const diagram=root.querySelector('figure');
 const handoff='https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-third-party-coding-agents';
 const rows=[
  ['Codex','OpenAI','能在本机改代码，直接运行渲染命令。','今晚就要交，我想直接拿到两版样片。','GitHub 上派任务',handoff],
  ['OpenCode','Plan / Build','可以先看计划，确认后再切换到修改模式。','刚接手，得先弄清改一处会不会影响六个镜头。','选模型来源','https://opencode.ai/docs/providers/#copilot'],
  ['Pi','终端助手','可以给常用操作加一条自定义命令。','反复试字幕位置，想用 /shot3 重做第三镜。','选模型来源','https://pi.dev/docs/latest/providers'],
  ['DSH','DeepSeek Harness','用插件组合自己需要的工具。','想在一处选素材、看预览，愿意自己配插件。','社区插件','https://github.com/deepseek-ai/deepseek-harness/discussions/5529'],
  ['Claude','Claude Code','用项目说明和 Skill 留下团队的检查方法。','做系列课，把“字幕避开标线”写进 CLAUDE.md。','GitHub 上派任务',handoff]
 ];
 const table=document.createElement('div');table.className='compare-sheet';table.hidden=true;
 const heads=['助手','用起来有什么特点？','做青釉瓶短片，什么时候选它？','Copilot 接入'];
 table.innerHTML='<table><thead><tr>'+heads.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(([name,sub,a,b,c,url])=>
 '<tr><th data-no-terms scope="row"><button class="term-ref" data-term="'+name.toLowerCase()+'" aria-haspopup="dialog" title="查看 '+name+' 图解">'+name+'</button><small>'+sub+'</small></th><td>'+a+'</td><td>'+b+'</td><td><a target="_blank" rel="noopener" href="'+url+'">'+c+' ↗</a></td></tr>').join('')+
 '</tbody></table><p>这些助手的能力有重叠。/shot3 是自定义示例。最后一列的“派任务”指 GitHub 上的入口。</p>';
 const routes=document.createElement('div');routes.className='agent-routes';routes.hidden=true;
 routes.innerHTML='<h2>Copilot API 可以给多个第三方 Agent 提供模型服务</h2>'+
 '<ol><li><b>以 OpenCode 为例</b><div>输入 <code>/connect</code>，选 GitHub Copilot，按浏览器提示授权。回到工具里选一个账号可用的模型。</div></li>'+
 '<li><b>先试一句话</b><div>“只读 cases/modeling/README.md，第三镜从哪一秒开始？”对照分镜表，应是第 10 秒。再看界面上的模型来源。</div></li>'+
 '<li><b>把任务交给另一个助手</b><div>在 GitHub 仓库的 Agents 页，选 Codex 或 Claude，交代“给字幕加一个位置选项”。需有相应的付费计划并开通预览。</div></li></ol>'+
 '<p>先看账号权益、组织限制和插件来源。订阅不等于一把通用 API Key。不要把登录凭据贴给助手。</p>';
 const switcher=document.createElement('div');switcher.className='compare-choices';
 switcher.setAttribute('role','group');switcher.setAttribute('aria-label','比较方式');
 const panels=[diagram,table,routes];
 ['选型图','比较表','接入方法'].forEach((text,i)=>{
   const b=document.createElement('button');b.type='button';b.textContent=text;
   b.setAttribute('aria-pressed',String(i===0));b.addEventListener('click',()=>{
    panels.forEach((x,j)=>{x.hidden=i!==j;switcher.children[j].setAttribute('aria-pressed',String(i===j))});
   });switcher.appendChild(b)
 });
 diagram.before(switcher);diagram.after(table,routes);
}
