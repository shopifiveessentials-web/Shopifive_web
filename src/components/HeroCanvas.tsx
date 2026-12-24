"use client";

import { useEffect, useRef } from "react";
import type * as Three from "three";

function seededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

export default function HeroCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    const boot = async () => {
      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      const modelUrl = isMobile
        ? "/models/shopi5-shopping-hub-mobile.glb"
        : "/models/shopi5-shopping-hub.glb";

      // Fetch the compact model while three.js and its loaders are loading.
      const modulesPromise = Promise.all([
        import("three"),
        import("three/examples/jsm/loaders/GLTFLoader.js"),
        import("three/examples/jsm/libs/meshopt_decoder.module.js"),
      ]);
      const modelPromise = fetch(modelUrl).then((response) => {
        if (!response.ok) throw new Error(`Model request failed: ${response.status}`);
        return response.arrayBuffer();
      });

      const [modulesResult, modelResult] = await Promise.allSettled([
        modulesPromise,
        modelPromise,
      ]);
      if (disposed) return;
      if (modulesResult.status === "rejected" || modelResult.status === "rejected") {
        wrap.dataset.failed = "true";
        return;
      }

      const [THREE, { GLTFLoader }, { MeshoptDecoder }] = modulesResult.value;

      let gltf: Awaited<ReturnType<InstanceType<typeof GLTFLoader>["parseAsync"]>>;
      try {
        const loader = new GLTFLoader();
        loader.setMeshoptDecoder(MeshoptDecoder);
        gltf = await loader.parseAsync(modelResult.value, "");
      } catch {
        if (!disposed) wrap.dataset.failed = "true";
        return;
      }
      if (disposed) return;

      let renderer: Three.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: !isMobile,
          powerPreference: "high-performance",
        });
      } catch {
        wrap.dataset.failed = "true";
        return;
      }

      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = THREE.NeutralToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
      camera.position.set(0, 0.42, 9.4);
      camera.lookAt(0, -0.29, 0);

      // Direct lights keep startup fast and avoid generating an environment map.
      scene.add(new THREE.HemisphereLight(0xfff6e8, 0x3b3d44, 1.55));

      const keyLight = new THREE.DirectionalLight(0xfff4e2, 2);
      keyLight.position.set(4.5, 6, 6.5);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xfff7ec, 0.85);
      fillLight.position.set(-5, 1.5, 5);
      scene.add(fillLight);

      const forestLight = new THREE.PointLight(0x2fb765, 10, 16, 2);
      forestLight.position.set(-4, 2.4, 3.6);
      scene.add(forestLight);

      const root = new THREE.Group();
      root.position.y = 0.8;
      scene.add(root);

      const stageGroup = new THREE.Group();
      stageGroup.scale.setScalar(1.12);
      root.add(stageGroup);

      const disposables: Array<{ dispose: () => void }> = [];
      const track = <T extends { dispose: () => void }>(item: T) => {
        disposables.push(item);
        return item;
      };

      // Stage
      const stageGeo = track(
        new THREE.CylinderGeometry(1.95, 2.12, 0.14, isMobile ? 32 : 56),
      );
      const stageMat = track(
        new THREE.MeshStandardMaterial({
          color: 0x17171a,
          roughness: 0.58,
          metalness: 0.08,
        }),
      );
      const stage = new THREE.Mesh(stageGeo, stageMat);
      stage.position.y = -2.12;
      stageGroup.add(stage);

      const ringMat = track(
        new THREE.MeshBasicMaterial({ color: 0x0f472a, transparent: true, opacity: 1 }),
      );
      const stageRing = new THREE.Mesh(
        track(new THREE.TorusGeometry(2.12, 0.024, 6, isMobile ? 56 : 112)),
        ringMat,
      );
      stageRing.rotation.x = Math.PI / 2;
      stageRing.position.y = -1.99;
      stageGroup.add(stageRing);

      const outerRingMat = track(
        new THREE.MeshBasicMaterial({ color: 0xfff2dc, transparent: true, opacity: 0.18 }),
      );
      const outerRing = new THREE.Mesh(
        track(new THREE.TorusGeometry(2.48, 0.016, 6, isMobile ? 56 : 112)),
        outerRingMat,
      );
      outerRing.rotation.x = Math.PI / 2;
      outerRing.position.y = -2.02;
      stageGroup.add(outerRing);

      // Meshy "Digital Shopping Hub" model, optimized for quick web delivery.
      const model = gltf.scene;
      const rawBox = new THREE.Box3().setFromObject(model);
      const rawCenter = rawBox.getCenter(new THREE.Vector3());
      const rawSize = rawBox.getSize(new THREE.Vector3());
      model.position.sub(rawCenter);
      const modelScale = 4.65 / Math.max(rawSize.x, rawSize.y, rawSize.z);
      model.scale.setScalar(modelScale);
      const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
      model.traverse((child) => {
        const mesh = child as Three.Mesh;
        if (!mesh.isMesh) return;
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        for (const material of materials) {
          const standard = material as Three.MeshStandardMaterial;
          if (standard.isMeshStandardMaterial) {
            standard.roughness = 0.62;
            standard.metalness = 0.02;
            if (standard.map) {
              standard.map.anisotropy = maxAnisotropy;
              standard.map.minFilter = THREE.LinearMipmapLinearFilter;
              standard.map.magFilter = THREE.LinearFilter;
            }
          }
        }
      });

      const modelPivot = new THREE.Group();
      const baseModelY = -0.568;
      modelPivot.position.y = baseModelY;
      modelPivot.rotation.y = -0.14;
      modelPivot.add(model);
      root.add(modelPivot);

      // Dust / sparkle field
      const rand = seededRandom(7);
      const sparkleCount = isMobile ? 36 : 70;
      const positions = new Float32Array(sparkleCount * 3);
      const colors = new Float32Array(sparkleCount * 3);
      const palette = [
        new THREE.Color(0xfff2dc),
        new THREE.Color(0x2fb765),
        new THREE.Color(0x2fb765),
        new THREE.Color(0xff5576),
      ];
      for (let i = 0; i < sparkleCount; i += 1) {
        const radius = 2.8 + rand() * 2.5;
        const theta = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.cos(phi) * 0.78 + 0.1;
        positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) * 0.55 - 0.8;
        const color = palette[Math.floor(rand() * palette.length)];
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
      }
      const sparkleGeo = track(new THREE.BufferGeometry());
      sparkleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      sparkleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      const sparkleMat = track(
        new THREE.PointsMaterial({
          size: 0.06,
          vertexColors: true,
          transparent: true,
          opacity: 0.75,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          sizeAttenuation: true,
        }),
      );
      const sparkles = new THREE.Points(sparkleGeo, sparkleMat);
      scene.add(sparkles);

      // State
      const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      let noMotion = motionQuery.matches;
      let visible = true;
      let raf = 0;
      let lastRender = 0;
      let elapsed = 0;
      let pointerTargetX = 0;
      let pointerTargetY = 0;
      let pointerX = 0;
      let pointerY = 0;
      let followTarget = 0;
      let followAmount = 0;
      let activePointerId: number | null = null;

      const frameInterval = isMobile ? 1000 / 30 : 0;
      const maxPixelRatio = 1.5;
      const followYaw = 0.82;
      const followPitch = 0.2;

      const renderOnce = () => {
        renderer.setClearColor(0x000000, 0);
        renderer.clear();
        renderer.render(scene, camera);
      };

      const update = (dt: number) => {
        if (noMotion) {
          pointerX = pointerTargetX;
          pointerY = pointerTargetY;
          followAmount = followTarget;
        } else {
          const smooth = 1 - Math.exp(-9 * Math.max(dt, 0.016));
          pointerX += (pointerTargetX - pointerX) * smooth;
          pointerY += (pointerTargetY - pointerY) * smooth;
          followAmount += (followTarget - followAmount) * smooth;
          elapsed += dt;
        }

        // Point the stage and hub toward the cursor / finger; the disc yaws while
        // the model itself nods and leans so the follow reads clearly on screen.
        root.rotation.x = 0.04 + pointerY * 0.04;
        root.rotation.y = pointerX * followYaw;

        const sway = 1 - followAmount * 0.85;
        modelPivot.position.y = baseModelY + Math.sin(elapsed * 0.85) * 0.045;
        modelPivot.position.x = pointerX * 0.05 * followAmount;
        modelPivot.rotation.x = 0.06 + pointerY * followPitch;
        modelPivot.rotation.y = -0.14 + Math.sin(elapsed * 0.38) * 0.32 * sway;
        modelPivot.rotation.z =
          Math.sin(elapsed * 0.55 + 1) * 0.016 * (1 - followAmount * 0.6) -
          pointerX * 0.055 * followAmount;

        sparkles.rotation.y = elapsed * 0.03;
        sparkles.position.y = Math.sin(elapsed * 0.3) * 0.06;
      };

      const shouldRun = () => visible && !document.hidden && !noMotion;

      // Reduced-motion users get immediate, unsmoothed follow on interaction.
      const paintImmediate = () => {
        if (!shouldRun()) {
          update(0);
          renderOnce();
        }
      };

      const tick = (now: number) => {
        raf = 0;
        if (frameInterval && now - lastRender < frameInterval) {
          if (shouldRun()) raf = requestAnimationFrame(tick);
          return;
        }
        const dt = Math.min(Math.max(now - lastRender, 0) / 1000, 0.05);
        lastRender = now;
        update(dt);
        renderOnce();
        if (shouldRun()) raf = requestAnimationFrame(tick);
      };

      const syncLoop = () => {
        if (shouldRun()) {
          if (!raf) {
            lastRender = performance.now();
            raf = requestAnimationFrame(tick);
          }
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
          renderOnce();
        }
      };

      const onMotionChange = (event: MediaQueryListEvent) => {
        noMotion = event.matches;
        syncLoop();
        renderOnce();
      };
      motionQuery.addEventListener("change", onMotionChange);

      const onVisibility = () => syncLoop();
      document.addEventListener("visibilitychange", onVisibility);

      const intersection = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          syncLoop();
        },
        { threshold: 0.02 },
      );
      intersection.observe(wrap);

      const resize = () => {
        const width = wrap.clientWidth;
        const height = wrap.clientHeight;
        if (!width || !height) return;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxPixelRatio));
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.position.z = camera.aspect < 0.82 ? 10.1 : camera.aspect < 1.15 ? 9.4 : 8.15;
        camera.updateProjectionMatrix();
        renderOnce();
      };
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(wrap);
      resize();

      const updatePointerTarget = (event: PointerEvent) => {
        const rect = wrap.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
        pointerTargetX = THREE.MathUtils.clamp(nx, -1, 1);
        pointerTargetY = THREE.MathUtils.clamp(ny, -1, 1);
        followTarget = 1;
      };

      const resetFollow = () => {
        pointerTargetX = 0;
        pointerTargetY = 0;
        followTarget = 0;
        paintImmediate();
      };

      const onPointerMove = (event: PointerEvent) => {
        if (activePointerId !== null) {
          if (event.pointerId !== activePointerId) return;
        } else if (event.pointerType !== "mouse" && event.pointerType !== "pen") {
          return;
        }
        updatePointerTarget(event);
        paintImmediate();
      };

      const onPointerLeave = () => {
        if (activePointerId !== null) return;
        resetFollow();
      };

      const onPointerDown = (event: PointerEvent) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        if (activePointerId !== null && activePointerId !== event.pointerId) return;
        activePointerId = event.pointerId;
        wrap.classList.add("is-dragging");
        updatePointerTarget(event);
        try {
          wrap.setPointerCapture(event.pointerId);
        } catch {
          // Pointer capture is a progressive enhancement.
        }
        paintImmediate();
      };

      const endPointer = (event: PointerEvent) => {
        if (activePointerId !== event.pointerId) return;
        activePointerId = null;
        wrap.classList.remove("is-dragging");
        try {
          if (wrap.hasPointerCapture(event.pointerId)) wrap.releasePointerCapture(event.pointerId);
        } catch {
          // Ignore capture release errors.
        }
        if (event.type === "pointerup" && event.pointerType === "mouse") {
          // A click shouldn't stop the model following the cursor while it stays over the canvas.
          const rect = wrap.getBoundingClientRect();
          const inside =
            event.clientX >= rect.left &&
            event.clientX <= rect.right &&
            event.clientY >= rect.top &&
            event.clientY <= rect.bottom;
          if (inside) {
            updatePointerTarget(event);
            paintImmediate();
            return;
          }
        }
        resetFollow();
      };

      const onWindowBlur = () => {
        activePointerId = null;
        wrap.classList.remove("is-dragging");
        resetFollow();
      };

      wrap.addEventListener("pointermove", onPointerMove);
      wrap.addEventListener("pointerleave", onPointerLeave);
      wrap.addEventListener("pointerdown", onPointerDown);
      wrap.addEventListener("pointerup", endPointer);
      wrap.addEventListener("pointercancel", endPointer);
      window.addEventListener("blur", onWindowBlur);

      update(0.016);
      renderOnce();
      wrap.dataset.ready = "true";
      syncLoop();

      cleanup = () => {
        if (raf) cancelAnimationFrame(raf);
        motionQuery.removeEventListener("change", onMotionChange);
        document.removeEventListener("visibilitychange", onVisibility);
        intersection.disconnect();
        resizeObserver.disconnect();
        wrap.removeEventListener("pointermove", onPointerMove);
        wrap.removeEventListener("pointerleave", onPointerLeave);
        wrap.removeEventListener("pointerdown", onPointerDown);
        wrap.removeEventListener("pointerup", endPointer);
        wrap.removeEventListener("pointercancel", endPointer);
        window.removeEventListener("blur", onWindowBlur);
        disposables.forEach((item) => item.dispose());
        model.traverse((child) => {
          const mesh = child as Three.Mesh;
          if (!mesh.isMesh) return;
          mesh.geometry?.dispose();
          const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          for (const material of materials) {
            const map = (material as Three.MeshStandardMaterial).map;
            map?.dispose();
            material?.dispose();
          }
        });
        renderer.dispose();
      };
    };

    // Start as soon as the component mounts; the async boot yields while loading.
    const bootTimer = setTimeout(() => void boot(), 0);

    return () => {
      disposed = true;
      clearTimeout(bootTimer);
      cleanup?.();
    };
  }, []);

  return (
    <div ref={wrapRef} className="hero-canvas relative h-full w-full touch-pan-y select-none">
      <canvas
        ref={canvasRef}
        className="h-full w-full opacity-0 transition-opacity duration-500"
        role="img"
        aria-label="Interactive 3D digital shopping hub: a laptop storefront with a striped awning, shopping cart, bags, parcels and floating discount, cart and heart bubbles on a bright green ring stage. The model follows your cursor or finger, and you can drag to spin it."
      />
      <div
        className="canvas-fallback absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <picture>
          <source
            media="(max-width: 767px)"
            srcSet="/images/hero-model-poster-mobile.webp"
            type="image/webp"
          />
          <img
            src="/images/hero-model-poster.webp"
            alt=""
            width={1024}
            height={1074}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>
    </div>
  );
}
