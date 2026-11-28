<script lang="ts">
  import { onMount } from "svelte";
  import { base } from "$app/paths";
  import { fly, fade } from "svelte/transition";
  import { magnetic } from "$lib/actions/motion";

  let activeSection = $state("home");
  let isScrolled = $state(false);
  let mobileOpen = $state(false);

  const navItems = [
    { id: "home", label: "Intro" },
    { id: "projects", label: "Work" },
    { id: "expertise", label: "Craft" },
    { id: "experience", label: "Track" },
    { id: "contact", label: "Contact" },
  ];

  onMount(() => {
    const handleScroll = () => {
      isScrolled = window.scrollY > 36;
      let current = "home";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 240) {
          current = item.id;
        }
      }
      activeSection = current;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  });
</script>

<header
  class="fixed top-0 left-0 right-0 z-50 transition-all duration-500 {isScrolled
    ? 'bg-[#07080b]/80 backdrop-blur-xl border-b border-white/10 py-3.5'
    : 'bg-transparent py-6'}"
>
  <nav
    class="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12"
  >
    <!-- Monogram -->
    <a
      href="{base}/"
      use:magnetic={{ strength: 0.2 }}
      class="group flex items-baseline gap-1 font-sans text-2xl font-bold tracking-tight text-[#f4f2ed]"
    >
      <span>JO</span>
      <span
        class="text-[#3b82f6] transition-transform duration-300 group-hover:scale-125"
        >.</span
      >
    </a>

    <!-- Desktop Navigation -->
    <ul class="hidden md:flex items-center gap-8">
      {#each navItems as item, idx}
        <li>
          <a
            href="#{item.id}"
            use:magnetic={{ strength: 0.18 }}
            class="group relative flex items-center gap-1.5 py-1 text-sm font-medium tracking-wide transition-colors duration-300 {activeSection ===
            item.id
              ? 'text-[#f4f2ed]'
              : 'text-slate-400 hover:text-[#f4f2ed]'}"
          >
            <span>{item.label}</span>
            <span
              class="absolute bottom-0 left-0 h-px bg-[#3b82f6] transition-all duration-300 {activeSection ===
              item.id
                ? 'w-full'
                : 'w-0 group-hover:w-full'}"
            ></span>
          </a>
        </li>
      {/each}
    </ul>

    <!-- Mobile Menu Trigger -->
    <button
      type="button"
      onclick={() => (mobileOpen = !mobileOpen)}
      class="flex md:hidden items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-mono text-xs tracking-widest text-[#f4f2ed] uppercase"
      aria-label="Toggle navigation"
    >
      <span>{mobileOpen ? "Close" : "Menu"}</span>
    </button>
  </nav>
</header>

{#if mobileOpen}
  <div
    transition:fade={{ duration: 220 }}
    class="fixed inset-0 z-40 flex flex-col justify-between bg-[#07080b]/95 px-8 pt-28 pb-12 backdrop-blur-2xl md:hidden"
  >
    <ul class="flex flex-col gap-6">
      {#each navItems as item, idx}
        <li in:fly={{ y: 16, delay: idx * 50, duration: 300 }}>
          <a
            href="#{item.id}"
            onclick={() => (mobileOpen = false)}
            class="flex items-baseline gap-4 font-sans text-5xl font-bold text-[#f4f2ed] hover:text-[#3b82f6] transition-colors"
          >
            <span class="font-mono text-xs text-[#3b82f6]">0{idx + 1}</span>
            <span>{item.label}</span>
          </a>
        </li>
      {/each}
    </ul>

    <div
      class="flex flex-col gap-3 border-t border-white/10 pt-6 font-mono text-xs text-slate-400"
    >
      <a href="mailto:onujoshua@outlook.com" class="hover:text-white"
        >onujoshua@outlook.com</a
      >
      <a
        href="{base}/Joshua Menayo Onu - Resume.pdf"
        download
        class="text-[#3b82f6]"
      >
        Download Resume &darr;
      </a>
    </div>
  </div>
{/if}
