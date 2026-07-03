import type { CVData } from "@/types/cv";
import { SECTORS, type SectorId } from "@/types/sector";

interface ATSScore {
  score: number;
  maxScore: number;
  checks: ATSCheck[];
}

interface ATSCheck {
  label: string;
  passed: boolean;
  message: string;
  weight: number;
}

const ACTION_VERBS = [
  "Lideré", "Desarrollé", "Implementé", "Diseñé", "Optimicé",
  "Coordiné", "Gestioné", "Creé", "Mejoré", "Automaticé",
  "Dirigí", "Establecí", "Generé", "Reduje", "Aumenté",
  "Construí", "Configuré", "Integré", "Migré", "Desplegué",
];

export function analyzeATS(data: CVData): ATSScore {
  const checks: ATSCheck[] = [];

  checks.push({
    label: "Nombre visible",
    passed: data.personalInfo.name.trim().length > 0,
    message: data.personalInfo.name.trim() ? "Nombre correcto" : "Añade tu nombre completo",
    weight: 10,
  });

  checks.push({
    label: "Título profesional",
    passed: data.personalInfo.title.trim().length > 0,
    message: data.personalInfo.title.trim() ? "Título definido" : "Añade tu título profesional",
    weight: 10,
  });

  const hasContact = data.personalInfo.email || data.personalInfo.phone;
  checks.push({
    label: "Información de contacto",
    passed: !!hasContact,
    message: hasContact ? "Contacto completo" : "Añade email o teléfono",
    weight: 15,
  });

  checks.push({
    label: "Resumen profesional",
    passed: data.personalInfo.summary.trim().length > 30,
    message: data.personalInfo.summary.trim().length > 30
      ? "Resumen adecuado"
      : "El resumen es demasiado corto (mín. 30 caracteres)",
    weight: 10,
  });

  const hasExperience = data.experience.some((e) => e.company && e.position);
  checks.push({
    label: "Experiencia laboral",
    passed: hasExperience,
    message: hasExperience ? "Experiencia incluida" : "Añade al menos una experiencia laboral",
    weight: 15,
  });

  const hasEducation = data.education.some((e) => e.institution);
  checks.push({
    label: "Formación académica",
    passed: hasEducation,
    message: hasEducation ? "Formación incluida" : "Añade tu formación académica",
    weight: 10,
  });

  checks.push({
    label: "Habilidades técnicas",
    passed: data.skills.length >= 3,
    message: data.skills.length >= 3
      ? `${data.skills.length} habilidades listadas`
      : "Añade al menos 3 habilidades",
    weight: 10,
  });

  const passiveCount = data.experience.filter(
    (e) => e.description && !ACTION_VERBS.some((v) => e.description.toLowerCase().includes(v.toLowerCase()))
  ).length;
  const totalWithDesc = data.experience.filter((e) => e.description).length;
  checks.push({
    label: "Verbos de acción en experiencia",
    passed: passiveCount <= totalWithDesc / 2 || totalWithDesc === 0,
    message: passiveCount <= totalWithDesc / 2
      ? "Buen uso de verbos de acción"
      : "Usa verbos como 'Lideré', 'Desarrollé', 'Implementé' en tus descripciones",
    weight: 10,
  });

  const shortDescs = data.experience.filter((e) => e.description && e.description.length < 50).length;
  checks.push({
    label: "Descripciones detalladas",
    passed: shortDescs === 0,
    message: shortDescs === 0
      ? "Descripciones con buen detalle"
      : `${shortDescs} experiencia(s) con descripción muy corta`,
    weight: 5,
  });

  const hasNumbers = data.experience.some((e) => /\d+/.test(e.description));
  checks.push({
    label: "Logros cuantificables",
    passed: hasNumbers,
    message: hasNumbers
      ? "Incluyes datos numéricos (¡bien!)"
      : "Añade números: 'Aumenté ventas un 20%', 'Gestioné equipo de 5'",
    weight: 5,
  });

  // Sector-specific checks
  const sector = SECTORS.find((s) => s.id === data.sector);
  if (sector) {
    const hasSectorSkills = sector.suggestedSkills.some((skill) =>
      data.skills.some((s) => s.name.toLowerCase().includes(skill.toLowerCase()))
    );
    checks.push({
      label: `Habilidades clave para ${sector.name}`,
      passed: hasSectorSkills,
      message: hasSectorSkills
        ? "Incluyes habilidades relevantes para tu sector"
        : `Considera añadir habilidades como: ${sector.suggestedSkills.slice(0, 3).join(", ")}`,
      weight: 10,
    });

    const hasSectorVerbs = sector.actionVerbs.some((verb) =>
      data.experience.some((e) => e.description?.toLowerCase().includes(verb.toLowerCase()))
    );
    checks.push({
      label: `Verbos de acción del sector`,
      passed: hasSectorVerbs || totalWithDesc === 0,
      message: hasSectorVerbs
        ? "Usas verbos propios de tu sector"
        : `Usa verbos como ${sector.actionVerbs.slice(0, 3).join(", ")}`,
      weight: 5,
    });
  }

  const totalWeight = checks.reduce((s, c) => s + c.weight, 0);
  const earnedWeight = checks.reduce((s, c) => s + (c.passed ? c.weight : 0), 0);
  const score = Math.round((earnedWeight / totalWeight) * 100);

  return { score, maxScore: 100, checks };
}

export function getSkillSuggestions(title: string): string[] {
  const lower = title.toLowerCase();
  for (const sector of SECTORS) {
    if (lower.includes(sector.id) || sector.suggestedSkills.some((s) => lower.includes(s.toLowerCase()))) {
      return sector.suggestedSkills;
    }
  }
  return [];
}

export function getActionVerbs(sectorId?: SectorId): string[] {
  if (sectorId) {
    const sector = SECTORS.find((s) => s.id === sectorId);
    if (sector) return sector.actionVerbs;
  }
  return ACTION_VERBS;
}
