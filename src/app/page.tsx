
import Glow from "@/components/Glow";
import Typed from "@/components/Typed";
import RagDemo from "@/components/RagDemo";
import Projects from "@/components/Projects";
import CopyEmail from "@/components/CopyEmail";
import { SKILLS, JOURNEY, LINKEDIN, GITHUB } from "@/data/site";

export default function Home() {
  return (
    <>
      <Glow />

      <nav>
        <div className="wrap">
          <a className="logo" href="#top">
            saniya<span>.bano</span>
          </a>

          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#journey">Journey</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          <a className="btn fill" href="/resume.pdf" target="_blank">
            Resume ↗
          </a>
        </div>
      </nav>

      <header className="wrap hero" id="top">
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "9px",
              border: "1px solid var(--line)",
              background: "white",
              borderRadius: "999px",
              padding: "7px 13px",
              fontSize: "0.78rem",
              fontWeight: 700,
              marginBottom: "25px"
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#9bd63f"
              }}
            />
            OPEN TO INTERNSHIP OPPORTUNITIES
          </div>

          <h1>
            Saniya
            <br />
            Bano
          </h1>

          <p className="role">
            I build <Typed words={[
              "RAG pipelines",
              "LLM applications",
              "AI-powered products",
              "machine learning systems",
              "full-stack experiences"
            ]} />
          </p>

          <p className="lede">
            I'm an Electronics Engineering student at HBTU Kanpur,
            exploring the intersection of AI, software and product
            development. I enjoy turning ideas into useful applications —
            from retrieval-based AI tools to web products.
          </p>

          <div className="cta">
            <a className="btn fill" href="#projects">
              Explore my work ↗
            </a>
            <a className="btn" href="#contact">
              Let's connect
            </a>
          </div>

          <div
            style={{
              display: "flex",
              gap: "24px",
              flexWrap: "wrap",
              marginTop: "36px",
              color: "var(--muted)",
              fontSize: "0.82rem",
              fontWeight: 700
            }}
          >
            <span>BASED IN INDIA</span>
            <span>·</span>
            <span>HBTU KANPUR</span>
            <span>·</span>
            <span>AI / ML / GENAI</span>
          </div>
        </div>

        <RagDemo />
      </header>

      <main className="wrap">
        <section id="about">
          <p
            style={{
              color: "var(--purple)",
              fontSize: "0.75rem",
              fontWeight: 800,
              letterSpacing: "0.16em",
              marginBottom: "14px"
            }}
          >
            A LITTLE ABOUT ME
          </p>

          <h2>Curious by nature. Builder by choice.</h2>

          <p className="sub">
            My journey started with computer science and grew into a
            deeper interest in artificial intelligence and building
            products. I like understanding how things work, experimenting
            with ideas and learning by creating.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
              gap: "14px"
            }}
          >
            {[
              ["01", "Build with AI", "RAG, LLM applications and intelligent workflows."],
              ["02", "Learn by building", "Projects that connect concepts with working software."],
              ["03", "Think product-first", "Interfaces and tools designed around real problems."]
            ].map(([number, title, description]) => (
              <div
                key={number}
                style={{
                  background: "white",
                  border: "1px solid var(--line)",
                  borderRadius: "20px",
                  padding: "23px"
                }}
              >
                <span
                  style={{
                    color: "var(--purple)",
                    fontWeight: 800,
                    fontSize: "0.8rem"
                  }}
                >
                  {number} /
                </span>
                <h3 style={{ margin: "15px 0 9px", fontSize: "1.25rem" }}>
                  {title}
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="projects">
          <p
            style={{
              color: "var(--purple)",
              fontSize: "0.75rem",
              fontWeight: 800,
              letterSpacing: "0.16em",
              marginBottom: "14px"
            }}
          >
            SELECTED WORK / 2026
          </p>

          <h2>Things I've been building</h2>
          <p className="sub">
            A collection of experiments, applications and projects.
            Open any project to explore the details.
          </p>

          <Projects />
        </section>

        <section id="skills">
          <p
            style={{
              color: "var(--purple)",
              fontSize: "0.75rem",
              fontWeight: 800,
              letterSpacing: "0.16em",
              marginBottom: "14px"
            }}
          >
            MY TOOLKIT
          </p>

          <h2>Skills & technologies</h2>
          <p className="sub">
            Technologies I've explored and used while learning and
            building projects.
          </p>

          <div className="skills">
            {Object.entries(SKILLS).map(([group, items]) => (
              <div className="sk" key={group}>
                <h3>{group}</h3>
                <div>
                  {items.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="journey">
          <p
            style={{
              color: "var(--purple)",
              fontSize: "0.75rem",
              fontWeight: 800,
              letterSpacing: "0.16em",
              marginBottom: "14px"
            }}
          >
            THE JOURNEY SO FAR
          </p>

          <h2>Learning, building, growing.</h2>
          <p className="sub">
            A few milestones that have shaped my learning journey.
          </p>

          <div className="tl">
            {JOURNEY.map((item) => (
              <div key={item.t}>
                <b>{item.t}</b>
                <small>{item.s}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <p
            style={{
              color: "var(--purple)",
              fontSize: "0.75rem",
              fontWeight: 800,
              letterSpacing: "0.16em",
              marginBottom: "18px"
            }}
          >
            HAVE AN IDEA OR OPPORTUNITY?
          </p>

          <h2>Let's make something meaningful.</h2>

          <p className="sub">
            I'm interested in AI/ML, GenAI and software development
            opportunities. I'd love to connect, collaborate and learn.
          </p>

          <div className="cta">
            <CopyEmail />

            <a
              className="btn"
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              className="btn"
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          Designed & built by Saniya Bano · © {new Date().getFullYear()}
        </div>
      </footer>
    </>
  );
}
