// One short entrance, then redraw only when the scroll position or size changes.
// The CSS horizon underneath remains visible without WebGL.
const vertex = `
  attribute vec2 point;
  varying vec2 uv;
  void main() {
    uv = point * .5 + .5;
    gl_Position = vec4(point, 0., 1.);
  }
`;

const fragment = `
  precision highp float;
  varying vec2 uv;
  uniform vec2 size;
  uniform float travel;
  void main() {
    float x = uv.x;
    float y = uv.y;
    float edge = .14 + .84 * x - .19 * x * x + .12 * travel;
    float d = y - edge;
    float band = exp(-abs(d) * 6.);
    float bloom = exp(-abs(d) * 24.);
    vec3 sky = mix(vec3(.02,.18,.54), vec3(.14,.48,.98), band);
    sky = mix(sky, vec3(.76,.94,1.), bloom * .85);
    float lines = 0.;
    for (int n = 0; n < 8; n++) {
      float t = float(n) / 7.;
      float path = edge + .08 + t * (.46 - .48 * x) - .22 * sin(3.14 * (x + .15 * t + .1 * travel));
      float dist = abs(y - path) * size.y;
      lines += (1. - smoothstep(.12,1.15,dist)) * (.62 - t * .39);
    }
    vec2 p = gl_FragCoord.xy;
    float grain = fract(52.982 * fract(dot(p, vec2(.06711, .00584))));
    sky += vec3(.48,.77,1.) * (lines + .05 * (grain - .5));
    float opacity = smoothstep(.18,1.,x) * (.26 + .7 * band + .5 * lines);
    gl_FragColor = vec4(sky, opacity);
  }
`;

export function paintHorizon(canvas: HTMLCanvasElement, scrollArea: HTMLElement) {
  const gl = canvas.getContext("webgl", {
    antialias: false, depth: false, stencil: false, premultipliedAlpha: false,
    powerPreference: "low-power",
  });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;

  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "point");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const size = gl.getUniformLocation(program, "size");
  const travel = gl.getUniformLocation(program, "travel");
  const start = performance.now();
  let frame = 0;
  let visible = false;
  function requestDraw() {
    if (visible && !frame) frame = requestAnimationFrame(draw);
  }
  function draw(now: number) {
    frame = 0;
    if (!visible || !gl || gl.isContextLost()) return;
    const intro = Math.max(0, 1 - (now - start) / 1900);
    const progress = Math.min(1, scrollArea.scrollTop / Math.max(1, canvas.clientHeight));
    gl.uniform1f(travel, progress - 2 * intro * intro);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (intro > 0) requestDraw();
  }
  const resizer = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    if (!width || !height) return;
    const scale = Math.min(devicePixelRatio, 1.5, 1800 / width, 900 / height);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(size, canvas.width, canvas.height);
    requestDraw();
  });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    requestDraw();
  });
  observer.observe(canvas);
  resizer.observe(canvas);
  scrollArea.addEventListener("scroll", requestDraw, { passive: true });
  return () => {
    cancelAnimationFrame(frame);
    scrollArea.removeEventListener("scroll", requestDraw);
    observer.disconnect();
    resizer.disconnect();
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    gl.clear(gl.COLOR_BUFFER_BIT);
  };
}
