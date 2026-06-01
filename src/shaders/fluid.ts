export const fluidVertexShader = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

export const splatFrag = `
  precision mediump float;
  varying vec2 v_uv;
  uniform sampler2D u_velocity;
  uniform sampler2D u_ink;
  uniform vec2 u_point;
  uniform vec2 u_delta;
  uniform float u_radius;
  uniform vec3 u_color;
  uniform float u_aspectRatio;

  void main() {
    vec2 p = v_uv - u_point;
    p.x *= u_aspectRatio;
    float dist = length(p);
    float influence = exp(-dist * dist / (u_radius * u_radius));
    
    vec3 vel = texture2D(u_velocity, v_uv).rgb;
    vec3 ink = texture2D(u_ink, v_uv).rgb;
    
    vel.xy += u_delta * influence;
    ink += u_color * influence;
    
    gl_FragColor = vec4(vel, 1.0);
  }
`;

export const advectionFrag = `
  precision mediump float;
  varying vec2 v_uv;
  uniform sampler2D u_velocity;
  uniform sampler2D u_quantity;
  uniform vec2 u_texelSize;
  uniform float u_dt;
  uniform float u_dissipation;

  vec4 bilerp(sampler2D sam, vec2 uv, vec2 tsize) {
    vec2 st = uv / tsize - 0.5;
    vec2 iuv = floor(st);
    vec2 fuv = fract(st);
    vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
    vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
    vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
    vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);
    return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
  }

  void main() {
    vec2 coord = v_uv - u_dt * bilerp(u_velocity, v_uv, u_texelSize).xy * u_texelSize;
    gl_FragColor = u_dissipation * bilerp(u_quantity, coord, u_texelSize);
  }
`;

export const divergenceFrag = `
  precision mediump float;
  varying vec2 v_uv;
  uniform sampler2D u_velocity;
  uniform vec2 u_texelSize;

  void main() {
    float L = texture2D(u_velocity, v_uv - vec2(u_texelSize.x, 0.0)).x;
    float R = texture2D(u_velocity, v_uv + vec2(u_texelSize.x, 0.0)).x;
    float T = texture2D(u_velocity, v_uv + vec2(0.0, u_texelSize.y)).y;
    float B = texture2D(u_velocity, v_uv - vec2(0.0, u_texelSize.y)).y;
    float div = 0.5 * (R - L + T - B);
    gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
  }
`;

export const jacobiFrag = `
  precision mediump float;
  varying vec2 v_uv;
  uniform sampler2D u_pressure;
  uniform sampler2D u_divergence;
  uniform vec2 u_texelSize;

  void main() {
    float L = texture2D(u_pressure, v_uv - vec2(u_texelSize.x, 0.0)).x;
    float R = texture2D(u_pressure, v_uv + vec2(u_texelSize.x, 0.0)).x;
    float T = texture2D(u_pressure, v_uv + vec2(0.0, u_texelSize.y)).x;
    float B = texture2D(u_pressure, v_uv - vec2(0.0, u_texelSize.y)).x;
    float div = texture2D(u_divergence, v_uv).x;
    float pressure = (L + R + T + B - div) * 0.25;
    gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
  }
`;

export const pressureFrag = `
  precision mediump float;
  varying vec2 v_uv;
  uniform sampler2D u_pressure;
  uniform sampler2D u_velocity;
  uniform vec2 u_texelSize;

  void main() {
    float L = texture2D(u_pressure, v_uv - vec2(u_texelSize.x, 0.0)).x;
    float R = texture2D(u_pressure, v_uv + vec2(u_texelSize.x, 0.0)).x;
    float T = texture2D(u_pressure, v_uv + vec2(0.0, u_texelSize.y)).x;
    float B = texture2D(u_pressure, v_uv - vec2(0.0, u_texelSize.y)).x;
    vec2 vel = texture2D(u_velocity, v_uv).xy;
    vel -= 0.5 * vec2(R - L, T - B);
    gl_FragColor = vec4(vel, 0.0, 1.0);
  }
`;

