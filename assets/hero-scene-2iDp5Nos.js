import{T as e,_ as t,f as n,i as r,j as i,o as a,s as o,t as s,w as c}from"./three.module-B4z8sxO5.js";import{n as l}from"./smooth-scroll-B0gS1xPe.js";var u=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position, 1.0); }
`,d=`
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2  uMouse;
  uniform vec2  uRes;
  uniform vec3  uC1, uC2, uC3;

  // 2D simplex noise (Ashima Arts / Stefan Gustavson, MIT)
  vec3 permute(vec3 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m; m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = uv * vec2(uRes.x / uRes.y, 1.0);
    vec2 m = uMouse * vec2(uRes.x / uRes.y, 1.0);
    float pull = smoothstep(0.6, 0.0, distance(p, m));
    float t = uTime * 0.06;

    float n1 = snoise(p * 1.4 + vec2(t, -t) + pull * 0.4);
    float n2 = snoise(p * 2.6 - vec2(t * 1.3, t * 0.7) + n1 * 0.6);
    float f = smoothstep(-0.8, 0.9, n1 * 0.7 + n2 * 0.5 + pull * 0.35);

    vec3 col = mix(uC1, uC2, f);
    col = mix(col, uC3, smoothstep(0.55, 1.0, f) * 0.85);
    col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.035; // film grain
    gl_FragColor = vec4(col, 1.0);
  }
`;function f(f=document.querySelector(`[data-hero-scene]`)){if(!f)return;let p;try{p=new s({canvas:f,antialias:!1,powerPreference:`low-power`})}catch{f.style.display=`none`;return}p.setPixelRatio(Math.min(window.devicePixelRatio,1.5));let[m,h,g]=(f.dataset.colors||`#0b0b1a,#5b3cff,#ff6a3d`).split(`,`).map(e=>new o(e.trim())),_={uTime:{value:0},uMouse:{value:new i(.5,.5)},uRes:{value:new i(1,1)},uC1:{value:m},uC2:{value:h},uC3:{value:g}},v=new c,y=new r;v.add(new n(new t(2,2),new e({uniforms:_,vertexShader:u,fragmentShader:d})));let b=()=>{let{clientWidth:e,clientHeight:t}=f;p.setSize(e,t,!1),_.uRes.value.set(e,t)};if(b(),new ResizeObserver(b).observe(f),l()){_.uTime.value=40,p.render(v,y);return}let x=new i(.5,.5);window.addEventListener(`pointermove`,e=>{let t=f.getBoundingClientRect();x.set((e.clientX-t.left)/t.width,1-(e.clientY-t.top)/t.height)});let S=!0;new IntersectionObserver(([e])=>S=e.isIntersecting).observe(f);let C=new a;p.setAnimationLoop(()=>{S&&!document.hidden&&(_.uTime.value=C.getElapsedTime(),_.uMouse.value.lerp(x,.05),p.render(v,y))})}export{f as initHeroScene};