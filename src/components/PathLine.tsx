import { useEffect, useRef, type RefObject } from "react";

interface PathLineProps {
  containerRef: RefObject<HTMLDivElement | null>;
}

export default function PathLine({ containerRef }: PathLineProps) {
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const pathEl = pathRef.current;
    const containerEl = containerRef.current;
    if (!pathEl || !containerEl) {
      return;
    }

    const totalLength = pathEl.getTotalLength();
    pathEl.style.strokeDasharray = `${totalLength}`;

    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      pathEl.style.strokeDashoffset = "0";
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const rect = containerEl.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const scrollableSpan = Math.max(1, rect.height + viewportHeight * 0.35);
      const progressed = viewportHeight * 0.72 - rect.top;
      const ratio = Math.min(1, Math.max(0, progressed / scrollableSpan));

      pathEl.style.strokeDashoffset = `${totalLength * (1 - ratio)}`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [containerRef]);

  return (
    <div className="path-line" aria-hidden="true">
      <svg
        className="path-line__svg"
        viewBox="0 0 1200 1800"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="journeyPathGradient" x1="0" y1="0" x2="0" y2="1800" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0B4EA2" />
            <stop offset="55%" stopColor="#1B75BC" />
            <stop offset="100%" stopColor="#2EAF52" />
          </linearGradient>
        </defs>

        {/* Faint guide rail */}
        <path
          d="M 180 40 C 560 220, 960 220, 960 440 C 960 660, 240 720, 240 960 C 240 1200, 940 1260, 920 1500 C 900 1660, 560 1720, 480 1780"
          stroke="#DDE5F0"
          strokeWidth="3"
          strokeDasharray="10 12"
        />

        {/* Scroll-drawn active pathway */}
        <path
          ref={pathRef}
          d="M 180 40 C 560 220, 960 220, 960 440 C 960 660, 240 720, 240 960 C 240 1200, 940 1260, 920 1500 C 900 1660, 560 1720, 480 1780"
          stroke="url(#journeyPathGradient)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

