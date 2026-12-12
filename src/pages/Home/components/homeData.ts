export type HomeVideo = {
  id: number;
  tutorialNumber: number;
  name: string;
  title: string;
  thumbnailImage: string;
  videoLink: string;
};

export type Chapter = {
  id: number;
  title: string;
  image: string;
  borderColor?: string;
};

export const chapterDescriptions: Record<number, { bn: string; en: string }> = {
  1: {
    bn: "আবহাওয়া আর জলবায়ুর পার্থক্য সহজ গল্পে চিনে নাও।",
    en: "Understand weather, climate, and the changes we see around us.",
  },
  2: {
    bn: "পূর্বাভাস কেন বদলায় আর অনিশ্চয়তায় কীভাবে প্রস্তুত থাকবে জানো।",
    en: "Why forecasts change, and how to be ready when weather is uncertain.",
  },
  3: {
    bn: "ঘূর্ণিঝড়ের সংকেত বুঝে আগে থেকেই আশ্রয়কেন্দ্রে যাওয়ার প্রস্তুতি নাও।",
    en: "Understand cyclone warnings and get ready to move to a shelter early.",
  },
  4: {
    bn: "বন্যার আগাম সংকেত চেনো আর পানি বাড়লে নিরাপদ থাকতে শেখো।",
    en: "Spot early flood warnings and learn how to stay safe as the water rises.",
  },
  5: {
    bn: "ভূমিকম্পে কোথায় আশ্রয় নিতে হয় আর কী করা যাবে না জানো।",
    en: "Learn where to take cover in an earthquake and what never to do.",
  },
  6: {
    bn: "ভূমিধসের লক্ষণ চেনো আর বিপদের আগেই সরে যেতে শেখো।",
    en: "Spot the signs of a landslide on a hillside and move away before it falls.",
  },
  7: {
    bn: "বজ্রপাতে গাছ ও ধাতু থেকে দূরে থাকো, শেখো বজ্রপাত পজিশন।",
    en: "Keep away from trees and metal, and learn the lightning position.",
  },
  8: {
    bn: "এলাকার সম্পদ, দক্ষতা আর সবচেয়ে ঝুঁকিতে থাকা মানুষ চেনো।",
    en: "Map your area's resources and skills, and know who is most at risk.",
  },
  9: {
    bn: "বৈশ্বিক উষ্ণায়ন আর জলবায়ু পরিবর্তনের তফাৎ ও প্রতিকার জানো।",
    en: "How global warming and climate change differ, and how to help.",
  },
  10: {
    bn: "দেখার জায়গা, যোগাযোগ আর দায়িত্ব ঠিক করে পরিকল্পনা বানাও।",
    en: "Plan a meeting spot, a contact, and a job for everyone.",
  },
};
