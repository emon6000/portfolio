import { useLayoutEffect, useRef } from "react";

// Reserve each animation's largest frame so changing labels and diagrams never
// move it into a neighboring card or line of text.
const widths = [184, 166, 178, 136, 150, 167, 148, 156, 170, 142, 138, 192];
const heights = [48, 64, 48, 72, 48, 48, 72, 100, 58, 100, 100, 100];
// Distribute the trees above the fold; search and sort can take smaller gaps.
const heroAnchors = new Map([[7, [.52, .34]], [9, [.72, .86]], [10, [.22, .08]],
  [11, [.88, .1]], [0, [.5, .68]], [1, [.17, .93]]]);
const protectedContent = [
  "nav", "footer", ".hero-content", ".image-wrapper", ".carousel-wrapper",
  ".section-header", ".list-card", ".skill-card", ".cp-card", ".contact-form",
  ".compact-card", ".flip-card", ".project-header", ".project-info", ".loading",
  ".presentation-card", "main img", "main button", "main h1", "main h2", "main p",
].join(",");

function intersects(a, b) {
  return a.left < b.right + 12 && a.right > b.left - 12 &&
    a.top < b.bottom + 12 && a.bottom > b.top - 12;
}

export default function useBackgroundLayout() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const field = ref.current;
    const app = field.parentElement;
    const main = app.querySelector("main");
    let pending;
    function layout() {
      const bounds = field.getBoundingClientRect();
      const blocked = [];
      for (const node of app.querySelectorAll(protectedContent)) {
        const rect = node.getBoundingClientRect();
        if (rect.width && rect.height) blocked.push({
          left: rect.left - bounds.left, right: rect.right - bounds.left,
          top: rect.top - bounds.top, bottom: rect.bottom - bounds.top,
        });
      }
      const hero = main.querySelector(".hero-section")?.getBoundingClientRect();
      // Place the tallest diagrams first so short searches can fill smaller gaps.
      const indices = heights.map((_, i) => i).sort((a, b) =>
        Number(heroAnchors.has(b)) - Number(heroAnchors.has(a)) || heights[b] - heights[a]);
      indices.forEach(i => {
        const slot = field.children[i];
        const height = heights[i];
        const width = widths[i];
        const xLimit = bounds.width - width - 8;
        const anchor = hero && heroAnchors.get(i);
        const targetY = anchor
          ? hero.top - bounds.top + (hero.height - height) * anchor[1]
          : (bounds.height - height) * ((i + 0.5) / heights.length);
        const targetX = (bounds.width - width) * (anchor ? anchor[0] : [0.5, 0.22, 0.78][i % 3]);
        let best;
        let score = Infinity;
        // Search nearest rows first. A clear center gap is as usable as a gutter.
        for (let delta = 0; delta <= bounds.height + 16; delta += 12) {
          if (delta > score) break;
          for (const y of delta ? [targetY - delta, targetY + delta] : [targetY]) {
            if (y < 8 || y + height > bounds.height - 8) continue;
            for (let x = 8; x <= xLimit; x += 12) {
              const distance = delta + Math.abs(x - targetX) * 0.55;
              if (distance >= score) continue;
              const candidate = { left: x, top: y, right: x + width, bottom: y + height };
              if (blocked.some(rect => intersects(candidate, rect))) continue;
              best = candidate;
              score = distance;
            }
          }
        }
        slot.hidden = !best;
        if (best) {
          blocked.push(best);
          Object.assign(slot.style, { left: best.left + "px", top: best.top + "px",
            width: width + "px", height: height + "px" });
        }
      });
      // Keep each falling column continuous through gaps and clear of foreground content.
      for (const column of app.querySelector(".binary-rain").children) {
        const x = bounds.width * parseFloat(column.style.left) / 100;
        const gaps = blocked.filter(r => x < r.right + 5 && x + 12 > r.left - 5)
          .sort((a, b) => a.top - b.top);
        const stops = ["black 0px"];
        let bottom = -1;
        for (const gap of gaps) {
          if (gap.bottom + 5 <= bottom) continue;
          const top = Math.max(0, gap.top - 5);
          if (top > bottom) {
            if (bottom >= 0) stops.push(`transparent ${bottom}px`, `black ${bottom}px`);
            stops.push(`black ${top}px`, `transparent ${top}px`);
          }
          bottom = gap.bottom + 5;
        }
        if (bottom >= 0) stops.push(`transparent ${bottom}px`, `black ${bottom}px`);
        column.style.maskImage = `linear-gradient(to bottom, ${stops.join(", ")}, black 100%)`;
      }
    }
    function schedule() {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(layout);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(app);
    resize.observe(main);
    const changes = new MutationObserver(schedule);
    changes.observe(main, { subtree: true, childList: true, attributes: true, characterData: true });
    main.addEventListener("load", schedule, true);
    document.fonts.addEventListener("loadingdone", schedule);
    layout();
    return () => {
      resize.disconnect();
      changes.disconnect();
      main.removeEventListener("load", schedule, true);
      document.fonts.removeEventListener("loadingdone", schedule);
      cancelAnimationFrame(pending);
    };
  }, []);
  return ref;
}
