import type { CVData } from "@/types/cv";
import type { TFunction } from "@/hooks/use-translations";

const C = {
  text: "#111827",
  muted: "#6b7280",
  border: "#e5e7eb",
  accent: "#374151",
};

export default function CompactTemplate({ data, t }: { data: CVData; t: TFunction }) {
  const { personalInfo, experience, education, skills, languages } = data;

  return (
    <div
      style={{
        width: "210mm",
        minHeight: "297mm",
        fontFamily: "'Inter', system-ui, sans-serif",
        color: C.text,
        padding: "28px 32px",
        fontSize: "10px",
        lineHeight: 1.4,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "12px",
          paddingBottom: "8px",
          borderBottom: `2px solid ${C.accent}`,
        }}
      >
        <div>
          <h1 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "1px" }}>
            {personalInfo.name}
          </h1>
          <p style={{ fontSize: "11px", color: C.muted }}>{personalInfo.title}</p>
        </div>
        <div style={{ fontSize: "9px", color: C.muted, textAlign: "right", lineHeight: 1.6 }}>
          {personalInfo.email && <div>{personalInfo.email}</div>}
          {personalInfo.phone && <div>{personalInfo.phone}</div>}
          {personalInfo.location && <div>{personalInfo.location}</div>}
        </div>
      </div>

      {personalInfo.summary && (
        <p style={{ fontSize: "10px", color: C.muted, marginBottom: "10px", lineHeight: 1.5 }}>
          {personalInfo.summary}
        </p>
      )}

      <div style={{ marginBottom: "10px" }}>
        <h3
          style={{
            fontSize: "9px",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "1.5px",
            color: C.accent,
            marginBottom: "4px",
          }}
        >
          {t("template.experience")}
        </h3>
        {experience.map((exp) => (
          <div key={exp.id} style={{ marginBottom: "6px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontWeight: 600, fontSize: "10px" }}>
                {exp.position}
                <span style={{ fontWeight: 400, color: C.muted }}> — {exp.company}</span>
              </span>
              <span style={{ fontSize: "9px", color: C.muted, whiteSpace: "nowrap" }}>
                {exp.startDate} – {exp.current ? t("template.current") : exp.endDate}
              </span>
            </div>
            <p style={{ fontSize: "9px", color: C.muted, marginTop: "1px" }}>{exp.description}</p>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: "10px" }}>
        <h3
          style={{
            fontSize: "9px",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "1.5px",
            color: C.accent,
            marginBottom: "4px",
          }}
        >
          {t("template.education")}
        </h3>
        {education.map((edu, i, arr) => (
          <span key={edu.id} style={{ fontSize: "9px", color: C.muted }}>
            {edu.degree} in {edu.field} — {edu.institution}
            {i < arr.length - 1 ? " · " : ""}
          </span>
        ))}
      </div>

      <div style={{ display: "flex", gap: "24px" }}>
        <div>
          <h3
            style={{
              fontSize: "9px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              color: C.accent,
              marginBottom: "3px",
            }}
          >
            {t("template.skills")}
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "2px" }}>
            {skills.map((s) => (
              <span
                key={s.id}
                style={{
                  fontSize: "9px",
                  padding: "1px 6px",
                  background: "#f3f4f6",
                  borderRadius: "2px",
                  color: C.muted,
                }}
              >
                {s.name}
              </span>
            ))}
          </div>
        </div>
        {languages.length > 0 && (
          <div>
            <h3
              style={{
                fontSize: "9px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                color: C.accent,
                marginBottom: "3px",
              }}
            >
              {t("template.languages")}
            </h3>
            {languages.map((l) => (
              <span key={l.id} style={{ fontSize: "9px", color: C.muted }}>
                {l.name} ({l.level})
                {languages.indexOf(l) < languages.length - 1 ? " · " : ""}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
