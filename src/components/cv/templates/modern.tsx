import type { CVData } from "@/types/cv";
import type { TFunction } from "@/hooks/use-translations";

const COLORS = {
  sidebar: "#1e3a5f",
  accent: "#2563eb",
  text: "#1f2937",
  muted: "#6b7280",
  light: "#f8fafc",
  white: "#ffffff",
};

export default function ModernTemplate({ data, t }: { data: CVData; t: TFunction }) {
  const { personalInfo, experience, education, skills, languages } = data;

  return (
    <div
      style={{
        display: "flex",
        width: "210mm",
        minHeight: "297mm",
        fontFamily: "Inter, system-ui, sans-serif",
        color: COLORS.text,
      }}
    >
      <div
        style={{
          width: "35%",
          background: COLORS.sidebar,
          color: COLORS.white,
          padding: "30px 20px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        {personalInfo.photo && (
          <div style={{ textAlign: "center", marginBottom: "8px" }}>
            <img
              src={personalInfo.photo}
              alt=""
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid rgba(255,255,255,0.3)",
              }}
            />
          </div>
        )}

        <div>
          <h1
            style={{
              fontSize: "22px",
              fontWeight: 700,
              marginBottom: "4px",
              lineHeight: 1.2,
            }}
          >
            {personalInfo.name}
          </h1>
          <p style={{ fontSize: "13px", opacity: 0.85 }}>
            {personalInfo.title}
          </p>
        </div>

        <div>
          <h3
            style={{
              fontSize: "11px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "1px",
              marginBottom: "10px",
              opacity: 0.7,
            }}
          >
            {t("template.contact")}
          </h3>
          <div style={{ fontSize: "12px", display: "flex", flexDirection: "column", gap: "6px" }}>
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.location && <span>{personalInfo.location}</span>}
            {personalInfo.website && <span>{personalInfo.website}</span>}
          </div>
        </div>

        <div>
          <h3
            style={{
              fontSize: "11px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "1px",
              marginBottom: "10px",
              opacity: 0.7,
            }}
          >
            {t("template.skills")}
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {skills.map((skill) => (
              <div key={skill.id}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "12px",
                    marginBottom: "3px",
                  }}
                >
                  <span>{skill.name}</span>
                </div>
                <div
                  style={{
                    height: "5px",
                    background: "rgba(255,255,255,0.2)",
                    borderRadius: "3px",
                  }}
                >
                  <div
                    style={{
                      width: `${(skill.level / 5) * 100}%`,
                      height: "100%",
                      background: COLORS.white,
                      borderRadius: "3px",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {languages.length > 0 && (
          <div>
            <h3
              style={{
                fontSize: "11px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: "10px",
                opacity: 0.7,
              }}
            >
              {t("template.languages")}
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              {languages.map((lang) => (
                <div
                  key={lang.id}
                  style={{
                    fontSize: "12px",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>{lang.name}</span>
                  <span style={{ opacity: 0.7 }}>{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div style={{ flex: 1, padding: "30px 28px" }}>
        {personalInfo.summary && (
          <div style={{ marginBottom: "24px" }}>
            <h3
              style={{
                fontSize: "13px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "1px",
                color: COLORS.accent,
                marginBottom: "8px",
              }}
            >
              {t("template.profile")}
            </h3>
            <p style={{ fontSize: "12px", lineHeight: 1.6, color: COLORS.muted }}>
              {personalInfo.summary}
            </p>
          </div>
        )}

        <div style={{ marginBottom: "24px" }}>
          <h3
            style={{
              fontSize: "13px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "1px",
              color: COLORS.accent,
              marginBottom: "12px",
            }}
          >
            {t("template.experience")}
          </h3>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: "16px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <div>
                  <span style={{ fontWeight: 600, fontSize: "13px" }}>
                    {exp.position}
                  </span>
                  <span style={{ fontSize: "12px", color: COLORS.muted }}>
                    {" "}
                    — {exp.company}
                  </span>
                </div>
                <span style={{ fontSize: "11px", color: COLORS.muted, whiteSpace: "nowrap" }}>
                  {exp.startDate} - {exp.current ? t("template.current") : exp.endDate}
                </span>
              </div>
              <p style={{ fontSize: "12px", lineHeight: 1.5, color: COLORS.muted, marginTop: "4px" }}>
                {exp.description}
              </p>
            </div>
          ))}
        </div>

        <div>
          <h3
            style={{
              fontSize: "13px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "1px",
              color: COLORS.accent,
              marginBottom: "12px",
            }}
          >
            {t("template.education")}
          </h3>
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: "12px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <div>
                  <span style={{ fontWeight: 600, fontSize: "13px" }}>
                    {edu.degree} en {edu.field}
                  </span>
                </div>
                <span style={{ fontSize: "11px", color: COLORS.muted, whiteSpace: "nowrap" }}>
                  {edu.startDate} - {edu.endDate}
                </span>
              </div>
              <p style={{ fontSize: "12px", color: COLORS.muted }}>
                {edu.institution}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
