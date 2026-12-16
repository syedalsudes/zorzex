"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface HeroSectionProps {
  /** Preloader shutter lift hone ke baad (~1.6s–1.8s) hero animation start karne ke liye delay (ms) */
  startDelay?: number;
}

export default function HeroSection({ startDelay = 1750 }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  // Preloader shutter uthne ke baad hero animation smoothly start kare
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let timer: ReturnType<typeof setTimeout> | null = null;
    let hasTriggered = false;

    const triggerAnimation = () => {
      if (hasTriggered) return;
      hasTriggered = true;
      timer = setTimeout(() => {
        setIsActive(true);
      }, startDelay);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          triggerAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(hero);

    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [startDelay]);

  useEffect(() => {
    const container = canvasContainerRef.current;
    const hero = heroRef.current;
    if (!container || !hero) return;

    const getSize = () => ({
      width: hero.clientWidth || window.innerWidth,
      height: hero.clientHeight || window.innerHeight,
    });

    let { width, height } = getSize();

    // 1. Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#e07200");

    // 2. Narrow-FOV Perspective Camera
    const fov = 26;
    const camera = new THREE.PerspectiveCamera(fov, width / height, 10, 3000);
    const getCameraZ = (h: number) =>
      h / (2 * Math.tan(THREE.MathUtils.degToRad(fov / 2)));
    camera.position.set(0, 0, getCameraZ(height));
    camera.lookAt(0, 0, 0);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;

    Object.assign(renderer.domElement.style, {
      position: "absolute",
      top: "0",
      left: "0",
      width: "100%",
      height: "100%",
      display: "block",
    });
    container.appendChild(renderer.domElement);

    // 4. Grid Config
    const cubeSize = 24;
    const cubeDepth = 54;
    const gap = 1.8;
    const step = cubeSize + gap;
    const hoverRadius = 175;
    const radiusSq = hoverRadius * hoverRadius;
    const smoothness = 0.14;

    const colorOrangeBase = new THREE.Color("#FF8200");

    // 5. Custom Shader with sRGB Output Conversion
    const material = new THREE.ShaderMaterial({
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec2 vUv;
        varying vec3 vColor;

        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          #ifdef USE_INSTANCING_COLOR
            vColor = instanceColor;
          #else
            vColor = vec3(1.0, 0.51, 0.0);
          #endif
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec2 vUv;
        varying vec3 vColor;

        vec3 linearToSRGB(vec3 linearRGB) {
          bvec3 cutoff = lessThan(linearRGB, vec3(0.0031308));
          vec3 higher = vec3(1.055) * pow(linearRGB, vec3(1.0 / 2.4)) - vec3(0.055);
          vec3 lower = linearRGB * vec3(12.92);
          return mix(higher, lower, cutoff);
        }

        void main() {
          vec3 srgbCol = linearToSRGB(vColor);

          if (vNormal.z > 0.5) {
            vec2 edgeDist = min(vUv, 1.0 - vUv);
            float d = min(edgeDist.x, edgeDist.y);

            float outerBorder = smoothstep(0.0, 0.065, d);
            float innerHighlight = smoothstep(0.065, 0.16, d);

            vec3 borderShade = srgbCol * vec3(0.84, 0.80, 0.77);
            srgbCol = mix(borderShade, srgbCol, outerBorder);

            float sheen = (vUv.y - vUv.x) * 0.035 * innerHighlight;
            srgbCol += vec3(sheen);
          } else {
            float sideLight = 0.74;
            if (vNormal.y > 0.5) sideLight = 0.92;
            else if (vNormal.x < -0.5) sideLight = 0.85;
            else if (vNormal.x > 0.5) sideLight = 0.70;
            else if (vNormal.y < -0.5) sideLight = 0.62;

            srgbCol = srgbCol * sideLight;
          }

          gl_FragColor = vec4(clamp(srgbCol, 0.0, 1.0), 1.0);
        }
      `,
    });

    let instancedMesh: THREE.InstancedMesh | null = null;
    let geometry: THREE.BoxGeometry | null = null;

    let count = 0;
    let baseX: Float32Array;
    let baseY: Float32Array;
    let currentNormDist: Float32Array;
    let currentBlend: Float32Array;
    const dummy = new THREE.Object3D();

    const buildGrid = (w: number, h: number) => {
      if (instancedMesh) {
        scene.remove(instancedMesh);
        geometry?.dispose();
      }

      const cols = Math.ceil(w / step) + 6;
      const rows = Math.ceil(h / step) + 6;
      count = cols * rows;

      geometry = new THREE.BoxGeometry(cubeSize, cubeSize, cubeDepth);
      instancedMesh = new THREE.InstancedMesh(geometry, material, count);
      instancedMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

      baseX = new Float32Array(count);
      baseY = new Float32Array(count);
      currentNormDist = new Float32Array(count);
      currentBlend = new Float32Array(count);

      const startX = -((cols - 1) * step) / 2;
      const startY = -((rows - 1) * step) / 2;

      let idx = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = startX + c * step;
          const y = startY + r * step;

          baseX[idx] = x;
          baseY[idx] = y;
          currentNormDist[idx] = 1.0;
          currentBlend[idx] = 0.0;

          dummy.position.set(x, y, -cubeDepth / 2);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          instancedMesh.setMatrixAt(idx, dummy.matrix);
          instancedMesh.setColorAt(idx, colorOrangeBase);
          idx++;
        }
      }

      instancedMesh.instanceMatrix.needsUpdate = true;
      if (instancedMesh.instanceColor) {
        instancedMesh.instanceColor.needsUpdate = true;
      }
      scene.add(instancedMesh);
    };

    buildGrid(width, height);

    const raycaster = new THREE.Raycaster();
    const mouseNDC = new THREE.Vector2();
    const hitPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hitPoint = new THREE.Vector3();
    const pointer = new THREE.Vector2(99999, 99999);
    let isPointerInside = false;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        isPointerInside = false;
        return;
      }

      mouseNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouseNDC, camera);
      if (raycaster.ray.intersectPlane(hitPlane, hitPoint)) {
        pointer.x = hitPoint.x;
        pointer.y = hitPoint.y;
        isPointerInside = true;
      }
    };

    const handleMouseLeave = () => {
      isPointerInside = false;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    const resizeObserver = new ResizeObserver(() => {
      const newSize = getSize();
      if (newSize.width === 0 || newSize.height === 0) return;

      width = newSize.width;
      height = newSize.height;

      camera.aspect = width / height;
      camera.position.z = getCameraZ(height);
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      buildGrid(width, height);
    });
    resizeObserver.observe(hero);

    const smoothstep = (min: number, max: number, val: number) => {
      const x = Math.max(0, Math.min(1, (val - min) / (max - min)));
      return x * x * (3 - 2 * x);
    };

    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!instancedMesh) return;

      let needsUpdate = false;

      for (let i = 0; i < count; i++) {
        let targetBlend = 0;
        let targetNorm = 1;

        if (isPointerInside) {
          const dx = baseX[i] - pointer.x;
          const dy = baseY[i] - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < radiusSq) {
            targetBlend = 1;
            targetNorm = Math.sqrt(distSq) / hoverRadius;
          }
        }

        const blendDiff = targetBlend - currentBlend[i];
        const normDiff = targetNorm - currentNormDist[i];

        if (
          Math.abs(blendDiff) > 0.001 ||
          currentBlend[i] > 0.001 ||
          Math.abs(normDiff) > 0.001
        ) {
          currentBlend[i] += blendDiff * smoothness;
          if (targetBlend > 0.5) {
            currentNormDist[i] += normDiff * 0.22;
          }

          const blend = currentBlend[i];
          const r = currentNormDist[i];

          const centerDip = (1 - smoothstep(0.14, 0.34, r)) * -14;
          const ringRise =
            smoothstep(0.18, 0.48, r) * (1 - smoothstep(0.55, 0.98, r)) * 44;

          const heightOffset = (centerDip + ringRise) * blend;
          const zPos = -cubeDepth / 2 + heightOffset;

          const scaleOffset = (centerDip * 0.003 + ringRise * 0.0022) * blend;
          const scaleXY = 1 + scaleOffset;

          dummy.position.set(baseX[i], baseY[i], zPos);
          dummy.scale.set(scaleXY, scaleXY, 1);
          dummy.updateMatrix();
          instancedMesh.setMatrixAt(i, dummy.matrix);

          needsUpdate = true;
        }
      }

      if (needsUpdate) {
        instancedMesh.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry?.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex h-screen min-h-[720px] w-full flex-col items-center justify-center overflow-hidden bg-[#FF8200] px-6 pt-16 text-center"
    >
      {/* Keyframes for slow, smooth SVG brush draw after preloader lifts */}
      <style>{`
        @keyframes heroBrushDraw {
          0% {
            stroke-dashoffset: 920;
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
        }
        .hero-brush-shadow {
          stroke-dasharray: 920;
          stroke-dashoffset: 920;
          opacity: 0;
        }
        .hero-brush-main {
          stroke-dasharray: 920;
          stroke-dashoffset: 920;
          opacity: 0;
        }
        .hero-active .hero-brush-shadow {
          animation: heroBrushDraw 1.35s cubic-bezier(0.22, 1, 0.36, 1) 0.75s forwards;
        }
        .hero-active .hero-brush-main {
          animation: heroBrushDraw 1.35s cubic-bezier(0.22, 1, 0.36, 1) 0.82s forwards;
        }
      `}</style>

      {/* 3D Cubes Canvas */}
      <div
        ref={canvasContainerRef}
        className="pointer-events-none absolute inset-0 z-0 select-none"
        aria-hidden="true"
      />

      {/* Soft Radial Readability Halo */}
      <div
        className={`pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_65%_50%_at_50%_50%,rgba(255,148,38,0.75)_0%,rgba(255,130,0,0.22)_62%,transparent_100%)] transition-opacity duration-[1300ms] ${
          isActive ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      />

      {/* Centered Hero Typography */}
      <div
        className={`pointer-events-none relative z-10 mx-auto flex max-w-5xl flex-col items-center ${
          isActive ? "hero-active" : ""
        }`}
      >
        {/* Bold Client-Focused 2-Line Headline */}
        <h1 className="text-5xl font-black leading-[1.03] tracking-[-0.035em] text-[#0F0F12] sm:text-7xl md:text-[82px]">
          {/* Line 1 Masked Rise */}
          <span className="block overflow-hidden pb-1">
            <span
              className={`block transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? "translate-y-0 opacity-100 blur-0"
                  : "translate-y-12 opacity-0 blur-[4px]"
              }`}
            >
              We Build{" "}
              <span
                className={`inline-block text-white transition-all delay-200 duration-[1050ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                  isActive ? "scale-100 opacity-100" : "scale-90 opacity-0"
                }`}
                style={{
                  textShadow:
                    "0 3px 0 #0F0F12, 0 10px 26px rgba(15, 15, 18, 0.25)",
                }}
              >
                Software
              </span>
            </span>
          </span>

          {/* Line 2 Masked Rise + Self-Drawing Arch Brush */}
          <span className="relative mt-1 block">
            <span className="block overflow-hidden pb-2">
              <span
                className={`block transition-all delay-200 duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "translate-y-0 opacity-100 blur-0"
                    : "translate-y-12 opacity-0 blur-[4px]"
                }`}
              >
                That Scales Your Revenue.
              </span>
            </span>

            {/* Curved Arch Underline Brush (Slow stroke fill after headline) */}
            <svg
              viewBox="0 0 900 38"
              fill="none"
              preserveAspectRatio="none"
              className="mx-auto -mt-3 h-5 w-[90%] overflow-visible sm:-mt-4 sm:h-7 md:-mt-4.5 md:h-8"
              aria-hidden="true"
            >
              <path
                d="M 12 28 Q 450 6 888 28"
                stroke="#0F0F12"
                strokeWidth="15"
                strokeLinecap="round"
                transform="translate(0, 3)"
                className="hero-brush-shadow"
              />
              <path
                d="M 12 28 Q 450 6 888 28"
                stroke="#FFFFFF"
                strokeWidth="12"
                strokeLinecap="round"
                className="hero-brush-main"
              />
            </svg>
          </span>
        </h1>

        {/* Sharp, Outcome-Driven Subheadline */}
        <p
          className={`mt-6 max-w-2xl text-base font-semibold leading-relaxed text-[#0F0F12]/90 transition-all delay-[450ms] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-xl md:text-[21px] ${
            isActive
              ? "translate-y-0 opacity-100 blur-0"
              : "translate-y-7 opacity-0 blur-[3px]"
          }`}
        >
          From custom AI agents to high-converting web &amp; mobile apps — we
          turn ambitious ideas into fast, market-ready products in weeks, not
          months.
        </p>

        {/* Eye-Catching Dual CTA Buttons */}
        <div
          className={`pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-4 transition-all delay-[650ms] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-5 ${
            isActive
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-8 scale-95 opacity-0"
          }`}
        >
          {/* Primary Magnetic Dark CTA with Orange Icon Badge */}
          <a
            href="/contact#contact"
            className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full bg-[#0F0F12] py-2.5 pl-8 pr-2.5 text-sm font-extrabold tracking-wide text-white shadow-[0_18px_38px_-6px_rgba(15,15,18,0.45)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_45px_-6px_rgba(15,15,18,0.6)] sm:py-3 sm:pl-9 sm:pr-3 sm:text-base"
          >
            {/* Subtle Light Sweep Effect on Hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />

            <span className="relative z-10">Start Your Project</span>

            <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#FF8200] text-[#0F0F12] transition-transform duration-300 group-hover:rotate-45 sm:h-11 sm:w-11">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </span>
          </a>

          {/* Secondary Crisp White Pill Button */}
          <a
            href="/portfolio"
            className="group inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-extrabold tracking-wide text-[#0F0F12] shadow-[0_14px_30px_-8px_rgba(15,15,18,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-zinc-50 hover:shadow-[0_20px_38px_-8px_rgba(15,15,18,0.3)] sm:px-9 sm:py-[18px] sm:text-base"
          >
            <span>View Case Studies</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[#FF8200] transition-transform duration-200 group-hover:translate-x-1"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}