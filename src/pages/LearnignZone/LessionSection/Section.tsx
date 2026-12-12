import { useEffect, useState, type JSX } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  CalendarRange,
  CloudSun,
  RotateCcw,
  Wind,
} from "lucide-react";
import SiteFooter from "../../../components/Shared/SiteFooter";
import TopNav from "../../../components/Shared/TopBar";
import {
  chapterOneScenes,
  comicPanelUrl,
  type ComicSpeaker,
} from "../../../data/chapterOneComic";
import ComicPanelView from "./ComicPanelView";

const speakers: Record<
  ComicSpeaker,
  {
    name: { bn: string; en: string };
    initial: { bn: string; en: string };
    avatar: string;
  }
> = {
  king: {
    name: { bn: "রাজা কৃষ্ণচন্দ্র", en: "King Krishnachandra" },
    initial: { bn: "রা", en: "K" },
    avatar: "bg-amber-100 text-amber-800",
  },
  gopal: {
    name: { bn: "গোপাল ভাঁড়", en: "Gopal Bhar" },
    initial: { bn: "গো", en: "G" },
    avatar: "bg-orange-100 text-orange-800",
  },
  minister: {
    name: { bn: "মন্ত্রী", en: "The Minister" },
    initial: { bn: "ম", en: "M" },
    avatar: "bg-sky-100 text-sky-800",
  },
};

// The story's three lessons, shown under the player.
const takeaways = [
  {
    icon: CloudSun,
    tone: "bg-amber-100 text-amber-700",
    title: { bn: "আবহাওয়া কী?", en: "What is weather?" },
    text: {
      bn: "কোনো নির্দিষ্ট জায়গার অল্প সময়ের (যেমন কয়েক দিনের) রোদ, বৃষ্টি, বাতাস আর তাপমাত্রার অবস্থা।",
      en: "The sunshine, rain, wind and warmth in a particular place over a short time, such as a few days.",
    },
  },
  {
    icon: Wind,
    tone: "bg-sky-100 text-sky-700",
    title: { bn: "আবহাওয়া বদলায়", en: "Weather keeps changing" },
    text: {
      bn: "কয়েক মিনিটেই বদলে যেতে পারে, জায়গাভেদেও আলাদা। বোঝা যায় তাপমাত্রা, বায়ুর চাপ, বাতাসের দিক, আর্দ্রতা আর বৃষ্টিপাত দেখে।",
      en: "It can change in minutes and differs from place to place. We read it from temperature, air pressure, wind direction, humidity and rainfall.",
    },
  },
  {
    icon: CalendarRange,
    tone: "bg-emerald-100 text-emerald-700",
    title: { bn: "জলবায়ু কী?", en: "What is climate?" },
    text: {
      bn: "কোনো এলাকার ৩০–৪০ বছরের আবহাওয়ার গড় অবস্থা, যা সহজে বদলায় না। আবহাওয়া যদি লাইভ স্কোরকার্ড হয়, জলবায়ু হলো ব্যাটিং গড়!",
      en: "The average weather of an area over 30 to 40 years, which does not change easily. If weather is the live scorecard, climate is the batting average!",
    },
  },
];

// The story player's width, shared by the header so the two line up.
const playerWidth = "mx-auto w-full max-w-[72rem]";

