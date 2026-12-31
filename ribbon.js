/*! Copyright (c) 2026 Al Mau'iza. All rights reserved. This design, its text, pictures and code may not be copied, reused or republished without written permission. */
// One WebGL2 canvas behind the page: the logo's gold ribbon, the dotted places, the headline, and all the glass.
// On dark grounds the ribbon is strands of light; where it crosses onto a light page it becomes gold satin.
// Ribbon.mount(canvas, data, { sections, headline, panels, boxes, still }) returns { ok }.
window.Ribbon = (() => {
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
  const mix = (a, b, t) => a + (b - a) * t
  const ease = (t) => t * t * (3 - 2 * t)
  const TAU = Math.PI * 2
  const ROWS = 110, ACROSS = 9, STRIPS = 6

  // Each stop: page colour, dots, and where the object sits [x, y, size, pitch] on a wide screen and on a phone.
  // x and y are parts of the half-width and half-height of the view.
  // acc: the second colour of the light. amp: how bright. soft: out of focus, in pixels. fan: how far the strands spread. knot: they gather to a point. halo: the glow around them.
  const STOPS = [
    { bg: [7, 7, 9], dots: 'mark', wide: [0.43, 0, 1.06, 0], tall: [0, 0.36, 0.76, 0], dim: 1, acc: [1, 0.5, 0.16], halo: 0.75 },
    { bg: [7, 8, 8], dim: 1, acc: [0.1, 0.62, 0.42], amp: 0.8, soft: 2.5, fan: 2.3, knot: 1, halo: 0.9, hush: 0.8 },
    { bg: [245, 245, 247], light: 1, dim: 1 },
    { bg: [4, 13, 32], wide: [0.42, 0, 1, 0], tall: [0, 0.45, 0.6, 0], dim: 1, acc: [0.1, 0.42, 1], fan: 1.5, knot: 0.5, amp: 0.85, halo: 0.85 },
    { bg: [38, 9, 15], dim: 1, acc: [1, 0.34, 0.2], amp: 0.6, soft: 0.8, fan: 1.25, halo: 0.6 },
    { bg: [246, 241, 231], light: 1, dim: 1 },
    { bg: [250, 250, 250], light: 1, dim: 0.9 },
    { bg: [240, 236, 249], light: 1, dim: 1 },
    { bg: [10, 10, 12], wide: [0.42, 0, 1, 0], tall: [0, 0.55, 0.42, 0], dim: 1, acc: [1, 0.4, 0.12], amp: 0.5, halo: 0.7 },
    { bg: [4, 16, 13], wide: [0.42, 0, 1, 0], tall: [0, 0, 1, 0], dim: 1, acc: [0.14, 0.72, 0.46], amp: 0.75, soft: 0.8, fan: 1.5, halo: 0.75 },
    { bg: [0, 0, 0], wide: [0.42, 0, 1, 0], tall: [0.3, 0.46, 0.5, 0], dim: 1, acc: [1, 0.42, 0.1], amp: 0.8, halo: 0.9, ends: 0 },
    { bg: [22, 14, 9], dim: 0.9, acc: [0.95, 0.4, 0.14], amp: 0.95, soft: 1.5, fan: 2, knot: 1, halo: 1 },
    { bg: [11, 9, 8], dim: 0.6, acc: [0.9, 0.4, 0.15], amp: 0.7, soft: 9, fan: 2, knot: 0.5, halo: 0.8 },
    { bg: [7, 7, 9], dots: 'mark', wide: [0, 0.26, 0.94, 0], tall: [0, 0.28, 0.76, 0], dim: 1, acc: [1, 0.5, 0.16], halo: 0.75 },
  ]
  for (const s of STOPS) { s.wide ??= [0, 0, 1, 0]; s.tall ??= [0, 0, 1, 0]; s.acc ??= [1, 0.5, 0.16]; s.amp ??= 1; s.soft ??= 0; s.fan ??= 1; s.knot ??= 0; s.halo ??= 0; s.hush ??= 0; s.light ??= 0; s.ends ??= 1 }

  const GOLD = `vec3 gold(float l){l=clamp(l,0.,1.15);
vec3 c=mix(vec3(.075,.036,.008),vec3(.42,.235,.055),smoothstep(0.,.34,l));
c=mix(c,vec3(.83,.6,.235),smoothstep(.3,.64,l));c=mix(c,vec3(1.,.87,.6),smoothstep(.62,.88,l));return mix(c,vec3(1.,.975,.9),smoothstep(.88,1.12,l));}`
  // The ground at a pixel, and in .w how much of a light page it is. A light page rises like a sheet with round corners: uSh = inset, top, corner, on.
  const GROUND = `uniform vec3 uGA,uGB,uGL;uniform vec4 uSh;uniform vec2 uR;
vec4 ground(vec2 px){float k=uGL.z;if(uSh.w>.5){vec2 p=vec2(abs(px.x-uR.x*.5)-(uR.x*.5-uSh.x-uSh.z),px.y-(uSh.y-uSh.z));k=smoothstep(.8,-.8,length(max(p,0.))+min(max(p.x,p.y),0.)-uSh.z);}
return vec4(mix(uGA,uGB,k),mix(uGL.x,uGL.y,k));}`
  const FULL_V = `#version 300 es
in vec2 aQ;out vec2 q;void main(){q=aQ*.5+.5;gl_Position=vec4(aQ,0.,1.);}`
  const GROUND_F = `#version 300 es
precision highp float;${GROUND}
out vec4 o;void main(){o=vec4(ground(gl_FragCoord.xy).rgb,1.);}`
  const RIB_V = `#version 300 es
in vec3 aP,aN;in vec4 aL;uniform mat4 uVP;out vec3 vP,vN;out vec4 vL;void main(){vP=aP;vN=aN;vL=aL;gl_Position=uVP*vec4(aP,1.);}`
  // aL: light measured from the logo, how much this point is still the logo, place along, place across.
  const RIB_F = `#version 300 es
precision highp float;in vec3 vP,vN;in vec4 vL;uniform vec3 uEye;uniform float uDim,uTime;out vec4 o;${GOLD}
${GROUND}
float h(float n){return fract(sin(n*91.345)*4751.13);}
float strand(float x){float i=floor(x),f=fract(x);return mix(h(i),h(i+1.),f*f*(3.-2.*f));}
void main(){vec4 gr=ground(gl_FragCoord.xy);vec3 n=normalize(vN),v=normalize(uEye-vP);float back=dot(n,v)<0.?1.:0.;if(back>.5)n=-n;
float s=vL.w;n=normalize(n+vec3(0.,(s-.5)*.5,0.));
vec3 r=reflect(-v,n);
float key=smoothstep(.1,.95,dot(r,normalize(vec3(-.35,.8,.5))));
float strip=smoothstep(.8,.99,dot(r,normalize(vec3(.65,.25,.72))))*.6;
float fill=.5+.5*r.y;float fres=pow(1.-max(dot(n,v),0.),3.);
float br=(strand(s*70.+sin(vL.z*30.)*.4)-.5)*.055+(strand(s*22.)-.5)*.05;
float l=.31+.25*fill+.42*key+strip+fres*.2+br;l*=mix(1.,.74,back);
float e=min(s,1.-s);l+=smoothstep(.055,.012,e)*.2-smoothstep(.13,.06,e)*smoothstep(.02,.06,e)*.08;
float sheen=exp(-pow((fract(vL.z*.9-uTime*.075)-.5)*13.,2.));
l=mix(l-max(l-.58,0.)*.5*gr.w,vL.x+br*.4+sheen*.2,vL.y);
vec3 c=gold(l);o=vec4(mix(gr.rgb,c,uDim*mix(.1,1.,max(gr.w,vL.y))),1.);}`
  // The light: three weaves of strands. A strand keeps its energy when it blurs, and they burn white where the ribbon turns edge-on and they crowd together.
  const LIT_F = `#version 300 es
precision highp float;in vec3 vP,vN;in vec4 vL;uniform float uRun,uAmp,uSoft,uHush,uEnds,uTip;uniform vec3 uAcc,uPtr;out vec4 o;
${GROUND}
float h(float n){return fract(sin(n*91.345)*4751.13);}
float ns(float x){float i=floor(x),f=fract(x);return mix(h(i),h(i+1.),f*f*(3.-2.*f));}
vec3 weave(float s,float u,float n,float seed,float core,float ws,float soft){
float x=s*n+(ns(u*6.+seed)-.5)*1.7+sin(u*11.+seed+s*4.)*.4,id=floor(x),r=h(id+seed*17.),q=h(id*3.1+seed),f=fract(x)-.5+(q-.5)*.3;
float w=sqrt(core*core+ws*ws*n*n*(.35+soft*soft));
float line=mix(exp(-f*f/(w*w))*core/w,core*1.77,smoothstep(.2,.45,w));
float flow=ns(u*(9.+r*12.)-uRun*(1.1+r*2.2)+r*70.);float dash=pow(ns(u*4.-uRun*(.9+q*1.5)+q*31.),8.)*6.;
vec3 c=r<.3?uAcc:r<.62?vec3(1.,.55,.15):r<.9?vec3(1.,.76,.36):vec3(1.,.95,.82);
return c*line*(.12+q*q*q*1.7)*(.3+1.3*flow*flow+dash);}
void main(){float L=ground(gl_FragCoord.xy).w;if(L>.99||vL.y>.995&&uAmp<.01)discard;
float s=vL.w,u=uEnds<.5?abs(vL.z*2.-1.):vL.z,ws=length(vec2(dFdx(s),dFdy(s))),k=uR.y/900.,soft=(uSoft+abs(vP.z+.1)*1.1)*k;
vec3 c=weave(s,u,8.,3.,.34,ws,soft)*.3+weave(s,u,24.,11.,.085,ws,soft)*1.5+weave(s,u,62.,29.,.09,ws,soft)*.6;
float hot=pow(clamp(ws*k/.0062,.45,9.),.62);
c*=hot*smoothstep(0.,.09,min(s,1.-s))*mix(1.,smoothstep(0.,.025,min(vL.z,1.-vL.z)),uEnds)*uAmp*(1.-L)*mix(1.,.16,vL.y);
float j=fract(vL.z*6.);c*=1.-min(1.,vL.y*30.)*(1.-smoothstep(0.,.14,min(j,1.-j)));
c*=1.-smoothstep(uTip-.09,uTip,vL.z);
vec2 d=(gl_FragCoord.xy-uPtr.xy)/uR.y;c*=1.+uPtr.z*1.5*exp(-dot(d,d)*26.);
vec2 m=(gl_FragCoord.xy/uR-.5)*vec2(2.5,2.3);c*=1.-uHush*exp(-pow(dot(m,m),1.5)*1.1);
float w=max(c.r,max(c.g,c.b));c+=vec3(1.,.9,.74)*min(w*w*.6,3.)*.2;
o=vec4(c,1.);}`
  const SPARK_V = `#version 300 es
in vec4 aS;in float aK;uniform mat4 uVP;uniform float uPx;out float vK;void main(){vK=aK;gl_Position=uVP*vec4(aS.xyz,1.);gl_PointSize=aS.w*uPx;}`
  const SPARK_F = `#version 300 es
precision highp float;in float vK;uniform vec3 uAcc;out vec4 o;
${GROUND}
void main(){float d=length(gl_PointCoord-.5);float a=(smoothstep(.5,0.,d)*.35+smoothstep(.17,.05,d))*vK*(1.-ground(gl_FragCoord.xy).w);o=vec4(mix(vec3(1.,.82,.48),uAcc,.25)*a,1.);}`
  const DOT_V = `#version 300 es
in vec3 aA,aB;in vec4 cA,cB;in float aR;uniform mat4 uVP,uMA,uMB;uniform float uM,uA,uT,uPx,uOut;uniform vec2 uSz;uniform float uMk;out vec4 vC;
float ez(float t){return t<.5?4.*t*t*t:1.-pow(-2.*t+2.,3.)/2.;}
void main(){float e=ez(clamp((uM-aR*.35)/.65,0.,1.));
vec3 p=mix((uMA*vec4(aA,1.)).xyz,(uMB*vec4(aB,1.)).xyz,e);
float a=6.2832*fract(aR*47.);vec3 d=vec3(cos(a),sin(a*1.7)*.8,sin(a));
p+=d*3.4*e*(1.-e)*(.35+aR);p+=d*uOut*uOut*(1.4+2.6*aR);p.y+=sin(uT*.9+aR*50.)*.004;
gl_Position=uVP*vec4(p,1.);gl_PointSize=clamp((.55+aR*.75)*mix(uSz.x,uSz.y,e)*uPx/gl_Position.w,1.1,uPx*.03);
vec4 c=mix(cA,cB,e);float k=cA.a*255.;float hide=uMk>.5&&k>1.5&&k<5.5?0.:1.;vC=vec4(min(c.rgb*(uMk>.5?1.:1.45),vec3(1.)),hide*uA*(.72+.28*sin(uT*1.4+aR*70.)));}`
  const DOT_F = `#version 300 es
precision mediump float;in vec4 vC;out vec4 o;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.16,d)*vC.a;o=vec4(vC.rgb*a,a*.6);}`
  const DOWN_F = `#version 300 es
precision highp float;in vec2 q;uniform sampler2D uS;uniform vec2 uH;uniform float uC;out vec4 o;
void main(){vec3 c=texture(uS,q+uH).rgb+texture(uS,q-uH).rgb+texture(uS,q+vec2(uH.x,-uH.y)).rgb+texture(uS,q+vec2(-uH.x,uH.y)).rgb;o=vec4(mix(c*.25,texture(uS,q).rgb,uC),1.);}`
  const UP_F = `#version 300 es
precision highp float;in vec2 q;uniform sampler2D uS;uniform vec2 uH;out vec4 o;
void main(){vec3 c=vec3(0.);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 d=vec2(x,y);c+=texture(uS,q+d*uH).rgb*(2.-abs(d.x))*(2.-abs(d.y));}o=vec4(c/16.,.62);}`
  // The last passes. First the whole picture with its glow and the headline; then each piece of glass, drawn only where it is. One shader with a loop took Windows a second to build.
  // Glass is thick at its rim, so light there is pulled from further in, blue a little more than red; further in it is frosted.
  const SEEN = `precision highp float;uniform sampler2D uS,uX,uB,uF;uniform float uOff,uAl,uHalo;out vec4 o;
${GROUND}
vec3 sc(vec2 px){vec2 u=px/uR;vec4 g=ground(px);vec3 b=max(texture(uB,u).rgb*.6+texture(uF,u).rgb*.6-g.rgb*1.2,0.)*uHalo*(1.-g.w);return 1.-(1.-texture(uS,u).rgb)*(1.-min(b,1.));}
vec3 at(vec2 px){vec2 u=px/uR;vec2 t=vec2(u.x,1.-u.y+uOff);vec4 x=texture(uX,t)*step(0.,t.y)*step(t.y,1.)*uAl;return sc(px)*(1.-x.a)+x.rgb;}`
  const PANE = `uniform vec4 uP;uniform vec2 uQ;
float box(vec2 p){vec2 d=abs(p)-(uP.zw-uQ.x);return length(max(d,0.))+min(max(d.x,d.y),0.)-uQ.x;}
vec2 grad(vec2 p){return normalize(vec2(box(p+vec2(1.,0.))-box(p-vec2(1.,0.)),box(p+vec2(0.,1.))-box(p-vec2(0.,1.)))+1e-5);}`
  const LAST_F = `#version 300 es
${SEEN}
void main(){vec2 px=gl_FragCoord.xy;o=vec4(at(px)+(fract(sin(dot(px,vec2(12.9898,78.233)))*43758.5453)-.5)/200.,1.);}`
  const LENS_F = `#version 300 es
${SEEN}
${PANE}
void main(){vec2 px=gl_FragCoord.xy,p=px-uP.xy,h=uP.zw;float on=uQ.y,d=box(p),w=uR.y/900.;vec2 g=grad(p);
float depth=clamp(-d/(h.y*.62),0.,1.),b=pow(1.-depth,3.)*h.y*.34*on;vec2 z=px-p*.06*on;
vec3 inn=vec3(at(z-g*b*.975).r,at(z-g*b).g,at(z-g*b*1.025).b)*1.03+vec3(.022,.02,.016);
float rim=smoothstep(-2.6*w,-1.*w,d)*(1.-smoothstep(-1.*w,0.,d)),lit=pow(abs(dot(g,normalize(vec2(-.5,.86)))),3.);inn+=rim*(.1+.6*lit)*vec3(1.,.95,.84)+pow(1.-depth,6.)*.05;
float m=(1.-smoothstep(-.7,.7,d))*on,sh=.34*on*exp(-max(box(p+vec2(0.,h.y*.13)),0.)/(h.y*.2))*(1.-smoothstep(.25,.5,d/h.y));
o=vec4(inn*m,m+(1.-m)*sh);}`
  const PANE_F = `#version 300 es
${SEEN}
${PANE}
uniform float uFr;void main(){vec2 px=gl_FragCoord.xy,p=px-uP.xy;float d=box(p),w=uR.y/900.;vec2 g=grad(p);
float T=min(uP.w,34.*w),depth=clamp(-d/T,0.,1.),k=pow(1.-depth,2.6)*T*1.25,lum=ground(px).w;vec2 a=px-g*k;
vec3 clear=vec3(sc(px-g*k*.93).r,sc(a).g,sc(px-g*k*1.07).b),inn=mix(clear,texture(uF,a/uR).rgb*mix(1.05,1.,lum),uFr*mix(.2,.9,smoothstep(0.,.8,depth)));
inn+=texture(uF,(px+g*16.*w)/uR).rgb*smoothstep(-2.4*w,-.4*w,d)*.7*(1.-lum);
float m=(1.-smoothstep(-.7,.7,d))*uQ.y;o=vec4(inn*m,m);}`

  async function mount(canvas, D, opt) {
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' })
    if (!gl) return { ok: false }
    const src = { rib: [RIB_V, RIB_F], lit: [RIB_V, LIT_F], dot: [DOT_V, DOT_F], spk: [SPARK_V, SPARK_F], gnd: [FULL_V, GROUND_F], down: [FULL_V, DOWN_F], up: [FULL_V, UP_F], last: [FULL_V, LAST_F], len: [FULL_V, LENS_F], pane: [FULL_V, PANE_F] }
    // All programs are handed over first and asked about later: the browser builds them side by side while the page stays free.
    const par1 = gl.getExtension('KHR_parallel_shader_compile'), P0 = {}
    for (const k in src) {
      const p = (P0[k] = gl.createProgram())
      src[k].forEach((s, i) => { const sh = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER); gl.shaderSource(sh, s); gl.compileShader(sh); gl.attachShader(p, sh) })
      ;['aP', 'aN', 'aL'].forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.bindAttribLocation(p, 0, 'aQ'); gl.linkProgram(p)
    }
    if (par1) for (let n = 0; n < 400 && !Object.values(P0).every((p) => gl.getProgramParameter(p, par1.COMPLETION_STATUS_KHR)); n++) await new Promise((r) => setTimeout(r, 25))
    const made = (p) => {
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getAttachedShaders(p).map((s) => gl.getShaderInfoLog(s)).join('') || gl.getProgramInfoLog(p))
      const u = {}, a = {}
      for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n) }
      for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES); i++) { const n = gl.getActiveAttrib(p, i).name; a[n] = gl.getAttribLocation(p, n) }
      return { p, u, a }
    }
    const { rib, lit, dot, spk, gnd, down, up, last: end, len, pane } = Object.fromEntries(Object.entries(P0).map(([k, p]) => [k, made(p)]))
    const deep = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float') // finer steps for the glow, or it shows bands on black

    // ---- the logo's ribbon, resampled so every strip has the same number of rows
    const N = STRIPS * ROWS
    const logo = new Float32Array(N * 8) // centre xy, half cross xy, light at four places
    D.rib.forEach((flat, k) => {
      const pts = []
      for (let i = 0; i + 7 < flat.length; i += 8) {
        const [ax, ay, bx, by] = flat.slice(i, i + 4).map((v) => v / 1000)
        pts.push([(ax + bx) / 2, (ay + by) / 2, (bx - ax) / 2, (by - ay) / 2, ...flat.slice(i + 4, i + 8).map((v) => v / 1000)])
      }
      const run = [0]
      for (let i = 1; i < pts.length; i++) run.push(run[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
      for (let r = 0, i = 0; r < ROWS; r++) {
        const want = (r / (ROWS - 1)) * run[run.length - 1]
        while (i < pts.length - 2 && run[i + 1] < want) i++
        const t = clamp((want - run[i]) / (run[i + 1] - run[i] || 1))
        for (let c = 0; c < 8; c++) logo[(k * ROWS + r) * 8 + c] = mix(pts[i][c], pts[i + 1][c], t)
      }
    })
    const vert = new Float32Array(N * ACROSS * 10), idx = []
    for (let k = 0; k < STRIPS; k++) for (let r = 0; r < ROWS - 1; r++) for (let a = 0; a < ACROSS - 1; a++) {
      const i = (k * ROWS + r) * ACROSS + a; idx.push(i, i + 1, i + ACROSS, i + 1, i + ACROSS + 1, i + ACROSS)
    }
    const ribVao = gl.createVertexArray(), ribBuf = gl.createBuffer()
    gl.bindVertexArray(ribVao)
    gl.bindBuffer(gl.ARRAY_BUFFER, ribBuf); gl.bufferData(gl.ARRAY_BUFFER, vert.byteLength, gl.DYNAMIC_DRAW)
    for (const [n, s, o] of [['aP', 3, 0], ['aN', 3, 12], ['aL', 4, 24]]) { gl.enableVertexAttribArray(rib.a[n]); gl.vertexAttribPointer(rib.a[n], s, gl.FLOAT, false, 40, o) }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW)
    gl.bindVertexArray(null)

    // ---- the dotted places
    const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0))
    const buf = (d) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b }
    const shapes = {}
    for (const k in D.shapes) shapes[k] = { p: buf(new Int16Array(bytes(D.shapes[k][0]).buffer)), c: buf(bytes(D.shapes[k][1])) }
    const rnd = new Float32Array(D.n); for (let i = 0; i < D.n; i++) rnd[i] = (i * 0.61803398875) % 1
    const rndBuf = buf(rnd), dotVao = gl.createVertexArray()
    const quad = buf(new Float32Array([-1, -1, 3, -1, -1, 3])), quadVao = gl.createVertexArray()
    gl.bindVertexArray(quadVao); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(gnd.a.aQ); gl.vertexAttribPointer(gnd.a.aQ, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null)

    // ---- sparks that ride along the ribbon
    const SPARKS = 150, spark = new Float32Array(SPARKS * 5), sparkVao = gl.createVertexArray(), sparkBuf = gl.createBuffer()
    gl.bindVertexArray(sparkVao); gl.bindBuffer(gl.ARRAY_BUFFER, sparkBuf); gl.bufferData(gl.ARRAY_BUFFER, spark.byteLength, gl.DYNAMIC_DRAW)
    gl.enableVertexAttribArray(spk.a.aS); gl.vertexAttribPointer(spk.a.aS, 4, gl.FLOAT, false, 20, 0); gl.enableVertexAttribArray(spk.a.aK); gl.vertexAttribPointer(spk.a.aK, 1, gl.FLOAT, false, 20, 16); gl.bindVertexArray(null)

    // ---- the size of things
    let W = 1, H = 1, dpr = 1, asp = 1, wide = true, fbo = null, fine = 1
    const EYE = 7, HALF = 1.62 // the eye's distance, and half the height seen at z = 0
    const VP = new Float32Array(16), text = gl.createTexture()
    function target() {
      if (fbo) { gl.deleteFramebuffer(fbo.a); gl.deleteFramebuffer(fbo.b); gl.deleteRenderbuffer(fbo.c); gl.deleteRenderbuffer(fbo.d); gl.deleteTexture(fbo.t); for (const l of fbo.l) { gl.deleteFramebuffer(l.f); gl.deleteTexture(l.t) } }
      const a = gl.createFramebuffer(), b = gl.createFramebuffer(), c = gl.createRenderbuffer(), d = gl.createRenderbuffer(), t = gl.createTexture()
      const n = Math.min(4, gl.getParameter(gl.MAX_SAMPLES))
      gl.bindFramebuffer(gl.FRAMEBUFFER, a)
      gl.bindRenderbuffer(gl.RENDERBUFFER, c); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.RGBA8, W, H); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c)
      gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.DEPTH_COMPONENT16, W, H); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d)
      gl.bindFramebuffer(gl.FRAMEBUFFER, b)
      gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); smooth()
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0)
      const l = [4, 8, 16, 32, 64].map((k) => { // the same picture, smaller and softer each time
        const f = gl.createFramebuffer(), t = gl.createTexture(), w = Math.max(2, Math.round(W / k)), h = Math.max(2, Math.round(H / k))
        gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, deep ? gl.RGBA16F : gl.RGBA8, w, h, 0, gl.RGBA, deep ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null); smooth()
        gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0)
        return { f, t, w, h }
      })
      gl.bindFramebuffer(gl.FRAMEBUFFER, null)
      fbo = { a, b, c, d, t, l }
    }
    const smooth = () => { for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v) }
    // The headline is drawn here so the lens can bend it; the real h1 stays in the page for reading aloud and selection.
    let head = null
    function writeHeadline() {
      if (!opt.headline) return
      const h = opt.headline, cs = getComputedStyle(h), c = document.createElement('canvas'), x = c.getContext('2d')
      c.width = W; c.height = H
      x.scale(dpr, dpr); x.fillStyle = '#fbf6ea'; x.textBaseline = 'alphabetic'; x.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
      if ('letterSpacing' in x) x.letterSpacing = cs.letterSpacing
      const top = scrollY; let box = null
      for (const line of h.children) {
        const r = line.getBoundingClientRect(), m = x.measureText(line.textContent), up = m.fontBoundingBoxAscent, dn = m.fontBoundingBoxDescent
        x.textAlign = 'left'; x.direction = flip < 0 ? 'rtl' : 'ltr'
        x.fillText(line.textContent, r.left, r.top + top + (r.height - up - dn) / 2 + up)
        box = box ? [Math.min(box[0], r.left), box[1], Math.max(box[2], r.left + m.width), r.bottom + top] : [r.left, r.top + top, r.left + m.width, r.bottom + top]
      }
      const fs = parseFloat(cs.fontSize)
      head = { box, fs, lines: [...h.children].map((l) => { const r = l.getBoundingClientRect(); return [r.left, r.top + top + r.height / 2, x.measureText(l.textContent).width] }) }
      gl.bindTexture(gl.TEXTURE_2D, text); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); smooth(); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
    }
    function resize() {
      flip = document.documentElement.dir === 'rtl' ? -1 : 1
      const cw = canvas.clientWidth, ch = canvas.clientHeight
      dpr = Math.min(devicePixelRatio || 1, cw < 700 ? 2 : 1.75) * fine
      W = canvas.width = Math.round(cw * dpr); H = canvas.height = Math.round(ch * dpr); asp = W / H; wide = cw > 860
      const f = EYE / HALF, n = 0.5, z = 40
      VP.set([f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, -(z + n) / (z - n), -1, 0, 0, (-2 * z * n) / (z - n) + (EYE * (z + n)) / (z - n), EYE])
      target(); writeHeadline()
      // Where the page has a box for the ribbon to sit in (the cassette), the ribbon is measured from that box, as it stands when its section is pinned.
      for (const i in opt.boxes || {}) { const el = opt.boxes[i], b = el.getBoundingClientRect(), p = el.closest('.pin').getBoundingClientRect(), q = (2 * HALF) / ch; spots[i] = [(b.left + b.width / 2 - cw / 2) * q, (ch / 2 - (b.top - p.top + b.height / 2)) * q, (el.offsetWidth * q) / 2.5, 0] }
    }

    // ---- where the ribbon goes. Each road gives centre and half-width vector at u (0..1) in `o`.
    const o = new Float32Array(6), tm2 = new Float32Array(6)
    let band = 0, level = 0, wind = 0, flip = 1, spots = {}
    const put = (a, b, c, d, e, f) => { o[0] = a; o[1] = b; o[2] = c; o[3] = d; o[4] = e; o[5] = f }
    const place = (i) => { if (spots[i]) return spots[i]; const s = opt.seat || STOPS[i][wide ? 'wide' : 'tall']; return [s[0] * HALF * asp * flip, s[1] * HALF, s[2] * (wide ? Math.min(1, asp / 1.5) : clamp(asp / 0.47, 0.8, 1.45)), s[3]] }
    // Puts a point of an object's own space into the scene: tilt, size, place.
    const seat = (P, v, k) => { const c = Math.cos(P[3]), s = Math.sin(P[3]), y = v[k + 1], z = v[k + 2]; v[k] *= P[2]; v[k + 1] = (c * y - s * z) * P[2]; v[k + 2] = (s * y + c * z) * P[2]; if (!k) { v[0] += P[0]; v[1] += P[1] } }
    const roads = [
      null,
      (u, t) => { // the long loose S behind the first words
        const X = HALF * asp, a = u * TAU * 1.12 + 0.5, f = u * TAU * 1.6 + t * 0.16
        put((u - 0.5) * 2.9 * X, Math.sin(a + t * 0.1) * HALF * 0.72, Math.cos(a * 1.3) * 0.7 - 0.5, 0.1 * Math.sin(f), 0.3 * Math.cos(f), 0.3 * Math.sin(f))
      },
      (u, t) => { // the bookmark of a mushaf
        const X = (wide ? 0.36 : 1.02) * HALF * asp * flip, y = mix(1.5, -1.32, u) * HALF, k = u * u
        const f = 0.35 * Math.sin(u * 5 - t * 0.7) * u
        put(X + Math.sin(u * 4.2 - t * 0.6) * 0.09 * k, y, -0.25 + Math.cos(u * 5 - t * 0.7) * 0.12 * u, 0.115 * Math.cos(f), 0, 0.115 * Math.sin(f))
      },
      (u, t, P) => { // the trail of an aeroplane: up, over once, and away
        const v = u * 1.0, k = clamp((v - 0.3) / 0.4), a = k * TAU, S = P[2], X = HALF * asp
        const x0 = v < 0.3 ? P[0] - (wide ? 0.5 * S : 2 * X) * flip * (1 - v / 0.3) : v > 0.7 ? mix(P[0], P[0] + 2 * X * flip, (v - 0.7) / 0.3) : P[0], base = -0.95 * S + P[1]
        const lift = v < 0.3 ? -(wide ? 2.2 : 0.1) * (1 - v / 0.3) ** 2 : v > 0.7 ? 1.1 * ((v - 0.7) / 0.3) ** 2 : 0
        put(x0 + Math.sin(a) * 0.98 * S * flip, base + lift + (1 - Math.cos(a)) * 0.98 * S, mix(-0.5, 0.5, u) + Math.sin(t * 0.5 + u * 6) * 0.04, 0, 0, 0)
        const q = 0.75 + 0.55 * Math.sin(u * 11 + t * 0.35), r = 0.17 * Math.cos(q)
        // the width stays square to the path, or the ribbon pinches where it climbs in
        const w = 1 - v / 0.3, g = v < 0.3 && wide ? Math.atan2(4.4 * w, 0.5 * S) : a
        o[3] = r * Math.sin(g) * flip; o[4] = -r * Math.cos(g); o[5] = 0.17 * Math.sin(q)
      },
      (u, t) => { // the signal: out of the radio, over the mosque in one high arch, and away. It passes behind, and touches nothing.
        const X = HALF * asp, a = mix(-0.04, 1.04, u) * Math.PI, c = Math.cos(a), s = Math.sin(a), f = 0.5 * Math.sin(u * 5.2 + t * 0.22)
        const cx = (wide ? 0.36 : 0) * X * flip, rx = (wide ? 0.72 : 1.14) * X, cy = (wide ? -0.12 : 0.36) * HALF, ry = (wide ? 0.95 : 0.47) * HALF, w = (wide ? 0.15 : 0.085) * (0.35 + 0.65 * s * s)
        put(cx - c * rx * flip, cy + s * ry, -0.8, -c * w * Math.cos(f) * flip, s * w * Math.cos(f), w * Math.sin(f))
      },
      (u, t) => { // a garland round the question: down one side, under it, up the other
        const X = HALF * asp, a = u * Math.PI, f = u * TAU * 1.5 + t * 0.2, k = wide ? 0.94 : 1.03, z = wide ? 1 : 0.55
        put(-Math.cos(a) * X * k, (1.25 - (wide ? 2.14 : 2.2) * Math.pow(Math.sin(a), wide ? 0.42 : 0.24)) * HALF + 0.03 * Math.sin(u * 14 - t * 0.6), -0.3 + 0.25 * Math.sin(u * 9 + t * 0.3), 0.075 * z * Math.cos(f), 0.05 * z * Math.sin(a), 0.085 * z * Math.sin(f))
      },
      (u, t) => { // a low swell under the page
        const X = HALF * asp, a = u * TAU * 0.9 + 0.6, f = u * TAU * 1.2 + t * 0.14
        put((u - 0.5) * 2.9 * X, -0.98 * HALF + Math.sin(a + t * 0.1) * 0.12 * HALF, -0.6 + Math.cos(a) * 0.4, 0.05 * Math.sin(f), 0.16 * Math.cos(f), 0.16 * Math.sin(f))
      },
      (u, t) => { // a wide loop behind the phones
        const X = Math.min(HALF * asp * 0.98, 3.1), a = u * TAU + t * 0.08, f = a + 0.6
        put(Math.sin(a) * X, Math.sin(a * 2) * 0.62 * HALF - 0.12 * HALF, Math.cos(a) * 0.9 - 1.0, 0.2 * Math.cos(f) * 0.4, 0.2 * Math.sin(f), 0.2 * Math.cos(f))
      },
      (u, t, P) => { // the tape of a cassette: off one reel, along the edge, onto the other; it moves across as a voice plays
        const y0 = -0.1, r0 = 0.17, L = mix(0.47, 0.3, wind), R = mix(0.3, 0.47, wind), x0 = -0.52 - L, x1 = 0.52 + R, yb = -0.665, c = 0.1
        if (u < 0.41 || u > 0.59) {
          const on = u < 0.41, k = on ? u / 0.41 : (1 - u) / 0.41, big = on ? L : R, turns = 3, h = (big - r0) / (2 * turns + 1), r = mix(r0 + h, big, k)
          const a = on ? Math.PI - (1 - k) * turns * TAU : (1 - k) * turns * TAU, ca = Math.cos(a), sa = Math.sin(a)
          put((on ? -0.52 : 0.52) + ca * r, y0 + sa * r, 0, ca * h * 0.92, sa * h * 0.92, 0)
        } else {
          const w = 0.035, down = y0 - yb - c, arc = c * Math.PI / 2, run = x1 - x0 - 2 * c; let d = ((u - 0.41) / 0.18) * (2 * down + 2 * arc + run), a
          if (d < down) put(x0, y0 - d, 0, -w, 0, 0)
          else if ((d -= down) < arc) { a = d / c; put(x0 + c - Math.cos(a) * c, yb + c - Math.sin(a) * c, 0, -Math.cos(a) * w, -Math.sin(a) * w, 0) }
          else if ((d -= arc) < run) put(x0 + c + d, yb, 0, 0, -w, 0)
          else if ((d -= run) < arc) { a = d / c; put(x1 - c + Math.sin(a) * c, yb + c - Math.cos(a) * c, 0, Math.sin(a) * w, -Math.cos(a) * w, 0) }
          else put(x1, yb + c + d - arc, 0, w, 0, 0)
        }
        seat(P, o, 0); seat(P, o, 3)
      },
      (u, t, P) => { // round the phone, from its top to its foot, passing behind it; on a narrow screen it keeps to the edge, clear of the words
        if (!wide) { const f = u * TAU + t * 0.15; return put((1.1 * HALF * asp + Math.sin(u * 4 + t * 0.15) * 0.05) * flip, mix(1.5, -1.5, u) * HALF, -0.7, 0.07 * Math.cos(f), 0, 0.07 * Math.sin(f)) }
        const a = u * TAU * 1.5 + 0.5 + t * 0.1, f = u * TAU * 1.3 + t * 0.2
        put(P[0] + Math.sin(a) * 0.62 * HALF, mix(1.4, -1.4, u) * HALF, Math.cos(a) * 0.6 - 0.6, 0.17 * Math.cos(f), 0.06, 0.17 * Math.sin(f))
      },
      (u, t, P) => { // nothing: a zero
        const a = u * TAU, S = P[2], y = t * 0.35, c = Math.cos(y) , s = Math.sin(y) * 0.5, ca = Math.cos(a), sa = Math.sin(a), k = 0.19, q = 0.25 * Math.sin(a * 2 + t * 0.5)
        const x = sa * 0.78, w = sa * k * Math.cos(q), z = k * Math.sin(q) + 0.1
        const n = Math.sqrt(1 - s * s)
        put(P[0] + x * n * S, P[1] - ca * 1.14 * S, x * s * S, (w * n - z * s * 0.6) * S, -ca * k * Math.cos(q) * S, (w * s + z * n) * S)
      },
      (u, t) => { // hanging to one side of the words, turning slowly
        const X = HALF * asp, f = u * TAU * 1.4 + t * 0.22
        const z = wide ? 1 : 0.5
        put(((wide ? 0.8 : 1.12) * X + Math.sin(u * 5 + t * 0.2) * 0.16 * z) * flip, mix(1.35, -1.35, u) * HALF, -0.6 + Math.cos(u * 5) * 0.3, 0.2 * z * Math.cos(f), 0.03, 0.2 * z * Math.sin(f))
      },
      (u, t) => { // out of the way
        const X = HALF * asp, f = u * TAU + t * 0.15
        put((1.12 * X + Math.sin(u * 4 + t * 0.15) * 0.1) * flip, mix(1.5, -1.5, u) * HALF, -0.7, 0.16 * Math.cos(f), 0, 0.16 * Math.sin(f))
      },
      null,
    ]
    const U = Float32Array.from({ length: N }, (_, r) => (((r / ROWS) | 0) + (r % ROWS) / (ROWS - 1)) / STRIPS)
    const C = new Float32Array(N * 3), X = new Float32Array(N * 3), G = new Float32Array(N)
    const tmp = new Float32Array(6)
    function pose(i, u, r, t, P) {
      if (roads[i]) { roads[i](u, t, P); return 0 }
      const k = r * 8; put(logo[k], logo[k + 1], 0, logo[k + 2], logo[k + 3], 0); seat(P, o, 0); seat(P, o, 3); return 1
    }
    // The first seconds: a river of light comes in from the edge, then ties itself into the mark.
    const river = (u, t) => { const X = HALF * asp, a = u * 5.2 + 0.4, f = u * 7 + 0.6
      put(mix(1.5, wide ? -0.15 : -1.3, u) * X * flip, Math.sin(a) * HALF * (wide ? 0.5 : 0.34) + (wide ? 0.1 : 0.45), Math.cos(a) * 0.6 - 0.3, 0.12 * Math.sin(f), 0.34 * Math.cos(f), 0.3 * Math.sin(f)) }
    const spread = (S, u, t) => S.light ? 1 : (1 + (S.fan - 1) * (0.5 - 0.5 * Math.cos(u * 15 + t * 0.13 + 0.6))) * (1 - 0.8 * S.knot * Math.pow(0.5 + 0.5 * Math.cos(u * 9.4 + 0.5 + t * 0.09), 8))
    function buildRibbon(at, t, intro, tie) {
      const i = Math.min(STOPS.length - 2, Math.floor(at)), m = at - i, PA = place(i), PB = place(i + 1)
      for (let r = 0; r < N; r++) {
        const u = U[r], e = ease(clamp(m * 1.55 - u * 0.55)) // one end sets off first, the rest follows
        let g = 0
        if (e < 1) g = pose(i, u, r, t, PA) * (1 - e)
        tmp.set(o)
        if (!i && tie < 1) { const k = ease(clamp(tie * 1.7 - u * 0.7)); river(u, t); for (let c = 0; c < 6; c++) tmp[c] = mix(o[c], tmp[c], k); g *= k * k }
        if (e > 0) { const g2 = pose(i + 1, u, r, t, PB); if (e >= 1) { tmp.set(o); g = g2 } else { g += g2 * e; for (let c = 0; c < 6; c++) tmp[c] = mix(tmp[c], o[c], e); tmp[2] += Math.sin(e * Math.PI) * 0.35 * Math.sin(u * 9) } }
        const fan = mix(mix(spread(STOPS[i], u, t), spread(STOPS[i + 1], u, t), e), 1, Math.min(1, g * 1.5))
        for (let c = 0; c < 3; c++) { C[r * 3 + c] = tmp[c]; X[r * 3 + c] = tmp[3 + c] * fan }
        G[r] = Math.pow(g, 1.5)
      }
      for (let r = 0; r < N; r++) {
        const f0 = r % ROWS === 0, f1 = r % ROWS === ROWS - 1, own = G[r] > 0.02 // strips meet: the slope is read across the join, except in the logo, where they stand apart
        const p = f0 ? (own || !r ? r : r - 2) : r - 1, q = f1 ? (own || r === N - 1 ? r : r + 2) : r + 1
        const tx = C[q * 3] - C[p * 3], ty = C[q * 3 + 1] - C[p * 3 + 1], tz = C[q * 3 + 2] - C[p * 3 + 2]
        const wx = X[r * 3], wy = X[r * 3 + 1], wz = X[r * 3 + 2]
        let nx = ty * wz - tz * wy, ny = tz * wx - tx * wz, nz = tx * wy - ty * wx
        const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l
        const u = U[r]
        for (let a = 0; a < ACROSS; a++) {
          const s = a / (ACROSS - 1), d = s * 2 - 1, k = (r * ACROSS + a) * 10, L = r * 8 + 4, f = s * 3, j = Math.min(2, f | 0)
          vert[k] = C[r * 3] + wx * d; vert[k + 1] = C[r * 3 + 1] + wy * d; vert[k + 2] = C[r * 3 + 2] + wz * d
          vert[k + 3] = nx; vert[k + 4] = ny; vert[k + 5] = nz
          vert[k + 6] = mix(logo[L + j], logo[L + j + 1], f - j); vert[k + 7] = G[r]; vert[k + 8] = u; vert[k + 9] = s
        }
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, ribBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, vert)
      return Math.round(clamp(intro) * (N - 1))
    }
    const mat = (P, spin) => { const [x, y, s0, a] = P, s = s0 / 8000, c = Math.cos(a), d = Math.sin(a), f = Math.cos(spin), g = Math.sin(spin)
      return new Float32Array([f * s, d * g * s, -c * g * s, 0, 0, c * s, d * s, 0, g * s, -d * f * s, c * f * s, 0, x, y, 0, 1]) }

    // ---- the lens wanders over the words by itself; only the ribbon's light answers the pointer
    let glint = 0
    const lens = { x: 0, y: 0, vx: 0, vy: 0, on: 0, ptr: null, seen: -9 }
    addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') { lens.ptr = [e.clientX, e.clientY]; lens.seen = performance.now() / 1000 } }, { passive: true })

    let warm = false, run = 0, rush = 0, was = 0, at = 0, first = true, born = performance.now() / 1000, last = born, live = true, raf = 0, slow = 0, quick = 0, drops = 0, settled = false
    const still = opt.still
    function where() {
      if (opt.fixed != null) return opt.fixed
      // 2.4 is "between stop 2 and stop 3": each hand-over happens while the next section rises into view, and is done just before it fills the screen
      const vh = innerHeight; let v = 0
      for (let i = 1; i < opt.sections.length; i++) v += clamp((vh * 1.02 - opt.sections[i].getBoundingClientRect().top) / (vh * 0.9))
      return v
    }
    function frame(ms) {
      raf = 0
      const now = ms / 1000, dt = clamp(now - last, 0.001, 0.05); last = now
      const t = still ? 0 : Math.max(0, now - born), want = still ? Math.round(where()) : where()
      at = first || still ? want : at + (want - at) * (1 - Math.exp(-dt * 9)); first = false
      if (Math.abs(at - want) < 1e-4) at = want
      if (dt >= 0.05 || t < 0.05) was = at
      band += ((opt.band?.() || 0) - band) * (still ? 1 : 1 - Math.exp(-dt * 4)); level += ((opt.level?.() || 0) - level) * (1 - Math.exp(-dt * 3))
      wind += ((opt.wind?.() || 0) - wind) * (still ? 1 : 1 - Math.exp(-dt * 3)); if (band < 0.002) band = 0; if (band > 0.998) band = 1
      // Under 28 frames a second (Low Power Mode's steady 30 is not that): a fifth fewer pixels. Still slow with those? They were not the cause, so the full picture returns for good. Quick again for two seconds? It returns too.
      if (t > 3 && !still && !settled) {
        slow = dt > 0.036 ? slow + 1 : Math.max(0, slow - 0.5); quick = dt < 0.022 ? quick + 1 : 0
        if (slow > 50) { settled = fine < 1; fine = fine < 1 ? 1 : 0.8; slow = -80; quick = 0; resize() }
        else if (fine < 1 && quick > 120) { fine = 1; settled = ++drops > 2; slow = quick = 0; resize() }
      }
      const i = Math.min(STOPS.length - 2, Math.floor(at)), m = at - i, A = STOPS[i], B = STOPS[i + 1], me = ease(m), par = (k) => mix(A[k], B[k], me), acc = A.acc.map((v, k) => mix(v, B.acc[k], me))
      const pace = Math.abs(at - was) / dt; was = at; rush += (Math.min(pace, 2.2) - rush) * (1 - Math.exp(-dt * 5)); if (!still) run += dt * (0.34 + rush * 1.5 + level * 0.5)
      // The ground follows the page itself, not the eased ribbon, so words always stand on their own colour.
      const gi = Math.min(STOPS.length - 2, Math.floor(want)), GA = STOPS[gi], GB = STOPS[gi + 1], next = opt.sections[gi + 1], sheet = next && GA.light !== GB.light
      const top = sheet ? next.getBoundingClientRect().top : 0, left = clamp(top / innerHeight)
      const ground = (u) => {
        gl.uniform2f(u.uR, W, H); gl.uniform3f(u.uGA, ...GA.bg.map((v) => v / 255)); gl.uniform3f(u.uGB, ...GB.bg.map((v) => v / 255))
        gl.uniform3f(u.uGL, GA.light, GB.light, ease(clamp((want - gi - 0.32) / 0.36))); gl.uniform4f(u.uSh, Math.pow(left, 1.4) * 0.07 * W, H - top * dpr, 0.5 + Math.min(1, left * 3) * 44 * dpr, sheet ? 1 : 0)
      }
      const fill = () => { gl.bindVertexArray(quadVao); gl.drawArrays(gl.TRIANGLES, 0, 3) }
      const scr = scrollY, hero = head && opt.sections[0].getBoundingClientRect().bottom > 0
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo.a); gl.viewport(0, 0, W, H); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST)
      gl.useProgram(gnd.p); ground(gnd.u); fill(); gl.enable(gl.DEPTH_TEST)

      const intro = still || at > 0.2 ? 1 : ease(clamp((t - 0.1) / 1.3)), tie = still || at > 0.2 || opt.fixed != null ? 1 : clamp((t - 1.05) / 1.9)
      const rows = buildRibbon(at, t, intro, tie), per = (ACROSS - 1) * 6
      const ribbon = () => { gl.bindVertexArray(ribVao); for (let k = 0; k < STRIPS; k++) { const n = clamp(rows - k * ROWS, 0, ROWS - 1); if (n > 0) gl.drawElements(gl.TRIANGLES, n * per, gl.UNSIGNED_SHORT, k * (ROWS - 1) * per * 2) } }
      gl.useProgram(rib.p); ground(rib.u); gl.uniformMatrix4fv(rib.u.uVP, false, VP); gl.uniform3f(rib.u.uEye, 0, 0, EYE); gl.uniform1f(rib.u.uDim, par('dim')); gl.uniform1f(rib.u.uTime, t); ribbon()

      // Dots: one place at a time, or the two mosques changing into each other. They are light, so they leave before a light page comes.
      const near = m < 0.5 ? A : B, pi = m < 0.5 ? i : i + 1, off = m < 0.5 ? m : 1 - m
      const alpha = near.dots && !opt.seat ? (1 - ease(clamp(off * 2.6))) * (still ? 1 : clamp((t - 0.2) / 1.4)) : 0
      if (alpha > 0.005) {
        const a = near.dots, b = near.then || a, spin = (k) => (still ? 0 : k === 'mk' ? Math.sin(t * 0.12) * 0.2 + 0.5 : k === 'mark' ? Math.sin(t * 0.35) * 0.03 : Math.sin(t * 0.15) * 0.16)
        gl.useProgram(dot.p); gl.bindVertexArray(dotVao)
        const att = (n, bf, size, type, norm) => { gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.enableVertexAttribArray(dot.a[n]); gl.vertexAttribPointer(dot.a[n], size, type, norm, 0, 0) }
        att('aA', shapes[a].p, 3, gl.SHORT, false); att('aB', shapes[b].p, 3, gl.SHORT, false)
        att('cA', shapes[a].c, 4, gl.UNSIGNED_BYTE, true); att('cB', shapes[b].c, 4, gl.UNSIGNED_BYTE, true); att('aR', rndBuf, 1, gl.FLOAT, false)
        const P = place(pi), Q = [P[0], P[1] - 0.1 * P[2], P[2] * 1.12, 0]
        gl.uniformMatrix4fv(dot.u.uVP, false, VP); gl.uniformMatrix4fv(dot.u.uMA, false, mat(P, spin(a))); gl.uniformMatrix4fv(dot.u.uMB, false, mat(near.then ? Q : P, spin(b)))
        gl.uniform1f(dot.u.uM, near.then ? band : 0); gl.uniform1f(dot.u.uA, alpha); gl.uniform1f(dot.u.uT, t); gl.uniform1f(dot.u.uPx, H * (wide ? 0.05 : 0.036))
        const z = (k) => (k === 'mark' ? 1.05 : 2.3) * Math.max(0.55, P[2])
        gl.uniform1f(dot.u.uOut, off * 1.5); gl.uniform2f(dot.u.uSz, z(a), z(b)); gl.uniform1f(dot.u.uMk, a === 'mark' ? 1 : 0)
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false)
        gl.drawArrays(gl.POINTS, 0, D.n); gl.depthMask(true); gl.disable(gl.BLEND)
      }

      // Light on light: strands and sparks add up, whatever is in front.
      gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE)
      const point = lens.ptr && now - lens.seen < 2 ? 1 : 0; glint += (point - glint) * (1 - Math.exp(-dt * 5))
      gl.useProgram(lit.p); ground(lit.u); gl.uniformMatrix4fv(lit.u.uVP, false, VP); gl.uniform1f(lit.u.uRun, run); gl.uniform1f(lit.u.uAmp, par('amp') * (1 + rush * 0.3 + level * 0.35)); gl.uniform1f(lit.u.uSoft, par('soft')); gl.uniform1f(lit.u.uHush, par('hush')); gl.uniform1f(lit.u.uEnds, par('ends')); gl.uniform1f(lit.u.uTip, intro < 1 ? intro : 2)
      gl.uniform3f(lit.u.uAcc, ...acc); gl.uniform3f(lit.u.uPtr, (lens.ptr?.[0] || 0) * dpr, H - (lens.ptr?.[1] || 0) * dpr, glint); ribbon()
      for (let j = 0; j < SPARKS; j++) {
        const a = (j * 0.61803) % 1, b = (j * 0.41421) % 1, c = (j * 0.73205) % 1, u = (a + run * (0.02 + 0.05 * b)) % 1, r = Math.min(N - 2, (u * (N - 1)) | 0) * 3, side = (c * 2 - 1) * 1.7, k = j * 5
        for (let q = 0; q < 3; q++) spark[k + q] = C[r + q] + X[r + q] * side + 0.09 * Math.sin(t * (0.4 + b) + j * (q + 1.7))
        spark[k + 3] = 0.5 + 2 * b * b * b; spark[k + 4] = u < intro ? Math.sin(Math.PI * u) * (1 - G[r / 3] * 0.8) * (0.35 + 0.65 * Math.sin(t * (0.8 + b * 2) + j) ** 2) * (A.halo || B.halo ? 1 : 0) : 0
      }
      gl.useProgram(spk.p); ground(spk.u); gl.uniformMatrix4fv(spk.u.uVP, false, VP); gl.uniform1f(spk.u.uPx, (H / 900) * 5.5); gl.uniform3f(spk.u.uAcc, ...acc)
      gl.bindVertexArray(sparkVao); gl.bindBuffer(gl.ARRAY_BUFFER, sparkBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, spark); gl.drawArrays(gl.POINTS, 0, SPARKS); gl.disable(gl.BLEND)

      // The picture, then five smaller ones, then back up: that blur is both the glow and the frost in the glass.
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fbo.a); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fbo.b); gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST)
      gl.activeTexture(gl.TEXTURE0); const L5 = fbo.l
      gl.useProgram(down.p); gl.uniform1i(down.u.uS, 0)
      L5.forEach((l, k) => { const w = k ? L5[k - 1].w : W, h = k ? L5[k - 1].h : H; gl.bindFramebuffer(gl.FRAMEBUFFER, l.f); gl.viewport(0, 0, l.w, l.h); gl.bindTexture(gl.TEXTURE_2D, k ? L5[k - 1].t : fbo.t); gl.uniform2f(down.u.uH, 1 / w, 1 / h); gl.uniform1f(down.u.uC, k ? 0.3 : 0); fill() })
      gl.useProgram(up.p); gl.uniform1i(up.u.uS, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
      for (let k = L5.length - 2; k >= 0; k--) { const l = L5[k], n = L5[k + 1]; gl.bindFramebuffer(gl.FRAMEBUFFER, l.f); gl.viewport(0, 0, l.w, l.h); gl.bindTexture(gl.TEXTURE_2D, n.t); gl.uniform2f(up.u.uH, 1 / n.w, 1 / n.h); fill() }
      gl.disable(gl.BLEND)

      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H)
      const pics = [[fbo.t, 'uS'], [text, 'uX'], [L5[0].t, 'uB'], [L5[1].t, 'uF']]; pics.forEach(([x], k) => { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, x) }); gl.activeTexture(gl.TEXTURE0)
      const away = hero ? clamp(1 - scr / (innerHeight * 0.55)) : 0
      const look = (g) => { gl.useProgram(g.p); ground(g.u); pics.forEach(([, n], k) => gl.uniform1i(g.u[n], k)); gl.uniform1f(g.u.uHalo, par('halo')); gl.uniform1f(g.u.uOff, (scr * dpr) / H); gl.uniform1f(g.u.uAl, away) }
      // One piece of glass: centre and half size in page pixels, corner, how much it is there, and room for its shadow.
      const glass = (g, x, y, hx, hy, r, on, room) => {
        gl.uniform4f(g.u.uP, x * dpr, H - y * dpr, hx * dpr, hy * dpr); gl.uniform2f(g.u.uQ, r * dpr, on)
        const l = Math.floor((x - hx - room) * dpr), b = Math.floor(H - (y + hy + room) * dpr); gl.scissor(l, b, Math.ceil((hx + room) * 2 * dpr) + 1, Math.ceil((hy + room) * 2 * dpr) + 1); fill()
      }
      look(end); fill()
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.SCISSOR_TEST)
      let mine = false
      for (const p of opt.panels || []) {
        const b = p.el.getBoundingClientRect(); if (!b.width || b.bottom < 0 || b.top > innerHeight) continue
        p.on += ((p.el.closest('.s').classList.contains('in') ? 1 : 0) - p.on) * (still ? 1 : 1 - Math.exp(-dt * 4))
        if (!mine) { mine = true; look(pane) }
        gl.uniform1f(pane.u.uFr, p.frost); glass(pane, b.left + b.width / 2, b.top + b.height / 2, b.width / 2, b.height / 2, Math.min(b.height / 2, p.r), p.on, 1)
      }
      if (hero) {
        const hx = head.fs * 1.32, hy = head.fs * 0.6, L = head.lines
        const w = (t * 0.115) % L.length, li = Math.floor(w), f = w - li, ln = L[li], nx = L[(li + 1) % L.length]
        const go = ease(clamp((f - 0.72) / 0.28)), swing = 0.5 - 0.5 * Math.cos(clamp(f / 0.72) * Math.PI)
        let tx = mix(ln[0] + mix(0.12, 0.88, swing) * ln[2], nx[0] + 0.12 * nx[2], go), ty = mix(ln[1], nx[1], go) - scr
        if (still) { tx = L[0][0] + L[0][2] * 0.5; ty = L[0][1] - scr }
        if (!lens.on) { lens.x = tx; lens.y = ty }
        const K = 46, Z = 2 * Math.sqrt(K) // critically damped: it arrives, it does not bounce
        lens.vx += ((tx - lens.x) * K - lens.vx * Z) * dt; lens.vy += ((ty - lens.y) * K - lens.vy * Z) * dt; lens.x += lens.vx * dt; lens.y += lens.vy * dt
        if (still) { lens.x = tx; lens.y = ty }
        lens.on = still ? 1 : Math.max(0.001, ease(clamp((t - 1.5) / 0.9)))
        const sq = clamp(Math.abs(lens.vx) / 2600, 0, 0.16)
        look(len); glass(len, lens.x, lens.y, hx * (1 + sq), hy * (1 - sq * 0.6), hy * (1 - sq * 0.6), lens.on * away, hy * 0.6)
      }
      gl.disable(gl.SCISSOR_TEST); gl.disable(gl.BLEND); gl.bindVertexArray(null)
      if (!warm) { warm = true; gl.finish(); born = last = performance.now() / 1000 } // the first drawing is slow; the opening starts after it
      if (live && !still) raf = requestAnimationFrame(frame)
    }
    const kick = () => { if (!raf && live) raf = requestAnimationFrame(frame) }
    const start = () => { resize(); kick() }
    let lw = 0
    addEventListener('resize', () => { if (innerWidth === lw && matchMedia('(pointer: coarse)').matches) return; lw = innerWidth; first = true; start() }) // a phone's address bar must not rebuild the scene
    addEventListener('scroll', () => { if (still) kick() }, { passive: true })
    document.addEventListener('visibilitychange', () => { live = !document.hidden; last = performance.now() / 1000; if (live) kick(); else { cancelAnimationFrame(raf); raf = 0 } })
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); live = false; opt.onLost?.() })
    lw = innerWidth; start()
    return { ok: true, redo: () => { first = true; start() }, kick }
  }
  return { mount }
})()
