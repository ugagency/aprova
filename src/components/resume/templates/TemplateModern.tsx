import type { ResumeContent } from "@/types";

export function TemplateModern({ content }: { content: ResumeContent }) {
  const {
    personal,
    experience,
    education,
    skills,
    languages,
    certifications,
  } = content;

  const contactLine = [
    personal.email,
    personal.phone,
    personal.location,
    personal.linkedin,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <article
      id="resume-preview-content"
      className="space-y-5 p-10 font-sans text-[12px] leading-snug text-neutral-900"
    >
      <header className="space-y-1 border-b border-neutral-300 pb-3">
        <h1 className="text-[28px] font-bold tracking-tight">
          {personal.name || "Seu Nome"}
        </h1>
        {contactLine && (
          <p className="text-[11px] text-neutral-600">{contactLine}</p>
        )}
        {personal.website && (
          <p className="text-[11px] text-neutral-600">{personal.website}</p>
        )}
      </header>

      {personal.summary && (
        <p className="italic text-neutral-700">{personal.summary}</p>
      )}

      {experience.length > 0 && (
        <Section title="Experiencia">
          {experience.map((exp) => (
            <div key={exp.id} className="space-y-1">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-semibold">
                  {exp.company}
                  {exp.role && <span className="font-normal"> — {exp.role}</span>}
                </p>
                <p className="text-[11px] text-neutral-600">
                  {exp.start}
                  {(exp.end || exp.current) &&
                    ` – ${exp.current ? "atual" : exp.end}`}
                </p>
              </div>
              {exp.description && (
                <p className="text-neutral-700">{exp.description}</p>
              )}
              {exp.bullets.length > 0 && (
                <ul className="space-y-0.5 pl-3">
                  {exp.bullets.map((b, i) => (
                    <li key={i} className="text-neutral-700">
                      — {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </Section>
      )}

      {education.length > 0 && (
        <Section title="Formacao">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="flex items-baseline justify-between gap-4"
            >
              <div>
                <p className="font-semibold">{edu.institution}</p>
                <p className="text-neutral-700">
                  {[edu.degree, edu.field].filter(Boolean).join(" — ")}
                </p>
              </div>
              <p className="text-[11px] text-neutral-600">
                {[edu.start, edu.end].filter(Boolean).join(" – ")}
              </p>
            </div>
          ))}
        </Section>
      )}

      {skills.length > 0 && (
        <Section title="Habilidades">
          {skills.map((g) => (
            <p key={g.id}>
              <span className="font-semibold">{g.category}: </span>
              <span className="text-neutral-700">{g.items.join(", ")}</span>
            </p>
          ))}
        </Section>
      )}

      {languages.length > 0 && (
        <Section title="Idiomas">
          <p className="text-neutral-700">
            {languages
              .map((l) => `${l.language}${l.level ? ` (${l.level})` : ""}`)
              .join(" · ")}
          </p>
        </Section>
      )}

      {certifications.length > 0 && (
        <Section title="Certificacoes">
          {certifications.map((c) => (
            <div
              key={c.id}
              className="flex items-baseline justify-between gap-4"
            >
              <p className="text-neutral-700">
                <span className="font-semibold">{c.name}</span>
                {c.issuer && ` — ${c.issuer}`}
              </p>
              <p className="text-[11px] text-neutral-600">{c.date}</p>
            </div>
          ))}
        </Section>
      )}
    </article>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-2">
      <h2 className="border-b border-neutral-300 pb-1 text-[11px] font-bold uppercase tracking-wider text-neutral-700">
        {title}
      </h2>
      <div className="space-y-2.5">{children}</div>
    </section>
  );
}
