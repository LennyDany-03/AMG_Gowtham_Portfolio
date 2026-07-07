"use client";

import { useEffect, useRef } from "react";

const vertexShaderSrc = `
  attribute vec2 position;
  varying vec2 v_texCoord;
  void main() {
    v_texCoord = position * 0.5 + 0.5;
    v_texCoord.y = 1.0 - v_texCoord.y;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragmentShaderSrc = `
  precision highp float;
  varying vec2 v_texCoord;
  uniform float u_time;
  uniform vec2 u_resolution;
  void main() {
    vec2 uv = v_texCoord;
    float time = u_time * 0.12;

    float noise = sin(uv.x * 3.0 + time) * 0.5 + 0.5;
    noise += sin(uv.y * 2.5 - time * 0.8) * 0.3;
    noise += sin((uv.x + uv.y) * 2.0 + time * 1.2) * 0.2;

    // Light mode: soft pastel gradient blobs
    vec3 base    = vec3(0.969, 0.976, 0.984);   // #f7f9fb
    vec3 blue    = vec3(0.835, 0.875, 1.0);     // soft blue
    vec3 purple  = vec3(0.878, 0.855, 0.961);   // soft lavender
    vec3 cyan    = vec3(0.827, 0.949, 0.969);    // soft cyan

    vec3 finalColor = mix(base, blue, noise * 0.3);
    finalColor = mix(finalColor, purple, sin(uv.y * 4.0 + time * 0.5) * 0.15 + 0.15);
    finalColor = mix(finalColor, cyan, cos(uv.x * 3.0 - time) * 0.1 + 0.1);

    // Subtle shimmer
    float shimmer = pow(sin(uv.x * 10.0 + uv.y * 5.0 + time * 2.0), 10.0) * 0.015;
    finalColor += shimmer;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

function createShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

export default function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl");
    if (!gl) return;

    const program = gl.createProgram();
    if (!program) return;

    const vertShader = createShader(gl, gl.VERTEX_SHADER, vertexShaderSrc);
    const fragShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSrc);
    if (!vertShader || !fragShader) return;

    gl.attachShader(program, vertShader);
    gl.attachShader(program, fragShader);
    gl.linkProgram(program);
    gl.useProgram(program);

    const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(program, "u_time");
    const resLoc = gl.getUniformLocation(program, "u_resolution");

    function resize() {
      if (!canvas || !gl) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
    }

    window.addEventListener("resize", resize);
    resize();

    let animId: number;
    function render(time: number) {
      if (!gl) return;
      gl.uniform1f(timeLoc, time * 0.001);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animId = requestAnimationFrame(render);
    }
    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} id="background-canvas" aria-hidden="true" />;
}
