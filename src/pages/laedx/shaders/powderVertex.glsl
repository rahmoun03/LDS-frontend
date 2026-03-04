uniform float uProgress;
uniform float uStrength;

attribute vec3 aOrigin;
attribute vec3 aDirection;
attribute float aRandom;

varying float vAlpha;

void main() {
  float t = smoothstep(0.0, 1.0, uProgress);

  vec3 displaced =
    aOrigin +
    aDirection * uStrength * t * aRandom;

  vAlpha = 1.0 - t;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  gl_PointSize = mix(2.0, 6.0, t);
}
