import { ArrowUpRight, CloudRain, Thermometer, Wind } from "lucide-react";
import type { JSX } from "react";
import { CITIZEN_SCIENCE_URL } from "./homeExtraData";

export default function CitizenScienceSection({
  isEnglish,
}: {
  isEnglish: boolean;
}): JSX.Element {
  const t = (bn: string, en: string) => (isEnglish ? en : bn);

  return (
    <section
      id="citizen-science"
      className="bg-white pb-[60px] pt-4 lg:pb-[80px] lg:pt-6"
      aria-labelledby="home-citizen-science-title"
    >
      <div className="site-container px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-red-100 bg-gradient-to-br from-red-50 via-white to-orange-50 px-6 py-10 text-slate-900 shadow-[0_18px_50px_rgba(127,29,29,.10)] sm:px-10 lg:px-14 lg:py-14">
          {/* soft background shapes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-red-200/40 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-orange-200/40 blur-2xl"
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.4fr_.6fr]">
            <div>
              <h2
                id="home-citizen-science-title"
                className="text-[32px] font-black leading-tight text-red-950 sm:text-[40px]"
              >
                {t(
                  "মেট ক্লাবের মাধ্যমে সিটিজেন সায়েন্স",
                  "Citizen Science through MET Club",
                )}
              </h2>
              <div className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-slate-700 sm:text-lg">
                <p>
                  {t(
                    "এই প্রকল্প স্কুলভিত্তিক মেটেরোলজি ক্লাবের (মেট ক্লাব) মাধ্যমে সিটিজেন সায়েন্সকে এগিয়ে নেবে। এতে শিশু ও তরুণরা নিয়মিত ও পদ্ধতিগতভাবে আবহাওয়া পর্যবেক্ষণ, পরিবেশ পর্যবেক্ষণ এবং কমিউনিটিভিত্তিক ঝুঁকি মূল্যায়নে যুক্ত হবে।",
                    "The project will promote citizen science through school-based Meteorology Clubs (MET Clubs), engaging children and young people in systematic weather observation, environmental monitoring and community-based risk assessment.",
                  )}
                </p>
                <p>
                  {t(
                    "মেট ক্লাবের সদস্যরা সহজ আবহাওয়া-যন্ত্র ও শিশুবান্ধব পর্যবেক্ষণ উপকরণ ব্যবহার করে বৃষ্টিপাত, আবহাওয়ার অবস্থা এবং এলাকায় চোখে পড়া বিপদের লক্ষণগুলো পর্যবেক্ষণ ও লিপিবদ্ধ করতে উৎসাহিত হবে। সংগৃহীত তথ্য নথিভুক্ত করা হবে, শেখার উদ্দেশ্যে বিশ্লেষণ করা হবে এবং সংশ্লিষ্ট কর্তৃপক্ষের দেওয়া সরকারি আবহাওয়া পূর্বাভাস ও আগাম সতর্কবার্তার সঙ্গে তুলনা করা হবে।",
                    "MET Club members will be encouraged to observe and record rainfall, weather conditions and locally visible hazard indicators using simple meteorological instruments and child-friendly observation tools. The collected information will be documented, analysed for learning purposes and compared with official weather forecasts and early warning information issued by relevant authorities.",
                  )}
                </p>
              </div>

              <a
                href={CITIZEN_SCIENCE_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-9 inline-flex items-center gap-2 rounded-xl bg-red-700 px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-red-900/15 transition hover:-translate-y-0.5 hover:bg-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-700 motion-reduce:transition-none"
              >
                {t("জরিপে অংশ নিন", "Take the survey")}
                <ArrowUpRight size={20} aria-hidden="true" />
                <span className="sr-only">
                  {t("(নতুন ট্যাবে খুলবে)", "(opens in a new tab)")}
                </span>
              </a>
            </div>

            {/* Decorative weather-observation icons */}
            <div
              aria-hidden="true"
              className="relative mx-auto hidden h-64 w-64 lg:block"
            >
              <div className="absolute inset-6 rounded-full border-2 border-dashed border-red-200" />
              <span className="absolute left-1/2 top-0 grid h-20 w-20 -translate-x-1/2 place-items-center rounded-2xl bg-white text-red-700 shadow-[0_14px_30px_rgba(127,29,29,.14)]">
                <CloudRain size={40} />
              </span>
              <span className="absolute bottom-4 left-0 grid h-20 w-20 place-items-center rounded-2xl bg-white text-orange-600 shadow-[0_14px_30px_rgba(127,29,29,.14)]">
                <Thermometer size={40} />
              </span>
              <span className="absolute bottom-4 right-0 grid h-20 w-20 place-items-center rounded-2xl bg-white text-red-900 shadow-[0_14px_30px_rgba(127,29,29,.14)]">
                <Wind size={40} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
