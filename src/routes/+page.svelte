<script lang="ts">
  import { onMount } from "svelte";
  import Hero from "./Hero.svelte";
  import Projects from "./Projects.svelte";
  import Expertise from "./Expertise.svelte";
  import Experience from "./Experience.svelte";
  import Contact from "./Contact.svelte";

  let isCurtainOpening = $state(false);
  let showLoader = $state(true);

  onMount(() => {
    // Wait a brief beat for first paint, then part the curtain smoothly
    const openTimer = setTimeout(() => {
      isCurtainOpening = true;
    }, 520);

    const removeTimer = setTimeout(() => {
      showLoader = false;
    }, 1150);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(removeTimer);
    };
  });
</script>

<svelte:head>
  <title>Joshua Onu &mdash; Software Engineer</title>
  <meta
    name="description"
    content="Portfolio of Joshua Onu &mdash; Software Engineer specializing in fullstack systems, mobile engineering, and secure financial architecture."
  />
</svelte:head>

{#if showLoader}
  <div
    class="pointer-events-none fixed inset-0 z-[100] flex flex-col"
    aria-hidden="true"
  >
    <!-- Top Curtain -->
    <div
      class="flex-1 bg-[#07080b] transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] will-change-transform {isCurtainOpening
        ? '-translate-y-full'
        : 'translate-y-0'}"
    ></div>

    <!-- Bottom Curtain -->
    <div
      class="flex-1 bg-[#07080b] transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] will-change-transform {isCurtainOpening
        ? 'translate-y-full'
        : 'translate-y-0'}"
    ></div>

    <!-- Center Orbital Monogram -->
    <div
      class="absolute inset-0 flex items-center justify-center transition-all duration-400 ease-out {isCurtainOpening
        ? 'scale-90 opacity-0'
        : 'scale-100 opacity-100'}"
    >
      <div class="relative flex h-28 w-28 items-center justify-center">
        <!-- Spinning cobalt arc -->
        <svg class="absolute inset-0 h-full w-full -rotate-90 animate-spin-slow" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            stroke-width="1.5"
          />
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="#3b82f6"
            stroke-width="2"
            stroke-linecap="round"
            stroke-dasharray="90 200"
          />
        </svg>

        <span class="font-sans text-3xl font-bold tracking-tight text-[#f4f2ed]">
          JO<span class="text-[#3b82f6]">.</span>
        </span>
      </div>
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

<style>
  @keyframes spin-slow {
    from {
      transform: rotate(-90deg);
    }
    to {
      transform: rotate(270deg);
    }
  }
  .animate-spin-slow {
    animation: spin-slow 1.1s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  }
</style>
