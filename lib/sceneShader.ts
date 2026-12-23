export const VERTEX = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

// One pass: two photos that melt into each other, a colour field the photo
// dissolves into, ripples under the pointer, and weather on top.
export const FRAGMENT = `
precision highp float;
uniform sampler2D uA, uB;
uniform vec2 uRes, uMouse, uFocusA, uFocusB;
uniform float uAspectA, uAspectB, uMix, uTime, uRipple, uFull;
uniform vec3 uColorA, uColorB;
uniform vec4 uWeatherA, uWeatherB; // snow, rain, embers, dust

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  return noise(p) * 0.55 + noise(p * 2.1 + 3.7) * 0.3 + noise(p * 4.3 + 9.1) * 0.15;
}

vec3 scene(sampler2D tex, vec2 uv, float aspect, vec2 focus, vec3 color, float n) {
  bool tall = uRes.x < uRes.y;
  vec2 from = uFull > 0.5 || tall ? vec2(0.0) : vec2(0.34, 0.0);
  vec2 size = uFull > 0.5 ? vec2(1.0) : tall ? vec2(1.0, 0.68) : vec2(0.66, 1.0);
  vec2 q = (uv - from) / size;
  float box = size.x * uRes.x / (size.y * uRes.y);
  vec2 fit = box > aspect ? vec2(1.0, aspect / box) : vec2(box / aspect, 1.0);
  vec2 t = q * fit + (1.0 - fit) * focus;
  float zoom = 1.05 + 0.03 * sin(uTime * 0.16);
  t = focus + (t - focus) / zoom;
  vec3 photo = texture2D(tex, clamp(t, 0.002, 0.998)).rgb;
  float drift = (n - 0.5) * 0.28;
  float edge = uFull > 0.5
    ? 1.0 - smoothstep(0.35, 1.15, uv.y + drift) * 0.85
    : tall ? 1.0 - smoothstep(0.5, 1.0, q.y + drift)
           : smoothstep(0.0, 0.5, q.x + drift);
  return mix(color, photo, edge);
}

float flakes(vec2 uv, float scale, float speed, float sway, float size) {
  vec2 p = uv * scale;
  p.y -= uTime * speed;
  p.x += sin(uTime * 0.6 + uv.y * 5.0) * sway;
  vec2 cell = floor(p);
  float r = hash(cell);
  vec2 at = vec2(0.25 + 0.5 * r, 0.25 + 0.5 * hash(cell + 7.0));
  return smoothstep(size, size * 0.25, length(fract(p) - at)) * step(0.45, r);
}
float rain(vec2 uv, float scale, float speed) {
  vec2 p = vec2(uv.x * scale + uv.y * scale * 0.12, uv.y * 2.2 - uTime * speed);
  float column = floor(p.x);
  p.y += hash(vec2(column, 3.0)) * 9.0;
  float r = hash(vec2(column, floor(p.y)));
  float line = smoothstep(0.09, 0.0, abs(fract(p.x) - 0.5));
  float f = fract(p.y);
  return line * smoothstep(0.35, 0.95, f) * step(f, 0.96) * step(0.62, r);
}

vec3 weather(vec3 c, vec2 uv, vec4 w) {
  if (w.x > 0.01) {
    float s = flakes(uv, 7.0, 0.55, 0.35, 0.10) + flakes(uv + 3.1, 13.0, 0.75, 0.3, 0.09) * 0.8
            + flakes(uv + 8.3, 24.0, 1.0, 0.25, 0.10) * 0.55;
    c += vec3(0.86, 0.92, 1.0) * s * w.x;
  }
  if (w.y > 0.01) {
    float r = rain(uv, 46.0, 2.6) * 0.5 + rain(uv + 2.7, 90.0, 3.3) * 0.3;
    c += vec3(0.6, 0.85, 0.95) * r * w.y;
  }
  if (w.z > 0.01) {
    vec2 up = vec2(uv.x, -uv.y);
    float e = flakes(up, 6.0, 0.5, 0.6, 0.045) + flakes(up + 5.2, 11.0, 0.7, 0.5, 0.05)
            + flakes(up + 1.4, 18.0, 0.95, 0.4, 0.06) * 0.7;
    c += vec3(1.0, 0.48, 0.14) * e * (0.75 + 0.25 * sin(uTime * 7.0 + uv.x * 40.0)) * w.z;
  }
  if (w.w > 0.01) {
    float d = flakes(uv * vec2(1.0, -1.0), 4.0, 0.08, 0.5, 0.17) * 0.22
            + flakes(uv + 4.4, 9.0, 0.06, 0.6, 0.07) * 0.6;
    float beam = pow(max(0.0, fbm(vec2(uv.x * 2.2 - uv.y * 1.4 + uTime * 0.04, 0.5))), 2.0);
    c += vec3(1.0, 0.76, 0.42) * (d + beam * 0.35) * w.w;
  }
  return c;
}

void main() {
  vec2 uv = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uRes;
  float ratio = uRes.x / uRes.y;
  float n = fbm(uv * vec2(ratio, 1.0) * 2.4 + uTime * 0.05);

  vec2 away = (uv - uMouse) * vec2(ratio, 1.0);
  float dist = length(away);
  uv += normalize(away + 1e-4) * sin(dist * 34.0 - uTime * 7.0) * exp(-dist * 7.0) * 0.012 * uRipple;

  vec2 pull = vec2(n - 0.5, fbm(uv * 3.1 + 7.0) - 0.5);
  vec3 a = scene(uA, uv + pull * uMix * 0.32, uAspectA, uFocusA, uColorA, n);
  vec3 b = scene(uB, uv - pull * (1.0 - uMix) * 0.32, uAspectB, uFocusB, uColorB, n);
  float k = smoothstep(0.0, 1.0, clamp(uMix * 1.7 - n * 0.7, 0.0, 1.0));
  vec3 c = mix(a, b, uMix >= 1.0 ? 1.0 : k);

  c = weather(c, uv * vec2(ratio, 1.0), mix(uWeatherA, uWeatherB, uMix));
  c += (hash(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) * 0.035;
  gl_FragColor = vec4(c, 1.0);
}
`;
