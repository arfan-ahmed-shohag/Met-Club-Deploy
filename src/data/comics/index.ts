import { chapterOne } from "./chapter-1";
import type { ComicChapter } from "./types";

export * from "./types";

// The comic's chapters that have a story page, in reading order; a chapter's
// id is its number in the site's chapter list (/lesson/:id).
export const comicChapters: ComicChapter[] = [chapterOne];

export const getComicChapter = (id: string | number | undefined) =>
  comicChapters.find((chapter) => String(chapter.id) === String(id));
