import type { ResumeContent } from "@/types";

const root: React.CSSProperties = {
  width: "100%",
  minHeight: "100%",
  padding: "44px 56px",
  fontFamily: "Georgia, 'Times New Roman', serif",
  fontSize: 11,
  color: "#1a1a1a",
  lineHeight: 1.55,
  background: "#fff",
};

const name: React.CSSProperties = {
  fontFamily: "'Courier New', Courier, monospace",
  fontSize: 32,
  fontWeight: 400,
  margin: 0,
  letterSpacing: -0.5,
};

const contact: React.CSSProperties = {
  margin: "4px 0 0 0",
  fontSize: 11,
  color: "#444",
};

const section: React.CSSProperties = {
  marginTop: 24,
};

const sectionTitle: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: "#333",
  margin: "0 0 8px 0",
};

const item: React.CSSProperties = {
  marginBottom: 10,
};

const itemHeader: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  gap: 12,
  alignItems: "baseline",
};

const dateText: React.CSSProperties = {
  fontSize: 10,
  color: "#666",
  whiteSpace: "nowrap",
};

export function TemplateMinimal({ content }: { content: ResumeContent }) {
  const {
    personal,
    experience,
    education,
    skills,
    languages,
    certifications,
  } = content;
  const contactLine = [personal.email, personal.phone, personal.location]
    .filter(Boolean)
    .join(" · ");
  const linksLine = [personal.linkedin, personal.website]
    .filter(Boolean)
    .join(" · ");

  return (
    <div id="resume-preview-content" style={root}>
      <header>
        <h1 style={name}>{personal.name || "Seu Nome"}</h1>
        {contactLine && <p style={contact}>{contactLine}</p>}
        {linksLine && <p style={contact}>{linksLine}</p>}
      </header>

      {personal.summary && (
        <section style={section}>
          <p style={{ margin: 0 }}>{personal.summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section style={section}>
          <h2 style={sectionTitle}>Experiencia</h2>
          {experience.map((exp) => (
            <div key={exp.id} style={item}>
              <div style={itemHeader}>
                <p style={{ margin: 0, fontWeight: 600 }}>
                  {exp.company}
                  {exp.role && <span style={{ fontWeight: 400 }}> · {exp.role}</span>}
                </p>
                <p style={dateText}>
                  {exp.start}
                  {(exp.end || exp.current) &&
                    ` – ${exp.current ? "atual" : exp.end}`}
                </p>
              </div>
              {exp.description && (
                <p style={{ margin: "3px 0 0 0" }}>{exp.description}</p>
              )}
              {exp.bullets.length > 0 && (
                <ul style={{ margin: "3px 0 0 0", paddingLeft: 14, listStyle: "disc" }}>
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {education.length > 0 && (
        <section style={section}>
          <h2 style={sectionTitle}>Formacao</h2>
          {education.map((edu) => (
            <div key={edu.id} style={{ ...itemHeader, marginBottom: 4 }}>
              <p style={{ margin: 0 }}>
                <span style={{ fontWeight: 600 }}>{edu.institution}</span>
                {(edu.degree || edu.field) &&
                  ` · ${[edu.degree, edu.field].filter(Boolean).join(" — ")}`}
              </p>
              <p style={dateText}>
                {[edu.start, edu.end].filter(Boolean).join(" – ")}
              </p>
            </div>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section style={section}>
          <h2 style={sectionTitle}>Habilidades</h2>
          {skills.map((g) => (
            <p key={g.id} style={{ margin: "2px 0" }}>
              <span style={{ fontWeight: 600 }}>{g.category}:</span> {g.items.join(", ")}
            </p>
          ))}
        </section>
      )}

      {languages.length > 0 && (
        <section style={section}>
          <h2 style={sectionTitle}>Idiomas</h2>
          <p style={{ margin: 0 }}>
            {languages
              .map((l) => `${l.language}${l.level ? ` (${l.level})` : ""}`)
              .join(" · ")}
          </p>
        </section>
      )}

      {certifications.length > 0 && (
        <section style={section}>
          <h2 style={sectionTitle}>Certificacoes</h2>
          <p style={{ margin: 0 }}>
            {certifications
              .map(
                (c) =>
                  `${c.name}${c.issuer ? ` (${c.issuer})` : ""}${c.date ? `, ${c.date}` : ""}`,
              )
              .join(" · ")}
          </p>
        </section>
      )}
    </div>
  );
}

export default TemplateMinimal;
