"use client";
import clsx from "clsx";
import { useEffect, useRef, type RefObject } from "react";

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

// Isı haritası: yavaş akan gürültü bir sıcaklık üretir, sıcaklık portrenin renk skalasına çevrilir
const FRAG = `
precision highp float;
uniform vec2 size; uniform float time; uniform vec2 range; uniform float dim; uniform vec3 touch;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
}
float flow(vec2 p){ return noise(p)*.68 + noise(p*1.9+7.3)*.32; }

vec3 heat(float t){
  vec3 c = vec3(.090,.008,.110);
  c = mix(c, vec3(.180,.050,.400), smoothstep(.00,.18,t));
  c = mix(c, vec3(.169,.224,.949), smoothstep(.15,.38,t));
  c = mix(c, vec3(.480,.100,.620), smoothstep(.36,.54,t));
  c = mix(c, vec3(1.00,.090,.040), smoothstep(.52,.74,t));
  c = mix(c, vec3(.992,.300,.010), smoothstep(.72,.88,t));
  return mix(c, vec3(1.00,.420,.015), smoothstep(.88,1.0,t));
}

void main(){
  vec2 uv = gl_FragCoord.xy / size;
  vec2 p = (gl_FragCoord.xy - .5*size) / max(size.x, size.y) * 1.7;
  vec2 w = vec2(flow(p*1.1 + vec2(0., time)), flow(p*1.1 + vec2(5.2, -time*.8)));
  float t = flow(p*.9 + w*1.5 + vec2(time*.6, 0.));
  t = smoothstep(.22, .78, t);
  t = mix(range.x, range.y, t);
  vec2 d = (uv - touch.xy) * vec2(size.x/size.y, 1.);
  t += touch.z * .22 * exp(-dot(d,d)*9.);
  vec3 c = heat(clamp(t, 0., 1.)) * dim;
  // Işıklılık tavanı: açık yazı (#f3eef6) alanın her anında en az 4.5:1 okunur
  float lum = dot(pow(c, vec3(2.2)), vec3(.2126, .7152, .0722));
  c *= pow(min(1., .14 / max(lum, .001)), .4545);
  // Bantlaşmayı kıran ince tane
  c += (hash(gl_FragCoord.xy) - .5) / 110.;
  gl_FragColor = vec4(c, 1.);
}`;

type Props = {
  className?: string;
  /** Sıcaklık aralığı, 0 soğuk mürdüm, 1 kızgın turuncu */
  range?: [number, number];
  /** Kaydırmayla değişen aralık: verilirse her karede okunur, renk ona yumuşakça yaklaşır */
  live?: RefObject<readonly [number, number]>;
  /** Parlaklık. Açık yazının okunurluğunu gölgelendirici ayrıca güvenceye alır. */
  dim?: number;
};

/** Canlı ısı alanı: portrenin renklerinde çok yavaş akar, imlecin geçtiği yer ısınıp soğur. Konumlu bir kutunun içine arka plan olarak konur. */
export function ThermalField({ className, range = [0.1, 0.82], live, dim = 0.92 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [cold, hot] = range;

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;

    let uniforms: Record<"size" | "time" | "touch" | "range", WebGLUniformLocation | null>;
    // Bağlam geri geldiğinde her şey yeniden kurulur
    const setup = () => {
      const program = gl.createProgram();
      for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
        const shader = gl.createShader(type)!;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
      }
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const corner = gl.getAttribLocation(program, "p");
      gl.enableVertexAttribArray(corner);
      gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
      const u = (name: string) => gl.getUniformLocation(program, name);
      uniforms = { size: u("size"), time: u("time"), touch: u("touch"), range: u("range") };
      gl.uniform1f(u("dim"), dim);
      gl.viewport(0, 0, canvas.width, canvas.height);
      return true;
    };
    if (!setup()) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const touch = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, warmth: 0, target: 0 };
    const now = live ? [...live.current] : [cold, hot];
    let time = 4;
    let last = 0;
    let frame = 0;
    let visible = false;

    const draw = () => {
      gl.uniform2f(uniforms.size, canvas.width, canvas.height);
      gl.uniform1f(uniforms.time, time);
      gl.uniform2f(uniforms.range, now[0], now[1]);
      gl.uniform3f(uniforms.touch, touch.x, touch.y, touch.warmth);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const tick = (ms: number) => {
      const dt = Math.min((ms - last) / 1000, 0.05);
      last = ms;
      time += dt * 0.045;
      touch.x += (touch.tx - touch.x) * (1 - Math.exp(-dt * 4));
      touch.y += (touch.ty - touch.y) * (1 - Math.exp(-dt * 4));
      touch.warmth += (touch.target - touch.warmth) * (1 - Math.exp(-dt * 1.6));
      if (live) live.current.forEach((v, i) => (now[i] += (v - now[i]) * (1 - Math.exp(-dt * 5))));
      draw();
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden || gl.isContextLost()) return;
      if (still.matches) return draw();
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    // Alan zaten yumuşak: üçte bir çözünürlük gözle ayırt edilmez, pili korur
    const resize = new ResizeObserver(() => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth / 3));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight / 3));
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    });
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const move = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      const x = (e.clientX - b.x) / b.width;
      const y = 1 - (e.clientY - b.y) / b.height;
      const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
      touch.target = inside ? 1 : 0;
      if (!inside) return;
      if (touch.warmth < 0.02) Object.assign(touch, { x, y });
      touch.tx = x;
      touch.ty = y;
    };
    const cool = (e: PointerEvent) => e.pointerType !== "mouse" && (touch.target = 0);

    // Tarayıcı bağlamı geri alabilir (bellek darlığı, uyku). preventDefault olmadan geri vermez.
    const lost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frame);
    };
    const restored = () => setup() && sync();

    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    resize.observe(canvas);
    seen.observe(canvas);
    still.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", cool);
    window.addEventListener("pointercancel", cool);
    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      resize.disconnect();
      seen.disconnect();
      still.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", cool);
      window.removeEventListener("pointercancel", cool);
    };
  }, [cold, hot, dim, live]);

  // WebGL yoksa aynı renklerde durağan degrade görünür
  return (
    <canvas
      ref={ref}
      aria-hidden
      className={clsx("pointer-events-none absolute inset-0 size-full bg-[linear-gradient(160deg,#8f1a12,#4b1060_45%,#1b248f_75%,#17021c)]", className)}
    />
  );
}