export const vorticityFrag = `
  precision mediump float;
  varying vec2 v_uv;
  uniform sampler2D u_velocity;
  uniform vec2 u_texelSize;
  uniform float u_curlStrength;

  void main() {
    float L = texture2D(u_velocity, v_uv - vec2(u_texelSize.x, 0.0)).y;
    float R = texture2D(u_velocity, v_uv + vec2(u_texelSize.x, 0.0)).y;
    float T = texture2D(u_velocity, v_uv + vec2(0.0, u_texelSize.y)).x;
    float B = texture2D(u_velocity, v_uv - vec2(0.0, u_texelSize.y)).x;
    float curl = R - L - T + B;
    gl_FragColor = vec4(curl * u_curlStrength, 0.0, 0.0, 1.0);
  }
`;

export const vorticityConfineFrag = `
  precision mediump float;
  varying vec2 v_uv;
  uniform sampler2D u_velocity;
  uniform sampler2D u_vorticity;
  uniform vec2 u_texelSize;
  uniform float u_dt;

  void main() {
    float L = texture2D(u_vorticity, v_uv - vec2(u_texelSize.x, 0.0)).x;
    float R = texture2D(u_vorticity, v_uv + vec2(u_texelSize.x, 0.0)).x;
    float T = texture2D(u_vorticity, v_uv + vec2(0.0, u_texelSize.y)).x;
    float B = texture2D(u_vorticity, v_uv - vec2(0.0, u_texelSize.y)).x;
    float C = texture2D(u_vorticity, v_uv).x;
    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    float len = length(force) + 0.0001;
    force *= 1.0 / len;
    force *= u_dt * C * vec2(1.0, -1.0);
    vec2 vel = texture2D(u_velocity, v_uv).xy;
    vel += force;
    gl_FragColor = vec4(vel, 0.0, 1.0);
  }
`;

export const clearFrag = `
  precision mediump float;
  varying vec2 v_uv;
  uniform sampler2D u_texture;
  uniform float u_value;

  void main() {
    gl_FragColor = u_value * texture2D(u_texture, v_uv);
  }
`;

export const fluidDisplayFrag = `
  precision mediump float;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec2 u_resolution;
  uniform sampler2D u_fluid;
  varying vec2 v_uv;

  #define NUM_OCTAVES 6
  #define PI 3.14159265359
  #define TAU 6.28318530718

  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    vec2 shift = vec2(100.0);
    mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
    for (int i = 0; i < NUM_OCTAVES; ++i) {
      v += a * noise(p);
      p = rot * p * 2.0 + shift;
      a *= 0.5;
    }
    return v;
  }

  vec3 sampleFluidState(vec2 uv) {
    vec3 fluidRaw = texture2D(u_fluid, uv).rgb;
    return (fluidRaw - 0.5) * 0.8;
  }

  vec3 palette(float t) {
    vec3 a = vec3(0.5, 0.5, 0.5);
    vec3 b = vec3(0.5, 0.5, 0.5);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.0, 0.15, 0.25);
    return a + b * cos(TAU * (c * t + d));
  }

  void main() {
    vec3 state = sampleFluidState(v_uv);
    vec2 fluidVel = state.xy;
    vec2 uv = v_uv + fluidVel * (0.014 + 0.006 * sin(u_time * 0.5));
    vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);
    float mouseDistance = length((uv - 0.5) * aspect - (u_mouse - 0.5) * aspect);
    float mouseInfluence = 1.0 - smoothstep(0.0, 0.35, mouseDistance);
    float time = u_time * 0.25;
    vec2 q = vec2(0.0);
    q.x = fbm(uv + vec2(time));
    q.y = fbm(uv + vec2(1.0));
    vec2 r = vec2(0.0);
    r.x = fbm(uv + 1.0 * q + vec2(time * 1.0, time * 0.5));
    r.y = fbm(uv + 1.0 * q + vec2(8.326, time * 0.25));
    float finalNoise = fbm(uv + r);
    float colorMix = clamp((finalNoise * finalNoise) * 4.0, 0.0, 1.0);
    colorMix += mouseInfluence * 0.15;
    float colorIndex = colorMix + length(q) * 0.2 + length(r) * 0.1;
    colorIndex *= 0.85;
    vec3 color = palette(colorIndex);
    color += vec3(0.05, 0.08, 0.15) * length(fluidVel) * 1.5;
    float grayscale = dot(color, vec3(0.299, 0.587, 0.114));
    color = mix(vec3(grayscale), color, 0.75);
    gl_FragColor = vec4(color, 1.0);
  }
`;
