import { useRef, useEffect } from 'react';
import {
  fluidVertexShader,
  splatFrag,
  advectionFrag,
  divergenceFrag,
  jacobiFrag,
  pressureFrag,
  vorticityFrag,
  vorticityConfineFrag,
  clearFrag,
  fluidDisplayFrag,
} from '../shaders/fluid';

interface FluidBackgroundProps {
  className?: string;
}

interface FBO {
  texture: WebGLTexture;
  fbo: WebGLFramebuffer;
}

export default function FluidBackground({ className }: FluidBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5, px: 0.5, py: 0.5 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
    });
    if (!gl) return;

    const isMobile = window.innerWidth < 768;
    const SIM_RES = isMobile ? 128 : 256;
    let width = window.innerWidth;
    let height = window.innerHeight;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width;
      canvas!.height = height;
      gl!.viewport(0, 0, width, height);
    }
    resize();
    window.addEventListener('resize', resize);

    // Compile shader
    function compileShader(type: number, source: string) {
      const shader = gl!.createShader(type)!;
      gl!.shaderSource(shader, source);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        console.error('Shader compile error:', gl!.getShaderInfoLog(shader));
      }
      return shader;
    }

    function createProgram(vsSrc: string, fsSrc: string) {
      const program = gl!.createProgram()!;
      const vs = compileShader(gl!.VERTEX_SHADER, vsSrc);
      const fs = compileShader(gl!.FRAGMENT_SHADER, fsSrc);
      gl!.attachShader(program, vs);
      gl!.attachShader(program, fs);
      gl!.bindAttribLocation(program, 0, 'a_position');
      gl!.linkProgram(program);
      if (!gl!.getProgramParameter(program, gl!.LINK_STATUS)) {
        console.error('Program link error:', gl!.getProgramInfoLog(program));
      }
      return program;
    }

    function createFBO(w: number, h: number): FBO {
      const texture = gl!.createTexture()!;
      gl!.bindTexture(gl!.TEXTURE_2D, texture);
      gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, w, h, 0, gl!.RGBA, gl!.UNSIGNED_BYTE, null);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.LINEAR);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
      const fbo = gl!.createFramebuffer()!;
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, fbo);
      gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, texture, 0);
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
      return { texture, fbo };
    }

    function createDoubleFBO(w: number, h: number) {
      let fbo1 = createFBO(w, h);
      let fbo2 = createFBO(w, h);
      return {
        get read() { return fbo1; },
        get write() { return fbo2; },
        swap() { const tmp = fbo1; fbo1 = fbo2; fbo2 = tmp; },
      };
    }

    // Fullscreen quad
    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    function blit(target: FBO | null) {
      if (target) {
        gl!.bindFramebuffer(gl!.FRAMEBUFFER, target.fbo);
        gl!.viewport(0, 0, SIM_RES, SIM_RES);
      } else {
        gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
        gl!.viewport(0, 0, width, height);
      }
      gl!.bindBuffer(gl!.ARRAY_BUFFER, quadBuffer);
      gl!.enableVertexAttribArray(0);
      gl!.vertexAttribPointer(0, 2, gl!.FLOAT, false, 0, 0);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    }

    // Programs
    const splatProgram = createProgram(fluidVertexShader, splatFrag);
    const advectionProgram = createProgram(fluidVertexShader, advectionFrag);
    const divergenceProgram = createProgram(fluidVertexShader, divergenceFrag);
    const jacobiProgram = createProgram(fluidVertexShader, jacobiFrag);
    const pressureProgram = createProgram(fluidVertexShader, pressureFrag);
    const vorticityProgram = createProgram(fluidVertexShader, vorticityFrag);
    const vorticityConfineProgram = createProgram(fluidVertexShader, vorticityConfineFrag);
    const clearProgram = createProgram(fluidVertexShader, clearFrag);
    const displayProgram = createProgram(fluidVertexShader, fluidDisplayFrag);

    // FBOs
    const velocity = createDoubleFBO(SIM_RES, SIM_RES);
    const pressure = createDoubleFBO(SIM_RES, SIM_RES);
    let divergenceFBO = createFBO(SIM_RES, SIM_RES);
    let vorticityFBO = createFBO(SIM_RES, SIM_RES);

    const texelSize = { x: 1.0 / SIM_RES, y: 1.0 / SIM_RES };
    const startTime = performance.now();

    function splat(x: number, y: number, dx: number, dy: number, color: [number, number, number]) {
      gl!.useProgram(splatProgram);
      gl!.uniform2f(gl!.getUniformLocation(splatProgram, 'u_point'), x, y);
      gl!.uniform2f(gl!.getUniformLocation(splatProgram, 'u_delta'), dx, dy);
      gl!.uniform1f(gl!.getUniformLocation(splatProgram, 'u_radius'), 0.012);
      gl!.uniform3f(gl!.getUniformLocation(splatProgram, 'u_color'), color[0], color[1], color[2]);
      gl!.uniform1f(gl!.getUniformLocation(splatProgram, 'u_aspectRatio'), width / height);
      gl!.activeTexture(gl!.TEXTURE0);
      gl!.bindTexture(gl!.TEXTURE_2D, velocity.read.texture);
      gl!.uniform1i(gl!.getUniformLocation(splatProgram, 'u_velocity'), 0);
      gl!.activeTexture(gl!.TEXTURE1);
      gl!.bindTexture(gl!.TEXTURE_2D, velocity.read.texture);
      gl!.uniform1i(gl!.getUniformLocation(splatProgram, 'u_ink'), 1);
      blit(velocity.write);
      velocity.swap();
    }

    function step(dt: number) {
      // Vorticity
      gl!.useProgram(vorticityProgram);
      gl!.uniform2f(gl!.getUniformLocation(vorticityProgram, 'u_texelSize'), texelSize.x, texelSize.y);
      gl!.uniform1f(gl!.getUniformLocation(vorticityProgram, 'u_curlStrength'), 30.0);
      gl!.activeTexture(gl!.TEXTURE0);
      gl!.bindTexture(gl!.TEXTURE_2D, velocity.read.texture);
      gl!.uniform1i(gl!.getUniformLocation(vorticityProgram, 'u_velocity'), 0);
      blit(vorticityFBO);

      // Vorticity confinement
      gl!.useProgram(vorticityConfineProgram);
      gl!.uniform2f(gl!.getUniformLocation(vorticityConfineProgram, 'u_texelSize'), texelSize.x, texelSize.y);
      gl!.uniform1f(gl!.getUniformLocation(vorticityConfineProgram, 'u_dt'), dt);
      gl!.activeTexture(gl!.TEXTURE0);
      gl!.bindTexture(gl!.TEXTURE_2D, velocity.read.texture);
      gl!.uniform1i(gl!.getUniformLocation(vorticityConfineProgram, 'u_velocity'), 0);
      gl!.activeTexture(gl!.TEXTURE1);
      gl!.bindTexture(gl!.TEXTURE_2D, vorticityFBO.texture);
      gl!.uniform1i(gl!.getUniformLocation(vorticityConfineProgram, 'u_vorticity'), 1);
      blit(velocity.write);
      velocity.swap();

      // Advect velocity
      gl!.useProgram(advectionProgram);
      gl!.uniform2f(gl!.getUniformLocation(advectionProgram, 'u_texelSize'), texelSize.x, texelSize.y);
      gl!.uniform1f(gl!.getUniformLocation(advectionProgram, 'u_dt'), dt);
      gl!.uniform1f(gl!.getUniformLocation(advectionProgram, 'u_dissipation'), 0.998);
      gl!.activeTexture(gl!.TEXTURE0);
      gl!.bindTexture(gl!.TEXTURE_2D, velocity.read.texture);
      gl!.uniform1i(gl!.getUniformLocation(advectionProgram, 'u_velocity'), 0);
      gl!.activeTexture(gl!.TEXTURE1);
      gl!.bindTexture(gl!.TEXTURE_2D, velocity.read.texture);
      gl!.uniform1i(gl!.getUniformLocation(advectionProgram, 'u_quantity'), 1);
      blit(velocity.write);
      velocity.swap();

      // Divergence
      gl!.useProgram(divergenceProgram);
      gl!.uniform2f(gl!.getUniformLocation(divergenceProgram, 'u_texelSize'), texelSize.x, texelSize.y);
      gl!.activeTexture(gl!.TEXTURE0);
      gl!.bindTexture(gl!.TEXTURE_2D, velocity.read.texture);
      gl!.uniform1i(gl!.getUniformLocation(divergenceProgram, 'u_velocity'), 0);
      blit(divergenceFBO);

      // Clear pressure
      gl!.useProgram(clearProgram);
      gl!.uniform1f(gl!.getUniformLocation(clearProgram, 'u_value'), 0.8);
      gl!.activeTexture(gl!.TEXTURE0);
      gl!.bindTexture(gl!.TEXTURE_2D, pressure.read.texture);
      gl!.uniform1i(gl!.getUniformLocation(clearProgram, 'u_texture'), 0);
      blit(pressure.write);
      pressure.swap();

      // Jacobi iterations
      gl!.useProgram(jacobiProgram);
      gl!.uniform2f(gl!.getUniformLocation(jacobiProgram, 'u_texelSize'), texelSize.x, texelSize.y);
      gl!.activeTexture(gl!.TEXTURE1);
      gl!.bindTexture(gl!.TEXTURE_2D, divergenceFBO.texture);
      gl!.uniform1i(gl!.getUniformLocation(jacobiProgram, 'u_divergence'), 1);
      for (let i = 0; i < (isMobile ? 12 : 20); i++) {
        gl!.activeTexture(gl!.TEXTURE0);
        gl!.bindTexture(gl!.TEXTURE_2D, pressure.read.texture);
        gl!.uniform1i(gl!.getUniformLocation(jacobiProgram, 'u_pressure'), 0);
        blit(pressure.write);
        pressure.swap();
      }

      // Pressure projection
      gl!.useProgram(pressureProgram);
      gl!.uniform2f(gl!.getUniformLocation(pressureProgram, 'u_texelSize'), texelSize.x, texelSize.y);
      gl!.activeTexture(gl!.TEXTURE0);
      gl!.bindTexture(gl!.TEXTURE_2D, pressure.read.texture);
      gl!.uniform1i(gl!.getUniformLocation(pressureProgram, 'u_pressure'), 0);
      gl!.activeTexture(gl!.TEXTURE1);
      gl!.bindTexture(gl!.TEXTURE_2D, velocity.read.texture);
      gl!.uniform1i(gl!.getUniformLocation(pressureProgram, 'u_velocity'), 1);
      blit(velocity.write);
      velocity.swap();
    }

    function renderDisplay(time: number) {
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
      gl!.viewport(0, 0, width, height);
      gl!.useProgram(displayProgram);
      gl!.uniform1f(gl!.getUniformLocation(displayProgram, 'u_time'), time);
      gl!.uniform2f(gl!.getUniformLocation(displayProgram, 'u_mouse'), mouseRef.current.x, 1.0 - mouseRef.current.y);
      gl!.uniform2f(gl!.getUniformLocation(displayProgram, 'u_resolution'), width, height);
      gl!.activeTexture(gl!.TEXTURE0);
      gl!.bindTexture(gl!.TEXTURE_2D, velocity.read.texture);
      gl!.uniform1i(gl!.getUniformLocation(displayProgram, 'u_fluid'), 0);
      gl!.bindBuffer(gl!.ARRAY_BUFFER, quadBuffer);
      gl!.enableVertexAttribArray(0);
      gl!.vertexAttribPointer(0, 2, gl!.FLOAT, false, 0, 0);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    }

    // Add automatic splats for ambient motion
    const ambientSplats = [
      { t: 0, x: 0.3, y: 0.6, dx: 0.6, dy: 0.4 },
      { t: 2, x: 0.7, y: 0.3, dx: -0.5, dy: 0.3 },
      { t: 4, x: 0.5, y: 0.8, dx: 0.3, dy: -0.5 },
      { t: 6, x: 0.2, y: 0.4, dx: 0.4, dy: 0.2 },
      { t: 8, x: 0.8, y: 0.7, dx: -0.3, dy: -0.4 },
    ];

    let lastTime = performance.now();
    let elapsed = 0;

    function frame() {
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.033);
      lastTime = now;
      elapsed += dt;

      // Ambient splats
      for (const s of ambientSplats) {
        const cycleT = (elapsed + s.t) % 10;
        if (cycleT < 0.1) {
          splat(s.x, s.y, s.dx * dt * 2, s.dy * dt * 2, [0.15, 0.2, 0.35]);
        }
      }

      // Mouse splat
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const mdx = mx - mouseRef.current.px;
      const mdy = my - mouseRef.current.py;
      if (Math.abs(mdx) > 0.0001 || Math.abs(mdy) > 0.0001) {
        splat(mx, my, mdx * 8, mdy * 8, [0.2, 0.25, 0.4]);
      }
      mouseRef.current.px = mx;
      mouseRef.current.py = my;

      step(dt);
      renderDisplay((now - startTime) / 1000);
      rafRef.current = requestAnimationFrame(frame);
    }

    // Mouse tracking
    function onMouseMove(e: MouseEvent) {
      mouseRef.current.x = e.clientX / width;
      mouseRef.current.y = e.clientY / height;
    }
    window.addEventListener('mousemove', onMouseMove);

    // Touch tracking
    function onTouchMove(e: TouchEvent) {
      if (e.touches.length > 0) {
        mouseRef.current.x = e.touches[0].clientX / width;
        mouseRef.current.y = e.touches[0].clientY / height;
      }
    }
    window.addEventListener('touchmove', onTouchMove);

    rafRef.current = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
}
