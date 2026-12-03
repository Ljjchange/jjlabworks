import type { FaqLocale } from "@/src/types/faq";

type FaqUi = {
  languageSwitcher: string;
  readFullStory: string;
  backToShortAnswer: string;
  collapseAnswer: string;
  exploreFaqs: string;
  noDestination: string;
};

export const faqUi = {
  en: {
    languageSwitcher: "FAQ language",
    readFullStory: "Read the full story",
    backToShortAnswer: "Back to short answer",
    collapseAnswer: "Collapse answer",
    exploreFaqs: "Explore FAQs",
    noDestination: "No FAQ page or destination is configured",
  },
  "zh-Hans": {
    languageSwitcher: "常见问题语言",
    readFullStory: "阅读完整故事",
    backToShortAnswer: "返回简短版",
    collapseAnswer: "收起回答",
    exploreFaqs: "浏览常见问题",
    noDestination: "尚未配置常见问题页面或跳转地址",
  },
} as const satisfies Record<FaqLocale, FaqUi>;
