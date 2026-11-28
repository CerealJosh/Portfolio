<script lang="ts">
  import { onMount } from "svelte";

  let cursorX = $state(-100);
  let cursorY = $state(-100);
  let ringX = $state(-100);
  let ringY = $state(-100);
  let isHovering = $state(false);
  let isPressed = $state(false);
  let cursorLabel = $state("");
  let isVisible = $state(false);

  onMount(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    document.body.classList.add("custom-cursor-active");

    let targetX = -100;
    let targetY = -100;
    let currentRingX = -100;
    let currentRingY = -100;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      cursorX = targetX;
      cursorY = targetY;
      if (!isVisible) isVisible = true;

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, input, textarea, [data-cursor]");
      if (interactive) {
        isHovering = true;
        cursorLabel = interactive.getAttribute("data-cursor") || "";
      } else {
        isHovering = false;
        cursorLabel = "";
      }
    };

    const onMouseDown = () => {
      isPressed = true;
    };
    const onMouseUp = () => {
      isPressed = false;
    };
    const onMouseLeave = () => {
      isVisible = false;
    };

    const tick = () => {
      currentRingX += (targetX - currentRingX) * 0.16;
      currentRingY += (targetY - currentRingY) * 0.16;
      ringX = currentRingX;
      ringY = currentRingY;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  });
</script>

{#if isVisible}
  <!-- Precision inner dot -->
  <div
    class="pointer-events-none fixed top-0 left-0 z-[9999] hidden md:block -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f4f2ed] mix-blend-difference transition-transform duration-150 will-change-transform"
    style="
      transform: translate3d({cursorX}px, {cursorY}px, 0) translate(-50%, -50%) scale({isPressed ? 0.6 : isHovering ? 0.4 : 1});
      width: 8px;
      height: 8px;
    "
  ></div>

  <!-- Spring-lagged editorial ring / pill -->
  <div
    class="pointer-events-none fixed top-0 left-0 z-[9998] hidden md:flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-300 ease-out will-change-transform"
    style="
      transform: translate3d({ringX}px, {ringY}px, 0) translate(-50%, -50%) scale({isPressed ? 0.88 : 1});
      width: {cursorLabel ? '76px' : isHovering ? '54px' : '34px'};
      height: {cursorLabel ? '76px' : isHovering ? '54px' : '34px'};
      background-color: {cursorLabel ? 'rgba(59, 130, 246, 0.92)' : isHovering ? 'rgba(244, 242, 237, 0.08)' : 'transparent'};
      border-color: {cursorLabel ? 'rgba(59, 130, 246, 1)' : isHovering ? 'rgba(244, 242, 237, 0.55)' : 'rgba(244, 242, 237, 0.28)'};
    "
  >
    {#if cursorLabel}
      <span class="font-mono text-[10px] font-medium tracking-[0.18em] text-white uppercase">
        {cursorLabel}
      </span>
    {/if}
  </div>
{/if}