export default function ChapterDialoguePreview(): JSX.Element {
  const navigate = useNavigate();
  const location = useLocation();
  const isEnglish = location.pathname.startsWith("/en/");
  const [chapterIndex, setChapterIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const scene = chapterOneScenes[chapterIndex];
  const panel = scene.panels[activeIndex];

  const moveNext = () => {
    if (activeIndex < scene.panels.length - 1) {
      setActiveIndex((index) => index + 1);
    } else if (chapterIndex < chapterOneScenes.length - 1) {
      setChapterIndex((index) => index + 1);
      setActiveIndex(0);
    } else {
      navigate({
        pathname: location.pathname.startsWith("/en/") ? "/en" : "/",
        hash: "#chapter-overview",
      });
    }
  };
  const movePrevious = () => {
    if (activeIndex > 0) {
      setActiveIndex((index) => index - 1);
    } else if (chapterIndex > 0) {
      setChapterIndex((index) => index - 1);
      setActiveIndex(chapterOneScenes[chapterIndex - 1].panels.length - 1);
    }
  };
  const restart = () => {
    setChapterIndex(0);
    setActiveIndex(0);
  };
  const goToScene = (index: number) => {
    setChapterIndex(index);
    setActiveIndex(0);
  };
  const formatNumber = (value: number) =>
    new Intl.NumberFormat(isEnglish ? "en-US" : "bn-BD").format(value);
  const isLastLine =
    chapterIndex === chapterOneScenes.length - 1 &&
    activeIndex === scene.panels.length - 1;

  // Load the panels on either side so the next click shows its picture at once.
  useEffect(() => {
    const panels = chapterOneScenes.flatMap((item) => item.panels);
    const at = panels.indexOf(panel);
    for (const near of [panels[at + 1], panels[at + 2], panels[at - 1]]) {
      if (near) new Image().src = comicPanelUrl(near.file);
    }
  }, [panel]);

  // Left/right arrow keys step through the lines (not past the last one, which
  // only the button leaves), except while typing or with a modifier key held.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
        return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']"))
        return;
      if (event.key === "ArrowRight" && !isLastLine) {
        event.preventDefault();
        moveNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        movePrevious();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <TopNav title={isEnglish ? "Chapter 1: Story" : "অধ্যায় ১: গল্প"} />
      <header className="relative overflow-hidden border-b border-red-100 bg-linear-to-br from-red-50 via-orange-50/60 to-amber-50/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-amber-200/30 blur-3xl"
        />
        <div className="site-container relative px-4 py-5 sm:px-6 lg:px-8">
          <div className={playerWidth}>
            <Link
              to={{
                pathname: isEnglish ? "/en" : "/",
                hash: "#chapter-overview",
              }}
              className="inline-flex items-center gap-1.5 rounded-full text-sm font-semibold text-red-700 transition hover:text-red-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              {isEnglish ? "All chapters" : "সব অধ্যায়"}
            </Link>
            <p className="mt-2 text-sm font-bold uppercase tracking-[.16em] text-red-600">
              {isEnglish
                ? "CHAPTER 1 · GOPAL BHAR, KING OF WISDOM"
                : "অধ্যায় ১ · জ্ঞানের রাজা গোপাল ভাঁড়"}
            </p>
            <h1 className="mt-1 text-[28px] font-black leading-tight text-red-950 sm:text-4xl">
              {isEnglish ? "The King's Mood Swings" : "রাজার মুড সুইং"}
            </h1>
            <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-600">
              {isEnglish
                ? "Join King Krishnachandra, Gopal Bhar and the Minister to find out what weather and climate are, and how they differ."
                : "রাজা কৃষ্ণচন্দ্র, গোপাল ভাঁড় আর মন্ত্রীর মজার গল্পে জেনে নাও আবহাওয়া আর জলবায়ু কী, আর এদের পার্থক্য কোথায়।"}
            </p>
          </div>
        </div>
      </header>
      <main className="site-container w-full flex-1 px-4 pb-16 pt-5 sm:px-6 lg:px-8">
        <div
          className={`${playerWidth} overflow-hidden rounded-2xl border border-red-100 bg-white p-2 shadow-[0_14px_40px_rgba(127,29,29,0.10)] sm:rounded-3xl sm:p-4`}
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 sm:mb-3">
            <ol
              aria-label={isEnglish ? "Scenes" : "দৃশ্য"}
              className="flex flex-wrap gap-1.5"
            >
              {chapterOneScenes.map((item, index) => {
                const isCurrent = index === chapterIndex;
                return (
                  <li key={item.title.en}>
                    <button
                      type="button"
                      onClick={() => goToScene(index)}
                      aria-current={isCurrent ? "step" : undefined}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 ${
                        isCurrent
                          ? "bg-red-700 text-white shadow-sm"
                          : index < chapterIndex
                            ? "bg-red-50 text-red-800 hover:bg-red-100"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`grid h-6 w-6 place-items-center rounded-full text-xs ${isCurrent ? "bg-white/20" : "bg-white"}`}
                      >
                        {formatNumber(index + 1)}
                      </span>
                      <span className="sr-only">
                        {isEnglish ? "Scene" : "দৃশ্য"} {formatNumber(index + 1)}:{" "}
                      </span>
                      <span className={isCurrent ? undefined : "max-sm:sr-only"}>
                        {isEnglish ? item.title.en : item.title.bn}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className="px-2 text-sm font-semibold text-slate-500">
              {isEnglish ? "Dialogue" : "সংলাপ"}{" "}
              {formatNumber(activeIndex + 1)} /{" "}
              {formatNumber(scene.panels.length)}
              <span className="ml-2 hidden font-normal text-slate-400 lg:inline">
                {isEnglish ? "(use ← → keys)" : "(← → কী চাপো)"}
              </span>
            </p>
          </div>
          <ComicPanelView panel={panel} isEnglish={isEnglish} />

          <div
            className="mt-4 flex items-center gap-1.5"
            aria-label={isEnglish ? "Story progress" : "গল্পের অগ্রগতি"}
          >
            {scene.panels.map((item, index) => (
              <span
                key={item.file}
                className={`h-1.5 flex-1 rounded-full transition-colors ${index <= activeIndex ? "bg-red-600" : "bg-red-100"}`}
              />
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p
              aria-live="polite"
              className="flex min-w-0 items-center gap-2.5 text-sm text-slate-600"
            >
              <span
                aria-hidden="true"
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-black ring-2 ring-white shadow-sm ${speakers[panel.speaker].avatar}`}
              >
                {isEnglish
                  ? speakers[panel.speaker].initial.en
                  : speakers[panel.speaker].initial.bn}
              </span>
              <span>
                <span className="block font-black text-red-950">
                  {isEnglish
                    ? speakers[panel.speaker].name.en
                    : speakers[panel.speaker].name.bn}
                </span>
                {isEnglish ? "is speaking" : "বলছে"}
              </span>
            </p>
            <div className="flex w-full gap-2 sm:w-auto">
              <button
                type="button"
                onClick={restart}
                aria-label={isEnglish ? "Start again" : "আবার শুরু"}
                title={isEnglish ? "Start again" : "আবার শুরু"}
                className="inline-flex cursor-pointer items-center rounded-xl px-3 py-2.5 text-slate-600 transition hover:bg-slate-100"
              >
                <RotateCcw size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={movePrevious}
                disabled={chapterIndex === 0 && activeIndex === 0}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-red-200 px-3 py-2.5 font-bold text-red-800 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none sm:px-4"
              >
                <ArrowLeft size={17} aria-hidden="true" />
                <span className="sm:hidden">{isEnglish ? "Previous" : "আগের"}</span>
                <span className="max-sm:hidden">
                  {isEnglish ? "Previous dialogue" : "আগের সংলাপ"}
                </span>
              </button>
              <button
                type="button"
                onClick={moveNext}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-red-700 px-3 py-2.5 font-bold text-white shadow-md transition hover:bg-red-800 sm:flex-none sm:px-5"
              >
                {chapterIndex === chapterOneScenes.length - 1 &&
                activeIndex === scene.panels.length - 1
                  ? isEnglish
                    ? "Go to chapters"
                    : "সূচিপত্রে যান"
                  : (
                    <>
                      <span className="sm:hidden">{isEnglish ? "Next" : "পরের"}</span>
                      <span className="max-sm:hidden">
                        {isEnglish ? "Next dialogue" : "পরের সংলাপ"}
                      </span>
                    </>
                  )}
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        <section
          aria-labelledby="story-takeaways-title"
          className={`${playerWidth} mt-10`}
        >
          <h2
            id="story-takeaways-title"
            className="text-xl font-black text-red-950 sm:text-2xl"
          >
            {isEnglish ? "What you learn in this story" : "এই গল্পে যা শিখবে"}
          </h2>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {takeaways.map(({ icon: Icon, tone, title, text }) => (
              <li
                key={title.en}
                className="rounded-2xl border border-red-100 bg-white p-5 shadow-[0_5px_20px_rgba(127,29,29,0.06)]"
              >
                <span
                  aria-hidden="true"
                  className={`grid h-11 w-11 place-items-center rounded-xl ${tone}`}
                >
                  <Icon size={22} />
                </span>
                <h3 className="mt-3 text-lg font-black text-red-950">
                  {isEnglish ? title.en : title.bn}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {isEnglish ? text.en : text.bn}
                </p>
              </li>
            ))}
          </ul>
          <Link
            to={{
              pathname: isEnglish ? "/en" : "/",
              hash: "#chapter-overview",
            }}
            className="mt-6 inline-flex items-center gap-1.5 font-bold text-red-700 transition hover:text-red-900"
          >
            {isEnglish ? "Explore more chapters" : "আরও অধ্যায় দেখো"}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </section>
      </main>
      <SiteFooter isEnglish={isEnglish} />
    </div>
  );
}
