import { BookOpen, ExternalLink } from "lucide-react";
import {
  metPlaybook,
  playbookCoverUrl,
  playbookPdfUrl,
} from "../../../data/metPlaybook";
import CardSlider from "./CardSlider";

// Home "MET Playbook" slider: the ten MET Box game guides (Bangla PDFs, opened
// in a new tab). The navbar's MET Playbook menu links here as /#met-playbook.
export default function MetPlaybookSection({
  isEnglish,
}: {
  isEnglish: boolean;
}) {
  const number = new Intl.NumberFormat(isEnglish ? "en-US" : "bn-BD");

  return (
    <section
      id="met-playbook"
      className="relative scroll-mt-20 overflow-hidden bg-linear-to-b from-amber-50/80 via-orange-50/40 to-white py-[60px] lg:py-[80px]"
      aria-labelledby="met-playbook-title"
    >
      {/* Soft dotted backdrop, like a game board. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(194,65,12,0.12)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div className="site-container relative px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-5 max-w-2xl text-center sm:mb-6">
          <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-3 py-1 text-xs font-bold uppercase tracking-[.16em] text-red-600 shadow-sm">
            <BookOpen size={14} aria-hidden="true" />
            {isEnglish ? "MET Box game guides" : "মেট বক্স · খেলার নির্দেশিকা"}
          </p>
          <h2
            id="met-playbook-title"
            className="text-[32px] font-black leading-tight text-red-950 sm:text-[36px]"
          >
            {isEnglish ? "MET Playbook" : "মেট প্লেবুক"}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-slate-600 sm:text-lg">
            {isEnglish
              ? `${number.format(metPlaybook.length)} games to play with your class in the classroom or on the field. Each one teaches what to do before a disaster. The guides are in Bangla.`
              : `ক্লাসরুম বা মাঠে বন্ধুদের সাথে খেলার ${number.format(metPlaybook.length)}টি মজার খেলা। প্রতিটি খেলায় শেখো দুর্যোগের আগে কী করতে হয়।`}
          </p>
        </header>

        <CardSlider
          previousLabel={isEnglish ? "Previous guides" : "আগের নির্দেশিকা"}
          nextLabel={isEnglish ? "Next guides" : "পরের নির্দেশিকা"}
        >
          {metPlaybook.map((guide, index) => {
            const title = isEnglish ? guide.title.en : guide.title.bn;
            return (
              <a
                key={guide.number}
                href={playbookPdfUrl(guide)}
                target="_blank"
                rel="noopener"
                draggable={false}
                className="group flex w-[250px] shrink-0 flex-col overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-[0_5px_20px_rgba(127,29,29,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(127,29,29,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-[275px] lg:w-[calc((100%-2.5rem)/3)] xl:w-[calc((100%-3.75rem)/4)]"
                style={{
                  animation: "fadeSlideUp .5s ease both",
                  animationDelay: `${index * 55}ms`,
                }}
              >
                <div
                  className="relative aspect-square overflow-hidden"
                  style={{ backgroundColor: guide.color }}
                >
                  <img
                    src={playbookCoverUrl(guide)}
                    alt=""
                    width={480}
                    height={480}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-700 shadow-sm">
                    PDF ·{" "}
                    {isEnglish
                      ? `${guide.pages} pages`
                      : `${number.format(guide.pages)} পাতা`}
                  </span>
                </div>
                <div
                  className="flex flex-1 flex-col border-t-4 p-4 sm:p-5"
                  style={{ borderTopColor: guide.color }}
                >
                  <p className="text-xs font-bold text-slate-500">
                    {isEnglish
                      ? `Game ${guide.number} of ${metPlaybook.length}`
                      : `খেলা ${number.format(guide.number)}`}
                  </p>
                  <h3 className="mt-1 line-clamp-1 text-lg font-black text-red-950">
                    {title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 min-h-10 text-sm leading-relaxed text-slate-600">
                    {isEnglish ? guide.tagline.en : guide.tagline.bn}
                  </p>
                  <p className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: guide.color }}
                    />
                    {isEnglish ? guide.hazard.en : guide.hazard.bn}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-bold text-red-700">
                    {isEnglish ? "Read the guide" : "নির্দেশিকা পড়ো"}
                    <ExternalLink size={14} aria-hidden="true" />
                    <span className="sr-only">
                      {isEnglish
                        ? "(Bangla PDF, opens in a new tab)"
                        : "(PDF, নতুন ট্যাবে খুলবে)"}
                    </span>
                  </span>
                </div>
              </a>
            );
          })}
        </CardSlider>
      </div>
    </section>
  );
}
