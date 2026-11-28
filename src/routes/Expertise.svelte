<script lang="ts">
  import { slide } from "svelte/transition";
  import { reveal } from "$lib/actions/motion";

  const disciplines = [
    {
      code: "01",
      title: "Backend Architecture",
      icon: "fa-server",
      summary:
        "Designing fault-tolerant services, event-driven payment pipelines, and low-latency APIs built to sustain high-throughput financial workloads.",
      stack: ["Node.js", "Spring Boot", "Java", "C#", "Python"],
    },
    {
      code: "02",
      title: "Mobile Applications",
      icon: "fa-mobile-screen",
      summary:
        "Crafting fluid cross-platform mobile experiences with offline resilience, biometric security, and responsive native-feel micro-interactions.",
      stack: ["React Native", "TypeScript", "REST & WebSockets"],
    },
    {
      code: "03",
      title: "Database Management",
      icon: "fa-database",
      summary:
        "Modeling ACID-compliant schemas, indexing high-volume transaction ledgers, and pairing relational stores with Redis caching layers.",
      stack: ["PostgreSQL", "MySQL", "Redis", "SQL Optimization"],
    },
    {
      code: "04",
      title: "Secure APIs & Auth",
      icon: "fa-shield-halved",
      summary:
        "Implementing zero-trust endpoints, idempotent payment webhooks, JWT/OAuth2 flows, and encrypted payload verification.",
      stack: ["OAuth2 / JWT", "Idempotency", "Rate Limiting", "RBAC"],
    },
  ];

  let openIndex = $state<number>(0);

  function toggle(idx: number) {
    openIndex = openIndex === idx ? -1 : idx;
  }
</script>

<section id="expertise" class="relative py-24 md:py-36">
  <div class="mx-auto max-w-7xl px-6 md:px-12">
    <div use:reveal class="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <div
          class="flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-[#3b82f6] uppercase"
        >
          <span>03</span>
          <span class="h-px w-6 bg-[#3b82f6]"></span>
          <span>Core Craft</span>
        </div>
        <h2
          class="mt-3 font-sans text-4xl font-bold tracking-tight text-[#f4f2ed] md:text-5xl"
        >
          Technical <span class="text-[#3b82f6]">Expertise</span>
        </h2>
      </div>
      <p
        class="self-end text-base leading-relaxed text-slate-400 lg:col-span-6 lg:col-start-7"
      >
        Every system is engineered from first principles &mdash; balancing
        cryptographic safety, clean domain boundaries, and expressive frontend
        polish. Click any discipline to inspect the stack.
      </p>
    </div>

    <div class="border-t border-white/15">
      {#each disciplines as item, idx}
        {@const isOpen = openIndex === idx}
        <div use:reveal={{ delay: idx * 60 }} class="border-b border-white/15">
          <button
            type="button"
            onclick={() => toggle(idx)}
            class="group flex w-full items-center justify-between py-7 text-left transition-colors duration-300 md:py-9"
          >
            <div class="flex items-baseline gap-5 md:gap-10">
              <span class="font-mono text-xs tabular-nums text-[#3b82f6]">
                {item.code}
              </span>
              <span
                class="font-sans text-2xl font-semibold tracking-tight transition-colors duration-300 md:text-4xl {isOpen
                  ? 'text-[#3b82f6]'
                  : 'text-[#f4f2ed] group-hover:text-[#3b82f6]'}"
              >
                {item.title}
              </span>
            </div>

            <div class="flex items-center gap-5">
              <i
                class="fa-solid {item.icon} hidden text-xl text-slate-500 transition-colors duration-300 group-hover:text-[#3b82f6] sm:inline-block"
              ></i>
              <span
                class="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 font-mono text-sm text-slate-300 transition-transform duration-300 {isOpen
                  ? 'rotate-45 border-[#3b82f6] text-[#3b82f6]'
                  : ''}"
              >
                +
              </span>
            </div>
          </button>

          {#if isOpen}
            <div
              transition:slide={{ duration: 280 }}
              class="pb-8 pl-9 md:pl-16"
            >
              <div class="grid grid-cols-1 gap-6 md:grid-cols-12">
                <p
                  class="text-base leading-relaxed text-slate-300 md:col-span-7"
                >
                  {item.summary}
                </p>
                <div
                  class="flex flex-wrap items-start gap-2 md:col-span-5 md:justify-end"
                >
                  {#each item.stack as tag}
                    <span
                      class="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-slate-200"
                    >
                      {tag}
                    </span>
                  {/each}
                </div>
              </div>
            </div>
          {/if}
        </div>
      {/each}
    </div>
  </div>
</section>
