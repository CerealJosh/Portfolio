/**
 * IntersectionObserver action for staggered editorial scroll reveals.
 */
export function reveal(
  node: HTMLElement,
  options: { delay?: number; threshold?: number } = {}
) {
  const { delay = 0, threshold = 0.12 } = options;
  node.setAttribute("data-reveal", "hidden");
  if (delay > 0) {
    node.style.transitionDelay = `${delay}ms`;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          node.setAttribute("data-reveal", "visible");
          observer.unobserve(node);
        }
      }
    },
    { threshold }
  );

  observer.observe(node);

  return {
    destroy() {
      observer.disconnect();
    },
  };
}

/**
 * Magnetic hover action for buttons and editorial CTAs.
 */
export function magnetic(
  node: HTMLElement,
  options: { strength?: number } = {}
) {
  const strength = options.strength ?? 0.28;

  function handleMove(e: MouseEvent) {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = node.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    node.style.transform = `translate3d(${relX * strength}px, ${relY * strength}px, 0)`;
    node.style.transition = "transform 0.15s cubic-bezier(0.25, 1, 0.5, 1)";
  }

  function handleLeave() {
    node.style.transform = "translate3d(0px, 0px, 0)";
    node.style.transition = "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
  }

  node.addEventListener("mousemove", handleMove);
  node.addEventListener("mouseleave", handleLeave);

  return {
    destroy() {
      node.removeEventListener("mousemove", handleMove);
      node.removeEventListener("mouseleave", handleLeave);
    },
  };
}
