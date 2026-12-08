/**
 * Login page WebGL fluid + glass-rod background.
 * Palette: #111522 #1E263B #303D59 #536684 #98A9C4 #DCE3EF
 * Stops when #gate is hidden; solid fallback when WebGL unavailable.
 */
(function () {
  "use strict";

  var TARGET_FPS = 30;
  var FRAME_MS = 1000 / TARGET_FPS;
  var ROD_COUNT = 12;
  var FALLBACK = "#111522";

  var canvas = null;
  var gl = null;
  var program = null;
  var rafId = 0;
  var lastDraw = 0;
  var startTime = 0;
  var running = false;
  var reducedMotion = false;
  var uTime = null;
  var uRes = null;
  var resizeObs = null;
  var mutObs = null;

  var VERT = [
    "attribute vec2 a_pos;",
    "void main(){",
    "  gl_Position = vec4(a_pos, 0.0, 1.0);",
    "}"
  ].join("\n");

  var FRAG = [
    "precision mediump float;",
    "uniform float u_time;",
    "uniform vec2 u_res;",
    "",
    "vec3 c0 = vec3(0.067, 0.082, 0.133);",
    "vec3 c1 = vec3(0.118, 0.149, 0.231);",
    "vec3 c2 = vec3(0.188, 0.239, 0.349);",
    "vec3 c3 = vec3(0.325, 0.400, 0.518);",
    "vec3 c4 = vec3(0.596, 0.663, 0.769);",
    "vec3 c5 = vec3(0.863, 0.890, 0.937);",
    "",
    "float hash(vec2 p){",
    "  p = fract(p * vec2(123.34, 456.21));",
    "  p += dot(p, p + 45.32);",
    "  return fract(p.x * p.y);",
    "}",
    "",
    "float valueNoise(vec2 p){",
    "  vec2 i = floor(p);",
    "  vec2 f = fract(p);",
    "  float a = hash(i);",
    "  float b = hash(i + vec2(1.0, 0.0));",
    "  float c = hash(i + vec2(0.0, 1.0));",
    "  float d = hash(i + vec2(1.0, 1.0));",
    "  vec2 u = f * f * (3.0 - 2.0 * f);",
    "  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);",
    "}",
    "",
    "float fbm(vec2 p){",
    "  float v = 0.0;",
    "  float a = 0.5;",
    "  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);",
    "  for (int i = 0; i < 5; i++){",
    "    v += a * valueNoise(p);",
    "    p = m * p;",
    "    a *= 0.5;",
    "  }",
    "  return v;",
    "}",
    "",
    "vec3 palette(float t){",
    "  t = clamp(t, 0.0, 1.0);",
    "  if (t < 0.2) return mix(c0, c1, t / 0.2);",
    "  if (t < 0.4) return mix(c1, c2, (t - 0.2) / 0.2);",
    "  if (t < 0.6) return mix(c2, c3, (t - 0.4) / 0.2);",
    "  if (t < 0.8) return mix(c3, c4, (t - 0.6) / 0.2);",
    "  return mix(c4, c5, (t - 0.8) / 0.2);",
    "}",
    "",
    "vec3 fluid(vec2 uv, float t){",
    "  vec2 p = uv * vec2(1.8, 1.2);",
    "  float slow = t * 0.045;",
    "  vec2 q = vec2(",
    "    fbm(p + vec2(0.0, slow)),",
    "    fbm(p + vec2(5.2, -slow * 0.7))",
    "  );",
    "  vec2 r = vec2(",
    "    fbm(p + 1.7 * q + vec2(1.7, 9.2) + slow * 0.33),",
    "    fbm(p + 1.7 * q + vec2(8.3, 2.8) - slow * 0.27)",
    "  );",
    "  float n = fbm(p + 2.2 * r);",
    "  float light = uv.x * 0.55 + uv.y * 0.45;",
    "  float tone = clamp(n * 0.62 + light * 0.48 + 0.08, 0.0, 1.0);",
    "  return palette(tone);",
    "}",
    "",
    "void main(){",
    "  vec2 uv = gl_FragCoord.xy / u_res;",
    "  float aspect = u_res.x / max(u_res.y, 1.0);",
    "  vec2 suv = uv;",
    "  suv.x *= aspect;",
    "",
    "  float rods = " + String(ROD_COUNT) + ".0;",
    "  float band = floor(uv.x * rods);",
    "  float local = fract(uv.x * rods);",
    "  float rodSeed = hash(vec2(band * 17.13, 3.71));",
    "  float xOff = (rodSeed - 0.5) * 0.085;",
    "  vec2 sampleUv = uv + vec2(xOff, 0.0);",
    "  sampleUv.x = clamp(sampleUv.x, 0.0, 1.0);",
    "",
    "  vec3 col = fluid(sampleUv, u_time);",
    "",
    "  float edge = smoothstep(0.0, 0.06, local) * smoothstep(1.0, 0.94, local);",
    "  float ridge = 1.0 - abs(local * 2.0 - 1.0);",
    "  ridge = pow(ridge, 2.2);",
    "  float glassShade = mix(0.82, 1.08, ridge);",
    "  float vGrad = mix(0.88, 1.06, uv.y);",
    "  col *= glassShade * vGrad;",
    "  col += vec3(0.04, 0.05, 0.07) * ridge * edge;",
    "  float hi = smoothstep(0.92, 1.0, ridge) * 0.12;",
    "  col += vec3(hi);",
    "",
    "  float topLeft = (1.0 - smoothstep(0.0, 0.42, uv.x))",
    "               * (1.0 - smoothstep(0.0, 0.28, 1.0 - uv.y));",
    "  float bottomBand = 1.0 - smoothstep(0.0, 0.38, uv.y);",
    "  float vignette = clamp(topLeft * 0.55 + bottomBand * 0.48, 0.0, 0.72);",
    "  col = mix(col, c0, vignette);",
    "",
    "  gl_FragColor = vec4(col, 1.0);",
    "}"
  ].join("\n");

  function compile(type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn("[login-bg] shader compile:", gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function linkProgram(vsSrc, fsSrc) {
    var vs = compile(gl.VERTEX_SHADER, vsSrc);
    var fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn("[login-bg] program link:", gl.getProgramInfoLog(prog));
      gl.deleteProgram(prog);
      return null;
    }
    return prog;
  }

  function sizeCanvas() {
    if (!canvas || !gl) return;
    var parent = canvas.parentElement || canvas;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(1, Math.floor(parent.clientWidth * dpr));
    var h = Math.max(1, Math.floor(parent.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  function draw(now) {
    if (!running || !gl || !program) return;
    rafId = requestAnimationFrame(draw);
    if (now - lastDraw < FRAME_MS - 1) return;
    lastDraw = now;

    sizeCanvas();
    var t = reducedMotion ? 0 : (now - startTime) * 0.001;
    gl.useProgram(program);
    gl.uniform1f(uTime, t);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    if (reducedMotion) {
      running = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }
  }

  function start() {
    if (!gl || !program || running) return;
    running = true;
    startTime = performance.now();
    lastDraw = 0;
    rafId = requestAnimationFrame(draw);
  }

  function stop() {
    running = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function destroy() {
    stop();
    if (resizeObs) {
      try { resizeObs.disconnect(); } catch (e) {}
      resizeObs = null;
    }
    if (gl) {
      try {
        var ext = gl.getExtension("WEBGL_lose_context");
        if (ext) ext.loseContext();
      } catch (e) {}
    }
    gl = null;
    program = null;
  }

  function applyFallback() {
    if (!canvas) return;
    canvas.style.background = FALLBACK;
    var ctx = canvas.getContext("2d");
    if (ctx) {
      canvas.width = 2;
      canvas.height = 2;
      ctx.fillStyle = FALLBACK;
      ctx.fillRect(0, 0, 2, 2);
    }
  }

  function gateVisible() {
    var gate = document.getElementById("gate");
    return !!(gate && !gate.classList.contains("hidden"));
  }

  function syncWithGate() {
    if (gateVisible()) {
      if (gl && program) start();
    } else {
      stop();
    }
  }

  function initWebGL() {
    try {
      gl = canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        preserveDrawingBuffer: false,
        powerPreference: "low-power"
      });
    } catch (e) {
      gl = null;
    }
    if (!gl) {
      applyFallback();
      return false;
    }

    program = linkProgram(VERT, FRAG);
    if (!program) {
      applyFallback();
      return false;
    }

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1, -1, 1, -1, -1, 1,
        -1, 1, 1, -1, 1, 1
      ]),
      gl.STATIC_DRAW
    );
    var loc = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.useProgram(program);
    uTime = gl.getUniformLocation(program, "u_time");
    uRes = gl.getUniformLocation(program, "u_res");
    return true;
  }

  function boot() {
    canvas = document.getElementById("login-bg-canvas");
    if (!canvas) return;

    try {
      reducedMotion = !!(
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    } catch (e) {
      reducedMotion = false;
    }

    var ok = initWebGL();
    if (!ok) return;

    sizeCanvas();
    if (typeof ResizeObserver !== "undefined") {
      resizeObs = new ResizeObserver(function () {
        if (running || reducedMotion) sizeCanvas();
        if (reducedMotion && gl && program) {
          start();
        }
      });
      resizeObs.observe(canvas.parentElement || canvas);
    } else {
      window.addEventListener("resize", function () {
        if (gateVisible()) sizeCanvas();
      });
    }

    var gate = document.getElementById("gate");
    if (gate && typeof MutationObserver !== "undefined") {
      mutObs = new MutationObserver(syncWithGate);
      mutObs.observe(gate, { attributes: true, attributeFilter: ["class"] });
    }

    if (gateVisible()) start();

    window.LWFSSLoginBg = {
      start: start,
      stop: stop,
      destroy: destroy
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
