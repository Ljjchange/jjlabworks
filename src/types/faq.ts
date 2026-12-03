export type FaqLocale = "en" | "zh-Hans";

export type FaqContent = {
  question: string;
  shortAnswer: readonly string[];
  fullStory: readonly string[];
};

export type Faq = {
  id: string;
  order: number;
  translations: Record<FaqLocale, FaqContent>;
  source: {
    documentUrl: string;
    version: string;
  };
};
