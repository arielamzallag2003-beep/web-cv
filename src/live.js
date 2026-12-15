/* =========================================================
   DÉMOS WEBGL EN DIRECT (cartes et fiches projet)
   sand : automate cellulaire sable / eau calculé sur le GPU (principe de The Shore of Ashes)
   post : 6 passes de post-traitement chaînées sur une scène générée (principe de GPoseStudio)
   ========================================================= */
const Live = (() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const VS = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;

  function ctx(cv){
    const gl = cv.getContext('webgl2', {antialias:false, premultipliedAlpha:false, preserveDrawingBuffer:false, powerPreference:'low-power'});
    if (!gl) return null;
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
    return gl;
  }
  function prog(gl, fs){
    const mk = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const p = gl.createProgram(); gl.attachShader(p, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs));
    gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const nm = gl.getActiveUniform(p, i).name.replace(/\[0\]$/, ''); u[nm] = gl.getUniformLocation(p, nm); }
    return {p, u};
  }
  function tex(gl, w, h, fmt, data){
    const [ifmt, f, t] = fmt === 'f16' ? [gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT] : [gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE];
    const tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx);
    gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, f, t, data || null);
    const flt = fmt === 'nearest' ? gl.NEAREST : gl.LINEAR;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, flt); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, flt);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tx, 0);
    const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return ok ? {tx, fb, w, h} : null;
  }
  function draw(gl, target, w, h){
    gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.fb : null);
    gl.viewport(0, 0, target ? target.w : w, target ? target.h : h);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function bindTex(gl, unit, t, loc){ gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t.tx); gl.uniform1i(loc, unit); }
  function fit(cv, cell){
    const r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(64, Math.round(r.width)), h = Math.max(48, Math.round(r.height));
    return {w, h, dpr, cw: Math.round(w * dpr), ch: Math.round(h * dpr), gw: Math.max(40, Math.round(w / cell)), gh: Math.max(28, Math.round(h / cell))};
  }

  /* ---------- Sable et eau : automate de Margolus sur le GPU ---------- */
  const SAND_STEP = `#version 300 es
precision highp float; precision highp int;
uniform sampler2D S; uniform ivec2 N; uniform ivec2 off; uniform uint frame; uniform int emit; uniform vec4 brush;
out vec4 o;
const int E = 0, W = 1, D = 2, X = 3;
int at(ivec2 p){ if (p.x < 0 || p.y < 0 || p.x >= N.x || p.y >= N.y) return X; return int(texelFetch(S, p, 0).r * 255. + .5); }
float sh(ivec2 p){ if (p.x < 0 || p.y < 0 || p.x >= N.x || p.y >= N.y) return 0.; return texelFetch(S, p, 0).g; }
int dens(int t){ return t == E ? 0 : t == W ? 1 : t == D ? 2 : 9; }
uint hsh(uint x){ x ^= x >> 16; x *= 0x7feb352du; x ^= x >> 15; x *= 0x846ca68bu; x ^= x >> 16; return x; }
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy);
  ivec2 b = ivec2(floor(vec2(p - off) * .5)) * 2 + off;
  ivec2 q[4] = ivec2[4](b, b + ivec2(1,0), b + ivec2(0,1), b + ivec2(1,1));
  int c[4]; float s[4];
  for (int i = 0; i < 4; i++) { c[i] = at(q[i]); s[i] = sh(q[i]); }
  uint r = hsh(uint(b.x + 4096) * 73856093u ^ uint(b.y + 4096) * 19349663u ^ frame * 83492791u);
  int t; float u;
  // chute verticale : le plus dense descend
  for (int k = 0; k < 2; k++) {
    int lo = k, hi = k + 2;
    if (c[hi] != X && c[lo] != X && dens(c[hi]) > dens(c[lo]) && (c[hi] == D || (r & 7u) != 0u)) { t = c[hi]; c[hi] = c[lo]; c[lo] = t; u = s[hi]; s[hi] = s[lo]; s[lo] = u; }
  }
  // glissement en diagonale (ordre tiré au hasard)
  bool lr = (r & 8u) != 0u;
  for (int k = 0; k < 2; k++) {
    int hi = (lr == (k == 0)) ? 2 : 3, lo = hi == 2 ? 1 : 0, side = hi == 2 ? 3 : 2;
    if (c[hi] != X && c[lo] != X && dens(c[hi]) > dens(c[lo]) && dens(c[hi]) > dens(c[side]) && (c[hi] == W || (r & 48u) != 0u)) {
      t = c[hi]; c[hi] = c[lo]; c[lo] = t; u = s[hi]; s[hi] = s[lo]; s[lo] = u; }
  }
  // l'eau s'étale à l'horizontale
  for (int k = 0; k < 2; k++) {
    int a = k * 2, z = k * 2 + 1;
    if (((c[a] == W && c[z] == E) || (c[a] == E && c[z] == W)) && (r & (64u << k)) != 0u) { t = c[a]; c[a] = c[z]; c[z] = t; u = s[a]; s[a] = s[z]; s[z] = u; }
  }
  int i = (p.x - b.x) + 2 * (p.y - b.y);
  int me = c[i]; float shade = s[i];
  uint rp = hsh(uint(p.x) * 2654435761u ^ uint(p.y) * 40503u ^ frame * 2246822519u);
  float rnd = float(rp & 1023u) / 1023.;
  if (emit == 1 && me == E && p.y >= N.y - 2) {
    float fx = float(p.x) / float(N.x);
    if (abs(fx - .26) < .015 && rnd < .22) { me = D; shade = fract(rnd * 7.31); }
    if (abs(fx - .74) < .015 && rnd < .26) { me = W; shade = fract(rnd * 5.17); }
  }
  if (p.y == 0 && me != X && me != E && rnd < .2) me = E;
  if (brush.w >= 0. && distance(vec2(p) + .5, brush.xy) < brush.z) {
    int m = int(brush.w);
    if (m == E || m == X || rnd < .6) { me = m; shade = fract(rnd * 3.7); }
  }
  o = vec4(float(me) / 255., shade, 0., 1.);
}`;
  const SAND_SHOW = `#version 300 es
precision highp float;
uniform sampler2D S; uniform vec2 R; uniform ivec2 N; uniform float T;
out vec4 o;
void main(){
  vec2 uv = gl_FragCoord.xy / R;
  ivec2 c = ivec2(uv * vec2(N));
  vec4 v = texelFetch(S, c, 0);
  int t = int(v.r * 255. + .5); float s = v.g;
  vec3 bg = mix(vec3(.02,.07,.07), vec3(.05,.16,.15), uv.y);
  vec3 col = bg;
  if (t == 2) col = mix(vec3(.80,.55,.28), vec3(.96,.78,.45), s);
  else if (t == 1) {
    int up = int(texelFetch(S, min(c + ivec2(0,1), N - 1), 0).r * 255. + .5);
    col = mix(vec3(.13,.42,.78), vec3(.25,.60,.92), s * .5 + .25 * sin(T * 3. + float(c.x) * .4 + s * 6.));
    if (up == 0) col += .22;
  }
  else if (t == 3) col = mix(vec3(.30,.36,.40), vec3(.40,.46,.50), s);
  o = vec4(col, 1.);
}`;
  function sandInit(gw, gh){
    const a = new Uint8Array(gw * gh * 4);
    const set = (x, y, t) => { if (x < 0 || y < 0 || x >= gw || y >= gh) return; const i = (y * gw + x) * 4; a[i] = t; a[i + 1] = (Math.random() * 255) | 0; a[i + 3] = 255; };
    for (let i = 0; i < gw * gh; i++) { a[i * 4 + 1] = (Math.random() * 255) | 0; a[i * 4 + 3] = 255; }
    const ramp = (x0, y0, x1, y1, th) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
      for (let k = 0; k <= n; k++) { const x = Math.round(x0 + (x1 - x0) * k / n), y = Math.round(y0 + (y1 - y0) * k / n); for (let d = 0; d < th; d++) set(x, y - d, 3); } };
    ramp(Math.round(gw * .93), Math.round(gh * .64), Math.round(gw * .58), Math.round(gh * .46), 2);
    ramp(Math.round(gw * .12), Math.round(gh * .34), Math.round(gw * .12), Math.round(gh * .10), 2);
    ramp(Math.round(gw * .12), Math.round(gh * .10), Math.round(gw * .40), Math.round(gh * .10), 2);
    ramp(Math.round(gw * .40), Math.round(gh * .10), Math.round(gw * .40), Math.round(gh * .34), 2);
    return a;
  }
  function sand(cv, opt){
    const cell = opt.big ? 4 : 3;
    let f = fit(cv, cell);
    const gl = ctx(cv); if (!gl) return null;
    const step = prog(gl, SAND_STEP), show = prog(gl, SAND_SHOW);
    let A, B2, frame = 0, mat = 2, brush = [0, 0, 0, -1], down = false;
    const reset = () => { const init = sandInit(f.gw, f.gh); A = tex(gl, f.gw, f.gh, 'nearest', init); B2 = tex(gl, f.gw, f.gh, 'nearest', init); };
    reset();
    cv.width = f.cw; cv.height = f.ch;
    const tick = () => {
      gl.useProgram(step.p);
      for (let k = 0; k < 6; k++) {
        bindTex(gl, 0, A, step.u.S);
        gl.uniform2i(step.u.N, f.gw, f.gh); gl.uniform2i(step.u.off, frame & 1, frame & 1);
        gl.uniform1ui(step.u.frame, frame >>> 0); gl.uniform1i(step.u.emit, opt.emit === false || k > 0 ? 0 : 1);
        gl.uniform4f(step.u.brush, brush[0], brush[1], brush[2], down ? brush[3] : -1);
        draw(gl, B2); [A, B2] = [B2, A]; frame++;
      }
    };
    const render = t => {
      gl.useProgram(show.p); bindTex(gl, 0, A, show.u.S);
      gl.uniform2f(show.u.R, f.cw, f.ch); gl.uniform2i(show.u.N, f.gw, f.gh); gl.uniform1f(show.u.T, t);
      draw(gl, null, f.cw, f.ch);
    };
    const pos = e => { const r = cv.getBoundingClientRect(); brush[0] = (e.clientX - r.left) / r.width * f.gw; brush[1] = (1 - (e.clientY - r.top) / r.height) * f.gh; brush[2] = mat === 0 ? 4 : 2.6; brush[3] = mat; };
    if (opt.interactive) {
      cv.style.touchAction = 'none';
      cv.addEventListener('pointerdown', e => { down = true; cv.setPointerCapture(e.pointerId); pos(e); });
      cv.addEventListener('pointermove', e => { if (down) pos(e); });
      const up = () => { down = false; };
      cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    }
    return {gl, frame: t => { tick(); render(t); },
      still(){ for (let i = 0; i < 260; i++) tick(); render(0); },
      set(k, v){ if (k === 'mat') mat = v; if (k === 'reset') reset(); }};
  }

  /* ---------- Post-traitement : scène HDR puis 6 passes ---------- */
  const POST_SCENE = `#version 300 es
precision highp float;
uniform vec2 R; uniform float T; uniform float K;
out vec4 o;
float sdS(vec3 p, vec3 c, float r){ return length(p - c) - r; }
vec3 C1(float t){ return vec3(sin(t * .7) * 1.4, .55, cos(t * .7) * 1.4 + 3.); }
vec3 C2(float t){ return vec3(-1.3, .8 + sin(t * 1.3) * .25, 3.6); }
vec3 C3(){ return vec3(1.2, .45, 4.1); }
vec2 map(vec3 p, float t){
  vec2 d = vec2(p.y, 0.);
  float a = sdS(p, C1(t), .38); if (a < d.x) d = vec2(a, 1.);
  float b = sdS(p, C2(t), .65); if (b < d.x) d = vec2(b, 2.);
  float c = sdS(p, C3(), .45); if (c < d.x) d = vec2(c, 3.);
  return d;
}
vec3 nor(vec3 p, float t){ vec2 e = vec2(.002, 0.); return normalize(vec3(map(p + e.xyy, t).x - map(p - e.xyy, t).x, map(p + e.yxy, t).x - map(p - e.yxy, t).x, map(p + e.yyx, t).x - map(p - e.yyx, t).x)); }
void main(){
  vec2 uv = (gl_FragCoord.xy * 2. - R) / R.y;
  float t = T;
  vec3 ro = vec3(0., 1.15, -.6), rd = normalize(vec3(uv.x, uv.y - .28, 1.6));
  vec3 sky = mix(vec3(.10,.16,.24), vec3(.02,.03,.06), clamp(rd.y * 2.5, 0., 1.));
  vec3 col = sky; float d = 0.; vec2 h = vec2(1e9, -1.);
  for (int i = 0; i < 72; i++) { h = map(ro + rd * d, t); if (h.x < .001 || d > 18.) break; d += h.x; }
  if (d < 18.) {
    vec3 p = ro + rd * d, n = nor(p, t);
    vec3 L = C1(t) - p; float ld = length(L); L /= ld;
    float dif = max(dot(n, L), 0.) / (1. + ld * ld * .35);
    vec3 key = normalize(vec3(-.5, .8, -.3));
    float dk = max(dot(n, key), 0.) * .35;
    vec3 alb = h.y == 0. ? mix(vec3(.12), vec3(.2), step(0., sin(p.x * 3.) * sin(p.z * 3.))) : h.y == 2. ? vec3(.75,.32,.22) : vec3(.20,.55,.62);
    col = alb * (dif * vec3(5.,2.6,1.2) + dk * vec3(.6,.7,.9) + .04);
    vec3 rf = reflect(rd, n);
    col += pow(max(dot(rf, L), 0.), 40.) * vec3(6.,3.2,1.5) * (h.y == 0. ? .35 : 1.);
    if (h.y == 1.) col = vec3(7.,3.6,1.6);
    col = mix(col, sky, 1. - exp(-d * .06));
  }
  o = vec4(col / K, 1.);
}`;
  const POST_BRIGHT = `#version 300 es
precision highp float;
uniform sampler2D S; uniform vec2 R; uniform float K;
out vec4 o;
void main(){ vec2 uv = gl_FragCoord.xy / R; vec3 c = vec3(0.);
  for (int i = 0; i < 4; i++) { vec2 d = (vec2(i & 1, i >> 1) - .5) / R; c += texture(S, uv + d).rgb * K; }
  c *= .25; float l = max(c.r, max(c.g, c.b)); o = vec4(c * smoothstep(1., 2.5, l) / K, 1.); }`;
  const POST_BLUR = `#version 300 es
precision highp float;
uniform sampler2D S; uniform vec2 R; uniform vec2 D;
out vec4 o;
void main(){ vec2 uv = gl_FragCoord.xy / R; vec3 c = texture(S, uv).rgb * .227;
  c += (texture(S, uv + D * 1.38).rgb + texture(S, uv - D * 1.38).rgb) * .316;
  c += (texture(S, uv + D * 3.23).rgb + texture(S, uv - D * 3.23).rgb) * .070;
  o = vec4(c, 1.); }`;
  const POST_FINAL = `#version 300 es
precision highp float;
uniform sampler2D S; uniform sampler2D Bl; uniform vec2 R; uniform float T; uniform float K; uniform float split; uniform int on[6];
out vec4 o;
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
float h12(vec2 p){ p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
void main(){
  vec2 uv = gl_FragCoord.xy / R;
  vec3 c;
  if (on[1] == 1) { vec2 d = (uv - .5) * .012; c = vec3(texture(S, uv + d).r, texture(S, uv).g, texture(S, uv - d).b) * K; }
  else c = texture(S, uv).rgb * K;
  vec3 raw = c;
  if (on[0] == 1) c += texture(Bl, uv).rgb * K * 1.6;
  if (on[2] == 1) { float l = dot(c, vec3(.2126,.7152,.0722)); c = mix(vec3(l), c, 1.25); c *= mix(vec3(.85,1.,1.12), vec3(1.12,1.,.86), smoothstep(0., 1.2, l)); }
  c = on[3] == 1 ? aces(c * .9) : clamp(c, 0., 1.);
  if (on[4] == 1) { vec2 v = uv - .5; v.x *= R.x / R.y; c *= 1. - smoothstep(.35, 1.05, length(v)) * .75; }
  if (on[5] == 1) c += (h12(gl_FragCoord.xy + fract(T * 13.) * 517.) - .5) * .025;
  vec3 before = clamp(raw, 0., 1.);
  vec3 col = uv.x < split ? before : c;
  col = pow(max(col, 0.), vec3(1. / 2.2));
  float line = smoothstep(1.5, 0., abs(gl_FragCoord.x - split * R.x));
  col = mix(col, vec3(1.), line * .9);
  o = vec4(col, 1.);
}`;
  function post(cv, opt){
    let f = fit(cv, 1);
    const gl = ctx(cv); if (!gl) return null;
    const half = !!gl.getExtension('EXT_color_buffer_float');
    const K = half ? 1 : 8, fmt = half ? 'f16' : 'rgba8';
    const scale = opt.big ? 1 : .75;
    const sw = Math.round(f.cw * scale), shh = Math.round(f.ch * scale);
    const P = [prog(gl, POST_SCENE), prog(gl, POST_BRIGHT), prog(gl, POST_BLUR), prog(gl, POST_FINAL)];
    const scene = tex(gl, sw, shh, fmt), bw = Math.max(8, sw >> 2), bh = Math.max(8, shh >> 2);
    const b1 = tex(gl, bw, bh, fmt), b2 = tex(gl, bw, bh, fmt);
    if (!scene || !b1 || !b2) return null;
    cv.width = f.cw; cv.height = f.ch;
    const st = {on:[1,1,1,1,1,1], split: .5, auto: !opt.interactive};
    const frame = t => {
      gl.useProgram(P[0].p); gl.uniform2f(P[0].u.R, sw, shh); gl.uniform1f(P[0].u.T, t); gl.uniform1f(P[0].u.K, K); draw(gl, scene);
      gl.useProgram(P[1].p); bindTex(gl, 0, scene, P[1].u.S); gl.uniform2f(P[1].u.R, bw, bh); gl.uniform1f(P[1].u.K, K); draw(gl, b1);
      gl.useProgram(P[2].p);
      for (let k = 0; k < 2; k++) {
        bindTex(gl, 0, b1, P[2].u.S); gl.uniform2f(P[2].u.R, bw, bh); gl.uniform2f(P[2].u.D, 1.6 / bw, 0); draw(gl, b2);
        bindTex(gl, 0, b2, P[2].u.S); gl.uniform2f(P[2].u.R, bw, bh); gl.uniform2f(P[2].u.D, 0, 1.6 / bh); draw(gl, b1);
      }
      const sp = st.auto ? .5 + .38 * Math.sin(t * .55) : st.split;
      gl.useProgram(P[3].p); bindTex(gl, 0, scene, P[3].u.S); bindTex(gl, 1, b1, P[3].u.Bl);
      gl.uniform2f(P[3].u.R, f.cw, f.ch); gl.uniform1f(P[3].u.T, t); gl.uniform1f(P[3].u.K, K); gl.uniform1f(P[3].u.split, sp);
      gl.uniform1iv(P[3].u.on, st.on); draw(gl, null, f.cw, f.ch);
    };
    if (opt.interactive) {
      cv.style.touchAction = 'pan-y';
      let drag = false;
      const mv = e => { const r = cv.getBoundingClientRect(); st.split = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); if (opt.onSplit) opt.onSplit(st.split); };
      cv.addEventListener('pointerdown', e => { drag = true; mv(e); });
      cv.addEventListener('pointermove', e => { if (drag) mv(e); });
      cv.addEventListener('pointerup', () => drag = false); cv.addEventListener('pointercancel', () => drag = false);
    }
    return {gl, frame, still(){ frame(2.4); }, set(k, v){ if (k === 'pass') st.on[v[0]] = v[1] ? 1 : 0; if (k === 'split') st.split = v; }};
  }

  /* ---------- cycle de vie : ne tourne que visible ---------- */
  const KINDS = {sand, post};
  const live = new Map();
  const io = new IntersectionObserver(es => es.forEach(e => { const L = live.get(e.target); if (L) { L.vis = e.isIntersecting; L.vis ? play(L) : (L.run = false); } }), {rootMargin:'60px'});
  const t0 = performance.now();
  function play(L){
    if (L.run || document.hidden) return;
    if (reduce && !L.opt.interactive) { if (!L.drawn) { L.inst.still(); L.drawn = true; } return; }
    L.run = true;
    let last = 0;
    const step = now => {
      if (!L.run || !live.has(L.cv)) return;
      if (now - last > (L.opt.interactive ? 15 : 31)) { last = now; L.inst.frame((now - t0) / 1000); }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  document.addEventListener('visibilitychange', () => live.forEach(L => document.hidden ? (L.run = false) : (L.vis && play(L))));
  function attach(cv, kind, opt = {}){
    if (live.has(cv)) return live.get(cv).inst;
    let inst = null;
    try { inst = KINDS[kind] && KINDS[kind](cv, opt); } catch (e) { console.warn('démo', kind, e); }
    if (!inst) { cv.remove(); return null; }
    cv.classList.add('on');
    const L = {cv, inst, opt, kind, run:false, vis:false, drawn:false, w:cv.getBoundingClientRect().width};
    live.set(cv, L); io.observe(cv); ro.observe(cv);
    return inst;
  }
  function dispose(cv){
    const L = live.get(cv); if (!L) return;
    L.run = false; io.unobserve(cv); ro.unobserve(cv); live.delete(cv);
    const ext = L.inst.gl.getExtension('WEBGL_lose_context'); if (ext) ext.loseContext();
  }
  const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target;
    if (e.isIntersecting && !reduce) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }), {rootMargin:'60px'});
  const ro = new ResizeObserver(es => es.forEach(e => { const L = live.get(e.target); if (!L) return;
    const w = e.contentRect.width; if (L.w && Math.abs(w - L.w) < 24) return; L.w = w;
    try { const n = KINDS[L.kind](L.cv, L.opt); if (n) { L.inst = n; L.drawn = false; if (!L.run && L.vis) play(L); else if (reduce && !L.opt.interactive) { n.still(); L.drawn = true; } } } catch (err) { console.warn(err); } }));
  function scan(root = document){
    root.querySelectorAll('canvas.live[data-live]').forEach(cv => attach(cv, cv.dataset.live));
    root.querySelectorAll('video.live[data-src]').forEach(v => { if (!v.dataset.obs) { v.dataset.obs = 1; vio.observe(v); } });
    live.forEach((L, cv) => { if (!cv.isConnected) dispose(cv); });
  }
  return {attach, dispose, scan};
})();
