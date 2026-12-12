import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { comicPanelUrl, type ComicPanel } from "../../../data/chapterOneComic";

// The book prints its lines at about this size on its 1055px-wide pages.
const BOOK_FONT_PX = 18.5;

// Writes a line inside the panel's empty speech bubble at the largest size that
// fits (never above the book's own size at this scale), refitting on resize.
function BubbleText({ panel, text }: { panel: ComicPanel; text: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const line = textRef.current;
    const frame = box?.parentElement;
    if (!box || !line || !frame) return;
    const fit = () => {
      const scale = frame.clientWidth / panel.size[0];
      let low = 8;
      let high = Math.max(low, Math.min(28, BOOK_FONT_PX * 1.15 * scale));
      for (let step = 0; step < 8; step++) {
        const size = (low + high) / 2;
        line.style.fontSize = `${size}px`;
        if (line.offsetHeight <= box.clientHeight && line.scrollWidth <= box.clientWidth)
          low = size;
        else high = size;
      }
      line.style.fontSize = `${low}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(frame);
    document.fonts?.ready.then(fit).catch(() => undefined);
    return () => observer.disconnect();
  }, [panel, text]);

  const [left, top, width, height] = panel.bubble;
  return (
    <div
      ref={boxRef}
      className="absolute flex items-center justify-center"
      style={{
        left: `${left + width * 0.05}%`,
        top: `${top + height * 0.1}%`,
        width: `${width * 0.9}%`,
        height: `${height * 0.8}%`,
      }}
    >
      <p
        ref={textRef}
        className="w-full text-center font-semibold leading-snug text-slate-950 wrap-break-word"
      >
        {text}
      </p>
    </div>
  );
}

// One panel of the comic. From md up, the panel sits in a stage over a blurred
// copy of itself, as big as the player's width and the window height allow (so
// the header, comic and buttons fit on screen), with the line written in its
// speech bubble. On phones the bubble would be too small to read, so the line
// goes in a card and the picture below it starts under the bubble, centred on
// the speaker.
export default function ComicPanelView({
  panel,
  isEnglish,
}: {
  panel: ComicPanel;
  isEnglish: boolean;
}) {
  const src = comicPanelUrl(panel.file);
  const [width, height] = panel.size;
  const text = isEnglish ? panel.text.en : panel.text.bn;
  const kept = 1 - panel.cut / 100;
  const phoneRatio = Math.min(width / (height * kept), 2);
  const stage: CSSProperties = { containerType: "size" };

  return (
    <div key={panel.file} className="motion-safe:animate-[fadeSlideUp_.32s_ease_both]">
      <div
        className="relative isolate hidden h-[clamp(18rem,calc(100dvh_-_29rem),42rem)] overflow-hidden rounded-xl bg-amber-100 md:block sm:rounded-2xl"
        style={stage}
      >
        <img
          src={src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
        />
        <div className="absolute inset-0 grid place-items-center p-2">
          <div
            className="relative overflow-hidden rounded-lg shadow-[0_10px_30px_rgba(15,23,42,.25)]"
            style={{
              width: `min(100cqw - 1rem, (100cqh - 1rem) * ${width / height})`,
              aspectRatio: `${width} / ${height}`,
            }}
          >
            <img src={src} alt="" className="h-full w-full" />
            <BubbleText panel={panel} text={text} />
          </div>
        </div>
      </div>

      <div className="md:hidden">
        <p className="relative z-10 flex min-h-26 items-center justify-center rounded-[1.25rem] border-[2.5px] border-slate-900 bg-white px-4 py-3 text-center text-[15px] font-semibold leading-relaxed text-slate-950">
          {text}
        </p>
        <div
          className="relative -mt-0.5 overflow-hidden rounded-b-xl"
          style={{ aspectRatio: phoneRatio }}
        >
          <img
            src={src}
            alt=""
            className="absolute bottom-0 max-w-none"
            style={{
              height: `${100 / kept}%`,
              left: `${panel.tailX}%`,
              transform: `translateX(-${panel.tailX}%)`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
