import {
  profile,
  experience,
  research,
  featured,
  projects,
  skills,
  education,
  type Entry,
  type Project,
} from "@/content";

function Ext({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags" aria-label="Tools">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function Section({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="section-label">
        {label}
      </h2>
      <div className="section-body">{children}</div>
    </section>
  );
}

function EntryItem({ e }: { e: Entry }) {
  return (
    <article className="entry">
      <header className="entry-head">
        <h3>
          {e.title}
          <span className="at">, </span>
          {e.href ? (
            <Ext href={e.href} className="org">
              {e.org}
            </Ext>
          ) : (
            <span className="org">{e.org}</span>
          )}
        </h3>
        <p className="meta">{e.date}</p>
      </header>
      {e.context && <p className="context">{e.context}</p>}
      <ul className="points">
        {e.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <Tags items={e.tags} />
    </article>
  );
}

function ProjectItem({ p }: { p: Project }) {
  return (
    <article className="entry">
      <header className="entry-head">
        <h3>
          <Ext href={p.href} className="org">
            {p.name}
          </Ext>
        </h3>
        <p className="meta">{p.date}</p>
      </header>
      <p className="context">{p.blurb}</p>
      <ul className="points">
        {p.points.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <Tags items={p.tags} />
      {p.live && (
        <p className="more">
          <Ext href={p.live.href}>{p.live.label} ↗</Ext>
        </p>
      )}
    </article>
  );
}

function Featured({ p }: { p: Project }) {
  return (
    <article className="featured">
      <header className="entry-head">
        <h3 className="featured-name">
          <Ext href={p.href}>{p.name}</Ext>
        </h3>
        <p className="meta">{p.date}</p>
      </header>
      <p className="featured-blurb">{p.blurb}</p>

      <ol className="pipeline" aria-label="Model pipeline">
        <li>
          <span className="stage">T</span>
          <span>beat grid</span>
        </li>
        <li>
          <span className="stage">R</span>
          <span>rhythm · diffusion</span>
        </li>
        <li>
          <span className="stage">G</span>
          <span>placement · flow</span>
        </li>
      </ol>

      {p.stats && (
        <dl className="stats">
          {p.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="stats-note">Measured on 300 held-out charts.</p>

      <ul className="points">
        {p.points.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <Tags items={p.tags} />
      <p className="more">
        <Ext href={p.href}>Source on GitHub ↗</Ext>
        {p.live && <Ext href={p.live.href}>{p.live.label} ↗</Ext>}
      </p>
    </article>
  );
}

export default function Home() {
  return (
    <div className="page">
      <a href="#main" className="skip">
        Skip to content
      </a>

      <header className="masthead">
        <p className="kicker">{profile.role}</p>
        <h1>{profile.name}</h1>
        <p className="lede">{profile.summary}</p>
        <nav className="links" aria-label="Contact">
          {profile.links.map((l) => (
            <Ext key={l.label} href={l.href}>
              {l.label}
            </Ext>
          ))}
        </nav>
        <nav className="toc" aria-label="Sections">
          <a href="#research">Research</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
        </nav>
      </header>

      <main id="main">
        <Section id="research" label="Research">
          {research.map((e) => (
            <EntryItem key={e.title + e.org} e={e} />
          ))}
        </Section>

        <Section id="experience" label="Experience">
          {experience.map((e) => (
            <EntryItem key={e.title + e.org} e={e} />
          ))}
        </Section>

        <Section id="projects" label="Projects">
          <Featured p={featured} />
          {projects.map((p) => (
            <ProjectItem key={p.name} p={p} />
          ))}
        </Section>

        <Section id="skills" label="Skills">
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" label="Education">
          <article className="entry">
            <header className="entry-head">
              <h3>{education.school}</h3>
              <p className="meta">{education.date}</p>
            </header>
            <p className="context">{education.degree}</p>
            {education.details.map((d) => (
              <p key={d} className="detail">
                {d}
              </p>
            ))}
          </article>
        </Section>
      </main>

      <footer className="footer">
        <p>
          Reach me at <a href={`mailto:${profile.email}`}>{profile.email}</a>.
        </p>
        <p className="meta">
          {profile.location} · Updated {profile.updated}
        </p>
      </footer>
    </div>
  );
}
