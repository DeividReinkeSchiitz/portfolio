import type { Locale } from "@/services/i18n/types";
import capelaEn from "./capela/locales/en.json";
import capelaPt from "./capela/locales/pt.json";
import ielbEn from "./ielb-plus/locales/en.json";
import ielbPt from "./ielb-plus/locales/pt.json";
import int6En from "./int6/locales/en.json";
import int6Pt from "./int6/locales/pt.json";

export interface StudyTopic {
  slug: string;
  nav: string;
  title: string;
  description: string;
  anchors: string[];
  summary?: { problem: string; decision: string; tradeoff: string };
}

const topic = (
  slug: string,
  { nav, title, description }: Pick<StudyTopic, "nav" | "title" | "description">,
  anchors: string[],
  summary?: StudyTopic["summary"],
): StudyTopic => ({ slug, nav, title, description, anchors, summary });

// The order here defines the index, adjacent studies and the destinations of old fragments.
export const getStudyCatalog = (locale: Locale) => {
  const capela = locale === "pt" ? capelaPt : capelaEn;
  const ielb = locale === "pt" ? ielbPt : ielbEn;
  const int6 = locale === "pt" ? int6Pt : int6En;

  return {
    capela: {
      copy: capela,
      topics: [
        topic("performance", capela.performance, ["liturgia", "aviso"]),
        topic("arquitetura", capela.architecture, ["lembrete", "scheduled-update", "publicacao"], capela.summary),
        topic("plano", capela.plan, ["ordem-dos-eventos"]),
        topic("paginas", capela.pages, ["previa-pagina"]),
      ],
    },
    "ielb-plus": {
      copy: ielb,
      topics: [
        topic("documentos", ielb.documents, ["formatos"]),
        topic("arquitetura", ielb.architecture, ["fluxo-pdf"]),
        topic("paginacao", ielb.pagination, ["quebra-de-slide", "responses"]),
        topic("lotes", ielb.batches, ["consultas", "retomada", "importacao"], ielb.summary),
        topic("planos", ielb.plans, ["participacao", "continuar", "sequencia"]),
      ],
    },
    int6: {
      copy: int6,
      topics: [
        topic("idioma", int6.language, ["idioma-api"]),
        topic("concorrencia", int6.concurrency, ["ordem-de-execucao"], int6.summary),
      ],
    },
  };
};

export type StudyProject = keyof ReturnType<typeof getStudyCatalog>;
