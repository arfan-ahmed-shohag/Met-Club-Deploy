import { chapterOne } from "./chapter-1";
import { chapterTwo } from "./chapter-2";
import { chapterThree } from "./chapter-3";
import { chapterFour } from "./chapter-4";
import { chapterFive } from "./chapter-5";
import { chapterSix } from "./chapter-6";
import { chapterSeven } from "./chapter-7";
import { chapterEight } from "./chapter-8";
import { chapterNine } from "./chapter-9";
import { chapterTen } from "./chapter-10";
import type { ComicChapter } from "./types";

export * from "./types";

// The comic's chapters that have a story page, in reading order; a chapter's
// id is its number in the site's chapter list (/lesson/:id).
export const comicChapters: ComicChapter[] = [
  chapterOne,
  chapterTwo,
  chapterThree,
  chapterFour,
  chapterFive,
  chapterSix,
  chapterSeven,
  chapterEight,
  chapterNine,
  chapterTen,
];

export const getComicChapter = (id: string | number | undefined) =>
  comicChapters.find((chapter) => String(chapter.id) === String(id));
