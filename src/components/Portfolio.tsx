"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ABOUT, COURSES, EXPERIENCE, ME, PROJECTS, SKILLS, type Project, type SkyName } from "@/data/content";
import { Emblem, Motes, Scene } from "./Scene";
import { Resume } from "./Resume";
import { Handbook } from "./Handbook";
import { GamePicker, RollDialog, useExcuseRoll } from "./ExcuseRoll";

type Banner = {
  id: string;
  tab: string;
  tag: string;
  title: string;
  when: string;
  gem: string;
  sky: SkyName;
  chips: string[];
  project?: Project;
};

const BANNERS: Banner[] = [
  { id: "introduction", tab: "Introduction", tag: "Introduction", title: "Hi, I'm Jerry", when: "CS junior at Columbia · Economics minor · expected May 2028", gem: "#f2c46b", sky: "dawn", chips: ["Software", "Data", "Security"] },
  { id: "experience", tab: "Experience", tag: "Experience", title: "Quest log", when: "2023 – present", gem: "#8fb4ee", sky: "day", chips: ["Columbia Libraries", "Chinese Students Club", "IT support"] },
  { id: "coursework", tab: "Coursework", tag: "Coursework", title: "The Academy", when: "Columbia SEAS · B.S. Computer Science, minor in Economics", gem: "#6fd2b8", sky: "dawn", chips: ["Systems", "Databases", "Security", "Economics"] },
  ...PROJECTS.map((p) => ({ id: p.id, tab: p.name, tag: p.kind, title: p.name, when: p.when, gem: p.gem, sky: p.sky, chips: p.tech, project: p })),
];

function Body({ b, roll }: { b: Banner; roll: ReturnType<typeof useExcuseRoll> }): ReactNode {
  if (b.id === "introduction")
    return (
      <>
        <p>{ABOUT}</p>
        <ul>
          <li>Looking for software, data and security engineering internships</li>
          <li>Comfortable across the stack: Next.js and TypeScript, Flask and Python, PostgreSQL and SQLite</li>
        </ul>
      </>
    );
  if (b.id === "experience")
    return (
      <>
        <p>Where I have worked and led so far.</p>
        <ul>
          {EXPERIENCE.map((e) => (
            <li key={e.role}>
              <b>{e.role}</b>, {e.org} · {e.when}
              <br />
              <span className="small">{e.note}</span>
            </li>
          ))}
        </ul>
      </>
    );
  if (b.id === "coursework")
    return (
      <>
        <p>The classes behind the projects.</p>
        <ul className="courses">
          {COURSES.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <dl className="skills">
          {SKILLS.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </>
    );
  const p = b.project!;
  return (
    <>
      <p>{p.summary}</p>
      <ul>
        {p.points.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      {p.id === "excuse-queue" && <GamePicker game={roll.game} setGame={roll.setGame} />}
    </>
  );
}

export default function Portfolio() {
  const [cur, setCur] = useState(0);
  const [resume, setResume] = useState(false);
  const [handbook, setHandbook] = useState<Project | null>(null);
  const roll = useExcuseRoll();
  const tabsRef = useRef<HTMLDivElement>(null);

  const show = useCallback((i: number, focus = false) => {
    const n = (i + BANNERS.length) % BANNERS.length;
    setCur(n);
    history.replaceState(null, "", `#${BANNERS[n].id}`);
    const tab = tabsRef.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[n];
    tab?.scrollIntoView({ block: "nearest", inline: "nearest" });
    if (focus) tab?.focus();
  }, []);

  // Deep links like /#laneforge open that banner.
  useEffect(() => {
    const fromHash = () => {
      const i = BANNERS.findIndex((b) => b.id === location.hash.slice(1));
      if (i >= 0) setCur(i);
    };
    fromHash();
    addEventListener("hashchange", fromHash);
    return () => removeEventListener("hashchange", fromHash);
  }, []);

  const b = BANNERS[cur];

  return (
    <>
      <Scene className="bgwrap" sky={b.sky} seed={cur * 5 + 2} uid={`bg${cur}`} />
      <Motes />
      <div className="app">
        <header className="top">
          <div>
            <h1>{ME.name}</h1>
            <p>{ME.tagline}</p>
          </div>
          <nav aria-label="Links">
            <button className="btn" onClick={() => setResume(true)}>
              Résumé
            </button>
            <a className="btn ghost" href={ME.github}>
              GitHub
            </a>
            <a className="btn ghost" href={ME.linkedin}>
              LinkedIn
            </a>
          </nav>
        </header>

        <main className="layout">
          <div
            className="tabs"
            role="tablist"
            aria-label="Banners"
            aria-orientation="vertical"
            ref={tabsRef}
            onKeyDown={(e) => {
              if (["ArrowDown", "ArrowRight"].includes(e.key)) {
                e.preventDefault();
                show(cur + 1, true);
              }
              if (["ArrowUp", "ArrowLeft"].includes(e.key)) {
                e.preventDefault();
                show(cur - 1, true);
              }
            }}
          >
            {BANNERS.map((x, i) => (
              <button key={x.id} id={`tab-${x.id}`} className="tab" role="tab" aria-selected={i === cur} aria-controls="banner" tabIndex={i === cur ? 0 : -1} onClick={() => show(i)}>
                <Scene sky={x.sky} seed={i * 5 + 2} uid={`t${i}`} />
                <span>{x.tab}</span>
              </button>
            ))}
          </div>

          <section className="banner" id="banner" role="tabpanel" aria-labelledby={`tab-${b.id}`}>
            <Scene className="art" sky={b.sky} seed={cur * 5 + 2} uid={`a${cur}`} />
            <div className="emblem" key={`e${cur}`}>
              <Emblem color={b.gem} />
            </div>
            <div className="info" key={`i${cur}`}>
              <span className="tag">{b.tag}</span>
              <h2>{b.title}</h2>
              <div className="when">{b.when}</div>
              <div className="chips">
                {b.chips.map((c) => (
                  <span className="chip" key={c}>
                    {c}
                  </span>
                ))}
              </div>
              <Body b={b} roll={roll} />
              {b.project && (
                <div className="acts">
                  {b.project.id === "excuse-queue" && (
                    <button className="btn big" onClick={roll.roll}>
                      Roll for an excuse
                    </button>
                  )}
                  <button className="btn ghost big" onClick={() => setHandbook(b.project!)}>
                    Open handbook
                  </button>
                </div>
              )}
            </div>
            <div className="pager">
              <button onClick={() => show(cur - 1)} aria-label="Previous banner">
                ‹
              </button>
              <span>
                {cur + 1} / {BANNERS.length}
              </span>
              <button onClick={() => show(cur + 1)} aria-label="Next banner">
                ›
              </button>
            </div>
          </section>
        </main>
      </div>

      <Resume open={resume} onClose={() => setResume(false)} />
      <Handbook project={handbook} onClose={() => setHandbook(null)} />
      <RollDialog result={roll.result} onAgain={roll.roll} onClose={roll.close} />
    </>
  );
}
