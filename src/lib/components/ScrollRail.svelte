<script lang="ts">
  import { onMount } from "svelte";

  const chapters = [
    { id: "home", code: "01", label: "Intro" },
    { id: "projects", code: "02", label: "Work" },
    { id: "expertise", code: "03", label: "Craft" },
    { id: "experience", code: "04", label: "Track" },
    { id: "contact", code: "05", label: "Contact" },
  ];

  let activeId = $state("home");
  let scrollPercent = $state(0);

  onMount(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollPercent = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;

      let current = "home";
      for (const ch of chapters) {
        const el = document.getElementById(ch.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            current = ch.id;
          }
        }
      }
      activeId = current;
    };

    window.addEventListener("scroll", update, { passive: true });
    update();

    return () => window.removeEventListener("scroll", update);
  });
</script>

<aside
  aria-label="Section index"
  class="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:flex flex-col items-end gap-4"
>
  <span class="font-mono text-[10px] tracking-[0.2em] text-slate-500 tabular-nums">
    {String(scrollPercent).padStart(2, "0")}%
  </span>

  <nav class="flex flex-col items-end gap-2.5 border-r border-white/10 pr-3">
    {#each chapters as ch}
      <a
        href="#{ch.id}"
        class="group flex items-center gap-2.5 text-right transition-all duration-300"
      >
        <span
          class="font-mono text-[10px] tracking-[0.18em] uppercase transition-all duration-300 {activeId ===
          ch.id
            ? 'text-[#f4f2ed] opacity-100 translate-x-0'
            : 'text-slate-500 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}"
        >
          {ch.label}
        </span>
        <span
          class="font-mono text-[11px] tabular-nums transition-colors duration-300 {activeId ===
          ch.id
            ? 'text-[#3b82f6] font-medium'
            : 'text-slate-600 group-hover:text-slate-300'}"
        >
          {ch.code}
        </span>
      </a>
    {/each}
  </nav>
</aside>
