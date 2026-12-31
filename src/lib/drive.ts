/**
 * Drives the van along the example route in the hero phone. The browser moves
 * the map on its own from precomputed keyframes, so scrolling stays smooth.
 */
import path from "../data/drive-path.json";

/** Map units: 3.4 m each. Speeds are per second of animation. */
const KM = 0.0034;
const TOP_SPEED = 215;
const ACCELERATION = 60;
const TOP_KMH = 72;
/** What remains of the route after Moray. */
const KM_AFTER = 16.8;
/** Seconds stopped at Moray before starting again. */
const REST = 2.6;
const FRAMES_PER_SECOND = 14;

interface Moment {
  time: number;
  x: number;
  y: number;
  heading: number;
  bend: number;
  speed: number;
  km: number;
}

function planTrip(): Moment[] {
  const points = path as [number, number][];
  const steps = points.slice(1).map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));

  // Heading of each stretch, without jumps at ±180°.
  const raw: number[] = [];
  for (let i = 0; i < steps.length; i++) {
    const angle = (Math.atan2(points[i + 1][0] - points[i][0], points[i][1] - points[i + 1][1]) * 180) / Math.PI;
    const last = raw[i - 1] ?? angle;
    raw.push(last + ((((angle - last + 180) % 360) + 360) % 360) - 180);
  }
  const heading = points.map((_, i) => {
    const near = raw.slice(Math.max(0, i - 6), i + 7);
    return near.reduce((sum, value) => sum + value, 0) / near.length;
  });
  const bend = points.map((_, i) => (heading[Math.min(i + 2, points.length - 1)] - heading[Math.max(i - 2, 0)]) / 4);

  // Starts and ends stopped, slows down for the curves.
  const speed = bend.map((value) => TOP_SPEED / (1 + Math.abs(value) * 0.22));
  speed[0] = speed[speed.length - 1] = 6;
  steps.forEach((step, i) => (speed[i + 1] = Math.min(speed[i + 1], Math.sqrt(speed[i] ** 2 + 2 * ACCELERATION * step))));
  for (let i = steps.length - 1; i >= 0; i--) {
    speed[i] = Math.min(speed[i], Math.sqrt(speed[i + 1] ** 2 + 2 * ACCELERATION * 1.6 * steps[i]));
  }

  let left = steps.reduce((sum, step) => sum + step, 0);
  let time = 0;
  return points.map(([x, y], i) => {
    if (i > 0) {
      left -= steps[i - 1];
      time += (2 * steps[i - 1]) / (speed[i] + speed[i - 1]);
    }
    return { time, x, y, heading: heading[i], bend: bend[i], speed: speed[i], km: Math.max(0, left * KM) };
  });
}

function momentAt(trip: Moment[], time: number): Moment {
  const next = trip.findIndex((moment) => moment.time >= time);
  if (next <= 0) return next === 0 ? trip[0] : trip[trip.length - 1];
  const [a, b] = [trip[next - 1], trip[next]];
  const share = (time - a.time) / (b.time - a.time);
  const mix = (key: keyof Moment) => a[key] + (b[key] - a[key]) * share;
  return { time, x: mix("x"), y: mix("y"), heading: mix("heading"), bend: mix("bend"), speed: mix("speed"), km: mix("km") };
}

export async function startDrive() {
  const template = document.querySelector<HTMLTemplateElement>("template[data-drive]");
  if (!template) return;
  const phone = template.parentElement!;
  // Imported, not cloned: pictures never load inside a template's own document.
  const scene = document.importNode(template.content, true).querySelector<HTMLElement>(".scene")!;
  try {
    // The still screen stays until every picture is ready to paint.
    await Promise.all([...scene.querySelectorAll("img")].map((image) => image.decode()));
  } catch {
    return;
  }

  const trip = planTrip();
  const driving = trip[trip.length - 1].time;
  const duration = (driving + REST) * 1000;
  const count = Math.round(driving * FRAMES_PER_SECOND);
  const moments = Array.from({ length: count + 1 }, (_, i) => momentAt(trip, (driving * i) / count));
  const track = (transform: (moment: Moment) => string) => {
    const frames = moments.map((moment) => ({ offset: (moment.time * 1000) / duration, transform: transform(moment) }));
    return [...frames, { ...frames[frames.length - 1], offset: 1 }];
  };

  const find = (name: string) => scene.querySelector<HTMLElement>(`[data-${name}]`)!;
  const timing = { duration, iterations: Infinity };
  const animations = [
    find("ground").animate(
      track(({ x, y, heading }) => `rotateX(52deg) scale(1.25) rotate(${-heading}deg) translate(${-x}px, ${-y}px)`),
      timing,
    ),
    find("van").animate(track(({ bend }) => `rotate(${Math.max(-7, Math.min(7, bend * 0.9))}deg)`), timing),
    find("ground").animate({ opacity: [0, 1, 1, 0], offset: [0, 0.025, 0.975, 1] }, timing),
  ];

  const write = (name: string, text: string) => {
    const target = find(name);
    if (target.textContent !== text) target.textContent = text;
  };
  const refresh = () => {
    const time = (Number(animations[0].currentTime ?? 0) % duration) / 1000;
    const { km, speed } = momentAt(trip, time);
    const arrived = time >= driving;
    write("next", arrived ? "¡Por ahí es!" : `${km.toFixed(1)} km`);
    write("place", arrived ? "Llegaste a Moray" : "Hasta Moray");
    write("left", `${(KM_AFTER + km).toFixed(1)} km`);
    write("speed", String(arrived ? 0 : Math.round((speed / TOP_SPEED) * TOP_KMH)));
  };
  refresh();

  const fit = () => (scene.style.transform = `scale(${phone.clientWidth / 390})`);
  fit();
  new ResizeObserver(fit).observe(phone);
  phone.append(scene);

  let timer = 0;
  new IntersectionObserver(([{ isIntersecting }]) => {
    clearInterval(timer);
    for (const animation of animations) isIntersecting ? animation.play() : animation.pause();
    scene.classList.toggle("paused", !isIntersecting);
    if (isIntersecting) timer = window.setInterval(refresh, 120);
  }).observe(phone);
}
