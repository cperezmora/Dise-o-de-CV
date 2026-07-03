import type { CVData } from "@/types/cv";
import type { TFunction } from "@/hooks/use-translations";

const C = {
  gold: "#c9a84c",
  dark: "#1a1a2e",
  text: "#2d2d2d",
  muted: "#7a7a7a",
  light: "#faf8f5",
  border: "#e8e0d0",
};

export default function ExecutiveTemplate({ data, t }: { data: CVData; t: TFunction }) {
  const { personalInfo, experience, education, skills, languages } = data;

  return (
    <div
      style={{
        width: "210mm",
        minHeight: "297mm",
        fontFamily: "'Playfair Display', Georgia, serif",
        color: C.text,
        background: "#ffffff",
      }}
    >
      <div
        style={{
          background: `linear-gradient(180deg, ${C.dark} 0%, #16213e 100%)`,
          padding: "36px 44px 28px",
          color: "#ffffff",
          borderBottom: `3px solid ${C.gold}`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <h1 style={{ fontSize: "30px", fontWeight: 700, letterSpacing: "1px", marginBottom: "4px" }}>
              {personalInfo.name}
            </h1>
            <p style={{ fontSize: "14px", color: C.gold, fontStyle: "italic", marginBottom: "12px" }}>
              {personalInfo.title}
            </p>
            <div style={{ display: "flex", gap: "20px", fontSize: "11px", opacity: 0.8 }}>
              {personalInfo.email && <span>{personalInfo.email}</span>}
              {personalInfo.phone && <span>{personalInfo.phone}</span>}
              {personalInfo.location && <span>{personalInfo.location}</span>}
            </div>
          </div>
          {personalInfo.photo && (
            <img
              src={personalInfo.photo}
              alt=""
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                objectFit: "cover",
                border: `2px solid ${C.gold}`,
              }}
            />
          )}
        </div>
      </div>

      <div style={{ padding: "28px 44px" }}>
        {personalInfo.summary && (
          <div
            style={{
              borderLeft: `3px solid ${C.gold}`,
              paddingLeft: "16px",
              marginBottom: "24px",
            }}
          >
            <p style={{ fontSize: "12px", lineHeight: 1.7, color: C.muted, fontStyle: "italic" }}>
              {personalInfo.summary}
            </p>
          </div>
        )}

        <div style={{ marginBottom: "22px" }}>
          <h3
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: C.dark,
              textTransform: "uppercase",
              letterSpacing: "3px",
              marginBottom: "12px",
              borderBottom: `1px solid ${C.border}`,
              paddingBottom: "6px",
            }}
          >
            {t("template.experience")}
          </h3>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "2px" }}>
                <div>
                  <span style={{ fontWeight: 700, fontSize: "13px", color: C.dark }}>{exp.position}</span>
                  <span style={{ fontSize: "12px", color: C.muted }}> — {exp.company}</span>
                </div>
                <span style={{ fontSize: "11px", color: C.gold, whiteSpace: "nowrap", fontWeight: 500 }}>
                  {exp.startDate} — {exp.current ? t("template.current") : exp.endDate}
                </span>
              </div>
              <p style={{ fontSize: "11px", lineHeight: 1.6, color: C.muted }}>{exp.description}</p>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: "22px" }}>
          <h3
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: C.dark,
              textTransform: "uppercase",
              letterSpacing: "3px",
              marginBottom: "12px",
              borderBottom: `1px solid ${C.border}`,
              paddingBottom: "6px",
            }}
          >
            {t("template.education")}
          </h3>
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <span style={{ fontWeight: 600, fontSize: "12px" }}>{edu.degree} en {edu.field}</span>
                  <span style={{ fontSize: "11px", color: C.muted }}> — {edu.institution}</span>
                </div>
                <span style={{ fontSize: "11px", color: C.gold, whiteSpace: "nowrap" }}>
                  {edu.startDate} — {edu.endDate}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: "40px" }}>
          <div style={{ flex: 1 }}>
            <h3
              style={{
                fontSize: "13px",
                fontWeight: 700,
                color: C.dark,
                textTransform: "uppercase",
                letterSpacing: "3px",
                marginBottom: "10px",
                borderBottom: `1px solid ${C.border}`,
                paddingBottom: "6px",
              }}
            >
              {t("template.competencies")}
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {skills.map((s) => (
                <span
                  key={s.id}
                  style={{
                    fontSize: "11px",
                    padding: "3px 10px",
                    border: `1px solid ${C.gold}`,
                    color: C.dark,
                    borderRadius: "2px",
                  }}
                >
                  {s.name}
                </span>
              ))}
            </div>
          </div>
          {languages.length > 0 && (
            <div style={{ flex: 1 }}>
              <h3
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: C.dark,
                  textTransform: "uppercase",
                  letterSpacing: "3px",
                  marginBottom: "10px",
                  borderBottom: `1px solid ${C.border}`,
                  paddingBottom: "6px",
                }}
              >
                {t("template.languages")}
              </h3>
              {languages.map((l) => (
                <div key={l.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "4px" }}>
                  <span style={{ fontWeight: 500 }}>{l.name}</span>
                  <span style={{ color: C.muted }}>{l.level}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
