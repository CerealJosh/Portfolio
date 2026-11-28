<script lang="ts">
  import { base } from "$app/paths";
</script>

<footer class="border-t border-white/10 bg-[#07080b]/90 backdrop-blur-xl">
  <div class="mx-auto flex max-w-7xl flex-col justify-between gap-12 px-6 py-16 md:flex-row md:px-12">
    <div class="flex flex-col justify-between gap-6">
      <div>
        <span class="font-sans text-2xl font-bold tracking-tight text-[#f4f2ed]">
          JO<span class="text-[#3b82f6]">.</span>
        </span>
        <p class="mt-2 max-w-xs text-sm text-slate-400">
          Software Engineer &mdash; Fullstack Architecture, Mobile Systems &amp;
          Fintech Infrastructure.
        </p>
      </div>
      <span class="font-mono text-xs text-slate-600">
        &copy; 2026 Joshua Menayo Onu
      </span>
    </div>

    <div class="grid grid-cols-2 gap-12 sm:grid-cols-3">
      <div class="flex flex-col gap-3">
        <span class="font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">
          Navigate
        </span>
        <a href="#home" class="text-sm text-slate-300 transition-colors hover:text-[#3b82f6]">Intro</a>
        <a href="#projects" class="text-sm text-slate-300 transition-colors hover:text-[#3b82f6]">Work</a>
        <a href="#expertise" class="text-sm text-slate-300 transition-colors hover:text-[#3b82f6]">Craft</a>
        <a href="#experience" class="text-sm text-slate-300 transition-colors hover:text-[#3b82f6]">Track</a>
        <a href="#contact" class="text-sm text-slate-300 transition-colors hover:text-[#3b82f6]">Contact</a>
      </div>

      <div class="flex flex-col gap-3">
        <span class="font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">
          Connect
        </span>
        <a
          href="https://www.linkedin.com/in/joshua-o-87490b280"
          target="_blank"
          rel="noreferrer"
          class="text-sm text-slate-300 transition-colors hover:text-[#3b82f6]"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/cerealJosh"
          target="_blank"
          rel="noreferrer"
          class="text-sm text-slate-300 transition-colors hover:text-[#3b82f6]"
        >
          GitHub
        </a>
        <a
          href="mailto:onujoshua@outlook.com"
          class="text-sm text-slate-300 transition-colors hover:text-[#3b82f6]"
        >
          Email
        </a>
      </div>

      <div class="flex flex-col gap-3">
        <span class="font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">
          Dossier
        </span>
        <a
          href="{base}/Joshua Menayo Onu - Resume.pdf"
          download
          class="w-fit border-b border-[#3b82f6] pb-0.5 text-sm font-medium text-[#3b82f6] transition-colors hover:border-white hover:text-white"
        >
          Download Resume &darr;
        </a>
      </div>
    </div>
  </div>
</footer>
