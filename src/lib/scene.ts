import type { SkyName } from "@/data/content";

type Palette = { sky: [string, string, string]; sun: string; sunY: number; m: [string, string, string, string]; g: [string, string]; stars: number };

const PAL: Record<SkyName, Palette> = {
  dawn: { sky: ["#6f8fcb", "#e9b9a2", "#fde2bd"], sun: "#fff1cf", sunY: 0.62, m: ["#c3aecb", "#9a8fbd", "#6b74a3", "#45547a"], g: ["#5b7a5a", "#3f5c47"], stars: 0 },
  day: { sky: ["#4f94d8", "#9fcbee", "#f2efda"], sun: "#fffbe8", sunY: 0.25, m: ["#b4cbe0", "#85a9c8", "#5e8aa6", "#43705e"], g: ["#6a9a55", "#4b7a46"], stars: 0 },
  dusk: { sky: ["#2c3463", "#c3708a", "#f7c28c"], sun: "#ffd9a0", sunY: 0.66, m: ["#9a7aa4", "#6a5488", "#433a66", "#2a2646"], g: ["#343a5a", "#232740"], stars: 0.3 },
  night: { sky: ["#0b1130", "#1d2a5a", "#3e5288"], sun: "#e9eeff", sunY: 0.2, m: ["#34426f", "#283560", "#1c274b", "#121b38"], g: ["#141c3a", "#0d132a"], stars: 1 },
};

function rng(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function ridge(r: () => number, y: number, amp: number, step: number, w = 1600, h = 900) {
  let d = `M0 ${h} L0 ${y}`;
  let x = 0;
  let py = y;
  while (x < w) {
    const nx = x + step * (0.6 + r() * 0.8);
    const ny = y - r() * amp;
    d += ` Q${((x + nx) / 2).toFixed(1)} ${(Math.min(py, ny) - amp * 0.25 * r()).toFixed(1)} ${nx.toFixed(1)} ${ny.toFixed(1)}`;
    x = nx;
    py = ny;
  }
  return d + ` L${w} ${h}Z`;
}

/** Builds an original painted-landscape SVG. Deterministic for a given sky + seed, so it renders the same on server and client. */
export function scene(name: SkyName, seed = 7, uid = `${name}${seed}`) {
  const p = PAL[name];
  const r = rng(seed);
  const id = (k: string) => `${k}-${uid}`;
  let s = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs>
<linearGradient id="${id("sk")}" x2="0" y2="1"><stop offset="0" stop-color="${p.sky[0]}"/><stop offset=".62" stop-color="${p.sky[1]}"/><stop offset="1" stop-color="${p.sky[2]}"/></linearGradient>
<radialGradient id="${id("sg")}"><stop offset="0" stop-color="${p.sun}" stop-opacity=".95"/><stop offset=".15" stop-color="${p.sun}" stop-opacity=".6"/><stop offset="1" stop-color="${p.sun}" stop-opacity="0"/></radialGradient>
<linearGradient id="${id("hz")}" x2="0" y2="1"><stop offset="0" stop-color="${p.sky[2]}" stop-opacity="0"/><stop offset="1" stop-color="${p.sky[2]}" stop-opacity=".55"/></linearGradient>
<linearGradient id="${id("ray")}" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
${p.m.map((c, i) => `<linearGradient id="${id("m" + i)}" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${p.m[Math.min(i + 1, 3)]}"/></linearGradient>`).join("")}
<linearGradient id="${id("gr")}" x2="0" y2="1"><stop offset="0" stop-color="${p.g[0]}"/><stop offset="1" stop-color="${p.g[1]}"/></linearGradient>
<radialGradient id="${id("cl")}"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
</defs><rect width="1600" height="900" fill="url(#${id("sk")})"/>`;
  if (p.stars) {
    for (let i = 0; i < 140; i++) {
      s += `<circle cx="${(r() * 1600).toFixed(0)}" cy="${(r() * 520).toFixed(0)}" r="${(r() * 1.6 + 0.3).toFixed(1)}" fill="#fff" opacity="${(p.stars * (0.3 + r() * 0.7)).toFixed(2)}"/>`;
    }
  }
  const sy = 900 * p.sunY;
  s += `<circle cx="1120" cy="${sy}" r="420" fill="url(#${id("sg")})"/><circle cx="1120" cy="${sy}" r="46" fill="${p.sun}"/>`;
  for (let i = 0; i < 5; i++) {
    s += `<polygon points="${1080 + i * 30},${sy} ${1150 + i * 30},${sy} ${700 + i * 190},900 ${560 + i * 190},900" fill="url(#${id("ray")})" opacity="${p.stars ? 0.25 : 0.6}"/>`;
  }
  for (let i = 0; i < 7; i++) {
    s += `<ellipse cx="${(r() * 1600).toFixed(0)}" cy="${(120 + r() * 300).toFixed(0)}" rx="${(180 + r() * 220).toFixed(0)}" ry="${(22 + r() * 26).toFixed(0)}" fill="url(#${id("cl")})" opacity="${p.stars ? 0.18 : 0.7}"/>`;
  }
  s += `<path d="${ridge(r, 470, 150, 120)}" fill="url(#${id("m0")})" opacity=".8"/>`;
  s += `<rect y="380" width="1600" height="200" fill="url(#${id("hz")})"/>`;
  s += `<path d="${ridge(r, 560, 140, 150)}" fill="url(#${id("m1")})"/>`;
  s += `<rect y="500" width="1600" height="160" fill="url(#${id("hz")})" opacity=".7"/>`;
  s += `<path d="${ridge(r, 650, 110, 180)}" fill="url(#${id("m2")})"/>`;
  s += `<path d="${ridge(r, 760, 70, 220)}" fill="url(#${id("m3")})"/>`;
  s += `<path d="M0 900V800Q300 730 640 790T1300 770 1600 790V900Z" fill="url(#${id("gr")})"/>`;
  for (let i = 0; i < 9; i++) {
    const x = i < 5 ? 40 + i * 70 + r() * 30 : 1260 + (i - 5) * 80 + r() * 30;
    const y = 800 - r() * 30;
    const h = 90 + r() * 60;
    s += `<g fill="${p.g[1]}"><rect x="${(x - 3).toFixed(0)}" y="${(y - h * 0.4).toFixed(0)}" width="6" height="${(h * 0.4).toFixed(0)}"/><ellipse cx="${x.toFixed(0)}" cy="${(y - h * 0.55).toFixed(0)}" rx="${(h * 0.28).toFixed(0)}" ry="${(h * 0.34).toFixed(0)}"/><ellipse cx="${(x - h * 0.12).toFixed(0)}" cy="${(y - h * 0.4).toFixed(0)}" rx="${(h * 0.22).toFixed(0)}" ry="${(h * 0.22).toFixed(0)}"/></g><ellipse cx="${(x + h * 0.06).toFixed(0)}" cy="${(y - h * 0.66).toFixed(0)}" rx="${(h * 0.14).toFixed(0)}" ry="${(h * 0.12).toFixed(0)}" fill="${p.g[0]}" opacity=".7"/>`;
  }
  return s + "</svg>";
}
