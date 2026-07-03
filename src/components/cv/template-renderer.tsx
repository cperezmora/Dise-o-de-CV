import type { CVData, TemplateId } from "@/types/cv";
import type { TFunction } from "@/hooks/use-translations";
import dynamic from "next/dynamic";

const ModernTemplate = dynamic(() => import("./templates/modern"), { ssr: false });
const ClassicTemplate = dynamic(() => import("./templates/classic"), { ssr: false });
const MinimalistTemplate = dynamic(() => import("./templates/minimalist"), { ssr: false });
const CreativeTemplate = dynamic(() => import("./templates/creative"), { ssr: false });
const ExecutiveTemplate = dynamic(() => import("./templates/executive"), { ssr: false });
const TechTemplate = dynamic(() => import("./templates/tech"), { ssr: false });
const CompactTemplate = dynamic(() => import("./templates/compact"), { ssr: false });
const InfographicTemplate = dynamic(() => import("./templates/infographic"), { ssr: false });

type TemplateProps = { data: CVData; t: TFunction };

const templates: Record<TemplateId, React.ComponentType<TemplateProps>> = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  minimalist: MinimalistTemplate,
  creative: CreativeTemplate,
  executive: ExecutiveTemplate,
  tech: TechTemplate,
  compact: CompactTemplate,
  infographic: InfographicTemplate,
};

export function TemplateRenderer({
  data,
  template,
  t,
}: {
  data: CVData;
  template: TemplateId;
  t: TFunction;
}) {
  const Template = templates[template] || templates.modern;
  return <Template data={data} t={t} />;
}

export function getTemplateComponent(template: TemplateId) {
  return templates[template] || templates.modern;
}
