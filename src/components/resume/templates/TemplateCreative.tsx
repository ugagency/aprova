import type { ResumeContent } from "@/types";

const INDIGO = "#6366f1";
const INDIGO_DARK = "#4f46e5";

const root: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "220px 1fr",
  width: "100%",
  minHeight: "100%",
  fontFamily: "Arial, sans-serif",
  fontSize: 11,
  color: "#222",
  lineHeight: 1.5,
  background: "#fff",
};

const sidebar: React.CSSProperties = {
  background: INDIGO,
  color: "#fff",
  padding: "28px 18px",
};

const avatarWrap: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
  marginBottom: 16,
};

const avatar: React.CSSProperties = {
  width: 60,
  height: 60,
  borderRadius: "50%",
  background: "#fff",
  color: INDIGO_DARK,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 22,
  fontWeight: 700,
  fontFamily: "Arial, sans-serif",
};

const sideName: React.CSSProperties = {
  fontSize: 18,
  fontWeight: 700,
  margin: 0,
  textAlign: "center",
};

const sideRole: React.CSSProperties = {
  fontSize: 11,
  margin: "2px 0 14px 0",
  textAlign: "center",
  opacity: 0.92,
};

const contactRow: React.CSSProperties = {
  margin: "4px 0",
  fontSize: 10.5,
  display: "flex",
  alignItems: "center",
  gap: 6,
  wordBreak: "break-all",
};

const sideSection: React.CSSProperties = {
  marginTop: 18,
};

const sideTitle: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  margin: "0 0 6px 0",
  opacity: 0.9,
};

const tag: React.CSSProperties = {
  display: "inline-block",
  background: "rgba(255,255,255,0.15)",
  padding: "2px 8px",
  borderRadius: 10,
  margin: "2px 4px 2px 0",
  fontSize: 10,
};

const body: React.CSSProperties = {
  padding: "32px 32px",
};

const bodyTitle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 700,
  color: INDIGO,
  borderBottom: `2px solid ${INDIGO}`,
  paddingBottom: 4,
  marginTop: 0,
  marginBottom: 10,
};

const bodySection: React.CSSProperties = {
  marginBottom: 18,
};

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function TemplateCreative({ content }: { content: ResumeContent }) {
  const {
    personal,
    experience,
    education,
    skills,
    languages,
    certifications,
  } = content;
  const currentRole = experience[0]?.role ?? "";

  return (
    <div id="resume-preview-content" style={root}>
      <aside style={sidebar}>
        <div style={avatarWrap}>
          <div style={avatar}>{initials(personal.name || "??")}</div>
        </div>
        <h1 style={sideName}>{personal.name || "Seu Nome"}</h1>
        {currentRole && <p style={sideRole}>{currentRole}</p>}

        <div>
          {personal.email && (
            <p style={contactRow}>
              <span>✉</span>
              {personal.email}
            </p>
          )}
          {personal.phone && (
            <p style={contactRow}>
              <span>☎</span>
              {personal.phone}
            </p>
          )}
          {personal.location && (
            <p style={contactRow}>
              <span>📍</span>
              {personal.location}
            </p>
          )}
          {personal.linkedin && (
            <p style={contactRow}>
              <span>🔗</span>
              {personal.linkedin}
            </p>
          )}
          {personal.website && (
            <p style={contactRow}>
              <span>🔗</span>
              {personal.website}
            </p>
          )}
        </div>

        {skills.length > 0 && (
          <section style={sideSection}>
            <h2 style={sideTitle}>Habilidades</h2>
            {skills.map((g) => (
              <div key={g.id} style={{ marginBottom: 6 }}>
                <p style={{ fontWeight: 700, margin: "0 0 2px 0", fontSize: 10.5 }}>
                  {g.category}
                </p>
                <div>
                  {g.items.map((it, i) => (
                    <span key={i} style={tag}>
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}

        {languages.length > 0 && (
          <section style={sideSection}>
            <h2 style={sideTitle}>Idiomas</h2>
            {languages.map((l) => (
              <p key={l.id} style={{ margin: "2px 0", fontSize: 10.5 }}>
                <span style={{ fontWeight: 700 }}>{l.language}</span>
                {l.level && ` · ${l.level}`}
              </p>
            ))}
          </section>
        )}

        {certifications.length > 0 && (
          <section style={sideSection}>
            <h2 style={sideTitle}>Certificacoes</h2>
            {certifications.map((c) => (
              <div key={c.id} style={{ marginBottom: 5, fontSize: 10.5 }}>
                <p style={{ fontWeight: 700, margin: 0 }}>{c.name}</p>
                {c.issuer && (
                  <p style={{ margin: 0, opacity: 0.85 }}>
                    {c.issuer}
                    {c.date && ` · ${c.date}`}
                  </p>
                )}
              </div>
            ))}
          </section>
        )}
      </aside>

      <main style={body}>
        {personal.summary && (
          <section style={bodySection}>
            <h2 style={bodyTitle}>Resumo</h2>
            <p style={{ margin: 0 }}>{personal.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section style={bodySection}>
            <h2 style={bodyTitle}>Experiencia</h2>
            <div
              style={{
                position: "relative",
                paddingLeft: 18,
                borderLeft: `2px solid ${INDIGO}`,
              }}
            >
              {experience.map((exp) => (
                <div key={exp.id} style={{ position: "relative", marginBottom: 14 }}>
                  <span
                    style={{
                      position: "absolute",
                      left: -25,
                      top: 4,
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: INDIGO,
                    }}
                  />
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                      alignItems: "baseline",
                    }}
                  >
                    <p style={{ margin: 0, fontWeight: 700 }}>
                      {exp.role || exp.company}
                      {exp.role && exp.company && (
                        <span style={{ fontWeight: 400 }}> · {exp.company}</span>
                      )}
                    </p>
                    <p style={{ fontSize: 10, color: "#666", margin: 0, whiteSpace: "nowrap" }}>
                      {exp.start}
                      {(exp.end || exp.current) &&
                        ` – ${exp.current ? "atual" : exp.end}`}
                    </p>
                  </div>
                  {exp.description && (
                    <p style={{ margin: "3px 0 3px 0" }}>{exp.description}</p>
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
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section style={bodySection}>
            <h2 style={bodyTitle}>Formacao</h2>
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
                  <p style={{ margin: 0, fontWeight: 700 }}>{edu.institution}</p>
                  <p style={{ margin: 0 }}>
                    {[edu.degree, edu.field].filter(Boolean).join(" — ")}
                  </p>
                </div>
                <p style={{ fontSize: 10, color: "#666", margin: 0, whiteSpace: "nowrap" }}>
                  {[edu.start, edu.end].filter(Boolean).join(" – ")}
                </p>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default TemplateCreative;
