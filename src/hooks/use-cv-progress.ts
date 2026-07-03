import type { CVData } from "@/types/cv";

interface ProgressSection {
  label: string;
  complete: boolean;
  weight: number;
}

function isFilled(val: string | undefined | null) {
  return val !== undefined && val !== null && val.trim().length > 0;
}

export function useCVProgress(data: CVData) {
  const sections: ProgressSection[] = [
    {
      label: "Nombre y título",
      complete: isFilled(data.personalInfo.name) && isFilled(data.personalInfo.title),
      weight: 15,
    },
    {
      label: "Contacto",
      complete:
        isFilled(data.personalInfo.email) ||
        isFilled(data.personalInfo.phone) ||
        isFilled(data.personalInfo.location),
      weight: 10,
    },
    {
      label: "Resumen profesional",
      complete: isFilled(data.personalInfo.summary),
      weight: 15,
    },
    {
      label: "Experiencia",
      complete: data.experience.length > 0 && data.experience.some((e) => isFilled(e.company)),
      weight: 25,
    },
    {
      label: "Educación",
      complete: data.education.length > 0 && data.education.some((e) => isFilled(e.institution)),
      weight: 15,
    },
    {
      label: "Habilidades",
      complete: data.skills.length > 0 && data.skills.some((s) => isFilled(s.name)),
      weight: 10,
    },
    {
      label: "Idiomas",
      complete: data.languages.length > 0 && data.languages.some((l) => isFilled(l.name)),
      weight: 10,
    },
  ];

  const total = sections.reduce((sum, s) => sum + (s.complete ? s.weight : 0), 0);
  const completed = sections.filter((s) => s.complete).length;

  return {
    progress: total,
    completed,
    totalSections: sections.length,
    sections,
  };
}
