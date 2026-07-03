import type { CVData } from "@/types/cv";
import type { TFunction } from "@/hooks/use-translations";

const C = {
  primary: "#7c3aed",
  secondary: "#a78bfa",
  accent: "#f59e0b",
  bg: "#faf5ff",
  text: "#1f2937",
  muted: "#6b7280",
  card: "#ffffff",
  chart1: "#7c3aed",
  chart2: "#ec4899",
  chart3: "#f59e0b",
  chart4: "#10b981",
};

const chartColors = [C.chart1, C.chart2, C.chart3, C.chart4];

export default function InfographicTemplate({ data, t }: { data: CVData; t: TFunction }) {
  const { personalInfo, experience, education, skills, languages } = data;

  return (
    <div
      style={{
        width: "210mm",
        minHeight: "297mm",
        fontFamily: "'Inter', system-ui, sans-serif",
        color: C.text,
        background: C.bg,
      }}
    >
      <div
        style={{
          background: `linear-gradient(135deg, ${C.primary}, ${C.secondary})`,
          padding: "28px 32px",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1 style={{ fontSize: "28px", fontWeight: 800, marginBottom: "2px" }}>
              {personalInfo.name}
            </h1>
            <p style={{ fontSize: "14px", opacity: 0.9 }}>{personalInfo.title}</p>
            <div style={{ display: "flex", gap: "16px", marginTop: "8px", fontSize: "11px", opacity: 0.8 }}>
              {personalInfo.email && <span>✉ {personalInfo.email}</span>}
              {personalInfo.phone && <span>📞 {personalInfo.phone}</span>}
              {personalInfo.location && <span>📍 {personalInfo.location}</span>}
            </div>
          </div>
          <div
            style={{
              width: "70px",
              height: "70px",
              borderRadius: "50%",
              background: C.accent,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 800,
              color: "#fff",
            }}
          >
            {personalInfo.name.charAt(0)}
          </div>
        </div>
      </div>

      <div style={{ padding: "20px 32px" }}>
        {personalInfo.summary && (
          <div
            style={{
              background: C.card,
              borderRadius: "10px",
              padding: "12px 16px",
              marginBottom: "16px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}
          >
            <p style={{ fontSize: "11px", lineHeight: 1.6, color: C.muted }}>
              {personalInfo.summary}
            </p>
          </div>
        )}

        <div style={{ display: "flex", gap: "20px", marginBottom: "16px" }}>
          <div style={{ flex: 1 }}>
            <div
              style={{
                background: C.card,
                borderRadius: "10px",
                padding: "14px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
              }}
            >
              <h3 style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: C.primary, marginBottom: "10px" }}>
                {t("template.skills")}
              </h3>
              {skills.map((s, i) => (
                <div key={s.id} style={{ marginBottom: "6px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", marginBottom: "2px" }}>
                    <span style={{ fontWeight: 500 }}>{s.name}</span>
                    <span style={{ color: C.muted }}>{s.level}/5</span>
                  </div>
                  <div style={{ height: "6px", background: "#f3e8ff", borderRadius: "3px" }}>
                    <div
                      style={{
                        width: `${(s.level / 5) * 100}%`,
                        height: "100%",
                        background: chartColors[i % chartColors.length],
                        borderRadius: "3px",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex: 1 }}>
            <div
              style={{
                background: C.card,
                borderRadius: "10px",
                padding: "14px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                marginBottom: "12px",
              }}
            >
              <h3 style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: C.primary, marginBottom: "8px" }}>
                {t("template.languages")}
              </h3>
              {languages.map((l) => (
                <div key={l.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", marginBottom: "4px" }}>
                  <span style={{ fontWeight: 500 }}>{l.name}</span>
                  <span style={{ color: C.muted }}>{l.level}</span>
                </div>
              ))}
            </div>

            <div
              style={{
                background: C.card,
                borderRadius: "10px",
                padding: "14px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
              }}
            >
              <h3 style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: C.primary, marginBottom: "8px" }}>
                {t("template.education")}
              </h3>
              {education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: "6px", paddingLeft: "8px", borderLeft: `2px solid ${C.secondary}` }}>
                  <div style={{ fontSize: "11px", fontWeight: 600 }}>{edu.degree} in {edu.field}</div>
                  <div style={{ fontSize: "10px", color: C.muted }}>{edu.institution} · {edu.startDate} – {edu.endDate}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            background: C.card,
            borderRadius: "10px",
            padding: "14px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          }}
        >
          <h3 style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: C.primary, marginBottom: "10px" }}>
            {t("template.timeline")}
          </h3>
          <div style={{ position: "relative" }}>
            {experience.map((exp, i) => (
              <div
                key={exp.id}
                style={{
                  display: "flex",
                  gap: "12px",
                  marginBottom: i < experience.length - 1 ? "10px" : 0,
                  position: "relative",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "60px", flexShrink: 0 }}>
                  <div
                    style={{
                      width: "24px",
                      height: "24px",
                      borderRadius: "50%",
                      background: C.primary,
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "10px",
                      fontWeight: 700,
                    }}
                  >
                    {i + 1}
                  </div>
                  {i < experience.length - 1 && (
                    <div style={{ width: "2px", flex: 1, background: "#e9d5ff" }} />
                  )}
                </div>
                <div style={{ flex: 1, paddingBottom: i < experience.length - 1 ? "0" : 0 }}>
                  <div style={{ fontSize: "12px", fontWeight: 600 }}>{exp.position}</div>
                  <div style={{ fontSize: "10px", color: C.muted }}>
                    {exp.company} · {exp.startDate} – {exp.current ? t("template.current") : exp.endDate}
                  </div>
                  <p style={{ fontSize: "10px", color: C.muted, marginTop: "2px", lineHeight: 1.5 }}>
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
