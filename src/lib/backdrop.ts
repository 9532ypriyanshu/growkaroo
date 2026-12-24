import { WebGLRenderer } from "three";

// Use a still of the corresponding scene on devices without WebGL 2.
export function createBackdrop(mount: HTMLDivElement, scene: "hero" | "tech") {
  const fallback = () => {
    mount.style.background = `url('/fallbacks/${scene}.webp') center / cover no-repeat`;
    return null;
  };
  const canvas = document.createElement("canvas");
  const options = { alpha: true, antialias: true, powerPreference: "high-performance" } as const;
  try {
    const context = canvas.getContext("webgl2", options);
    if (!context || !(context instanceof WebGL2RenderingContext)) return fallback();
    const renderer = new WebGLRenderer({ ...options, canvas, context });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    canvas.className = "block h-full w-full";
    mount.appendChild(canvas);
    return renderer;
  } catch {
    return fallback();
  }
}
