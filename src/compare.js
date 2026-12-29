// Display one view at a time so the lecturer can switch without losing the current question.
function mountCompare(root){
 const diagram=root.querySelector('figure');
 const rows=[
  ['DSH','DeepSeek Harness','通过插件组合工作台，适合想自己配工具的人。','把查笔记和打开原文的工具装在一起。','社区插件','https://github.com/deepseek-ai/deepseek-harness/discussions/5529'],
  ['Pi','终端助手','起步时工具少，缺什么再用扩展补上。','加一条命令，按论文编号查页码。','模型来源','https://pi.dev/docs/latest/providers'],
  ['OpenCode','编程助手','先让 Plan 分析，再交给 Build 改文件。','先列出缺出处的句子，再给讲稿补链接。','直接连接','https://opencode.ai/docs/providers/#github-copilot'],
  ['Codex','OpenAI','在项目里改代码、运行测试，交回改动和结果。','写个脚本，检查每条引用有没有页码。','GitHub 上派任务','https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-third-party-coding-agents'],
  ['Claude','Anthropic','用项目说明和 Skill 约定反复核对的方法。','按相同规则，找出结论写过头的地方。','GitHub 上派任务','https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-third-party-coding-agents']
 ];
 const table=document.createElement('div');table.className='compare-sheet';table.hidden=true;
 const heads=['助手','它擅长什么','用它查论文，可以怎么做','Copilot 接入'];
 table.innerHTML='<table><thead><tr>'+heads.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(([name,sub,a,b,c,url])=>
 '<tr><th data-no-terms scope="row">'+name+'<small>'+sub+'</small></th><td>'+a+'</td><td>'+b+'</td><td><a target="_blank" rel="noopener" href="'+url+'">'+c+' ↗</a></td></tr>').join('')+
 '</tbody></table><p>任务示例各有侧重，能力会有重叠。最后一列是接入说明。Codex、Claude 指 GitHub 上可委派的助手。</p>';
 const routes=document.createElement('div');routes.className='agent-routes';routes.hidden=true;
 routes.innerHTML='<h2>Copilot API 可以给多个第三方 Agent 提供模型服务</h2>'+
 '<ol><li><b>以 OpenCode 为例</b><div>输入 <code>/connect</code>，选 GitHub Copilot，按浏览器提示授权。回到工具里选一个账号可用的模型。</div></li>'+
 '<li><b>先试一句话</b><div>“只读公开的论文笔记，55.8% 在哪一页？” 回答后，打开第 5 页核对。再确认界面上选的模型来源还是 GitHub Copilot。</div></li>'+
 '<li><b>把任务交给另一个助手</b><div>在 GitHub 仓库的 Agents 页，可以把任务交给 Codex 或 Claude。需要相应的付费计划并启用该功能，目前是公开预览。</div></li></ol>'+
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
