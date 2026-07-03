import { z } from "zod";

export const personalInfoSchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio"),
  email: z.string().email("Email inválido").or(z.literal("")),
  phone: z.string().min(6, "Teléfono muy corto").or(z.literal("")),
  location: z.string(),
  website: z.string(),
  photo: z.string(),
  title: z.string().min(1, "El título profesional es obligatorio"),
  summary: z.string(),
});

export const experienceSchema = z.object({
  id: z.string(),
  company: z.string().min(1, "La empresa es obligatoria"),
  position: z.string().min(1, "El puesto es obligatorio"),
  startDate: z.string().min(4, "Fecha de inicio requerida"),
  endDate: z.string(),
  current: z.boolean(),
  description: z.string(),
});

export const educationSchema = z.object({
  id: z.string(),
  institution: z.string().min(1, "La institución es obligatoria"),
  degree: z.string(),
  field: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  gpa: z.string(),
});

export const skillSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "El nombre de la habilidad es obligatorio"),
  level: z.number().min(1).max(5),
});

export const languageSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "El idioma es obligatorio"),
  level: z.string(),
});

export const cvDataSchema = z.object({
  personalInfo: personalInfoSchema,
  experience: z.array(experienceSchema),
  education: z.array(educationSchema),
  skills: z.array(skillSchema),
  languages: z.array(languageSchema),
  certifications: z.array(z.string()),
  template: z.string(),
});

export type ValidationErrors = Record<string, string[]>;

export function validateCVData(data: unknown): ValidationErrors {
  const result = cvDataSchema.safeParse(data);
  if (result.success) return {};

  const errors: ValidationErrors = {};
  for (const issue of result.error.issues) {
    const path = issue.path.join(".");
    if (!errors[path]) errors[path] = [];
    errors[path].push(issue.message);
  }
  return errors;
}

export function getFieldError(errors: ValidationErrors, field: string): string | undefined {
  return errors[field]?.[0];
}
