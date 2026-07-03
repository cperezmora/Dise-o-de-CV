"use client";

import { CVData, LANGUAGE_LEVELS } from "@/types/cv";
import type { SectorId } from "@/types/sector";
import { useTranslations } from "@/hooks/use-translations";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { TooltipProvider } from "@/components/ui/tooltip";
import { EmptyState } from "@/components/cv/empty-state";
import { CVPhotoUpload } from "@/components/cv/cv-photo-upload";
import { ExtraFields } from "@/components/cv/extra-fields";
import { Plus, Trash2, Info, AlignLeft } from "lucide-react";

interface CVFormProps {
  data: CVData;
  onUpdatePersonalInfo: (field: string, value: string) => void;
  onAddExperience: () => void;
  onUpdateExperience: (id: string, field: string, value: string | boolean) => void;
  onRemoveExperience: (id: string) => void;
  onAddEducation: () => void;
  onUpdateEducation: (id: string, field: string, value: string) => void;
  onRemoveEducation: (id: string) => void;
  onAddSkill: () => void;
  onUpdateSkill: (id: string, field: string, value: string | number) => void;
  onRemoveSkill: (id: string) => void;
  onAddLanguage: () => void;
  onUpdateLanguage: (id: string, field: string, value: string) => void;
  onRemoveLanguage: (id: string) => void;
  onUpdateSectorField?: (key: string, value: string) => void;
}

function FieldTooltip({ content }: { content: string }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button type="button" className="inline-flex items-center text-muted-foreground/50 hover:text-muted-foreground transition-colors">
          <Info className="w-3 h-3" />
        </button>
      </TooltipTrigger>
      <TooltipContent side="top" className="max-w-[200px] text-xs">
        {content}
      </TooltipContent>
    </Tooltip>
  );
}

function SectionHeader({
  title,
  onAdd,
  tooltip,
}: {
  title: string;
  onAdd: () => void;
  tooltip?: string;
}) {
  const { t } = useTranslations();
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-1.5">
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
          {title}
        </h3>
        {tooltip && <FieldTooltip content={tooltip} />}
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={onAdd}
        className="h-7 px-2 text-xs"
      >
        <Plus className="w-3 h-3 mr-1" />
        {t("form.add")}
      </Button>
    </div>
  );
}

function WordCounter({ text }: { text: string }) {
  const { t } = useTranslations();
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (
    <div className="flex justify-end mt-1">
      <span className="text-[10px] text-muted-foreground/60">
        <AlignLeft className="w-3 h-3 inline mr-0.5" />
        {t("form.words", { count: words })}
      </span>
    </div>
  );
}

