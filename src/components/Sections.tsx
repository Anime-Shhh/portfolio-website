import {
  profile,
  experience,
  research,
  featured,
  projects,
  moreProjects,
  archive,
  skills,
  education,
  type Entry,
  type Project,
} from "@/content";

function Ext({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const external = href.startsWith("http");
  return (
    <a href={href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="chips" aria-label="Tools">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function Card({ e, index }: { e: Entry; index: number }) {
  return (
    <article className="card" style={{ "--i": index } as React.CSSProperties}>
      <div className="card-inner">
        <p className="card-date">{e.date}</p>
        <h3 className="card-title">
          <span className="slab">{e.title}</span>
        </h3>
        <p className="card-org">
          {e.href ? <Ext href={e.href}>{e.org} ↗</Ext> : e.org}
        </p>
        {e.context && <p className="card-context">{e.context}</p>}
        <ul className="points">
          {e.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <Tags items={e.tags} />
      </div>
    </article>
  );
}

function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <article className="card" style={{ "--i": index } as React.CSSProperties}>
      <div className="card-inner">
        <p className="card-date">{p.date}</p>
        <h3 className="card-title">
          <Ext href={p.href} className="slab">
            {p.name} ↗
          </Ext>
        </h3>
        <p className="card-context">{p.blurb}</p>
        <ul className="points">
          {p.points.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <Tags items={p.tags} />
        {p.live && (
          <p className="card-links">
            <Ext href={p.live.href}>{p.live.label} ↗</Ext>
          </p>
        )}
      </div>
    </article>
  );
}

export function ResearchSection() {
  return (
    <div className="stack">
      {research.map((e, i) => (
        <Card key={e.title + e.org} e={e} index={i} />
      ))}
    </div>
  );
}

export function ExperienceSection() {
  return (
    <div className="stack">
      {experience.map((e, i) => (
        <Card key={e.title + e.org} e={e} index={i} />
      ))}
    </div>
  );
}

export function ProjectsSection() {
  const p = featured;
  return (
    <div className="stack">
      <article className="card card-featured" style={{ "--i": 0 } as React.CSSProperties}>
        <div className="card-inner">
          <p className="card-date">Featured · {p.date}</p>
          <h3 className="featured-title">
            <Ext href={p.href}>{p.name}</Ext>
          </h3>
          <p className="card-context">{p.blurb}</p>
          <ol className="pipeline" aria-label="Model pipeline">
            <li>
              <b>T</b> beat grid
            </li>
            <li>
              <b>R</b> rhythm · diffusion
            </li>
            <li>
              <b>G</b> placement · flow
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
          <p className="fine">Measured on 300 held-out charts.</p>
          <ul className="points">
            {p.points.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <Tags items={p.tags} />
          <p className="card-links">
            <Ext href={p.href}>Source ↗</Ext>
            {p.live && <Ext href={p.live.href}>{p.live.label} ↗</Ext>}
          </p>
        </div>
      </article>
      {projects.map((x, i) => (
        <ProjectCard key={x.name} p={x} index={i + 1} />
      ))}

      <h3 className="subhead" style={{ "--i": projects.length + 1 } as React.CSSProperties}>
        <span>More projects</span>
      </h3>
      {moreProjects.map((x, i) => (
        <ProjectCard key={x.name} p={x} index={projects.length + 2 + i} />
      ))}

      <h3 className="subhead" style={{ "--i": projects.length + moreProjects.length + 2 } as React.CSSProperties}>
        <span>Archive</span>
      </h3>
      <article className="card" style={{ "--i": projects.length + moreProjects.length + 3 } as React.CSSProperties}>
        <div className="card-inner">
          <ul className="archive">
            {archive.map((a) => (
              <li key={a.name}>
                <span className="archive-date">{a.date}</span>
                <span className="archive-main">
                  <Ext href={a.href} className="archive-name">
                    {a.name} ↗
                  </Ext>
                  <span className="archive-note">{a.note}</span>
                </span>
                <span className="archive-lang">{a.lang}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}

export function SkillsSection() {
  return (
    <div className="stack">
      <article className="card" style={{ "--i": 0 } as React.CSSProperties}>
        <div className="card-inner">
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>
                  <span className="slab">{s.group}</span>
                </dt>
                <dd>
                  <Tags items={s.items} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </article>
      <article className="card" style={{ "--i": 1 } as React.CSSProperties}>
        <div className="card-inner">
          <p className="card-date">{education.date}</p>
          <h3 className="card-title">
            <span className="slab">{education.school}</span>
          </h3>
          <p className="card-org">{education.degree}</p>
          {education.details.map((d) => (
            <p key={d} className="card-context">
              {d}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
}

export function ContactSection() {
  return (
    <div className="stack">
      <article className="card card-contact" style={{ "--i": 0 } as React.CSSProperties}>
        <div className="card-inner">
          <p className="calling">Your move.</p>
          <p className="card-context">
            Open to ML, research, and infrastructure roles. The fastest way to reach me is email.
          </p>
          <p className="contact-mail">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          <ul className="contact-links">
            {profile.links.map((l) => (
              <li key={l.label}>
                <Ext href={l.href}>{l.label} ↗</Ext>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}
