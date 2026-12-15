"use client";
import { useState } from "react";
import { Dialog } from "./Dialog";
import type { Project } from "@/data/content";

const TABS = [
  ["overview", "Overview"],
  ["log", "Build log"],
  ["links", "Links"],
] as const;

export function Handbook({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const [tab, setTab] = useState<(typeof TABS)[number][0]>("overview");
  const close = () => {
    setTab("overview");
    onClose();
  };
  return (
    <Dialog open={!!project} onClose={close} label={project ? `${project.name} handbook` : "Handbook"} className="sheet">
      {project && (
        <div className="paper hb">
          <div className="hbhead">
            <div>
              <div className="small strong">
                {project.kind} · {project.when}
              </div>
              <h2>{project.name}</h2>
            </div>
            <button className="btn" onClick={close} autoFocus>
              Close
            </button>
          </div>
          <div className="htabs" role="tablist">
            {TABS.map(([k, n]) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
                {n}
              </button>
            ))}
          </div>
          <div role="tabpanel">
            {tab === "overview" && (
              <>
                <p>{project.summary}</p>
                <div className="chips">
                  {project.tech.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </>
            )}
            {tab === "log" && (
              <ul>
                {project.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
            {tab === "links" && (
              <ul>
                {project.links.map((l) => (
                  <li key={l.label}>{l.href ? <a href={l.href}>{l.label}</a> : l.label}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </Dialog>
  );
}
