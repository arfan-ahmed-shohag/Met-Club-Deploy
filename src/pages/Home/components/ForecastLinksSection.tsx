import { ArrowUpRight, CloudSun, Waves } from "lucide-react";
import type { JSX } from "react";
import { forecastLinks, type ForecastLink } from "./homeExtraData";

const kindStyle: Record<
  ForecastLink["kind"],
  { icon: typeof CloudSun; iconClass: string; cardClass: string }
> = {
  weather: {
    icon: CloudSun,
    iconClass: "bg-linear-to-br from-sky-400 to-blue-600",
    cardClass: "from-sky-50 border-sky-100 hover:border-sky-200",
  },
  flood: {
    icon: Waves,
    iconClass: "bg-linear-to-br from-teal-400 to-cyan-700",
    cardClass: "from-teal-50 border-teal-100 hover:border-teal-200",
  },
};

// Links to the official weather (BMD) and flood (FFWC) forecast websites,
// shown right after the About MET Club section. Each opens in a new tab.
export default function ForecastLinksSection({
  isEnglish,
}: {
  isEnglish: boolean;
}): JSX.Element {
  const t = (text: { bn: string; en: string }) =>
    isEnglish ? text.en : text.bn;

  return (
    <section
      id="forecasts"
      className="scroll-mt-20 bg-linear-to-b from-red-50/70 to-white py-[60px] lg:py-[80px]"
      aria-labelledby="home-forecasts-title"
    >
      <div className="site-container px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-[.16em] text-red-600">
            {isEnglish ? "OFFICIAL FORECASTS" : "সরকারি পূর্বাভাস"}
          </p>
          <h2
            id="home-forecasts-title"
            className="text-[32px] font-black leading-tight text-red-950 sm:text-[36px]"
          >
            {isEnglish
              ? "Check the forecast, get ready early"
              : "পূর্বাভাস জানো, আগেই প্রস্তুত হও"}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            {isEnglish
              ? "Follow the latest weather and flood updates from Bangladesh's official forecasting centres."
              : "বাংলাদেশের সরকারি পূর্বাভাস কেন্দ্র থেকে আবহাওয়া ও বন্যার সর্বশেষ খবর জানো।"}
          </p>
        </header>

        <ul className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2 lg:gap-6">
          {forecastLinks.map((link) => {
            const style = kindStyle[link.kind];
            const Icon = style.icon;
            return (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex h-full flex-col rounded-2xl border bg-linear-to-br to-white p-6 shadow-[0_5px_20px_rgba(127,29,29,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(127,29,29,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7 ${style.cardClass}`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white shadow-md ${style.iconClass}`}
                    >
                      <Icon size={28} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-xl font-black text-red-950 sm:text-2xl">
                        {t(link.title)}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-slate-500">
                        {t(link.source)}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 flex-1 text-base leading-relaxed text-slate-700">
                    {t(link.description)}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-red-700">
                    {isEnglish ? "Visit website" : "ওয়েবসাইটে যাও"}
                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                    />
                    <span className="sr-only">
                      {isEnglish ? "(opens in a new tab)" : "(নতুন ট্যাবে খুলবে)"}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
