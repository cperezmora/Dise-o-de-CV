"use client";

import { useState, useCallback, useEffect } from "react";
import { CVData, DEFAULT_CV_DATA, TemplateId } from "@/types/cv";
import { SECTORS, type SectorId } from "@/types/sector";

function generateGuestId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("guestId");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("guestId", id);
  }
  return id;
}

const STORAGE_KEY = "cv-data";

function loadFromStorage(): CVData {
  if (typeof window === "undefined") return DEFAULT_CV_DATA;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return DEFAULT_CV_DATA;
}

function saveToStorage(data: CVData) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function useCVStore() {
  const [data, setData] = useState<CVData>(loadFromStorage);
  const [guestId] = useState(generateGuestId);

  useEffect(() => {
    saveToStorage(data);
  }, [data]);

  const updatePersonalInfo = useCallback(
    (field: string, value: string) => {
      setData((prev) => ({
        ...prev,
        personalInfo: { ...prev.personalInfo, [field]: value },
      }));
    },
    []
  );

  const addExperience = useCallback(() => {
    setData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: crypto.randomUUID(),
          company: "",
          position: "",
          startDate: "",
          endDate: "",
          current: false,
          description: "",
        },
      ],
    }));
  }, []);

  const updateExperience = useCallback(
    (id: string, field: string, value: string | boolean) => {
      setData((prev) => ({
        ...prev,
        experience: prev.experience.map((exp) =>
          exp.id === id ? { ...exp, [field]: value } : exp
        ),
      }));
    },
    []
  );

  const removeExperience = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      experience: prev.experience.filter((exp) => exp.id !== id),
    }));
  }, []);

  const addEducation = useCallback(() => {
    setData((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: crypto.randomUUID(),
          institution: "",
          degree: "",
          field: "",
          startDate: "",
          endDate: "",
          gpa: "",
        },
      ],
    }));
  }, []);

  const updateEducation = useCallback(
    (id: string, field: string, value: string) => {
      setData((prev) => ({
        ...prev,
        education: prev.education.map((edu) =>
          edu.id === id ? { ...edu, [field]: value } : edu
        ),
      }));
    },
    []
  );

  const removeEducation = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  }, []);

  const addSkill = useCallback(() => {
    setData((prev) => ({
      ...prev,
      skills: [
        ...prev.skills,
        { id: crypto.randomUUID(), name: "", level: 3 },
      ],
    }));
  }, []);

  const updateSkill = useCallback(
    (id: string, field: string, value: string | number) => {
      setData((prev) => ({
        ...prev,
        skills: prev.skills.map((skill) =>
          skill.id === id ? { ...skill, [field]: value } : skill
        ),
      }));
    },
    []
  );

  const removeSkill = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill.id !== id),
    }));
  }, []);

  const addLanguage = useCallback(() => {
    setData((prev) => ({
      ...prev,
      languages: [
        ...prev.languages,
        { id: crypto.randomUUID(), name: "", level: "Intermedio" },
      ],
    }));
  }, []);

  const updateLanguage = useCallback(
    (id: string, field: string, value: string) => {
      setData((prev) => ({
        ...prev,
        languages: prev.languages.map((lang) =>
          lang.id === id ? { ...lang, [field]: value } : lang
        ),
      }));
    },
    []
  );

  const removeLanguage = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      languages: prev.languages.filter((lang) => lang.id !== id),
    }));
  }, []);

  const setTemplate = useCallback((template: TemplateId) => {
    setData((prev) => ({ ...prev, template }));
  }, []);

  const setSector = useCallback((sectorId: SectorId) => {
    const sector = SECTORS.find((s) => s.id === sectorId);
    if (!sector) return;
    setData((prev) => ({
      ...prev,
      sector: sectorId,
      sectorData: {},
      personalInfo: {
        ...prev.personalInfo,
        name: sector.exampleName,
        title: sector.exampleTitle,
        email: sector.exampleEmail,
        phone: sector.examplePhone,
        location: sector.exampleLocation,
        summary: sector.exampleSummary,
      },
      experience: [
        {
          id: crypto.randomUUID(),
          company: sector.exampleCompany,
          position: sector.examplePosition,
          startDate: "",
          endDate: "",
          current: true,
          description: "",
        },
      ],
      skills: sector.suggestedSkills.map((name, i) => ({
        id: crypto.randomUUID(),
        name,
        level: 4 as const,
      })),
      education: [
        {
          id: crypto.randomUUID(),
          institution: "",
          degree: sector.exampleDegree,
          field: sector.exampleField,
          startDate: "",
          endDate: "",
          gpa: "",
        },
      ],
    }));
  }, []);

  const updateSectorField = useCallback((key: string, value: string) => {
    setData((prev) => ({
      ...prev,
      sectorData: { ...prev.sectorData, [key]: value },
    }));
  }, []);

  const resetData = useCallback(() => {
    setData(DEFAULT_CV_DATA);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    data,
    guestId,
    updatePersonalInfo,
    addExperience,
    updateExperience,
    removeExperience,
    addEducation,
    updateEducation,
    removeEducation,
    addSkill,
    updateSkill,
    removeSkill,
    addLanguage,
    updateLanguage,
    removeLanguage,
    setTemplate,
    setSector,
    updateSectorField,
    resetData,
  };
}
