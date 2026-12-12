import { comicPanelUrl, type ComicPanel } from "../../../data/comics";

// One panel of the comic, as printed in the book (speech bubble and lettering
// included), at the player's full width; its height follows from the picture.
// The line is the picture's alt text, for screen readers.
export default function ComicPanelView({
  chapterId,
  panel,
  isEnglish,
}: {
  chapterId: number;
  panel: ComicPanel;
  isEnglish: boolean;
}) {
  const [width, height] = panel.size;
  return (
    <img
      key={panel.file}
      src={comicPanelUrl(chapterId, panel.file)}
      alt={isEnglish ? panel.text.en : panel.text.bn}
      width={width}
      height={height}
      className="block h-auto w-full rounded-xl motion-safe:animate-[fadeSlideUp_.32s_ease_both] sm:rounded-2xl"
    />
  );
}
