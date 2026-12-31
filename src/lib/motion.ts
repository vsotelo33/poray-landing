/**
 * Page motion. Everything animates transform or opacity only, runs once and is
 * skipped for people who ask for less motion.
 */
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
  const duration = 4200;
  const easing = "cubic-bezier(0.25, 0.5, 0.35, 1)";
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
    .animate({ transform: ["translateY(0)", "translateY(-2.5px)", "translateY(0)"] }, { duration: 300, iterations: 15, delay: 350 });
}

/** Fetches the images below while the phone is idle, so they are ready before the scroll reaches them. */
function warmImages() {
  const connection = (navigator as { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return;
  for (const image of document.querySelectorAll<HTMLImageElement>("img[loading=lazy]")) image.loading = "eager";
}

const combi = document.querySelector<SVGSVGElement>(".combi");
if (combi) driveCombi(combi);
if (!calm) reveal();
if (document.readyState === "complete") setTimeout(warmImages, 300);
else addEventListener("load", () => setTimeout(warmImages, 300));
