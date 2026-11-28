<script lang="ts">
  import { reveal } from "$lib/actions/motion";

  const milestones = [
    {
      period: "2024 &ndash; Present",
      title: "Fintech &amp; Fullstack Engineering",
      detail:
        "Architecting sub-second payment APIs, cooperative savings engines, and cross-platform mobile apps.",
    },
    {
      period: "2024",
      title: "B.Eng Computer Engineering",
      detail:
        "Federal University of Technology, Minna &mdash; Class of &rsquo;24. Applied ML &amp; IoT edge research.",
    },
    {
      period: "Core Stack",
      title: "Polyglot Systems",
      detail:
        "C#, Java, JavaScript / TypeScript, Python, SQL, PostgreSQL &amp; Redis.",
    },
  ];
</script>

<section id="experience" class="relative py-24 md:py-36">
  <div class="mx-auto max-w-7xl px-6 md:px-12">
    <div
      use:reveal
      class="grid grid-cols-1 gap-12 rounded-3xl border border-white/10 bg-[#0d1017]/70 p-8 backdrop-blur-xl md:p-14 lg:grid-cols-12"
    >
      <!-- Left: Giant Editorial Metric -->
      <div class="flex flex-col justify-between lg:col-span-5">
        <div>
          <div
            class="flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-[#3b82f6] uppercase"
          >
            <span>04</span>
            <span class="h-px w-6 bg-[#3b82f6]"></span>
            <span>Experience</span>
          </div>

          <div class="mt-6 flex items-baseline gap-3">
            <span
              class="font-sans text-7xl font-bold tracking-tighter tabular-nums text-[#f4f2ed] md:text-9xl"
            >
              04<span class="text-[#3b82f6]">+</span>
            </span>
            <span
              class="font-sans text-3xl font-semibold text-slate-300 md:text-5xl"
            >
              Years
            </span>
          </div>
        </div>

        <div
          class="mt-8 border-t border-white/10 pt-6 font-mono text-xs tracking-[0.16em] text-slate-400 uppercase"
        >
          <span>B.Eng Computer Eng.</span>
        </div>
      </div>

      <!-- Right: Narrative & Interactive Milestone Cards -->
      <div class="flex flex-col justify-between gap-10 lg:col-span-7">
        <p
          class="text-xl leading-relaxed font-normal text-slate-200 md:text-2xl"
        >
          With robust experience in scalable backend architectures and mobile
          applications, I specialize in building resilient financial systems,
          secure transaction processing, and optimized APIs using C#, Java,
          JavaScript, Python, and SQL.
        </p>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {#each milestones as m}
            <div
              class="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#3b82f6]/50 hover:bg-white/[0.04]"
            >
              <span
                class="font-mono text-[11px] tracking-wider text-[#3b82f6] uppercase"
              >
                {@html m.period}
              </span>
              <h3 class="mt-2 font-sans text-base font-semibold text-[#f4f2ed]">
                {@html m.title}
              </h3>
              <p class="mt-2 text-xs leading-relaxed text-slate-400">
                {@html m.detail}
              </p>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
