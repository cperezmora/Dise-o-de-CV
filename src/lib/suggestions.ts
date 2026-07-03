import type { CVData, Experience } from "@/types/cv";
import { SECTORS, type SectorId } from "@/types/sector";

export interface Suggestion {
  id: string;
  type: "improvement" | "warning" | "tip";
  section: string;
  message: string;
  action?: string;
}

const IMPROVEMENT_TEMPLATES: Record<string, string> = {
  "Responsable de": "Lideré",
  "Encargado de": "Gestioné",
  "Trabajé en": "Participé en",
  "Ayudé a": "Contribuí a",
  "Hacía": "Desarrollé",
  "Daba soporte": "Mantuve",
};

export function generateSuggestions(data: CVData): Suggestion[] {
  const suggestions: Suggestion[] = [];
  let id = 0;

  const nextId = () => `sug-${++id}`;

  const sector = SECTORS.find((s) => s.id === data.sector);

  // Summary length check
  if (data.personalInfo.summary && data.personalInfo.summary.length > 200) {
    suggestions.push({
      id: nextId(),
      type: "tip",
      section: "Resumen",
      message: "Tu resumen es un poco extenso. Intenta mantenerlo en 1-2 frases impactantes.",
    });
  }

  // Experience improvement suggestions
  for (const exp of data.experience) {
    if (!exp.description) continue;

    for (const [weak, strong] of Object.entries(IMPROVEMENT_TEMPLATES)) {
      if (exp.description.toLowerCase().includes(weak.toLowerCase())) {
        suggestions.push({
          id: nextId(),
          type: "improvement",
          section: `Experiencia: ${exp.position}`,
          message: `Cambia "${weak}" por "${strong}" para un impacto más fuerte.`,
          action: `Reemplazar en "${exp.position}"`,
        });
        break;
      }
    }

    if (!/\d+/.test(exp.description)) {
      suggestions.push({
        id: nextId(),
        type: "improvement",
        section: `Experiencia: ${exp.position}`,
        message: "Añade datos concretos: porcentajes, plazos, tamaños de equipo.",
        action: "Añadir métrica",
      });
    }

    if (exp.description.length > 300) {
      suggestions.push({
        id: nextId(),
        type: "tip",
        section: `Experiencia: ${exp.position}`,
        message: "Descripción muy larga. Intenta 2-3 líneas con lo más relevante.",
      });
    }
  }

  // Skills recommendations
  if (data.skills.length === 0) {
    suggestions.push({
      id: nextId(),
      type: "warning",
      section: "Habilidades",
      message: "No has añadido ninguna habilidad. Es una sección clave para los reclutadores.",
    });
  } else if (data.skills.length < 3) {
    suggestions.push({
      id: nextId(),
      type: "tip",
      section: "Habilidades",
      message: `Solo tienes ${data.skills.length} habilidades. Intenta añadir al menos 5.`,
    });
  }

  // Languages
  if (data.languages.length === 0) {
    suggestions.push({
      id: nextId(),
      type: "warning",
      section: "Idiomas",
      message: "No has añadido idiomas. Incluso si solo hablas español, ¡menciónalo!",
    });
  }

  // Education
  if (data.education.length === 0) {
    suggestions.push({
      id: nextId(),
      type: "warning",
      section: "Educación",
      message: "Añade tu formación académica para dar más credibilidad a tu perfil.",
    });
  }

  // Email validation
  if (data.personalInfo.email && !data.personalInfo.email.includes("@")) {
    suggestions.push({
      id: nextId(),
      type: "warning",
      section: "Contacto",
      message: "El email no parece válido. Revisa que tenga el formato correcto.",
    });
  }

  // Photo suggestion
  if (!data.personalInfo.photo) {
    suggestions.push({
      id: nextId(),
      type: "tip",
      section: "Foto",
      message: "Una foto profesional aumenta la confianza del reclutador.",
    });
  }

  // Sector-specific suggestions
  if (sector) {
    const missingSkills = sector.suggestedSkills.filter(
      (skill) => !data.skills.some((s) => s.name.toLowerCase().includes(skill.toLowerCase()))
    );
    if (missingSkills.length > 0 && data.skills.length > 0) {
      suggestions.push({
        id: nextId(),
        type: "improvement",
        section: "Habilidades sectoriales",
        message: `Para tu sector (${sector.name}), considera añadir: ${missingSkills.slice(0, 4).join(", ")}.`,
        action: "Ver habilidades recomendadas",
      });
    }

    // Check if extra fields are filled
    const emptyFields = sector.extraFields.filter((f) => !data.sectorData[f.key]);
    if (emptyFields.length > 0) {
      suggestions.push({
        id: nextId(),
        type: "tip",
        section: "Información del sector",
        message: `Completa los campos específicos de tu sector: ${emptyFields.map((f) => f.label).join(", ")}.`,
      });
    }
  }

  return suggestions;
}

export function suggestSummary(fields: { name: string; title: string; skills: string[] }): string {
  const skillText = fields.skills.slice(0, 3).join(", ");
  return `Profesional con experiencia en ${fields.title.toLowerCase()}. Especializado en ${skillText}, aportando soluciones eficientes y orientadas a resultados. Apasionado por la innovación y el aprendizaje continuo.`;
}
