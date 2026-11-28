<script lang="ts">
  import { fade, scale } from "svelte/transition";
  import img2 from "$lib/images/project.webp";
  import img1 from "$lib/images/wahya.webp";
  import img3 from "$lib/images/my-savings.webp";
  import img4 from "$lib/images/kinsy.webp";
  import { reveal } from "$lib/actions/motion";

  interface Project {
    id: number;
    code: string;
    title: string;
    category: string;
    filter: "Fintech" | "Web" | "IoT & ML";
    frame: "mobile" | "web" | "diagram";
    stageBg: string;
    year: string;
    image: string;
    description: string;
    architecture: string;
    techStack: string[];
  }

  const projects: Project[] = [
    {
      id: 1,
      code: "01",
      title: "WahyaPay",
      category: "Fintech Platform",
      filter: "Fintech",
      frame: "mobile",
      stageBg: "from-[#1e1538] via-[#131126] to-[#0a0c14]",
      year: "2025",
      image: img1,
      description:
        "A comprehensive fintech platform designed to streamline peer-to-peer transactions, providing bank-grade security and sub-second payment finality across integrated banking endpoints.",
      architecture:
        "Event-driven ledger pipeline with idempotent transaction webhooks, Redis-backed rate limiting, and encrypted mobile-to-API session handshakes.",
      techStack: ["Node.js", "React Native", "PostgreSQL", "Redis"],
    },
    {
      id: 2,
      code: "02",
      title: "MySavings",
      category: "Financial Savings",
      filter: "Fintech",
      frame: "mobile",
      stageBg: "from-[#111c3a] via-[#0e1529] to-[#090c14]",
      year: "2025",
      image: img3,
      description:
        "A collaborative financial savings application empowering local cooperatives to pool funds safely, track individual contribution metrics, and automate rotational payouts.",
      architecture:
        "ACID-compliant rotational payout scheduler built on Spring Boot and MySQL with role-based cooperative governance and audit trails.",
      techStack: ["Spring Boot", "Java", "MySQL", "TailwindCSS"],
    },
    {
      id: 3,
      code: "03",
      title: "Kinsy\u2019s Fries & Grills",
      category: "Restaurant Website",
      filter: "Web",
      frame: "web",
      stageBg: "from-[#261614] via-[#171012] to-[#0b0c10]",
      year: "2026",
      image: img4,
      description:
        "A vibrant and modern restaurant website for Kinsy\u2019s Fries & Grills, Abuja\u2019s favorite spot for mouth-watering grills and shawarma. Designed to showcase bold flavors and offer a seamless menu exploration experience.",
      architecture:
        "SSR-optimized Next.js storefront with interactive menu filtering, responsive asset delivery, and streamlined order routing.",
      techStack: ["Next.js", "TailwindCSS", "Node.js"],
    },
    {
      id: 4,
      code: "04",
      title: "Fire Outbreak Classification",
      category: "IoT & Machine Learning",
      filter: "IoT & ML",
      frame: "diagram",
      stageBg: "from-[#122229] via-[#0d161d] to-[#090c12]",
      year: "2024",
      image: img2,
      description:
        "An advanced machine learning system deployed on IoT edge devices tailored to detect, classify, and instantly alert stakeholders about potential fire hazards in structured environments.",
      architecture:
        "Lightweight TensorFlow inference model paired with C# edge telemetry ingestion and real-time multi-channel hazard dispatch.",
      techStack: ["Python", "TensorFlow", "C#", "IoT"],
    },
  ];

  const filters = ["All", "Fintech", "Web", "IoT & ML"] as const;
  let activeFilter = $state<(typeof filters)[number]>("All");
  let selectedProject = $state<Project | null>(null);

  let filteredProjects = $derived(
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.filter === activeFilter),
  );

  function openModal(project: Project) {
    selectedProject = project;
    if (typeof document !== "undefined") {
      document.body.style.overflow = "hidden";
    }
  }

  function closeModal() {
    selectedProject = null;
    if (typeof document !== "undefined") {
      document.body.style.overflow = "";
    }
  }

  function stepModal(dir: 1 | -1) {
    if (!selectedProject) return;
    const idx = projects.findIndex((p) => p.id === selectedProject!.id);
    const next = (idx + dir + projects.length) % projects.length;
    selectedProject = projects[next];
  }

  function handleKeydown(e: KeyboardEvent) {
    if (!selectedProject) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowRight") stepModal(1);
    if (e.key === "ArrowLeft") stepModal(-1);
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<section id="projects" class="relative py-24 md:py-36">
  <div class="mx-auto max-w-7xl px-6 md:px-12">
    <!-- Section Header -->
    <div
      use:reveal
      class="mb-14 flex flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-end"
    >
      <div>
        <div
          class="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-[#3b82f6] uppercase"
        >
          <span>02</span>
          <span class="h-px w-6 bg-[#3b82f6]"></span>
          <span>Selected Work</span>
        </div>
        <h2
          class="font-sans text-4xl font-bold tracking-tight text-[#f4f2ed] md:text-6xl"
        >
          Featured <span class="text-[#3b82f6]">Case Studies</span>
        </h2>
      </div>

      <!-- Filter Pills -->
      <div class="flex flex-wrap gap-2">
        {#each filters as f}
          <button
            type="button"
            onclick={() => (activeFilter = f)}
            class="rounded-full border px-4 py-2 font-mono text-xs tracking-wider uppercase transition-all duration-300 {activeFilter ===
            f
              ? 'border-[#3b82f6] bg-[#3b82f6] text-white'
              : 'border-white/15 bg-white/[0.02] text-slate-400 hover:border-white/30 hover:text-white'}"
          >
            {f}
          </button>
        {/each}
      </div>
    </div>

    <!-- Asymmetric Editorial Grid -->
    <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
      {#each filteredProjects as project, i (project.id)}
        <article
          use:reveal={{ delay: i * 80 }}
          class={i % 2 === 1 ? "md:mt-16" : ""}
        >
          <button
            type="button"
            onclick={() => openModal(project)}
            class="group block w-full text-left transition-transform duration-300 ease-out hover:-translate-y-1.5 will-change-transform"
          >
            <div
              class="relative flex aspect-[16/11] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br {project.stageBg} p-6 pt-14 md:p-8 md:pt-16"
            >
              {#if project.frame === "mobile"}
                <!-- Crisp mobile device showcase with explicit aspect ratio so it never collapses -->
                <div
                  class="relative aspect-[9/19] h-full max-h-[290px] overflow-hidden rounded-[22px] border-2 border-white/15 bg-[#07080b] p-1 shadow-2xl transition-transform duration-500 ease-out group-hover:scale-[1.03] will-change-transform"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    decoding="async"
                    class="h-full w-full rounded-[16px] object-contain"
                  />
                </div>
              {:else if project.frame === "web"}
                <!-- Minimal browser frame for landscape web UI -->
                <div
                  class="flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/15 bg-[#12141c] shadow-2xl transition-transform duration-500 ease-out group-hover:scale-[1.02] will-change-transform"
                >
                  <div
                    class="flex items-center gap-1.5 border-b border-white/10 bg-[#181b24] px-3 py-2"
                  >
                    <span class="h-2 w-2 rounded-full bg-rose-400/70"></span>
                    <span class="h-2 w-2 rounded-full bg-amber-400/70"></span>
                    <span class="h-2 w-2 rounded-full bg-emerald-400/70"></span>
                    <span class="ml-2 font-mono text-[9px] text-slate-500"
                      >kinsysgrills.com</span
                    >
                  </div>
                  <div class="flex-1 overflow-hidden bg-[#faf6f0]">
                    <img
                      src={project.image}
                      alt={project.title}
                      decoding="async"
                      class="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              {:else}
                <!-- Clean matted frame for ML / technical diagrams -->
                <div
                  class="flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[#f8fafc] p-3 shadow-2xl transition-transform duration-500 ease-out group-hover:scale-[1.02] will-change-transform"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    decoding="async"
                    class="h-full w-full object-contain"
                  />
                </div>
              {/if}

              <!-- Top Badges -->
              <div
                class="absolute top-4 left-4 right-4 flex items-center justify-between"
              >
                <span
                  class="rounded-full border border-white/15 bg-[#07080b]/85 px-3 py-1 font-mono text-[11px] tracking-widest text-slate-200"
                >
                  {project.code} &middot; {project.year}
                </span>
                <span
                  class="rounded-full border border-[#3b82f6]/40 bg-[#0d1629]/90 px-3 py-1 font-mono text-[11px] tracking-wider text-blue-300 uppercase"
                >
                  {project.category}
                </span>
              </div>
            </div>

            <div class="mt-5 flex items-start justify-between gap-4 px-1">
              <div>
                <h3
                  class="font-sans text-2xl font-bold tracking-tight text-[#f4f2ed] transition-colors duration-300 group-hover:text-[#3b82f6] md:text-3xl"
                >
                  {project.title}
                </h3>
                <p
                  class="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400"
                >
                  {project.description}
                </p>
              </div>
              <span
                class="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-all duration-300 group-hover:border-[#3b82f6] group-hover:bg-[#3b82f6] group-hover:text-white"
              >
                <i
                  class="fa-solid fa-arrow-right -rotate-45 text-xs transition-transform duration-300 group-hover:rotate-0"
                ></i>
              </span>
            </div>

            <div class="mt-4 flex flex-wrap gap-2 px-1">
              {#each project.techStack as tech}
                <span
                  class="font-mono text-[11px] tracking-wide text-slate-500"
                >
                  #{tech}
                </span>
              {/each}
            </div>
          </button>
        </article>
      {/each}
    </div>
  </div>
</section>

<!-- Editorial Case Study Modal -->
{#if selectedProject}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div
    transition:fade={{ duration: 200 }}
    onclick={closeModal}
    class="fixed inset-0 z-[100] flex items-center justify-center bg-[#07080b]/85 p-4 backdrop-blur-xl md:p-8"
  >
    <div
      transition:scale={{ start: 0.96, duration: 240 }}
      onclick={(e) => e.stopPropagation()}
      class="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-y-auto rounded-3xl border border-white/15 bg-[#0d1017] shadow-2xl"
    >
      <div
        class="relative flex h-[320px] w-full shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br {selectedProject.stageBg} p-6 md:h-[420px] md:p-8"
      >
        <img
          src={selectedProject.image}
          alt={selectedProject.title}
          class="max-h-full max-w-full rounded-xl object-contain shadow-2xl {selectedProject.frame ===
          'diagram'
            ? 'bg-[#f8fafc] p-3'
            : ''}"
        />

        <button
          type="button"
          onclick={closeModal}
          aria-label="Close case study"
          class="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#07080b]/80 text-white transition-colors hover:border-[#3b82f6] hover:bg-[#3b82f6]"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="flex flex-col gap-6 p-6 md:p-10">
        <div
          class="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5"
        >
          <div>
            <span
              class="font-mono text-xs tracking-[0.2em] text-[#3b82f6] uppercase"
            >
              Case Study {selectedProject.code} &mdash; {selectedProject.category}
            </span>
            <h3
              class="mt-2 font-sans text-3xl font-bold text-[#f4f2ed] md:text-5xl"
            >
              {selectedProject.title}
            </h3>
          </div>
          <span class="font-mono text-sm text-slate-400 tabular-nums">
            {selectedProject.year}
          </span>
        </div>

        <div class="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h4
              class="font-mono text-xs tracking-[0.18em] text-slate-500 uppercase"
            >
              Overview
            </h4>
            <p class="mt-2.5 text-base leading-relaxed text-slate-300">
              {selectedProject.description}
            </p>
          </div>
          <div>
            <h4
              class="font-mono text-xs tracking-[0.18em] text-slate-500 uppercase"
            >
              System Architecture
            </h4>
            <p class="mt-2.5 text-base leading-relaxed text-slate-300">
              {selectedProject.architecture}
            </p>
          </div>
        </div>

        <div
          class="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6"
        >
          <div class="flex flex-wrap gap-2">
            {#each selectedProject.techStack as tech}
              <span
                class="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-slate-200"
              >
                {tech}
              </span>
            {/each}
          </div>

          <div class="flex items-center gap-2">
            <button
              type="button"
              onclick={() => stepModal(-1)}
              class="rounded-full border border-white/15 px-4 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-[#3b82f6] hover:text-white"
            >
              &larr; Prev
            </button>
            <button
              type="button"
              onclick={() => stepModal(1)}
              class="rounded-full border border-white/15 px-4 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-[#3b82f6] hover:text-white"
            >
              Next &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
{/if}
