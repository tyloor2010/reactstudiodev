import { useEffect, useRef } from "react";

/** Size of the hero landscape at which the skyline below was measured. */
const IMAGE_WIDTH = 2829;
const IMAGE_HEIGHT = 1200;
/** Where the grass meets the water, as a share of the image height. */
const WATERLINE = 0.69;
/** Top of the hills from left to right, as a share of the image height. */
const SKYLINE = [
  0.476, 0.468, 0.462, 0.456, 0.453, 0.447, 0.447, 0.45, 0.456, 0.465, 0.474, 0.482, 0.497, 0.515,
  0.526, 0.538, 0.541, 0.535, 0.532, 0.526, 0.526, 0.526, 0.529, 0.532, 0.538, 0.541, 0.532, 0.521,
  0.503, 0.491, 0.482, 0.465, 0.453, 0.444, 0.429, 0.415, 0.403, 0.391, 0.382, 0.379, 0.376, 0.374,
  0.374, 0.374, 0.374, 0.374, 0.379, 0.382, 0.385, 0.391, 0.4, 0.406, 0.409, 0.415, 0.421, 0.426,
  0.441, 0.456, 0.468, 0.479, 0.488, 0.497, 0.503, 0.503, 0.494, 0.482, 0.476, 0.474, 0.476, 0.479,
  0.485, 0.494, 0.506, 0.515, 0.524, 0.532, 0.538, 0.535, 0.535, 0.538, 0.535, 0.529, 0.524, 0.512,
  0.5, 0.491, 0.488, 0.485, 0.482, 0.482, 0.482, 0.482, 0.482, 0.485, 0.485, 0.488,
];

const BLOOM_MS = 5000;
const MAX_FLOWERS = 220;

interface Flower {
  x: number;
  y: number;
  size: number;
  turn: number;
  yellow: boolean;
  born: number;
}

interface Seed {
  x: number;
  y: number;
  radius: number;
  speed: number;
  sway: number;
}

/** Drifting seeds over the landscape, and flowers that grow where the pointer crosses the grass. */
export function HillCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !host || !context) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const styles = getComputedStyle(document.documentElement);
    const white = styles.getPropertyValue("--background");
    const yellow = styles.getPropertyValue("--sun");
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastX = 0;
    let lastY = 0;
    let flowers: Flower[] = [];
    let seeds: Seed[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      width = host.clientWidth;
      height = host.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      seeds = Array.from({ length: Math.round(Math.min(90, width / 14)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.75,
        radius: 0.7 + Math.random() * 1.2,
        speed: 4 + Math.random() * 10,
        sway: Math.random() * Math.PI * 2,
      }));
    };

    const onGrass = (x: number, y: number) => {
      const scale = Math.max(width / IMAGE_WIDTH, height / IMAGE_HEIGHT);
      const across = (x - (width - IMAGE_WIDTH * scale) / 2) / (IMAGE_WIDTH * scale);
      const down = y / (IMAGE_HEIGHT * scale);
      const top = SKYLINE[Math.floor(across * SKYLINE.length)];
      return top !== undefined && down > top + 0.01 && down < WATERLINE;
    };

    const onMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      if (Math.hypot(x - lastX, y - lastY) < 12) return;
      lastX = x;
      lastY = y;
      for (let count = 0; count < 3; count++) {
        const flower = {
          x: x + (Math.random() - 0.5) * 60,
          y: y + (Math.random() - 0.5) * 36,
          size: 2.5 + Math.random() * 3.5,
          turn: Math.random() * Math.PI,
          yellow: Math.random() < 0.3,
          born: performance.now(),
        };
        if (onGrass(flower.x, flower.y)) flowers.push(flower);
      }
      flowers = flowers.slice(-MAX_FLOWERS);
    };

    let previous = performance.now();
    const draw = (now: number) => {
      const elapsed = Math.min(now - previous, 50) / 1000;
      previous = now;
      context.clearRect(0, 0, width, height);

      context.fillStyle = white;
      context.globalAlpha = 0.85;
      for (const seed of seeds) {
        seed.x += seed.speed * elapsed;
        seed.y += Math.sin(now / 1400 + seed.sway) * 0.12;
        if (seed.x > width + 4) seed.x = -4;
        context.beginPath();
        context.arc(seed.x, seed.y, seed.radius, 0, Math.PI * 2);
        context.fill();
      }

      flowers = flowers.filter((flower) => now - flower.born < BLOOM_MS);
      for (const flower of flowers) {
        // A frame can carry a time slightly before the pointer event that followed it.
        const age = Math.max(0, now - flower.born);
        const size = flower.size * (1 - (1 - Math.min(age / 450, 1)) ** 3);
        context.globalAlpha = Math.min(1, (BLOOM_MS - age) / 1200);
        context.fillStyle = flower.yellow ? yellow : white;
        for (let petal = 0; petal < 5; petal++) {
          const angle = flower.turn + (petal * Math.PI * 2) / 5;
          context.beginPath();
          context.arc(
            flower.x + Math.cos(angle) * size * 0.6,
            flower.y + Math.sin(angle) * size * 0.45,
            size * 0.48,
            0,
            Math.PI * 2,
          );
          context.fill();
        }
        context.fillStyle = yellow;
        context.beginPath();
        context.arc(flower.x, flower.y, size * 0.3, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    const resizing = new ResizeObserver(resize);
    resizing.observe(host);
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry?.isIntersecting) return;
      previous = performance.now();
      frame = requestAnimationFrame(draw);
    });
    visibility.observe(canvas);
    host.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      resizing.disconnect();
      visibility.disconnect();
      host.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
    />
  );
}
