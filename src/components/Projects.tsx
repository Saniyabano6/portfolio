
"use client";

import { useState } from "react";
import { PROJECTS } from "@/data/site";

const CATS = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.cat)))];

export default function Projects() {
  const [active, setActive] = useState("All");
  const [open, setOpen] = useState<string | null>("DoAble");

  const shown = PROJECTS.filter(
    (project) => active === "All" || project.cat === active
  );

  return (
    <>
      <div className="chips" aria-label="Filter projects">
        {CATS.map((category) => (
          <button
            key={category}
            type="button"
            className={"chip" + (category === active ? " on" : "")}
            onClick={() => {
              setActive(category);
              setOpen(null);
            }}
            aria-pressed={category === active}
          >
            {category}
          </button>
        ))}
      </div>

      <div>
        {shown.map((project) => {
          const isOpen = open === project.name;

          return (
            <article
              key={project.name}
              className={"proj" + (isOpen ? " open" : "")}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : project.name)}
              >
                <div>
                  <div
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 800,
                      letterSpacing: "0.15em",
                      color: "var(--muted)",
                      marginBottom: "8px"
                    }}
                  >
                    PROJECT / {project.number} · {project.eyebrow}
                  </div>

                  <h3>
                    {project.name}
                    {project.wip && (
                      <span className="tag">IN PROGRESS</span>
                    )}
                  </h3>

                  <p
                    style={{
                      color: "var(--muted)",
                      fontSize: "0.94rem",
                      marginTop: "8px",
                      maxWidth: "650px"
                    }}
                  >
                    {project.description}
                  </p>

                  <div className="stack">{project.stack}</div>
                </div>

                <span className="plus" aria-hidden="true">
                  +
                </span>
              </button>

              <div className="detail">
                <div>
                  <ul>
                    {project.pts.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <div className="links">
                    {project.gh ? (
                      <a
                        href={project.gh}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View source code ↗
                      </a>
                    ) : (
                      <span>Source code link coming soon</span>
                    )}

                    {project.live && (
                      <a
                        className="live-link"
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit live project ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
