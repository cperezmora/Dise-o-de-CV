import type { CVData } from "@/types/cv";
import type { TFunction } from "@/hooks/use-translations";

const COLORS = {
  primary: "#e11d48",
  secondary: "#fb7185",
  dark: "#1e1b4b",
  text: "#1f2937",
  muted: "#6b7280",
  light: "#fef2f2",
  block1: "#fce7f3",
  block2: "#dbeafe",
  block3: "#dcfce7",
};

export default function CreativeTemplate({ data, t }: { data: CVData; t: TFunction }) {
  const { personalInfo, experience, education, skills, languages } = data;

  return (
    <div
      style={{
        width: "210mm",
        minHeight: "297mm",
        fontFamily: "Inter, system-ui, sans-serif",
        color: COLORS.text,
        background: "#ffffff",
      }}
    >
      <div
        style={{
          background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`,
          padding: "40px 40px 30px",
          color: "#ffffff",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-40px",
            right: "-40px",
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-60px",
            left: "-20px",
            width: "150px",
            height: "150px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
          }}
        />
        <div style={{ position: "relative", zIndex: 1 }}>
          <h1 style={{ fontSize: "32px", fontWeight: 800, marginBottom: "4px" }}>
            {personalInfo.name}
          </h1>
          <p style={{ fontSize: "16px", opacity: 0.9, marginBottom: "12px" }}>
            {personalInfo.title}
          </p>
          <div
            style={{
              display: "flex",
              gap: "20px",
              fontSize: "12px",
              opacity: 0.85,
              flexWrap: "wrap",
            }}
          >
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.location && <span>{personalInfo.location}</span>}
            {personalInfo.website && <span>{personalInfo.website}</span>}
          </div>
        </div>
      </div>

      <div style={{ padding: "28px 40px" }}>
        {personalInfo.summary && (
          <div
            style={{
              background: COLORS.light,
              padding: "16px 20px",
              borderRadius: "8px",
              marginBottom: "24px",
              borderLeft: `4px solid ${COLORS.primary}`,
            }}
          >
            <p style={{ fontSize: "12px", lineHeight: 1.7, color: COLORS.muted }}>
              {personalInfo.summary}
            </p>
          </div>
        )}

        <div style={{ display: "flex", gap: "30px" }}>
          <div style={{ flex: 1.6 }}>
            <div style={{ marginBottom: "24px" }}>
              <h3
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: COLORS.primary,
                  marginBottom: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                {t("template.experience")}
              </h3>
              {experience.map((exp) => (
                <div
                  key={exp.id}
                  style={{
                    marginBottom: "14px",
                    paddingLeft: "14px",
                    borderLeft: `2px solid ${COLORS.secondary}`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "3px",
                    }}
                  >
                    <div>
                      <span style={{ fontWeight: 600, fontSize: "13px" }}>
                        {exp.position}
                      </span>
                      <span style={{ fontSize: "12px", color: COLORS.muted }}>
                        {" "}
                        - {exp.company}
                      </span>
                    </div>
                    <span style={{ fontSize: "11px", color: COLORS.muted, whiteSpace: "nowrap" }}>
                      {exp.startDate} - {exp.current ? t("template.current") : exp.endDate}
                    </span>
                  </div>
                  <p style={{ fontSize: "11px", lineHeight: 1.5, color: COLORS.muted }}>
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <h3
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: COLORS.primary,
                  marginBottom: "14px",
                }}
              >
                {t("template.education")}
              </h3>
              {education.map((edu) => (
                <div
                  key={edu.id}
                  style={{
                    padding: "12px",
                    background: COLORS.block2,
                    borderRadius: "8px",
                    marginBottom: "10px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "2px",
                    }}
                  >
                    <span style={{ fontWeight: 600, fontSize: "13px" }}>
                      {edu.degree} en {edu.field}
                    </span>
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

          <div style={{ flex: 1 }}>
            <div
              style={{
                background: COLORS.block1,
                padding: "16px",
                borderRadius: "8px",
                marginBottom: "16px",
              }}
            >
              <h3
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  color: COLORS.primary,
                  marginBottom: "10px",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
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
                        marginBottom: "2px",
                      }}
                    >
                      <span>{skill.name}</span>
                    </div>
                    <div
                      style={{
                        height: "4px",
                        background: "#f1f5f9",
                        borderRadius: "2px",
                      }}
                    >
                      <div
                        style={{
                          width: `${(skill.level / 5) * 100}%`,
                          height: "100%",
                          background: COLORS.primary,
                          borderRadius: "2px",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {languages.length > 0 && (
              <div
                style={{
                  background: COLORS.block3,
                  padding: "16px",
                  borderRadius: "8px",
                }}
              >
                <h3
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#16a34a",
                    marginBottom: "10px",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                  }}
                >
                  {t("template.languages")}
                </h3>
                <div
                  style={{ display: "flex", flexDirection: "column", gap: "6px" }}
                >
                  {languages.map((lang) => (
                    <div
                      key={lang.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: "12px",
                      }}
                    >
                      <span style={{ fontWeight: 500 }}>{lang.name}</span>
                      <span style={{ color: COLORS.muted }}>{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
