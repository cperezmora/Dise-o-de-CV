import type { CVData } from "@/types/cv";
import type { TFunction } from "@/hooks/use-translations";

const C = {
  bg: "#0f172a",
  card: "#1e293b",
  accent: "#22d3ee",
  green: "#4ade80",
  text: "#f1f5f9",
  muted: "#94a3b8",
  border: "#334155",
};

export default function TechTemplate({ data, t }: { data: CVData; t: TFunction }) {
  const { personalInfo, experience, education, skills, languages } = data;

  return (
    <div
      style={{
        width: "210mm",
        minHeight: "297mm",
        fontFamily: "'Inter', system-ui, sans-serif",
        color: C.text,
        background: C.bg,
        display: "flex",
      }}
    >
      <div
        style={{
          width: "38%",
          background: C.card,
          padding: "28px 20px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          borderRight: `1px solid ${C.border}`,
        }}
      >
        {personalInfo.photo && (
          <div
            style={{
              textAlign: "center",
              marginBottom: "8px",
            }}
          >
            <img
              src={personalInfo.photo}
              alt=""
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "12px",
                objectFit: "cover",
                border: `2px solid ${C.accent}`,
              }}
            />
          </div>
        )}

        <div>
          <h1 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "2px", color: C.accent }}>
            {personalInfo.name}
          </h1>
          <p style={{ fontSize: "12px", color: C.muted, fontFamily: "'JetBrains Mono', monospace" }}>
            {'<'} {personalInfo.title} {'>'}
          </p>
        </div>

        <div>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "11px", color: C.muted }}>
            {personalInfo.email && <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>$ {personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.location && <span>{personalInfo.location}</span>}
            {personalInfo.website && <span style={{ color: C.accent }}>{personalInfo.website}</span>}
          </div>
        </div>

        <div>
          <h3
            style={{
              fontSize: "10px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "2px",
              color: C.green,
              marginBottom: "10px",
            }}
          >
            {t("template.skills")}
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {skills.map((s) => (
              <div key={s.id}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", marginBottom: "3px" }}>
                  <span style={{ color: C.text }}>{s.name}</span>
                  <span style={{ color: C.muted }}>{s.level}/5</span>
                </div>
                <div style={{ height: "4px", background: C.border, borderRadius: "2px" }}>
                  <div
                    style={{
                      width: `${(s.level / 5) * 100}%`,
                      height: "100%",
                      background: `linear-gradient(90deg, ${C.accent}, ${C.green})`,
                      borderRadius: "2px",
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
                fontSize: "10px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "2px",
                color: C.green,
                marginBottom: "8px",
              }}
            >
              {t("template.languages")}
            </h3>
            {languages.map((l) => (
              <div key={l.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", marginBottom: "3px" }}>
                <span>{l.name}</span>
                <span style={{ color: C.accent }}>{l.level}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ flex: 1, padding: "28px 24px" }}>
        {personalInfo.summary && (
          <div
            style={{
              padding: "12px 16px",
              background: C.card,
              borderRadius: "8px",
              marginBottom: "20px",
              borderLeft: `3px solid ${C.accent}`,
            }}
          >
            <p style={{ fontSize: "11px", lineHeight: 1.6, color: C.muted }}>{personalInfo.summary}</p>
          </div>
        )}

        <div style={{ marginBottom: "20px" }}>
          <h3
            style={{
              fontSize: "11px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "2px",
              color: C.green,
              marginBottom: "12px",
            }}
          >
            // {t("template.experience")}
          </h3>
          {experience.map((exp, i) => (
            <div
              key={exp.id}
              style={{
                marginBottom: "14px",
                paddingLeft: "14px",
                borderLeft: `1px solid ${C.border}`,
                position: "relative",
              }}
            >
              <div
                style={{
                  width: "6px",
                  height: "6px",
                  background: C.accent,
                  borderRadius: "50%",
                  position: "absolute",
                  left: "-3px",
                  top: "4px",
                }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
                <div>
                  <span style={{ fontWeight: 600, fontSize: "12px", color: C.text }}>{exp.position}</span>
                  <span style={{ fontSize: "11px", color: C.muted }}> @ {exp.company}</span>
                </div>
                <span style={{ fontSize: "10px", color: C.accent, whiteSpace: "nowrap" }}>
                  {exp.startDate} — {exp.current ? t("template.current") : exp.endDate}
                </span>
              </div>
              <p style={{ fontSize: "11px", lineHeight: 1.5, color: C.muted }}>{exp.description}</p>
            </div>
          ))}
        </div>

        <div>
          <h3
            style={{
              fontSize: "11px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "2px",
              color: C.green,
              marginBottom: "12px",
            }}
          >
            // {t("template.education")}
          </h3>
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div style={{ fontSize: "12px" }}>
                  <span style={{ fontWeight: 600 }}>{edu.degree}</span>
                  <span style={{ color: C.muted }}> in {edu.field}</span>
                </div>
                <span style={{ fontSize: "10px", color: C.accent }}>
                  {edu.startDate} — {edu.endDate}
                </span>
              </div>
              <p style={{ fontSize: "11px", color: C.muted }}>{edu.institution}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
