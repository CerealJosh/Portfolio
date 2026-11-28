<script lang="ts">
  import { onMount } from "svelte";

  let canvasEl: HTMLCanvasElement;

  onMount(() => {
    if (!canvasEl) return;

    let disposed = false;
    let cleanupFn: (() => void) | undefined;

    import("three").then((THREE) => {
      if (disposed || !canvasEl) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 6.5);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasEl,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Sculptural wireframe lattice
    const geo = new THREE.IcosahedronGeometry(2.05, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#3b82f6"),
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const latticeMesh = new THREE.Mesh(geo, wireMat);
    latticeMesh.position.set(1.6, 0.1, -0.5);
    scene.add(latticeMesh);

    // Inner ambient particle cloud
    const particleCount = 480;
    const pGeo = new THREE.BufferGeometry();
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);

    const cobalt = new THREE.Color("#3b82f6");
    const alabaster = new THREE.Color("#f4f2ed");
    const amber = new THREE.Color("#f97316");

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 1.6 + Math.random() * 4.5;

      pPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pPositions[i * 3 + 2] = radius * Math.cos(phi);

      const mix = Math.random();
      const c = mix > 0.88 ? amber : mix > 0.45 ? cobalt : alabaster;
      pColors[i * 3] = c.r;
      pColors[i * 3 + 1] = c.g;
      pColors[i * 3 + 2] = c.b;
    }

    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.032,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Interaction state
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let scrollProgress = 0;
    let smoothScroll = 0;

    const onPointerMove = (e: MouseEvent) => {
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("mousemove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      const t = clock.getElapsedTime();

      smoothX += (pointerX - smoothX) * 0.045;
      smoothY += (pointerY - smoothY) * 0.045;
      smoothScroll += (scrollProgress - smoothScroll) * 0.06;

      // Smooth GPU-only breathing & scroll choreography
      const breathe = 1 + Math.sin(t * 0.8) * 0.04;
      latticeMesh.scale.setScalar(breathe);

      // Choreography across scroll & pointer
      latticeMesh.rotation.x = t * 0.09 + smoothY * 0.35 + smoothScroll * 1.8;
      latticeMesh.rotation.y = t * 0.13 + smoothX * 0.45 + smoothScroll * 2.4;
      latticeMesh.position.x = 1.6 - smoothScroll * 2.6 + smoothX * 0.25;
      latticeMesh.position.y = 0.1 - smoothScroll * 0.6 + smoothY * 0.2;

      particles.rotation.y = -t * 0.03 + smoothX * 0.18 + smoothScroll * 0.8;
      particles.rotation.x = smoothY * 0.12 - smoothScroll * 0.4;

      camera.position.x = smoothX * 0.22;
      camera.position.y = smoothY * 0.16;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

      rafId = requestAnimationFrame(animate);

      cleanupFn = () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("mousemove", onPointerMove);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        geo.dispose();
        wireMat.dispose();
        pGeo.dispose();
        pMat.dispose();
        renderer.dispose();
      };
    });

    return () => {
      disposed = true;
      cleanupFn?.();
    };
  });
</script>

<canvas
  bind:this={canvasEl}
  class="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-90"
  aria-hidden="true"
></canvas>
