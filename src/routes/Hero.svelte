<script lang="ts">
  import { onMount } from "svelte";
  import { base } from "$app/paths";
  import headShot from "$lib/images/head-shot.webp";
  import { magnetic } from "$lib/actions/motion";

  const titles = [
    "Software Engineer",
    "Mobile Developer",
    "Fullstack Architect",
  ];
  let currentTitle = $state(titles[0]);
  let titleIndex = 0;
  let charIndex = titles[0].length;
  let isDeleting = true;

  // 3D tilt state for portrait frame
  let tiltX = $state(0);
  let tiltY = $state(0);

  function handlePortraitMove(e: MouseEvent) {
    const target = e.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX = -y * 12;
    tiltY = x * 12;
  }

  function resetPortraitTilt() {
    tiltX = 0;
    tiltY = 0;
  }

  onMount(() => {
    let timeout: ReturnType<typeof setTimeout>;
    function type() {
      const fullTitle = titles[titleIndex];

      if (isDeleting) {
        currentTitle = fullTitle.substring(0, charIndex - 1);
        charIndex--;
      } else {
        currentTitle = fullTitle.substring(0, charIndex + 1);
        charIndex++;
      }

      let speed = isDeleting ? 38 : 85;
      if (!isDeleting && currentTitle === fullTitle) {
        speed = 2400;
        isDeleting = true;
      } else if (isDeleting && currentTitle === "") {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        speed = 350;
      }

      timeout = setTimeout(type, speed);
    }

    timeout = setTimeout(type, 1800);
    return () => clearTimeout(timeout);
  });
</script>

<section
  id="home"
  class="relative flex min-h-[88vh] flex-col justify-center pt-28 pb-16 md:pt-36"
>
  <div
    class="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12 lg:gap-10"
  >
    <!-- Left / Editorial Headline Column -->
    <div class="flex flex-col lg:col-span-8">
      <div
        class="mb-6 flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-slate-400 uppercase"
      >
        <span class="h-px w-8 bg-[#3b82f6]"></span>
        <span>Portfolio</span>
      </div>

      <h1
        class="font-sans text-[3.6rem] leading-[0.92] font-bold tracking-tight text-[#f4f2ed] sm:text-[5.2rem] md:text-[6.8rem] lg:text-[7.5rem]"
      >
        Joshua
        <br />
        <span class="font-sans font-bold tracking-tight text-[#f4f2ed]">
          Onu<span class="text-[#3b82f6]">.</span>
        </span>
      </h1>

      <div class="mt-7 flex items-center gap-4">
        <span
          class="font-mono text-xs tracking-[0.18em] text-[#3b82f6] uppercase"
        >
          [Role]
        </span>
        <p
          class="flex items-center text-xl font-medium text-slate-200 md:text-2xl lg:text-3xl"
        >
          <span>{currentTitle}</span>
          <span
            class="ml-1 inline-block h-6 w-[2px] animate-pulse bg-[#3b82f6] md:h-7"
          ></span>
        </p>
      </div>

      <p
        class="mt-6 max-w-xl text-base leading-relaxed text-slate-400 md:text-lg"
      >
        Software engineer specializing in fullstack development, mobile
        applications, and resilient financial systems built for speed and
        bank-grade security.
      </p>

      <div class="mt-10 flex flex-wrap items-center gap-4">
        <a
          href="#projects"
          use:magnetic={{ strength: 0.22 }}
          data-cursor="EXPLORE"
          class="group inline-flex items-center gap-3 rounded-full bg-[#f4f2ed] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#07080b] transition-colors duration-300 hover:bg-[#3b82f6] hover:text-white"
        >
          <span>Selected Work</span>
          <i
            class="fa-solid fa-arrow-down-right -rotate-45 transition-transform duration-300 group-hover:rotate-0"
          ></i>
        </a>

        <a
          href="{base}/Joshua Menayo Onu - Resume.pdf"
          download
          use:magnetic={{ strength: 0.22 }}
          class="group inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#f4f2ed] backdrop-blur-md transition-all duration-300 hover:border-[#3b82f6] hover:text-[#3b82f6]"
        >
          <span>Download Resume</span>
          <i
            class="fa-solid fa-download text-xs transition-transform duration-300 group-hover:translate-y-0.5"
          ></i>
        </a>
      </div>
    </div>

    <!-- Right / Interactive 3D-Tilt Editorial Portrait -->
    <div class="flex justify-start lg:col-span-4 lg:justify-end">
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div
        onmousemove={handlePortraitMove}
        onmouseleave={resetPortraitTilt}
        data-cursor="3D"
        class="group relative w-full max-w-[320px] rounded-2xl border border-white/10 bg-[#0d1017]/80 p-3 backdrop-blur-xl transition-transform duration-200 ease-out"
        style="transform: perspective(900px) rotateX({tiltX}deg) rotateY({tiltY}deg);"
      >
        <div class="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
          <img
            src={headShot}
            alt="Joshua Onu"
            fetchpriority="high"
            decoding="async"
            class="h-full w-full object-cover grayscale-[15%] transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
          />
          <div
            class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080b]/80 via-transparent to-transparent"
          ></div>
        </div>

        <div
          class="mt-3 flex items-center justify-between px-1 font-mono text-[11px] text-slate-400"
        >
          <span>JOSHUA M. ONU</span>
          <span class="text-[#3b82f6]">4+ YRS EXP</span>
        </div>
      </div>
    </div>
  </div>
</section>
