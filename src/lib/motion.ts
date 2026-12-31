/**
 * Page motion, skipped for people who ask for less. Transform and opacity only,
 * except the route, which redraws one small map while it is on screen. The
 * plan drawings move with CSS and pause off screen.
 */
import { startDrive } from "./drive";

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

function reveal() {
  const targets = document.querySelectorAll("[data-reveal]");
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -12% 0px" },
  );
  for (const target of targets) {
    // Anything already on screen stays put instead of blinking.
    if (target.getBoundingClientRect().top < innerHeight) target.classList.add("in");
    else observer.observe(target);
  }
  document.documentElement.classList.add("motion");
}

/** Half of the ridge's painted stroke: the wheels touch its upper edge. */
const ROAD = 25;
const RIDGE_BOX = { width: 1440, height: 250 };

function driveCombi(combi: SVGSVGElement) {
  const art = combi.parentElement!;
  const ridge = art.querySelector<SVGSVGElement>("svg:not(.combi)")!;
  const points = combi.dataset.profile!.split(" ").map((point) => point.split(",").map(Number));

  const heightAt = (x: number) => {
    const next = Math.max(1, points.findIndex(([px]) => px >= x));
    const [x0, y0] = points[next - 1];
    const [x1, y1] = points[next];
    return y0 + ((y1 - y0) * Math.min(1, Math.max(0, (x - x0) / (x1 - x0))));
  };

  const frame = (progress: number) => {
    const { width, height } = art.getBoundingClientRect();
    const ridgeBox = ridge.getBoundingClientRect();
    // The laid-out size: the bounding box would include the rotation.
    const style = getComputedStyle(combi);
    const size = parseFloat(style.width);
    const tall = parseFloat(style.height);
    const yAt = (x: number) =>
      height + 3 - ridgeBox.height + (heightAt((x / width) * RIDGE_BOX.width) / RIDGE_BOX.height) * ridgeBox.height;
    const x = progress * width;
    const wheel = size * 0.26;
    const angle = Math.atan2(yAt(x + wheel) - yAt(x - wheel), wheel * 2);
    return `translate(${x - size / 2}px, ${yAt(x) - ROAD - tall * 0.97}px) rotate(${angle}rad)`;
  };

  // On wide screens the phone covers the right side of the ridge.
  const stop = () => (innerWidth >= 920 ? 0.63 : 0.87);
  const park = () => {
    combi.style.transform = frame(stop());
    combi.style.visibility = "visible";
  };

  park();
  addEventListener("resize", park);
  if (calm) return;

  const steps = 40;
  const start = -0.12;
  const duration = 8000;
  const easing = "cubic-bezier(0.35, 0.3, 0.45, 1)";
  combi.animate(
    Array.from({ length: steps + 1 }, (_, step) => ({
      transform: frame(start + ((stop() - start) * step) / steps),
    })),
    { duration, easing, delay: 350, fill: "backwards" },
  );
  for (const wheel of combi.querySelectorAll(".wheel")) {
    wheel.animate({ transform: ["rotate(0)", "rotate(1800deg)"] }, { duration, easing, delay: 350 });
  }
  combi
    .querySelector(".body")!
    .animate({ transform: ["translateY(0)", "translateY(-2.5px)", "translateY(0)"] }, { duration: 400, iterations: duration / 400, delay: 350 });
}

/** Draws the route behind the walker each time the map comes back into view. */
function drawRoute(map: HTMLElement) {
  const lines = map.querySelectorAll<SVGPathElement>("[data-line]");
  const length = lines[0].getTotalLength();
  const travel = { duration: 4500, delay: 500, easing: "cubic-bezier(0.4, 0.1, 0.5, 1)", fill: "both" } as const;
  const arrival = travel.delay + travel.duration;

  const steps = 80;
  const walk = Array.from({ length: steps + 1 }, (_, step) => {
    const { x, y } = lines[0].getPointAtLength((length * step) / steps);
    return { transform: `translate(${x}px, ${y}px)` };
  });

  const walker = map.querySelector("[data-walker]")!;
  const animations = [
    ...[...lines].map((line) =>
      line.animate({ strokeDasharray: ["1 1", "1 1"], strokeDashoffset: [1, 0] }, travel),
    ),
    walker.animate(walk, travel),
    walker.animate({ opacity: [1, 1, 0], offset: [0, 0.96, 1] }, { duration: arrival + 250, fill: "both" }),
    map
      .querySelector("[data-end]")!
      .animate({ transform: ["scale(1)", "scale(1.5)", "scale(1)"] }, { duration: 450, delay: arrival, easing: "ease-out" }),
    map
      .querySelector("[data-wave]")!
      .animate({ transform: ["scale(1)", "scale(3)"], opacity: [1, 0] }, { duration: 900, delay: arrival, iterations: 2, easing: "ease-out" }),
  ];
  const rewind = () => {
    for (const animation of animations) {
      animation.pause();
      animation.currentTime = 0;
    }
  };

  rewind();
  new IntersectionObserver(
    ([{ isIntersecting, intersectionRatio }]) => {
      if (!isIntersecting) rewind();
      else if (intersectionRatio >= 0.6) for (const animation of animations) animation.play();
    },
    { threshold: [0, 0.6] },
  ).observe(map);
}

/** Endless scenes only run while they are on screen. */
function playScenes() {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) target.classList.toggle("live", isIntersecting);
  });
  for (const scene of document.querySelectorAll("[data-scene]")) observer.observe(scene);
}

/** Work for after the load: fetches the images below before the scroll reaches them and starts the van. */
function finishLoading() {
  const connection = (navigator as { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return;
  if (!calm) void startDrive();
  for (const image of document.querySelectorAll<HTMLImageElement>("img[loading=lazy]")) image.loading = "eager";
}

const combi = document.querySelector<SVGSVGElement>(".combi");
if (combi) driveCombi(combi);
const map = document.querySelector<HTMLElement>("[data-route]");
if (map && !calm) drawRoute(map);
if (!calm) {
  reveal();
  playScenes();
}
if (document.readyState === "complete") setTimeout(finishLoading, 300);
else addEventListener("load", () => setTimeout(finishLoading, 300));
