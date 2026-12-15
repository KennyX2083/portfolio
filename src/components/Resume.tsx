"use client";
import { Dialog } from "./Dialog";
import { ME, RESUME } from "@/data/content";

type Item = (typeof RESUME.projects)[number];

function Items({ items }: { items: Item[] }) {
  return items.map((it) => (
    <div key={it.title}>
      <div className="it">
        <b>{it.title}</b>
        <span>{it.when}</span>
        {it.sub && <em>{it.sub}</em>}
      </div>
      <ul>
        {it.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </div>
  ));
}

export function Resume({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} onClose={onClose} label="Résumé" className="sheet resume">
      <div className="bar">
        {ME.resumePdf && (
          <a className="btn" href={ME.resumePdf} download>
            Download PDF
          </a>
        )}
        <button className="btn ghost" onClick={onClose} autoFocus>
          Close
        </button>
      </div>
      <article className="paper doc">
        <h2>{ME.name}</h2>
        <p className="ct">
          {ME.email} · <a href={ME.linkedin}>linkedin.com/in/zhengj2083</a> · <a href={ME.github}>github.com/KennyX2083</a>
        </p>
        <h3>Education</h3>
        <Items items={RESUME.education} />
        <h3>Technical projects</h3>
        <Items items={RESUME.projects} />
        <h3>Experience</h3>
        <Items items={RESUME.experience} />
        <h3>Leadership</h3>
        <Items items={RESUME.leadership} />
        <h3>Skills</h3>
        {RESUME.skills.map(([k, v]) => (
          <div key={k}>
            <b>{k}:</b> {v}
          </div>
        ))}
      </article>
    </Dialog>
  );
}
