import type { CVData } from "@/types/cv";
import type { TFunction } from "@/hooks/use-translations";

const COLORS = {
  primary: "#8B4513",
  text: "#2d2d2d",
  muted: "#666666",
  light: "#f5f0eb",
  border: "#d4c5b0",
};

export default function ClassicTemplate({ data, t }: { data: CVData; t: TFunction }) {
  const { personalInfo, experience, education, skills, languages } = data;

  return (
    <div
      style={{
        width: "210mm",
        minHeight: "297mm",
        fontFamily: "'Times New Roman', Times, serif",
        color: COLORS.text,
        padding: "40px 50px",
        background: COLORS.light,
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: "24px",
          paddingBottom: "16px",
          borderBottom: `2px solid ${COLORS.primary}`,
        }}
      >
        <h1
          style={{
            fontSize: "28px",
            fontWeight: 700,
            color: COLORS.primary,
            marginBottom: "4px",
          }}
        >
          {personalInfo.name}
        </h1>
        <p style={{ fontSize: "15px", color: COLORS.muted, marginBottom: "8px" }}>
          {personalInfo.title}
        </p>
        <div
          style={{
            fontSize: "12px",
            color: COLORS.muted,
            display: "flex",
            justifyContent: "center",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.website && <span>{personalInfo.website}</span>}
        </div>
      </div>

      {personalInfo.summary && (
        <div style={{ marginBottom: "20px" }}>
          <p
            style={{
              fontSize: "13px",
              lineHeight: 1.6,
              color: COLORS.muted,
              fontStyle: "italic",
              textAlign: "center",
            }}
          >
            {personalInfo.summary}
          </p>
        </div>
      )}

      <div style={{ marginBottom: "20px" }}>
        <h3
          style={{
            fontSize: "14px",
            fontWeight: 700,
            color: COLORS.primary,
            textTransform: "uppercase",
            letterSpacing: "1.5px",
            marginBottom: "10px",
            borderBottom: `1px solid ${COLORS.border}`,
            paddingBottom: "4px",
          }}
        >
          {t("template.experience")}
        </h3>
        {experience.map((exp) => (
          <div key={exp.id} style={{ marginBottom: "14px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
              }}
            >
              <div>
                <span style={{ fontWeight: 700, fontSize: "14px" }}>
                  {exp.position}
                </span>
                <span style={{ fontSize: "13px", color: COLORS.muted }}>
                  , {exp.company}
                </span>
              </div>
              <span style={{ fontSize: "12px", color: COLORS.muted, whiteSpace: "nowrap" }}>
                {exp.startDate} - {exp.current ? t("template.current") : exp.endDate}
              </span>
            </div>
            <p style={{ fontSize: "12px", lineHeight: 1.5, color: COLORS.muted, marginTop: "3px" }}>
              {exp.description}
            </p>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: "20px" }}>
        <h3
          style={{
            fontSize: "14px",
            fontWeight: 700,
            color: COLORS.primary,
            textTransform: "uppercase",
            letterSpacing: "1.5px",
            marginBottom: "10px",
            borderBottom: `1px solid ${COLORS.border}`,
            paddingBottom: "4px",
          }}
        >
          {t("template.education")}
        </h3>
        {education.map((edu) => (
          <div key={edu.id} style={{ marginBottom: "10px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
              }}
            >
              <div>
                <span style={{ fontWeight: 700, fontSize: "14px" }}>
                  {edu.degree} in {edu.field}
                </span>
              </div>
              <span style={{ fontSize: "12px", color: COLORS.muted, whiteSpace: "nowrap" }}>
                {edu.startDate} - {edu.endDate}
              </span>
            </div>
            <p style={{ fontSize: "12px", color: COLORS.muted }}>
              {edu.institution}
              {edu.gpa ? ` — GPA: ${edu.gpa}` : ""}
            </p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "40px" }}>
        <div style={{ flex: 1 }}>
          <h3
            style={{
              fontSize: "14px",
              fontWeight: 700,
              color: COLORS.primary,
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              marginBottom: "8px",
              borderBottom: `1px solid ${COLORS.border}`,
              paddingBottom: "4px",
            }}
          >
            {t("template.skills")}
          </h3>
          <div style={{ fontSize: "12px", display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {skills.map((skill) => (
              <span
                key={skill.id}
                style={{
                  background: COLORS.border,
                  padding: "2px 8px",
                  borderRadius: "3px",
                  fontSize: "12px",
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
                fontSize: "14px",
                fontWeight: 700,
                color: COLORS.primary,
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                marginBottom: "8px",
                borderBottom: `1px solid ${COLORS.border}`,
                paddingBottom: "4px",
              }}
            >
              {t("template.languages")}
            </h3>
            <div style={{ fontSize: "12px", display: "flex", flexDirection: "column", gap: "3px" }}>
              {languages.map((lang) => (
                <div key={lang.id} style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: 600 }}>{lang.name}</span>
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
