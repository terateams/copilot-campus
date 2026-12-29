// 沿着 x、y、z 正方向分别是右、上、前。
export const faces = {
  R: [0, 1, '右', '#f25348'], L: [0, -1, '左', '#ff9736'],
  U: [1, 1, '上', '#f6f9fc'], D: [1, -1, '下', '#ffd441'],
  F: [2, 1, '前', '#05c397'], B: [2, -1, '后', '#438afa']
};

export function solved() {
  const tiles = [];
  for (const [face, [axis, side]] of Object.entries(faces)) {
    const n = [0,0,0];
    n[axis] = side;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const p = n.slice();
      p[(axis + 1) % 3] = a;
      p[(axis + 2) % 3] = b;
      tiles.push({face, p, n: n.slice()});
    }
  }
  return tiles;
}

export function rotation(move) {
  const [axis, side] = faces[move[0]];
  return {axis, side, direction: move.endsWith("'") ? side : -side};
}

// 只交换坐标并改变符号，每一步都保持整数。显示动画用浮点数。
export function turn(tiles, move) {
  const {axis, side, direction} = rotation(move);
  const i = (axis + 1) % 3, j = (axis + 2) % 3;
  for (const {p,n} of tiles) if (p[axis] === side) {
    for (const v of [p,n]) [v[i],v[j]] = [-direction*v[j] || 0, direction*v[i] || 0];
  }
}

export function isSolved(tiles) {
  return tiles.every(({face,n}) => {
    const [axis,side] = faces[face];
    return n[axis] === side;
  });
}

export const inverse = move => move.length === 2 ? move[0] : move + "'";
export const rewind = moves => moves.slice().reverse().map(inverse);

export function scramble(length = 16) {
  const result = [];
  while (result.length < length) {
    const face = Object.keys(faces)[Math.floor(Math.random()*6)];
    if (result.at(-1)?.[0] !== face) result.push(Math.random() < 0.5 ? face : inverse(face));
  }
  return result;
}
