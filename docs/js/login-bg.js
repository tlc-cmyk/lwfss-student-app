/**
 * Login page WebGL fluid + glass-rod background (mobile-first full-bleed).
 * Palette: #111522 #1E263B #303D59 #536684 #98A9C4 #DCE3EF
 * Stops when #gate is hidden.
 * Fallback: CSS glass columns on .gate-fallback (not solid #111522 alone),
 * plus optional 2D canvas paint if WebGL fails — concept still visible on phone.
 */
(function () {
  "use strict";

  var TARGET_FPS = 30;
  var FRAME_MS = 1000 / TARGET_FPS;
  var RODS_WIDE = 12;
  var RODS_NARROW = 9;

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
  var uRods = null;
  var resizeObs = null;
  var mutObs = null;
  var usedWebGL = false;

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
    "uniform float u_rods;",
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
    "  if (t < 0.18) return mix(c0, c1, t / 0.18);",
    "  if (t < 0.38) return mix(c1, c2, (t - 0.18) / 0.20);",
    "  if (t < 0.58) return mix(c2, c3, (t - 0.38) / 0.20);",
    "  if (t < 0.78) return mix(c3, c4, (t - 0.58) / 0.20);",
    "  return mix(c4, c5, (t - 0.78) / 0.22);",
    "}",
    "",
    "vec3 fluid(vec2 uv, float t){",
    "  vec2 p = uv * vec2(1.9, 1.25);",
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
    "  float light = uv.x * 0.58 + uv.y * 0.48;",
    "  /* Stronger mid/high contrast so phone screens are not near-black */",
    "  float tone = clamp(n * 0.78 + light * 0.58 + 0.18, 0.0, 1.0);",
    "  tone = pow(tone, 0.82);",
    "  return palette(tone);",
    "}",
    "",
    "void main(){",
    "  vec2 uv = gl_FragCoord.xy / u_res;",
    "  float rods = max(u_rods, 6.0);",
    "  float band = floor(uv.x * rods);",
    "  float local = fract(uv.x * rods);",
    "  float rodSeed = hash(vec2(band * 17.13, 3.71));",
    "  /* Stronger independent horizontal sampling offset (refraction) */",
    "  float xOff = (rodSeed - 0.5) * 0.20;",
    "  float bulge = (local - 0.5) * 0.045;",
    "  vec2 sampleUv = uv + vec2(xOff + bulge, 0.0);",
    "  sampleUv.x = clamp(sampleUv.x, 0.0, 1.0);",
    "",
    "  vec3 col = fluid(sampleUv, u_time);",
    "",
    "  float edgeL = smoothstep(0.0, 0.08, local);",
    "  float edgeR = smoothstep(1.0, 0.92, local);",
    "  float edge = edgeL * edgeR;",
    "  float ridge = 1.0 - abs(local * 2.0 - 1.0);",
    "  ridge = pow(ridge, 1.7);",
    "  /* Clearer rod-to-gap contrast on small screens */",
    "  float glassShade = mix(0.58, 1.32, ridge);",
    "  float gap = 1.0 - smoothstep(0.0, 0.07, local) * smoothstep(1.0, 0.93, local);",
    "  glassShade *= mix(1.0, 0.78, gap * 0.85);",
    "  float vGrad = mix(0.82, 1.12, uv.y * 0.55 + uv.x * 0.45);",
    "  col *= glassShade * vGrad;",
    "  col += vec3(0.07, 0.085, 0.11) * ridge * edge;",
    "  float hi = smoothstep(0.72, 1.0, ridge) * 0.32;",
    "  col += vec3(hi * 0.95, hi, hi * 1.05);",
    "  /* Soft rim on the bright side of each rod */",
    "  float rim = smoothstep(0.55, 0.95, local) * smoothstep(1.0, 0.88, local);",
    "  col += vec3(0.08, 0.09, 0.12) * rim;",
    "",
    "  float topLeft = (1.0 - smoothstep(0.0, 0.48, uv.x))",
    "               * (1.0 - smoothstep(0.0, 0.32, 1.0 - uv.y));",
    "  float bottomBand = 1.0 - smoothstep(0.0, 0.42, uv.y);",
    "  float vignette = clamp(topLeft * 0.42 + bottomBand * 0.36, 0.0, 0.55);",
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

  function rodCountForWidth(cssW) {
    return cssW < 700 ? RODS_NARROW : RODS_WIDE;
  }

  function sizeCanvas() {
    if (!canvas || !gl) return;
    var parent = canvas.parentElement || canvas;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cssW = Math.max(1, parent.clientWidth || window.innerWidth || 1);
    var cssH = Math.max(1, parent.clientHeight || window.innerHeight || 1);
    var w = Math.max(1, Math.floor(cssW * dpr));
    var h = Math.max(1, Math.floor(cssH * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    return cssW;
  }

  function draw(now) {
    if (!running || !gl || !program) return;
    rafId = requestAnimationFrame(draw);
    if (now - lastDraw < FRAME_MS - 1) return;
    lastDraw = now;

    var cssW = sizeCanvas() || window.innerWidth || 390;
    var t = reducedMotion ? 0 : (now - startTime) * 0.001;
    gl.useProgram(program);
    gl.uniform1f(uTime, t);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uRods, rodCountForWidth(cssW));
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

  function markWebGL(on) {
    var gate = document.getElementById("gate");
    if (!gate) return;
    if (on) gate.classList.add("gate--webgl");
    else gate.classList.remove("gate--webgl");
  }

  /** 2D canvas paint: vertical ice rods + navy gradient (no WebGL). */
  function paintFallback2D() {
    if (!canvas) return;
    var parent = canvas.parentElement || canvas;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cssW = Math.max(1, parent.clientWidth || window.innerWidth || 390);
    var cssH = Math.max(1, parent.clientHeight || window.innerHeight || 844);
    var w = Math.max(1, Math.floor(cssW * dpr));
    var h = Math.max(1, Math.floor(cssH * dpr));
    canvas.width = w;
    canvas.height = h;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var grad = ctx.createLinearGradient(0, h, w, 0);
    grad.addColorStop(0, "#111522");
    grad.addColorStop(0.3, "#1E263B");
    grad.addColorStop(0.55, "#303D59");
    grad.addColorStop(0.78, "#536684");
    grad.addColorStop(1, "#98A9C4");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    var rods = rodCountForWidth(cssW);
    var rodW = w / rods;
    for (var i = 0; i < rods; i++) {
      var x = i * rodW;
      var shade = ctx.createLinearGradient(x, 0, x + rodW, 0);
      shade.addColorStop(0, "rgba(17,21,34,0.75)");
      shade.addColorStop(0.12, "rgba(30,38,59,0.35)");
      shade.addColorStop(0.35, "rgba(152,169,196,0.42)");
      shade.addColorStop(0.5, "rgba(220,227,239,0.55)");
      shade.addColorStop(0.68, "rgba(152,169,196,0.35)");
      shade.addColorStop(0.88, "rgba(48,61,89,0.4)");
      shade.addColorStop(1, "rgba(17,21,34,0.7)");
      ctx.fillStyle = shade;
      ctx.fillRect(x, 0, rodW + 1, h);

      var hiX = x + rodW * 0.55;
      var hi = ctx.createLinearGradient(hiX, 0, hiX + rodW * 0.18, 0);
      hi.addColorStop(0, "rgba(220,227,239,0)");
      hi.addColorStop(0.45, "rgba(220,227,239,0.45)");
      hi.addColorStop(1, "rgba(220,227,239,0)");
      ctx.fillStyle = hi;
      ctx.fillRect(hiX, 0, Math.max(3, rodW * 0.2), h);
    }

    var vig = ctx.createRadialGradient(w * 0.88, h * 0.06, 0, w * 0.45, h * 0.55, w * 1.05);
    vig.addColorStop(0, "rgba(220,227,239,0.28)");
    vig.addColorStop(0.5, "rgba(0,0,0,0)");
    vig.addColorStop(1, "rgba(17,21,34,0.4)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    canvas.style.opacity = "1";
  }

  function applyFallback() {
    markWebGL(false);
    // If a WebGL context already exists, release it so 2D can take over.
    if (gl) {
      try {
        var ext = gl.getExtension("WEBGL_lose_context");
        if (ext) ext.loseContext();
      } catch (e) {}
      gl = null;
      program = null;
    }
    // Recreate canvas node if context type is locked after a failed WebGL attempt.
    if (canvas) {
      try {
        var probe = canvas.getContext("2d");
        if (!probe) {
          var fresh = canvas.cloneNode(false);
          fresh.removeAttribute("width");
          fresh.removeAttribute("height");
          canvas.parentNode.replaceChild(fresh, canvas);
          canvas = fresh;
        }
      } catch (e) {}
    }
    paintFallback2D();
    // CSS .gate-fallback stays visible underneath as concept backup.
  }

  function gateVisible() {
    var gate = document.getElementById("gate");
    return !!(gate && !gate.classList.contains("hidden"));
  }

  function syncWithGate() {
    if (gateVisible()) {
      if (usedWebGL && gl && program) start();
      else if (!usedWebGL) paintFallback2D();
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
    uRods = gl.getUniformLocation(program, "u_rods");
    usedWebGL = true;
    markWebGL(true);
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
    if (!ok) {
      window.addEventListener("resize", function () {
        if (gateVisible()) paintFallback2D();
      });
      return;
    }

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
