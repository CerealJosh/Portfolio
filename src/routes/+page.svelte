<script lang="ts">
  import { onMount } from "svelte";
  import { fade, fly } from "svelte/transition";
  import Hero from "./Hero.svelte";
  import Projects from "./Projects.svelte";
  import Expertise from "./Expertise.svelte";
  import Experience from "./Experience.svelte";
  import Contact from "./Contact.svelte";

  let isLoading = $state(true);
  let progress = $state(0);

  onMount(() => {
    const start = performance.now();
    const duration = 1100;
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - ratio, 3);
      progress = Math.round(eased * 100);

      if (ratio < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          isLoading = false;
        }, 180);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  });
</script>

<svelte:head>
  <title>Joshua Onu &mdash; Software Engineer</title>
  <meta
    name="description"
    content="Portfolio of Joshua Onu &mdash; Software Engineer specializing in fullstack systems, mobile engineering, and secure financial architecture."
  />
</svelte:head>

{#if isLoading}
  <div
    out:fade={{ duration: 550 }}
    class="fixed inset-0 z-[100] flex flex-col justify-between bg-[#07080b] px-6 py-8 md:px-14 md:py-12"
  >
    <div class="flex items-center justify-between font-mono text-xs tracking-[0.22em] text-slate-400 uppercase">
      <span>Joshua Onu &mdash; Portfolio</span>
      <span>Ed. 2026</span>
    </div>

    <div class="flex flex-col gap-4">
      <div class="overflow-hidden">
        <p
          in:fly={{ y: 24, duration: 500 }}
          class="font-sans text-4xl font-bold tracking-tight text-[#f4f2ed] md:text-6xl"
        >
          Engineering precision,
          <span class="text-[#3b82f6]">crafted</span> for scale.
        </p>
      </div>
      <div class="h-px w-full bg-white/10 overflow-hidden">
        <div
          class="h-full bg-[#3b82f6] transition-all duration-75"
          style="width: {progress}%"
        ></div>
      </div>
    </div>

    <div class="flex items-end justify-between">
      <span class="font-mono text-xs tracking-[0.2em] text-slate-500 uppercase">
        Loading WebGL &amp; Assets
      </span>
      <span class="font-mono text-4xl font-light tabular-nums text-[#f4f2ed] md:text-6xl">
        {String(progress).padStart(2, "0")}%
      </span>
    </div>
  </div>
{/if}

<div class="flex flex-col">
  <Hero />
  <Projects />
  <Expertise />
  <Experience />
  <Contact />
</div>
