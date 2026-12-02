import*as e from"three";import{ShaderPass as o}from"three/addons/postprocessing/ShaderPass.js";const t={name:"BrainrotShader",uniforms:{tDiffuse:{value:null},resolution:{value:new e.Vector2(1280,720)},time:{value:0},rot:{value:0},gray:{value:0},zoom:{value:1},zoomCenter:{value:new e.Vector2(.5,.5)},glitch:{value:0},vignette:{value:.18},tint:{value:new e.Vector3(1,1,1)}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 resolution;
    uniform float time, rot, gray, zoom, glitch, vignette;
    uniform vec2 zoomCenter;
    uniform vec3 tint;
    varying vec2 vUv;

    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    vec3 rgb2ycc(vec3 c) { return vec3(dot(c, vec3(0.299, 0.587, 0.114)), dot(c, vec3(-0.1687, -0.3313, 0.5)), dot(c, vec3(0.5, -0.4187, -0.0813))); }
    vec3 ycc2rgb(vec3 y) { return vec3(y.x + 1.402 * y.z, y.x - 0.34414 * y.y - 0.71414 * y.z, y.x + 1.772 * y.y); }

    void main() {
      vec2 uv = vUv;
      // Zoom (Sigma-Edit / Gesichtszoom)
      uv = zoomCenter + (uv - 0.5) / zoom;
      // Wackeln ab "Cooked"
      float wob = smoothstep(0.35, 1.0, rot);
      uv.x += sin(uv.y * 9.0 + time * 2.3) * 0.0025 * wob;
      uv.y += cos(uv.x * 7.0 + time * 1.7) * 0.0020 * wob;
      // Glitch: horizontale Streifen verschieben
      if (glitch > 0.0) {
        float band = floor(uv.y * 24.0 + floor(time * 18.0));
        float g = step(1.0 - glitch * 0.6, hash(vec2(band, floor(time * 30.0))));
        uv.x += (hash(vec2(band, 3.0)) - 0.5) * 0.15 * g * glitch;
      }
      uv = clamp(uv, 0.001, 0.999);

      vec2 px = 1.0 / resolution;
      float ca = 0.0015 * smoothstep(0.55, 1.0, rot) + glitch * 0.01;
      vec3 col;
      col.r = texture2D(tDiffuse, uv + vec2(ca, 0.0)).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - vec2(ca, 0.0)).b;

      // JPEG-artige Blockartefakte ab ~"Cooked": Chroma aus Blockmitte, Luma quantisiert
      float jpeg = smoothstep(0.45, 1.0, rot);
      if (jpeg > 0.0) {
        float bs = mix(8.0, 14.0, jpeg);
        vec2 blk = (floor(uv * resolution / bs) + 0.5) * bs / resolution;
        vec3 bc = texture2D(tDiffuse, blk).rgb;
        vec3 y1 = rgb2ycc(col);
        vec3 y2 = rgb2ycc(bc);
        float q = mix(64.0, 7.0, jpeg);
        float ly = floor(y1.x * q + 0.5) / q;
        vec3 j = ycc2rgb(vec3(mix(y1.x, ly, jpeg), y2.yz));
        // Blockrand-Rauschen (Ringing)
        vec2 inb = fract(uv * resolution / bs);
        float edge = step(0.88, max(inb.x, inb.y));
        j += (hash(blk + floor(time * 4.0)) - 0.5) * 0.08 * jpeg * (0.5 + edge);
        col = mix(col, j, jpeg);
      }

      // Überschärfen ("Deep-Fried")
      float sharp = smoothstep(0.3, 1.0, rot) * 1.7;
      if (sharp > 0.0) {
        vec3 n = texture2D(tDiffuse, uv + vec2(px.x, 0.0)).rgb + texture2D(tDiffuse, uv - vec2(px.x, 0.0)).rgb
               + texture2D(tDiffuse, uv + vec2(0.0, px.y)).rgb + texture2D(tDiffuse, uv - vec2(0.0, px.y)).rgb;
        col += (col - n * 0.25) * sharp;
      }

      // Sättigung + Kontrast + Farbstich Richtung Orange/Rot
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      float sat = 1.0 + rot * 0.6 + smoothstep(0.3, 1.0, rot) * 2.2;
      col = mix(vec3(l), col, sat);
      float con = 1.0 + smoothstep(0.2, 1.0, rot) * 0.9;
      col = (col - 0.5) * con + 0.5;
      col *= mix(vec3(1.0), vec3(1.25, 1.0, 0.7), smoothstep(0.6, 1.0, rot));
      // Posterize im Endstadium
      float post = smoothstep(0.85, 1.0, rot);
      if (post > 0.0) col = mix(col, floor(col * 5.0 + 0.5) / 5.0, post);
      // Rauschen
      col += (hash(vUv * resolution + time) - 0.5) * 0.08 * smoothstep(0.4, 1.0, rot);

      // Schwarz-Weiß (Sigma-Edit) – hartes Kontrast-SW
      if (gray > 0.0) {
        float gl = dot(col, vec3(0.299, 0.587, 0.114));
        gl = smoothstep(0.08, 0.85, gl);
        col = mix(col, vec3(gl), gray);
      }
      col *= tint;
      // Vignette
      vec2 d = vUv - 0.5;
      float vig = vignette + gray * 0.5 + smoothstep(0.5, 1.0, rot) * 0.25;
      col *= 1.0 - dot(d, d) * vig * 2.2;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `};function i(){return new o(t)}export{i as createBrainrotPass};
