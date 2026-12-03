export type Faq = {
  id: string;
  question: string;
  shortAnswer: readonly string[];
  fullStory: readonly string[];
  order: number;
  readingTime?: {
    shortMinutes?: number;
    fullMinutes?: number;
  };
  source?: {
    documentUrl: string;
    version: string;
  };
};
