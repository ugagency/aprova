const root: React.CSSProperties = {
  width: 794,
  minHeight: 1123,
  background: "#fff",
  padding: "60px 70px",
  fontFamily: "Georgia, 'Times New Roman', serif",
  fontSize: 13,
  lineHeight: 1.7,
  color: "#1a1a1a",
  boxSizing: "border-box",
};

const dateRow: React.CSSProperties = {
  textAlign: "right",
  marginBottom: 36,
  fontSize: 12,
  color: "#444",
};

const paragraph: React.CSSProperties = {
  margin: "0 0 16px 0",
  textAlign: "justify",
};

const signature: React.CSSProperties = {
  marginTop: 28,
  margin: 0,
};

const signatureName: React.CSSProperties = {
  marginTop: 32,
  fontWeight: 700,
};

function formatDate(): string {
  return new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function CoverLetterPreview({
  text,
  candidateName,
  companyName,
}: {
  text: string;
  candidateName: string;
  companyName: string;
}) {
  // Normalizar quebras: paragrafos separados por linha em branco
  const paragraphs = text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  // Remover "Atenciosamente," + nome do final se ja estiver no texto
  // para nao duplicar com a assinatura abaixo
  const last = paragraphs[paragraphs.length - 1] ?? "";
  const hasSignatureInText = /atenciosamente,?\s*\n*.+$/i.test(last);
  const bodyParagraphs = hasSignatureInText
    ? paragraphs.slice(0, -1)
    : paragraphs;

  return (
    <div id="cover-letter-preview-content" style={root}>
      <p style={dateRow}>{formatDate()}</p>

      {bodyParagraphs.map((p, i) => (
        <p key={i} style={paragraph}>
          {p}
        </p>
      ))}

      <p style={signature}>Atenciosamente,</p>
      <p style={signatureName}>{candidateName || "—"}</p>

      {/* companyName ja esta dentro do texto; deixado aqui apenas como referencia semantica */}
      <p style={{ display: "none" }}>{companyName}</p>
    </div>
  );
}
