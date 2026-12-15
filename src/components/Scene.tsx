import { scene } from "@/lib/scene";
import type { SkyName } from "@/data/content";

export function Scene({ sky, seed, uid, className }: { sky: SkyName; seed: number; uid: string; className?: string }) {
  return <div className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: scene(sky, seed, uid) }} />;
}

export function Motes({ count = 16 }: { count?: number }) {
  return (
    <div className="motes" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37.7) % 100}%`,
            ["--dx" as string]: `${((i % 5) - 2) * 30}px`,
            animationDuration: `${9 + (i % 7) * 2}s`,
            animationDelay: `-${(i * 1.3) % 14}s`,
          }}
        />
      ))}
    </div>
  );
}

export function Emblem({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <g className="spin">
        <circle cx="200" cy="200" r="180" fill="none" stroke={color} strokeOpacity=".5" strokeDasharray="2 10" strokeWidth="3" />
        <circle cx="200" cy="200" r="150" fill="none" stroke="#fff" strokeOpacity=".25" />
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d="M200 22l6 14-6 6-6-6Z" fill={color} transform={`rotate(${i * 45} 200 200)`} />
        ))}
      </g>
      <circle cx="200" cy="200" r="118" fill="rgba(18,21,39,.55)" stroke={color} strokeWidth="2" />
      <path d="M200 96 262 200 200 304 138 200Z" fill={color} />
      <path d="M200 96 262 200H200Z" fill="#fff" opacity=".35" />
      <path d="M200 96 224 200 200 304 176 200Z" fill="#fff" opacity=".18" />
      <circle cx="200" cy="200" r="16" fill="#fff8e0" />
    </svg>
  );
}
