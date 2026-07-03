import type { CVData } from "@/types/cv";
import type { TFunction } from "@/hooks/use-translations";

const COLORS = {
  text: "#1a1a1a",
  muted: "#888888",
  border: "#e5e5e5",
  accent: "#333333",
};

export default function MinimalistTemplate({ data, t }: { data: CVData; t: TFunction }) {
  const { personalInfo, experience, education, skills, languages } = data;

  return (
    <div
      style={{
        width: "210mm",
        minHeight: "297mm",
        fontFamily: "Inter, system-ui, sans-serif",
        color: COLORS.text,
        padding: "50px 60px",
        background: "#ffffff",
      }}
    >
      <div style={{ marginBottom: "32px" }}>
        <h1
          style={{
            fontSize: "32px",
            fontWeight: 300,
            letterSpacing: "-0.5px",
            marginBottom: "4px",
          }}
        >
          {personalInfo.name}
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: COLORS.muted,
            fontWeight: 400,
            marginBottom: "12px",
          }}
        >
          {personalInfo.title}
        </p>
        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: "11px",
            color: COLORS.muted,
            textTransform: "uppercase",
            letterSpacing: "1px",
          }}
        >
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </div>

      {personalInfo.summary && (
        <div style={{ marginBottom: "28px" }}>
          <p
            style={{
              fontSize: "12px",
              lineHeight: 1.8,
              color: COLORS.muted,
            }}
          >
            {personalInfo.summary}
          </p>
        </div>
      )}

      <div style={{ marginBottom: "28px" }}>
        <h3
          style={{
            fontSize: "10px",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "2px",
            color: COLORS.accent,
            marginBottom: "14px",
          }}
        >
          {t("template.experience")}
        </h3>
        {experience.map((exp, i) => (
          <div
            key={exp.id}
            style={{
              marginBottom: "16px",
              paddingBottom: i < experience.length - 1 ? "16px" : 0,
              borderBottom:
                i < experience.length - 1 ? `1px solid ${COLORS.border}` : "none",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "4px",
              }}
            >
              <span style={{ fontSize: "13px", fontWeight: 500 }}>
                {exp.position}
                <span style={{ color: COLORS.muted, fontWeight: 400 }}>
                  {" "}
                  — {exp.company}
                </span>
              </span>
              <span style={{ fontSize: "11px", color: COLORS.muted, whiteSpace: "nowrap" }}>
                {exp.startDate} – {exp.current ? t("template.current") : exp.endDate}
              </span>
            </div>
            <p style={{ fontSize: "11px", lineHeight: 1.6, color: COLORS.muted }}>
              {exp.description}
            </p>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: "28px" }}>
        <h3
          style={{
            fontSize: "10px",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "2px",
            color: COLORS.accent,
            marginBottom: "14px",
          }}
        >
          {t("template.education")}
        </h3>
        {education.map((edu, i) => (
          <div
            key={edu.id}
            style={{
              marginBottom: "10px",
              paddingBottom: i < education.length - 1 ? "10px" : 0,
              borderBottom:
                i < education.length - 1 ? `1px solid ${COLORS.border}` : "none",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "2px",
              }}
            >
              <span style={{ fontSize: "13px", fontWeight: 500 }}>
                {edu.degree} en {edu.field}
              </span>
              <span style={{ fontSize: "11px", color: COLORS.muted, whiteSpace: "nowrap" }}>
                {edu.startDate} – {edu.endDate}
              </span>
            </div>
            <p style={{ fontSize: "11px", color: COLORS.muted }}>{edu.institution}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "40px" }}>
        <div style={{ flex: 1 }}>
          <h3
            style={{
              fontSize: "10px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "2px",
              color: COLORS.accent,
              marginBottom: "10px",
            }}
          >
            {t("template.skills")}
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {skills.map((skill) => (
              <span
                key={skill.id}
                style={{
                  fontSize: "11px",
                  padding: "2px 10px",
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: "12px",
                  color: COLORS.muted,
                }}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>

        {languages.length > 0 && (
          <div style={{ flex: 1 }}>
            <h3
              style={{
                fontSize: "10px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "2px",
                color: COLORS.accent,
                marginBottom: "10px",
              }}
            >
              {t("template.languages")}
            </h3>
            <div style={{ fontSize: "11px", display: "flex", flexDirection: "column", gap: "4px" }}>
              {languages.map((lang) => (
                <div key={lang.id} style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>{lang.name}</span>
                  <span style={{ color: COLORS.muted }}>{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
