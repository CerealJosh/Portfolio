<script lang="ts">
  import Header from "./Header.svelte";
  import Footer from "./Footer.svelte";
  import CustomCursor from "$lib/components/CustomCursor.svelte";
  import WebGLCanvas from "$lib/components/WebGLCanvas.svelte";
  import ScrollRail from "$lib/components/ScrollRail.svelte";
  import "./app.css";
  import "@fortawesome/fontawesome-free/css/all.min.css";

  let { children } = $props();
</script>

<div class="relative min-h-screen overflow-x-clip bg-[#07080b] text-[#f4f2ed]">
  <WebGLCanvas />

  <!-- Subtle atmospheric radial wash -->
  <div
    class="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(circle_at_78%_22%,rgba(59,130,246,0.11),transparent_48%),radial-gradient(circle_at_15%_80%,rgba(249,115,22,0.06),transparent_42%)]"
    aria-hidden="true"
  ></div>

  <CustomCursor />
  <ScrollRail />
  <Header />

  <main class="relative z-10 flex w-full flex-col">
    {@render children()}
  </main>

  <div class="relative z-10">
    <Footer />
  </div>
</div>
