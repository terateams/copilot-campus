import * as T from './three/three.module.js'
const d = await (await fetch('./sections.json')).json()
const W = 1920,
  H = 1080,
  TAU = 2 * Math.PI
const canvas = document.createElement('canvas')
canvas.width = W
canvas.height = H
const c = canvas.getContext('2d', { alpha: false })
const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true })
renderer.setSize(W, H)
renderer.setClearColor(0x000000, 0)
const sc = new T.Scene(),
  camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 3000)
const v = (...a) => new T.Vector3(...a)
const mix = (a, b, x) => a + (b - a) * x
const ease = (x, a = 0, b = 1) => {
  x = Math.max(0, Math.min(1, (x - a) / (b - a)))
  return x * x * (3 - 2 * x)
}
// Procedural studio lights, glaze, turntable and wireframe.
const shader = new T.ShaderMaterial({
  side: T.DoubleSide,
  uniforms: {
    glaze: { value: 0 },
    wire: { value: 0 },
    cut: { value: 0 },
    mark: { value: 0 },
    eye: { value: v() },
  },
  vertexShader: `
varying vec3 P,N; varying vec2 U;
void main(){P=position;N=normal;U=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,
  fragmentShader: `
varying vec3 P,N; varying vec2 U;
uniform float glaze,wire,cut,mark;
uniform vec3 eye;
float boxlight(vec3 R,vec3 L,float width,float height,float blur) {
  L=normalize(L); vec3 right=normalize(cross(vec3(0,1,0),L)); vec3 up=cross(L,right);
  float front=dot(R,L);vec2 p=vec2(dot(R,right),dot(R,up))/max(.01,front);
  vec2 b=abs(p)-vec2(width,height);
  return smoothstep(-blur,blur,-max(b.x,b.y))*smoothstep(.02,.25,front);
}
void main(){
  vec3 n=normalize(N);vec3 V=normalize(eye);
  if(!gl_FrontFacing)n=-n;
  float inside=step(dot(n.xz,P.xz),-.5);
  float g=smoothstep(P.y-15.,P.y+15.,glaze*260.-17.);
  vec3 L=normalize(vec3(-.7,.66,.34)), M=normalize(vec3(.85,.3,-.4));
  float oc=mix(1.,.26+.74*smoothstep(180.,226.,P.y),inside);
  oc*=.55+.45*smoothstep(0.,19.,P.y);
  float c=clamp(dot(n,V),0.,1.), f=pow(1.-c,3.);
  float a=clamp(.54+.46*dot(n,L),0.,1.);
  float b=clamp(.48+.52*dot(n,M),0.,1.);
  vec3 clay=vec3(.68,.74,.76), jade=vec3(.33,.665,.603);
  float swirl=sin(P.y*1.6+sin(P.x*.12)+P.z*.054)*sin(P.y*.21);
  jade+=vec3(.032,.019,.012)*(sin(P.x*.12+P.y*.07+P.z*.13)+.5*sin(P.y*.36+P.x*.1)+.21*swirl);
  jade=mix(jade,vec3(.65,.81,.70),.52*smoothstep(220.,223.,P.y));
  vec3 base=mix(clay,jade,g);
  vec3 rgb=base*(.29+.78*a*a+.48*b*b+.16*max(n.y,0.));
  vec3 R=reflect(-V,n);
  float hl=.39*boxlight(R,vec3(-.95,.38,.17),.25,1.2,.13)
          +.21*boxlight(R,vec3(-.95,.38,.17),.25,1.2,.57)
          +.37*boxlight(R,vec3(.92,.17,-.48),.13,1.5,.14)
          +.17*boxlight(R,vec3(.75,.85,.58),.4,.32,.31)
          +.2*boxlight(R,vec3(.1,.8,-.35),.84,.45,.24);
  rgb+=vec3(.99,.98,.93)*hl*(.18+.69*g);
  rgb+=f*vec3(.24,.31,.31)*(.55+.45*n.y);
  rgb*=mix(oc,.94,wire);
  vec2 grd=vec2(U.x*28.,U.y*.086);
  vec2 line = abs(fract(grd-.5)-.5)/max(fwidth(grd),vec2(.0001));
  float net=1.-min(min(line.x,line.y),1.);
  rgb=mix(rgb,vec3(.10,.26,.33),net*wire*.78);
  rgb=mix(rgb,vec3(.38,.97,.87),wire*.85*(1.-smoothstep(.0,.005,abs(U.x-cut))));
  rgb=mix(rgb,vec3(.19,.95,.78),mark*.68*smoothstep(221.3,223.,P.y));
  gl_FragColor=vec4(rgb,1.);
}`,
})
const item = new T.Mesh(new T.BufferGeometry(), shader)
item.frustumCulled = false
sc.add(item)
let cached = ''
// Revolve the meridian exported from Blender along the vertical axis.
function lathe(arr, amount, key) {
  if (key === cached) return
  cached = key
  const n = arr.length,
    m = d.steps,
    G = new T.BufferGeometry(),
    pos = [],
    norm = [],
    ids = [],
    uv = []
  const nr = arr.map(([r, y], i) => {
    const [r0, y0] = arr[Math.max(i - 1, 0)],
      [r2, y2] = arr[Math.min(i + 1, n - 1)]
    let a = Math.hypot(r - r0, y - y0) || 1,
      b = Math.hypot(r2 - r, y2 - y) || 1
    let x = (y - y0) / a + (y2 - y) / b,
      z = (r0 - r) / a + (r - r2) / b
    let f = Math.hypot(x, z) || 1
    return [x / f, z / f]
  })
  for (let k = 0; k <= m; k++) {
    let t = (k * amount) / m,
      co = Math.cos(t * TAU),
      si = -Math.sin(t * TAU)
    for (let i = 0; i < n; i++) {
      const [r, y] = arr[i],
        [x, z] = nr[i]
      pos.push(r * co, y, r * si)
      norm.push(x * co, z, x * si)
      uv.push(t, y)
      if (i < n - 1 && k < m) {
        const q = k * n + i
        ids.push(q, q + n, q + 1, q + 1, q + n, q + n + 1)
      }
    }
  }
  G.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  G.setAttribute('normal', new T.Float32BufferAttribute(norm, 3))
  G.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  G.setIndex(ids)
  item.geometry.dispose()
  item.geometry = G
}
function xy(x, y, z = 0) {
  const p = v(x, y, z).project(camera)
  return [((1 + p.x) * W) / 2, ((1 - p.y) * H) / 2]
}
function stroke(arr, color, width = 2, dash = []) {
  c.strokeStyle = color
  c.lineWidth = width
  c.setLineDash(dash)
  c.beginPath()
  for (const [x, y] of arr) c.lineTo(x, y)
  c.stroke()
  c.setLineDash([])
}
function dot([x, y], r, color) {
  c.beginPath()
  c.arc(x, y, r, 0, TAU)
  c.fillStyle = color
  c.fill()
}
function label(text, x, y, color = '#e4f6ff', size = 32, align = 'left') {
  c.font = '500 ' + size + 'px "SF Mono",Menlo,monospace'
  c.fillStyle = color
  c.textAlign = align
  c.fillText(text, x, y)
}
const mint = '#79f5cf',
  grey = '#7293aa',
  amber = '#ffc478'
// Six shots of five seconds each. Angles in radians, distances in mm.
function draw(t) {
  const s = Math.floor(t / 5),
    u = t / 5 - s,
    k = ease(u)
  let height = 313,
    pitch = 0,
    yaw = 0,
    cy = 99,
    cx = 0,
    cz = 0
  const rot = ease(t, 5, 9.5),
    thick = ease(t, 10.45, 13.55),
    round = ease(t, 15.5, 18.75)
  if (s === 0) {
    cx = 20 * (1 - ease(u, 0.62, 1))
    height = 317 - 4 * ease(u, 0.62, 1)
  }
  if (s === 1) {
    pitch = 0.42 * ease(u, 0, 0.95)
    yaw = -0.26 * k
    height = 313 + 21 * k
  }
  if (s === 2) {
    pitch = 1.17 - 0.32 * k
    cy = 212 + 7 * k
    height = 113 - 30 * k
    yaw = -0.22 + 0.48 * k
  }
  if (s === 3) {
    pitch = 0.48 - 0.23 * k
    cy = 219 + 2 * k
    height = 57 - 17 * k
    cz = 24
    cx = 13
    yaw = -0.14 + 0.24 * k
  }
  if (s === 4) {
    pitch = 0.11 + 0.18 * u
    cy = 122 - 21 * u
    height = 163 + 168 * ease(u, 0, 1)
    yaw = -0.62 + 0.78 * u
  }
  if (s === 5) {
    pitch = 0.32 - 0.16 * u
    cy = 104
    height = 338 - 26 * u
    yaw = 0.18 + 1.13 * u
  }
  const eye = v(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
  Object.assign(camera, {
    left: (-height * 8) / 9,
    right: (height * 8) / 9,
    top: height * 0.5,
    bottom: -height * 0.5,
  })
  camera.position
    .copy(eye)
    .multiplyScalar(920)
    .add(v(cx, cy, cz))
  camera.lookAt(cx, cy, cz)
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
  const grad = c.createRadialGradient(1010, 405, 0, 980, 435, 1190)
  grad.addColorStop(0, s < 4 ? '#253e52' : '#384f5a')
  grad.addColorStop(0.65, '#132535')
  grad.addColorStop(1, '#09141f')
  c.fillStyle = grad
  c.fillRect(0, 0, W, H)
  const [ox, oy] = xy(0, 0),
    dz = H / height
  if (t < 6.8) {
    c.globalAlpha = 1 - ease(t, 4.7, 6.8)
    for (let i = -16; i <= 16; i++) {
      stroke(
        [
          [ox + i * 25 * dz, 0],
          [ox + i * 25 * dz, H],
        ],
        '#ffffff0e',
        1,
      )
      stroke(
        [
          [0, oy + i * 25 * dz],
          [W, oy + i * 25 * dz],
        ],
        '#ffffff0e',
        1,
      )
    }
    stroke(
      [
        [ox - 366, oy],
        [ox + 443, oy],
      ],
      '#8fb4c67f',
      2,
    )
    stroke(
      [
        [ox, oy + 45],
        [ox, oy - 237 * dz],
      ],
      amber,
      3,
      [14, 10],
    )
    label('Z', ox - 19, oy - 230 * dz, amber, 30, 'right')
    dot([ox, oy], 7, amber)
    c.globalAlpha = 1
  }
  if (s === 1 || s === 5 || s === 4) {
    c.save()
    c.translate(ox, oy)
    c.scale(dz, dz * Math.max(0.12, Math.sin(pitch)))
    const soft = c.createRadialGradient(0, 0, 26, 0, 0, 117)
    soft.addColorStop(0, '#030810ef')
    soft.addColorStop(0.28, '#04081288')
    soft.addColorStop(1, '#04091200')
    c.globalAlpha = s === 1 ? rot : 1
    c.fillStyle = soft
    c.fillRect(-130, -130, 260, 260)
    c.restore()
  }
  if (s > 0) {
    if (s === 1) lathe(d.profile, Math.max(rot, 0.00001), 'r' + rot)
    else if (s === 2)
      lathe(
        d.thin.map(([x, y], i) => [mix(x, d.thick[i][0], thick), mix(y, d.thick[i][1], thick)]),
        1,
        'w' + thick,
      )
    else
      lathe(
        d.sharp.map(([x, y], i) => [mix(x, d.round[i][0], round), mix(y, d.round[i][1], round)]),
        1,
        'b' + round,
      )
    const args = {
      glaze: ease(t, 20.45, 23.55),
      wire: 1 - ease(t, 9.3, 10),
      cut: rot,
      mark: ease(t, 10.1, 10.8) * (1 - ease(t, 14.5, 15)),
      eye,
    }
    for (const [i, x] of Object.entries(args)) shader.uniforms[i].value = x
    renderer.render(sc, camera)
    c.drawImage(renderer.domElement, 0, 0)
  }
  if (t <= 6.2) {
    c.globalAlpha = 1 - ease(t, 5, 6.2)
    const path = d.profile.map(([x, y]) => xy(x, y)),
      n = path.length
    stroke(path, '#8ca6b462', 2, [8, 6])
    const count = Math.min(n, Math.floor(ease(t, 0, 3.8) * (n - 1)) + 1)
    stroke(path.slice(0, count), mint, 6)
    for (const [start, h1, h2, end] of d.controls) {
      const a = xy(...start),
        b = xy(...h1),
        p = xy(...h2),
        q = xy(...end)
      stroke([a, b], grey, 2)
      stroke([p, q], grey, 2)
      for (const h of [p, b]) dot(h, 4, grey)
      for (const h of [a, q]) {
        dot(h, 8, mint)
        dot(h, 5, '#142335')
      }
    }
    dot(path[count - 1], 8, 'white')
    c.globalAlpha *= ease(t, 2.8, 3.8)
    const lx = ox - 184,
      ly = oy - 223 * dz
    stroke(
      [
        [lx + 60, ly],
        [lx, ly],
        [lx, oy],
        [lx + 60, oy],
      ],
      grey,
      2,
    )
    label('223 mm', lx - 30, (ly + oy) / 2 + 6, '#cee5ed', 32, 'right')
    c.globalAlpha = 1
  }
  if (s === 1) {
    c.globalAlpha = ease(u, 0.03, 0.15)
    label(Math.round(rot * 360) + '°', 1440, 505, mint, 43)
    c.globalAlpha = 1
  }
  if (s === 2) {
    const p = xy(30 * Math.cos(yaw), 223, -30 * Math.sin(yaw)),
      q = xy(27 * Math.cos(yaw), 223, -27 * Math.sin(yaw))
    c.globalAlpha = ease(u, 0.1, 0.22)
    stroke([[q[0] - 35, q[1]], q, [p[0] + 45, p[1]], [1490, p[1] - 105], [1588, p[1] - 105]], amber, 2)
    for (const h of [p, q]) dot(h, 5, amber)
    label((thick * d.wall).toFixed(1) + ' mm', 1514, p[1] - 132, amber, 34)
    c.globalAlpha = 1
  }
  if (s === 3) {
    c.globalAlpha = ease(u, 0.015, 0.135) * (1 - ease(u, 0.93, 1))
    const [x, y] = xy(2, 222.6, 29.8)
    stroke(
      [
        [x, y],
        [x + 100, y - 73],
        [1320, y - 73],
        [1390, 488],
      ],
      '#0b2437',
      6,
    )
    stroke(
      [
        [x, y],
        [x + 100, y - 73],
        [1320, y - 73],
        [1390, 488],
      ],
      amber,
      2,
    )
    dot([x, y], 10, '#132335')
    dot([x, y], 6, amber)
    c.save()
    const ax = 1550,
      ay = 466
    dot([ax, ay], 230, '#0d2031')
    c.strokeStyle = '#628191'
    c.lineWidth = 3
    c.stroke()
    c.clip()
    function show(section) {
      return section
        .filter(([r, y]) => y >= 216)
        .map(([r, y]) => [ax + (r - 28.45) * 86, ay - 81 + (223 - y) * 86])
    }
    const rim = show(
      d.sharp.map(([r, y], i) => [mix(r, d.round[i][0], round), mix(y, d.round[i][1], round)]),
    )
    stroke(show(d.sharp), '#54778a', 2, [6, 8])
    stroke(rim, mint, 6)
    c.fillStyle = '#2a6572'
    c.fill()
    c.fillStyle = '#0d2031'
    c.fillRect(ax - 155, ay + 44, 310, 73)
    label(mix(0.01, d.radius, round).toFixed(2) + ' mm', ax, ay + 94, amber, 38, 'center')
    c.restore()
    c.globalAlpha = 1
  }
}
// The drawing is a pure function of the frame number. Do not use wall-clock time.
window.drawFrame = (i) => {
  draw(i / 30)
  return canvas.toDataURL('image/jpeg', 0.965).split(',')[1]
}
