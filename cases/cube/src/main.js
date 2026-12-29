import * as THREE from 'three';
import {RoundedBoxGeometry} from '../node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {faces, solved, rotation, isSolved, turn, inverse, rewind, scramble} from './logic.js';

const $ = id => document.getElementById(id);
const canvas = document.querySelector('canvas');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true});
} catch (error) {
  $('stage').textContent = '请在支持 WebGL 2 的浏览器中打开，并启用硬件加速。';
  throw error;
}
renderer.setPixelRatio(Math.min(2,window.devicePixelRatio));
const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-4,4,3,-3,.1,40);
const model = new THREE.Group();
const pivot = new THREE.Group();
scene.add(model);
model.add(pivot);
scene.add(new THREE.HemisphereLight(0xffffff,0xd8e5fc,1.85));
function light(color, intensity, x,y,z) {
  const source = new THREE.DirectionalLight(color,intensity);
  source.position.set(x,y,z);
  scene.add(source);
}
light(0xffffff,1.77,3,6,5);
light(0x99ceff,1.12,-4,1,-3);
const tiles = solved();
const body = new RoundedBoxGeometry(.993,.993,.993,2,.072);
const plastic = new THREE.MeshStandardMaterial({color:0x142033, roughness:.37});
const plate = new RoundedBoxGeometry(.865,.865,.056,2,.027);
const materials = {};
const nodes = [];
for(let x=-1;x<=1;x++) for(let y=-1;y<=1;y++) for(let z=-1;z<=1;z++){
  if(!x && !y && !z) continue;
  const mesh = new THREE.Mesh(body,plastic);
  mesh.position.set(x,y,z);
  model.add(mesh);
  nodes.push({p:[x,y,z],mesh});
}
for (const tile of tiles) {
  const color = faces[tile.face][3];
  materials[color] ??= new THREE.MeshStandardMaterial({color, roughness:.38});
  const mesh = new THREE.Mesh(plate,materials[color]);
  model.add(mesh);
  nodes.push({p:tile.p,n:tile.n,mesh});
}

const forward = new THREE.Vector3(0,0,1);
function sync(){
  for (const {p,n,mesh} of nodes){
    model.add(mesh);
    mesh.position.fromArray(p);
    if(n) {
      const normal = new THREE.Vector3(...n);
      mesh.position.addScaledVector(normal,.472);
      mesh.quaternion.setFromUnitVectors(forward,normal);
    }
  }
}
sync();
function draw(){ renderer.render(scene,camera); }
let yaw, pitch;
function orbit(a=.65,b=.47) {
  yaw = a;
  pitch = Math.max(-1.53,Math.min(1.53,b));
  camera.position.setFromSphericalCoords(11,Math.PI/2-pitch,yaw);
  camera.lookAt(0,0,0);
  draw();
}
$('home').onclick = () => orbit();
let drag;
canvas.onpointerdown = e => { canvas.setPointerCapture(e.pointerId); drag = [e.clientX,e.clientY,yaw,pitch]; };
canvas.onpointermove = e => {
  if(drag) orbit(drag[2]-(e.clientX-drag[0])*.008,drag[3]+(e.clientY-drag[1])*.008);
};
canvas.onlostpointercapture = () => {drag=null};
new ResizeObserver(()=>{
  const w = canvas.clientWidth, h = canvas.clientHeight;
  renderer.setSize(w,h,false);
  const s = Math.max(3.06,2.7*h/w);
  Object.assign(camera,{left:-s*w/h,right:s*w/h,top:s,bottom:-s});
  camera.updateProjectionMatrix();
  draw();
}).observe(canvas);
orbit();

let mode = '';
const history = [], buttons = new Map();
for (const [face,[,,label,color]] of Object.entries(faces)) {
  const el = document.createElement('span');
  el.className = 'face';
  el.textContent = label;
  el.style.setProperty('--color',color);
  $('moves').append(el);
  for(const move of [face,inverse(face)]) {
    const button = document.createElement('button');
    button.textContent = move.replace("'","′");
    button.title = label + '面' + (move===face?'顺':'逆') + '时针';
    button.onclick = () => play([move],'转动中',610);
    buttons.set(move,button);
    $('moves').append(button);
  }
}

function display(move='') {
  $('state').textContent = mode || (isSolved(tiles)?'已复原':'待复原');
  $('state').dataset.mode = mode || !isSolved(tiles) ? 'active' : '';
  $('operation').textContent = move.replace("'","′");
  for(const [id,title] of [['shuffle','打乱中'],['undo','撤销中'],['restore','逆序复原中']]){
    $(id).disabled = !!mode || (id!=='shuffle' && !history.length);
    $(id).classList.toggle('active',title===mode);
  }
  for(const [key,button] of buttons){
    button.disabled = !!mode;
    button.classList.toggle('active',key===move);
  }
  $('count').textContent = history.length + ' 步';
  const log = $('log');
  log.replaceChildren(...history.slice(-60).map(item=>{
    const li = document.createElement('li');
    li.textContent = item.replace("'","′");
    return li;
  }));
  log.scrollLeft = log.scrollWidth;
}

function play(sequence,title,duration,backwards=false){
  if(mode || !sequence.length) return;
  mode=title;
  let i=0;
  function next(start) {
    const move=sequence[i++];
    display(move);
    const {axis,side,direction}=rotation(move);
    pivot.rotation.set(0,0,0);
    for(const {p,mesh} of nodes) if(p[axis]===side) pivot.add(mesh);
    function frame(now) {
      const t=Math.min(1,Math.max(0,(now-start)/duration));
      pivot.rotation['xyz'[axis]] = direction * Math.PI/2 * t*t*(3-2*t);
      if(t<1){draw();requestAnimationFrame(frame);return;}
      turn(tiles,move);
      if(backwards) history.pop();
      else history.push(move);
      sync();
      draw();
      if(i<sequence.length) next(now);
      else {mode=''; display();}
    }
    requestAnimationFrame(frame);
  }
  next(performance.now());
}
$('shuffle').onclick = () => {
  if(isSolved(tiles)) history.length=0;
  play(scramble(),'打乱中',340);
};
$('undo').onclick = () => play([inverse(history.at(-1))],'撤销中',700,true);
$('restore').onclick = () => play(rewind(history),'逆序复原中',325,true);
window.addEventListener('keydown',e=>{
  if(e.altKey || e.metaKey || e.ctrlKey || e.repeat) return;
  const face=e.key.toUpperCase();
  buttons.get(e.shiftKey?inverse(face):face)?.click();
});
display();
