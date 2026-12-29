import {test} from 'node:test';
import assert from 'node:assert/strict';
import {solved,turn,faces,isSolved,inverse,rewind,scramble} from './logic.js';

function run(moves) {
  const tiles = solved();
  for (const move of moves) turn(tiles,move);
  return tiles;
}
test('右面顺时针把前侧右上角转到上侧右后角',()=>{
  const cube = solved();
  const tile = cube.find(t=>t.face==='F' && t.p.join()==='1,1,1');
  turn(cube,'R');
  assert.deepEqual(tile.p,[1,1,-1]);
  assert.deepEqual(tile.n,[0,1,0]);
  assert.equal(isSolved(cube),false);
});
test('6 个面分别旋转四次或转动后做逆操作，54 片完全一致',()=>{
  for(const face of Object.keys(faces)){
    for(const move of [face,inverse(face)]) {
      assert.deepEqual(run([move,inverse(move)]),solved());
      assert.deepEqual(run(Array(4).fill(move)),solved());
    }
  }
});
test('右手公式重复六次归位，一次不会归位',()=>{
  const formula=['R','U',"R'","U'"];
  assert.equal(isSolved(run(formula)),false);
  assert.deepEqual(run(Array(6).fill(formula).flat()),solved());
});
test('连续 1024 步，每个色片都在独立且合法的位置，逆序撤回后完全一致',()=>{
  const moves=scramble(1024);
  const cube=run(moves);
  assert.equal(new Set(cube.map(t=>[...t.p,...t.n].join())).size,54);
  for(const {p,n} of cube){
    assert.ok([...p,...n].every(v=>[-1,0,1].includes(v)));
    assert.equal(n.filter(Boolean).length,1);
    assert.equal(p.reduce((sum,v,i)=>sum+v*n[i],0),1);
  }
  assert.equal(moves.length,1024);
  assert.equal(moves.some((m,i)=>i>0 && m[0]===moves[i-1][0]),false);
  for (const move of rewind(moves)) turn(cube,move);
  assert.deepEqual(cube,solved());
});
