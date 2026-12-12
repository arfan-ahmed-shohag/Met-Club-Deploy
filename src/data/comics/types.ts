import type { LucideIcon } from "lucide-react";

// The comic book "জ্ঞানের রাজা গোপাল ভাঁড়", one chapter per lesson. Each line of
// dialogue has its own panel, cut from the book's pages with the lettering
// included; size is the image's pixel size, and the line in both languages is
// the panel's alt text.

export type Bilingual = { bn: string; en: string };

export type ComicSpeaker = "king" | "gopal" | "minister";

export type ComicPanel = {
  file: string;
  size: [number, number];
  speaker: ComicSpeaker;
  text: Bilingual;
};

export type ComicScene = {
  title: Bilingual;
  panels: ComicPanel[];
};

// A lesson the chapter teaches, shown in a card under the player.
export type ComicTakeaway = {
  icon: LucideIcon;
  tone: string;
  title: Bilingual;
  text: Bilingual;
};

export type ComicChapter = {
  id: number;
  title: Bilingual;
  summary: Bilingual;
  scenes: ComicScene[];
  takeaways: ComicTakeaway[];
};

export const comicPanelUrl = (chapterId: number, file: string) =>
  `/comics/chapter-${chapterId}/${file}`;