export function CVForm({
  data,
  onUpdatePersonalInfo,
  onAddExperience,
  onUpdateExperience,
  onRemoveExperience,
  onAddEducation,
  onUpdateEducation,
  onRemoveEducation,
  onAddSkill,
  onUpdateSkill,
  onRemoveSkill,
  onAddLanguage,
  onUpdateLanguage,
  onRemoveLanguage,
  onUpdateSectorField,
}: CVFormProps) {
  const { t } = useTranslations();
  const { personalInfo, experience, education, skills, languages } = data;

  return (
    <TooltipProvider delayDuration={400}>
    <div className="space-y-6 pb-8">
      <div>
        <h2 className="text-lg font-bold text-foreground mb-4">
          {t("form.personalInfo")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="sm:col-span-2">
            <Label className="flex items-center gap-1">
              {t("form.fullName")}
              <FieldTooltip content={t("form.fullNameTooltip")} />
            </Label>
            <Input
              value={personalInfo.name}
              onChange={(e) => onUpdatePersonalInfo("name", e.target.value)}
              placeholder={t("form.fullNamePlaceholder")}
            />
          </div>
          <div className="sm:col-span-2">
            <Label className="flex items-center gap-1">
              {t("form.professionalTitle")}
              <FieldTooltip content={t("form.professionalTitleTooltip")} />
            </Label>
            <Input
              value={personalInfo.title}
              onChange={(e) => onUpdatePersonalInfo("title", e.target.value)}
              placeholder={t("form.professionalTitlePlaceholder")}
            />
          </div>
          <div>
            <Label>{t("form.email")}</Label>
            <Input
              type="email"
              value={personalInfo.email}
              onChange={(e) => onUpdatePersonalInfo("email", e.target.value)}
              placeholder={t("form.emailPlaceholder")}
            />
          </div>
          <div>
            <Label>{t("form.phone")}</Label>
            <Input
              value={personalInfo.phone}
              onChange={(e) => onUpdatePersonalInfo("phone", e.target.value)}
              placeholder={t("form.phonePlaceholder")}
            />
          </div>
          <div>
            <Label>{t("form.location")}</Label>
            <Input
              value={personalInfo.location}
              onChange={(e) => onUpdatePersonalInfo("location", e.target.value)}
              placeholder={t("form.locationPlaceholder")}
            />
          </div>
          <div>
            <Label>{t("form.website")}</Label>
            <Input
              value={personalInfo.website}
              onChange={(e) => onUpdatePersonalInfo("website", e.target.value)}
              placeholder={t("form.websitePlaceholder")}
            />
          </div>
          <div className="sm:col-span-2">
            <Label>{t("form.photo")}</Label>
            <CVPhotoUpload
              currentPhoto={personalInfo.photo}
              onPhotoChange={(photo) => onUpdatePersonalInfo("photo", photo)}
            />
          </div>
          <div className="sm:col-span-2">
            <Label className="flex items-center gap-1">
              {t("form.summary")}
              <FieldTooltip content={t("form.summaryTooltip")} />
            </Label>
            <Textarea
              value={personalInfo.summary}
              onChange={(e) => onUpdatePersonalInfo("summary", e.target.value)}
              placeholder={t("form.summaryPlaceholder")}
              rows={3}
            />
            <WordCounter text={personalInfo.summary} />
          </div>
        </div>
      </div>

      {onUpdateSectorField && (
        <ExtraFields
          sector={data.sector as SectorId}
          sectorData={data.sectorData}
          onChange={onUpdateSectorField}
        />
      )}

      <div>
        <SectionHeader
          title={t("form.experience")}
          onAdd={onAddExperience}
          tooltip={t("form.experienceTooltip")}
        />
        <div className="space-y-3">
          {experience.map((exp) => (
            <div
              key={exp.id}
              className="bg-muted/30 rounded-lg p-3 border border-border"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-medium text-muted-foreground">
                  #{experience.indexOf(exp) + 1}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveExperience(exp.id)}
                  className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="col-span-2 sm:col-span-1">
                  <Label>{t("form.company")}</Label>
                  <Input
                    value={exp.company}
                    onChange={(e) =>
                      onUpdateExperience(exp.id, "company", e.target.value)
                    }
                    placeholder={t("form.companyPlaceholder")}
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <Label>{t("form.position")}</Label>
                  <Input
                    value={exp.position}
                    onChange={(e) =>
                      onUpdateExperience(exp.id, "position", e.target.value)
                    }
                    placeholder={t("form.positionPlaceholder")}
                  />
                </div>
                <div>
                  <Label>{t("form.startDate")}</Label>
                  <Input
                    type="month"
                    value={exp.startDate}
                    onChange={(e) =>
                      onUpdateExperience(exp.id, "startDate", e.target.value)
                    }
                  />
                </div>
                <div>
                  <Label>{t("form.endDate")}</Label>
                  <Input
                    type="month"
                    value={exp.endDate}
                    disabled={exp.current}
                    onChange={(e) =>
                      onUpdateExperience(exp.id, "endDate", e.target.value)
                    }
                  />
                </div>
                <div className="col-span-2 flex items-center gap-2">
                  <input
                    type="checkbox"
                    id={`current-${exp.id}`}
                    checked={exp.current}
                    onChange={(e) =>
                      onUpdateExperience(exp.id, "current", e.target.checked)
                    }
                    className="rounded border-border accent-primary"
                  />
                  <Label htmlFor={`current-${exp.id}`}>{t("form.currentJob")}</Label>
                </div>
                <div className="col-span-2">
                  <Label>{t("form.description")}</Label>
                  <Textarea
                    value={exp.description}
                    onChange={(e) =>
                      onUpdateExperience(exp.id, "description", e.target.value)
                    }
                    placeholder={t("form.descriptionPlaceholder")}
                    rows={2}
                  />
                </div>
              </div>
            </div>
          ))}
          {experience.length === 0 && (
            <EmptyState
              title={t("empty.noExperience")}
              description={t("empty.noExperienceDesc")}
              action={
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onAddExperience}
                  className="text-xs"
                >
                  <Plus className="w-3 h-3 mr-1" />
                  {t("empty.addExperience")}
                </Button>
              }
            />
          )}
        </div>
      </div>

      <div>
        <SectionHeader
          title={t("form.education")}
          onAdd={onAddEducation}
          tooltip={t("form.educationTooltip")}
        />
        <div className="space-y-3">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="bg-muted/30 rounded-lg p-3 border border-border"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-medium text-muted-foreground">
                  #{education.indexOf(edu) + 1}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveEducation(edu.id)}
                  className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="col-span-2">
                  <Label>{t("form.institution")}</Label>
                  <Input
                    value={edu.institution}
                    onChange={(e) =>
                      onUpdateEducation(edu.id, "institution", e.target.value)
                    }
                    placeholder={t("form.institutionPlaceholder")}
                  />
                </div>
                <div>
                  <Label>{t("form.degree")}</Label>
                  <Input
                    value={edu.degree}
                    onChange={(e) =>
                      onUpdateEducation(edu.id, "degree", e.target.value)
                    }
                    placeholder={t("form.degreePlaceholder")}
                  />
                </div>
                <div>
                  <Label>{t("form.field")}</Label>
                  <Input
                    value={edu.field}
                    onChange={(e) =>
                      onUpdateEducation(edu.id, "field", e.target.value)
                    }
                    placeholder={t("form.fieldPlaceholder")}
                  />
                </div>
                <div>
                  <Label>{t("form.startDate")}</Label>
                  <Input
                    type="month"
                    value={edu.startDate}
                    onChange={(e) =>
                      onUpdateEducation(edu.id, "startDate", e.target.value)
                    }
                  />
                </div>
                <div>
                  <Label>{t("form.endDate")}</Label>
                  <Input
                    type="month"
                    value={edu.endDate}
                    onChange={(e) =>
                      onUpdateEducation(edu.id, "endDate", e.target.value)
                    }
                  />
                </div>
              </div>
            </div>
          ))}
          {education.length === 0 && (
            <EmptyState
              title={t("empty.noEducation")}
              description={t("empty.noEducationDesc")}
              action={
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onAddEducation}
                  className="text-xs"
                >
                  <Plus className="w-3 h-3 mr-1" />
                  {t("empty.addEducation")}
                </Button>
              }
            />
          )}
        </div>
      </div>

      <div>
        <SectionHeader
          title={t("form.skills")}
          onAdd={onAddSkill}
          tooltip={t("form.skillsTooltip")}
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="bg-muted/30 rounded-lg p-2 border border-border flex items-center gap-2"
            >
              <Input
                value={skill.name}
                onChange={(e) =>
                  onUpdateSkill(skill.id, "name", e.target.value)
                }
                placeholder={t("form.skillPlaceholder")}
                className="h-7 text-xs"
              />
              <select
                value={skill.level}
                onChange={(e) =>
                  onUpdateSkill(skill.id, "level", parseInt(e.target.value))
                }
                className="h-7 w-12 rounded border border-border text-xs bg-background"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onRemoveSkill(skill.id)}
                className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive shrink-0"
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          ))}
          {skills.length === 0 && (
            <EmptyState
              title={t("empty.noSkills")}
              description={t("empty.noSkillsDesc")}
              className="col-span-full"
              action={
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onAddSkill}
                  className="text-xs"
                >
                  <Plus className="w-3 h-3 mr-1" />
                  {t("empty.addSkill")}
                </Button>
              }
            />
          )}
        </div>
      </div>

      <div>
        <SectionHeader
          title={t("form.languages")}
          onAdd={onAddLanguage}
          tooltip={t("form.languagesTooltip")}
        />
        <div className="space-y-2">
          {languages.map((lang) => (
            <div
              key={lang.id}
              className="flex items-center gap-2 bg-muted/30 rounded-lg p-2 border border-border"
            >
              <Input
                value={lang.name}
                onChange={(e) =>
                  onUpdateLanguage(lang.id, "name", e.target.value)
                }
                placeholder={t("form.languagePlaceholder")}
                className="h-7 text-xs"
              />
              <select
                value={lang.level}
                onChange={(e) =>
                  onUpdateLanguage(lang.id, "level", e.target.value)
                }
                className="h-7 rounded border border-border text-xs bg-background px-2"
              >
                {LANGUAGE_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onRemoveLanguage(lang.id)}
                className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive shrink-0"
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          ))}
          {languages.length === 0 && (
            <EmptyState
              title={t("empty.noLanguages")}
              description={t("empty.noLanguagesDesc")}
              action={
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onAddLanguage}
                  className="text-xs"
                >
                  <Plus className="w-3 h-3 mr-1" />
                  {t("empty.addLanguage")}
                </Button>
              }
            />
          )}
        </div>
      </div>
    </div>
    </TooltipProvider>
  );
}
