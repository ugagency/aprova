import type { ResumeContent } from "@/types";

const NAVY = "#1e3a5f";
const SIDE_BG = "#eef2f7";

const root: React.CSSProperties = {
  width: "100%",
  minHeight: "100%",
  fontFamily: "Arial, sans-serif",
  fontSize: 11,
  color: "#222",
  lineHeight: 1.45,
  background: "#fff",
};

const headerStyle: React.CSSProperties = {
  background: NAVY,
  color: "#fff",
  padding: "28px 32px",
};

const grid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "32% 68%",
};

const leftCol: React.CSSProperties = {
  background: SIDE_BG,
  padding: "24px 20px",
};

const rightCol: React.CSSProperties = {
  padding: "24px 28px",
};

const sectionTitle: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.1em",
  color: NAVY,
  borderBottom: `1px solid ${NAVY}`,
  paddingBottom: 3,
  marginBottom: 8,
  marginTop: 0,
};

const sectionWrap: React.CSSProperties = {
  marginBottom: 18,
};

export function TemplateCorporate({ content }: { content: ResumeContent }) {
  const {
    personal,
    experience,
    education,
    skills,
    languages,
    certifications,
  } = content;
  const currentRole = experience[0]?.role ?? "";
  const contactLine = [personal.email, personal.phone, personal.location]
    .filter(Boolean)
    .join(" · ");

  return (
    <div id="resume-preview-content" style={root}>
      <header style={headerStyle}>
        <h1 style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>
          {personal.name || "Seu Nome"}
        </h1>
        {currentRole && (
          <p style={{ fontSize: 14, marginTop: 4, marginBottom: 6, opacity: 0.9 }}>
            {currentRole}
          </p>
        )}
        {contactLine && (
          <p style={{ fontSize: 11, margin: 0, opacity: 0.85 }}>{contactLine}</p>
        )}
      </header>

      <div style={grid}>
        <aside style={leftCol}>
          {skills.length > 0 && (
            <section style={sectionWrap}>
              <h2 style={sectionTitle}>Habilidades</h2>
              {skills.map((g) => (
                <div key={g.id} style={{ marginBottom: 8 }}>
                  <p style={{ fontWeight: 700, margin: "0 0 2px 0" }}>{g.category}</p>
                  <p style={{ margin: 0 }}>{g.items.join(", ")}</p>
                </div>
              ))}
            </section>
          )}

          {languages.length > 0 && (
            <section style={sectionWrap}>
              <h2 style={sectionTitle}>Idiomas</h2>
              {languages.map((l) => (
                <p key={l.id} style={{ margin: "2px 0" }}>
                  <span style={{ fontWeight: 700 }}>{l.language}</span>
                  {l.level && ` — ${l.level}`}
                </p>
              ))}
            </section>
          )}

          {certifications.length > 0 && (
            <section style={sectionWrap}>
              <h2 style={sectionTitle}>Certificacoes</h2>
              {certifications.map((c) => (
                <div key={c.id} style={{ marginBottom: 6 }}>
                  <p style={{ fontWeight: 700, margin: 0 }}>{c.name}</p>
                  {c.issuer && (
                    <p style={{ margin: 0, fontSize: 10, color: "#555" }}>
                      {c.issuer}
                      {c.date && ` · ${c.date}`}
                    </p>
                  )}
                </div>
              ))}
            </section>
          )}

          {(personal.linkedin || personal.website) && (
            <section style={sectionWrap}>
              <h2 style={sectionTitle}>Links</h2>
              {personal.linkedin && (
                <p style={{ margin: "2px 0", wordBreak: "break-all" }}>
                  {personal.linkedin}
                </p>
              )}
              {personal.website && (
                <p style={{ margin: "2px 0", wordBreak: "break-all" }}>
                  {personal.website}
                </p>
              )}
            </section>
          )}
        </aside>

        <main style={rightCol}>
          {personal.summary && (
            <section style={sectionWrap}>
              <h2 style={sectionTitle}>Resumo</h2>
              <p style={{ margin: 0 }}>{personal.summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section style={sectionWrap}>
              <h2 style={sectionTitle}>Experiencia</h2>
              {experience.map((exp) => (
                <div key={exp.id} style={{ marginBottom: 12 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                      alignItems: "baseline",
                    }}
                  >
                    <p style={{ fontWeight: 700, margin: 0 }}>
                      {exp.company}
                      {exp.role && (
                        <span style={{ fontWeight: 400 }}> — {exp.role}</span>
                      )}
                    </p>
                    <p style={{ fontSize: 10, color: "#555", margin: 0, whiteSpace: "nowrap" }}>
                      {exp.start}
                      {(exp.end || exp.current) &&
                        ` – ${exp.current ? "atual" : exp.end}`}
                    </p>
                  </div>
                  {exp.description && (
                    <p style={{ margin: "4px 0 4px 0" }}>{exp.description}</p>
                  )}
                  {exp.bullets.length > 0 && (
                    <ul
                      style={{
                        margin: "4px 0 0 0",
                        padding: 0,
                        listStyle: "none",
                      }}
                    >
                      {exp.bullets.map((b, i) => (
                        <li key={i} style={{ margin: "2px 0", paddingLeft: 14, position: "relative" }}>
                          <span style={{ position: "absolute", left: 0, color: NAVY }}>■</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </section>
          )}

          {education.length > 0 && (
            <section style={sectionWrap}>
              <h2 style={sectionTitle}>Formacao</h2>
              {education.map((edu) => (
                <div
                  key={edu.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 12,
                    alignItems: "baseline",
                    marginBottom: 6,
                  }}
                >
                  <div>
                    <p style={{ fontWeight: 700, margin: 0 }}>{edu.institution}</p>
                    <p style={{ margin: 0 }}>
                      {[edu.degree, edu.field].filter(Boolean).join(" — ")}
                    </p>
                  </div>
                  <p style={{ fontSize: 10, color: "#555", margin: 0, whiteSpace: "nowrap" }}>
                    {[edu.start, edu.end].filter(Boolean).join(" – ")}
                  </p>
                </div>
              ))}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default TemplateCorporate;
