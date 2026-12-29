// 课堂虚构数据。输入是固定的元数据清单，输出只写到终端。
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';

function review({type, days}) {
  if (!['缓存', '日志'].includes(type)) return '类型受保护或未知';
  if (!Number.isInteger(days) || days < 0) return '日期待核实';
  if (days <= 90) return '未超过 90 天';
  return '候选';
}

// 特别检查样本里没有出现的边界条件。
assert.equal(review({type: '日志', days: 90}), '未超过 90 天');
assert.equal(review({type: '日志', days: 91}), '候选');
assert.notEqual(review({type: '会话', days: 365}), '候选');
assert.notEqual(review({type: '其他', days: 365}), '候选');
assert.notEqual(review({type: '缓存'}), '候选');

const items = JSON.parse(readFileSync(new URL('./inventory.json', import.meta.url), 'utf8'));
const candidates = items.filter(item => review(item) === '候选');
const total = candidates.reduce((n, item) => n + item.gb, 0);
console.log('课堂虚构数据 · 只读预览');
console.log('候选清单');
for (const item of candidates) {
  console.log(item.id, item.type, item.days + ' 天', item.gb + ' GB');
}
console.log('共 ' + candidates.length + ' 项，候选占用 ' + total.toFixed(1) + ' GB，实际释放 0 GB。');
console.log('保留原因');
for (const item of items) {
  const result = review(item);
  if (result !== '候选') console.log(item.id, item.type, result);
}
