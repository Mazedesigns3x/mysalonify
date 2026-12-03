'use client';

import { useEffect, useRef } from 'react';

const vertex = `attribute vec2 point; void main(){gl_Position=vec4(point,0.,1.);}`;
const fragment = `precision mediump float;
uniform vec2 size;
uniform vec3 tint;
uniform float age, pointer, pulse, closing;
float glow(float x,float width){return exp(-abs(x)/width);}
void main(){
 vec2 uv=gl_FragCoord.xy/size;
 if(closing<.5){
  vec2 p=vec2((uv.x-.5)*size.x/size.y,uv.y-.52);
  float up=max(0.,p.y);
  float angle=atan(p.x,up+.009)-pointer*.19;
  float lift=smoothstep(-.014,.016,p.y);
  float fall=exp(-up*3.25)*lift;
  float fan=exp(-pow(abs(angle)*.87,2.))*fall;
  float rays=(.36*glow(angle+.92,.085)+.43*glow(angle+.48,.13)+.29*glow(angle+.18,.075)+.32*glow(angle-.23,.11)+.45*glow(angle-.63,.091)+.22*glow(angle-1.04,.105))*fall;
  float filaments=pow(.5+.5*cos(angle*44.+sin(angle*13.)*.7),5.)*.17*fan;
  float horizon=glow(p.y,.0018)*glow(p.x,.43);
  float halo=glow(p.y,.031)*glow(p.x,.28);
  float phase=smoothstep(0.,.75,age)*(1.-smoothstep(-.035,.10,up-age*.55));
  float intensity=phase*(fan*.19+rays+filaments+horizon*.56+halo*.31)*(1.+pulse*.12);
  vec3 light=mix(tint,vec3(.69,.84,1.),clamp(horizon*.52+halo*.24,0.,.72));
  gl_FragColor=vec4(light,clamp(intensity,0.,.83));return;
 }
 float y=uv.y-.66;
 float plane=(uv.x-.5)*size.x/size.y;
 float x=plane-pointer*max(0.,y)*.34;
 float cone=.009+.092*max(0.,y);
 float vertical=exp(-max(0.,y)*4.3)*smoothstep(-.046,.003,y);
 float core=glow(x,cone)*vertical;
 float rim=glow(y,.0018)*glow(plane,.52);
 float lens=glow(y,.0085)*glow(plane,.23);
 float mist=glow(x,.15)*glow(y,.16);
 float ray=(glow(x-y*.30,.035)+glow(x+y*.34,.043))*vertical*.18;
 float onset=max(0.,y)-min(.65,age*.48);
 float fade=smoothstep(.012,.65,age)*(1.-smoothstep(-.025,.075,onset));
 float strength=fade*(core*.94+rim*.82+lens*.40+mist*.26+ray)*(1.+pulse*.47);
 vec3 color=mix(tint,vec3(.91,.97,1.),clamp(core*.65+rim*.53,0.,1.));
 gl_FragColor=vec4(color,clamp(strength,0.,.86));
}`;

export default function BeamCanvas({ closing, tick }: { closing: boolean; tick: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const flash = useRef(0);

  useEffect(() => {
    flash.current = performance.now();
  }, [tick]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const host = canvas.closest('section');
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false });
    if (!gl || !host) {
      canvas.dataset.active = 'fallback';
      return;
    }
    const shader = (type: number, source: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };
    const vs = shader(gl.VERTEX_SHADER, vertex);
    const fs = shader(gl.FRAGMENT_SHADER, fragment);
    const program = gl.createProgram();
    const buffer = gl.createBuffer();
    if (!vs || !fs || !program || !buffer) {
      canvas.dataset.active = 'fallback';
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.dataset.active = 'fallback';
      return;
    }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const point = gl.getAttribLocation(program, 'point');
    gl.enableVertexAttribArray(point);
    gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);
    const [size, tint, age, pointer, pulse, mode] = ['size', 'tint', 'age', 'pointer', 'pulse', 'closing'].map(
      (name) => gl.getUniformLocation(program, name)
    );
    gl.uniform1f(mode, closing ? 1 : 0);

    let raf = 0;
    let aim = 0;
    let position = 0;
    let inView = false;
    let running = false;
    let start = performance.now();
    let cachedW = 1;
    let cachedH = 1;
    let cachedRgb: [number, number, number] = [0x36 / 255, 0x7b / 255, 0xff / 255];

    const readTint = () => {
      const color = getComputedStyle(canvas).getPropertyValue('--accent').trim();
      const rgb = /^#[0-9a-f]{6}$/i.test(color) ? parseInt(color.slice(1), 16) : 0x367bff;
      cachedRgb = [(rgb >> 16) / 255, ((rgb >> 8) & 255) / 255, (rgb & 255) / 255];
    };

    const updateSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const scale = dpr * 0.55;
      cachedW = Math.max(1, Math.round(canvas.clientWidth * scale));
      cachedH = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== cachedW || canvas.height !== cachedH) {
        canvas.width = cachedW;
        canvas.height = cachedH;
      }
    };

    const paint = (now: number) => {
      if (!running) return;
      if (gl.isContextLost()) {
        canvas.dataset.active = 'fallback';
        running = false;
        return;
      }
      position += (aim - position) * 0.1;
      gl.viewport(0, 0, cachedW, cachedH);
      gl.uniform2f(size, cachedW, cachedH);
      gl.uniform3f(tint, cachedRgb[0], cachedRgb[1], cachedRgb[2]);
      gl.uniform1f(age, (now - start) / 1000);
      gl.uniform1f(pointer, position);
      gl.uniform1f(pulse, Math.exp(-Math.max(0, now - flash.current) / 520));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.dataset.active = 'true';
      raf = requestAnimationFrame(paint);
    };

    const syncLoop = () => {
      const shouldRun = inView && !document.hidden;
      if (shouldRun && !running) {
        running = true;
        readTint();
        updateSize();
        start = performance.now();
        canvas.dataset.paused = 'false';
        raf = requestAnimationFrame(paint);
      } else if (!shouldRun && running) {
        running = false;
        canvas.dataset.paused = 'true';
        cancelAnimationFrame(raf);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        syncLoop();
      },
      { threshold: 0.01 }
    );
    io.observe(host);

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            if (inView) updateSize();
          })
        : null;
    ro?.observe(canvas);

    const themeRoot = canvas.closest('.ms-neu');
    const mo =
      themeRoot && typeof MutationObserver !== 'undefined'
        ? new MutationObserver(() => readTint())
        : null;
    if (themeRoot && mo) {
      mo.observe(themeRoot, { attributes: true, attributeFilter: ['style'] });
    }

    const move = (e: PointerEvent) => {
      if (!running) return;
      const r = host.getBoundingClientRect();
      aim = (e.clientX - r.left) / r.width - 0.5;
    };
    const leave = () => {
      aim = 0;
    };

    readTint();
    updateSize();
    document.addEventListener('visibilitychange', syncLoop);
    host.addEventListener('pointermove', move, { passive: true });
    host.addEventListener('pointerleave', leave);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro?.disconnect();
      mo?.disconnect();
      document.removeEventListener('visibilitychange', syncLoop);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [closing]);

  return <canvas ref={ref} aria-hidden="true" />;
}
