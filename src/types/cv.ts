export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  photo: string;
  title: string;
  summary: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number;
}

export interface Language {
  id: string;
  name: string;
  level: string;
}

export interface CVData {
  personalInfo: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  languages: Language[];
  certifications: string[];
  template: string;
  sector: string;
  sectorData: Record<string, string>;
}

export type TemplateId = "modern" | "classic" | "minimalist" | "creative" | "executive" | "tech" | "compact" | "infographic";

export interface Template {
  id: TemplateId;
  name: string;
  description: string;
  thumbnail: string;
  color: string;
}

export const TEMPLATES: Template[] = [
  {
    id: "modern",
    name: "Modern",
    description: "Professional con barra lateral elegante",
    thumbnail: "/templates/modern.svg",
    color: "bg-blue-600",
  },
  {
    id: "classic",
    name: "Classic",
    description: "Tradicional y cronológico",
    thumbnail: "/templates/classic.svg",
    color: "bg-amber-800",
  },
  {
    id: "minimalist",
    name: "Minimalist",
    description: "Limpio y minimalista",
    thumbnail: "/templates/minimalist.svg",
    color: "bg-zinc-800",
  },
  {
    id: "creative",
    name: "Creative",
    description: "Para diseñadores y creativos",
    thumbnail: "/templates/creative.svg",
    color: "bg-rose-500",
  },
  {
    id: "executive",
    name: "Executive",
    description: "Elegante para altos cargos",
    thumbnail: "/templates/executive.svg",
    color: "bg-yellow-700",
  },
  {
    id: "tech",
    name: "Tech",
    description: "Moderna con estilo digital",
    thumbnail: "/templates/tech.svg",
    color: "bg-emerald-600",
  },
  {
    id: "compact",
    name: "Compact",
    description: "Máxima info en una página",
    thumbnail: "/templates/compact.svg",
    color: "bg-slate-700",
  },
  {
    id: "infographic",
    name: "Infographic",
    description: "Visual con gráficos y barras",
    thumbnail: "/templates/infographic.svg",
    color: "bg-violet-600",
  },
];

export const DEFAULT_CV_DATA: CVData = {
  personalInfo: {
    name: "Tu Nombre",
    email: "tu@email.com",
    phone: "+34 600 000 000",
    location: "Madrid, España",
    website: "tusitio.com",
    photo: "",
    title: "Desarrollador Full Stack",
    summary:
      "Profesional con experiencia en desarrollo de aplicaciones web y móviles. Apasionado por la tecnología y la innovación.",
  },
  experience: [
    {
      id: "1",
      company: "Empresa Tech",
      position: "Desarrollador Senior",
      startDate: "2022-01",
      endDate: "",
      current: true,
      description:
        "Desarrollo de aplicaciones web con React, Node.js y PostgreSQL.",
    },
    {
      id: "2",
      company: "StartUp Inc",
      position: "Desarrollador Junior",
      startDate: "2020-03",
      endDate: "2021-12",
      current: false,
      description:
        "Mantenimiento de plataforma web y desarrollo de nuevas funcionalidades.",
    },
  ],
  education: [
    {
      id: "1",
      institution: "Universidad Politécnica",
      degree: "Grado",
      field: "Ingeniería Informática",
      startDate: "2016-09",
      endDate: "2020-06",
      gpa: "",
    },
  ],
  skills: [
    { id: "1", name: "React", level: 5 },
    { id: "2", name: "TypeScript", level: 4 },
    { id: "3", name: "Node.js", level: 4 },
    { id: "4", name: "Python", level: 3 },
    { id: "5", name: "PostgreSQL", level: 4 },
  ],
  languages: [
    { id: "1", name: "Español", level: "Nativo" },
    { id: "2", name: "Inglés", level: "Avanzado" },
  ],
  certifications: [],
  template: "modern",
  sector: "general",
  sectorData: {},
};

export const LANGUAGE_LEVELS = [
  "Nativo",
  "Fluido",
  "Avanzado",
  "Intermedio",
  "Básico",
];
