import { ArrowUpRight, CheckCircle2, MapPin, Users } from "lucide-react";
import type { JSX } from "react";
import { CITIZEN_SCIENCE_URL } from "./homeExtraData";

export default function CitizenScienceSection({
  isEnglish,
}: {
  isEnglish: boolean;
}): JSX.Element {
  const t = (bn: string, en: string) => (isEnglish ? en : bn);

  const steps = [
    {
      title: t("পর্যবেক্ষণ ও লিপিবদ্ধ করা", "Observe and record"),
      text: t(
        "সহজ আবহাওয়া-যন্ত্র ও শিশুবান্ধব পর্যবেক্ষণ উপকরণ দিয়ে বৃষ্টিপাত, আবহাওয়ার অবস্থা এবং এলাকায় চোখে পড়া বিপদের লক্ষণ।",
        "Rainfall, weather conditions and locally visible hazard indicators, using simple meteorological instruments and child-friendly observation tools.",
      ),
    },
    {
      title: t("নথিভুক্ত ও বিশ্লেষণ করা", "Document and analyse"),
      text: t(
        "সংগৃহীত তথ্য নথিভুক্ত করে শেখার উদ্দেশ্যে বিশ্লেষণ করা হবে।",
        "The collected information is documented and analysed for learning purposes.",
      ),
    },
    {
      title: t("পূর্বাভাসের সঙ্গে তুলনা করা", "Compare with forecasts"),
      text: t(
        "সংশ্লিষ্ট কর্তৃপক্ষের দেওয়া সরকারি আবহাওয়া পূর্বাভাস ও আগাম সতর্কবার্তার সঙ্গে মিলিয়ে দেখা।",
        "Checked against official weather forecasts and early warning information issued by relevant authorities.",
      ),
    },
  ];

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

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-red-100 px-4 py-1.5 text-sm font-bold text-red-700">
                <Users size={16} aria-hidden="true" />
                {t("স্কুলভিত্তিক মেট ক্লাব", "School-based MET Clubs")}
              </p>
              <h2
                id="home-citizen-science-title"
                className="mt-4 text-[32px] font-black leading-tight text-red-950 sm:text-[40px]"
              >
                {t(
                  "মেট ক্লাবের মাধ্যমে সিটিজেন সায়েন্স",
                  "Citizen Science through MET Club",
                )}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
                {t(
                  "এই প্রকল্প স্কুলভিত্তিক মেটেরোলজি ক্লাবের (মেট ক্লাব) মাধ্যমে সিটিজেন সায়েন্সকে এগিয়ে নেবে। এতে শিশু ও তরুণরা নিয়মিত ও পদ্ধতিগতভাবে আবহাওয়া পর্যবেক্ষণ, পরিবেশ পর্যবেক্ষণ এবং কমিউনিটিভিত্তিক ঝুঁকি মূল্যায়নে যুক্ত হবে।",
                  "The project will promote citizen science through school-based Meteorology Clubs (MET Clubs), engaging children and young people in systematic weather observation, environmental monitoring and community-based risk assessment.",
                )}
              </p>

              <ol className="mt-8 space-y-4">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-red-700 text-base font-black text-white shadow-md shadow-red-900/20">
                      {isEnglish
                        ? index + 1
                        : (index + 1).toLocaleString("bn-BD")}
                    </span>
                    <div>
                      <p className="font-bold text-red-950">{step.title}</p>
                      <p className="text-sm text-slate-600">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href={CITIZEN_SCIENCE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-red-900/15 transition hover:-translate-y-0.5 hover:bg-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-700 motion-reduce:transition-none"
                >
                  {t("জরিপে অংশ নিন", "Take the survey")}
                  <ArrowUpRight size={20} aria-hidden="true" />
                  <span className="sr-only">
                    {t("(নতুন ট্যাবে খুলবে)", "(opens in a new tab)")}
                  </span>
                </a>
                <span className="inline-flex items-center gap-2 text-sm text-slate-600">
                  <MapPin size={16} aria-hidden="true" />
                  {t(
                    "পটুয়াখালী · গাইবান্ধা · চট্টগ্রাম",
                    "Patuakhali · Gaibandha · Chattogram",
                  )}
                </span>
              </div>
            </div>

            {/* Illustrated preview of the survey form */}
            <div aria-hidden="true" className="relative mx-auto w-full max-w-sm">
              <div className="absolute -left-4 top-10 h-full w-full rotate-[-5deg] rounded-2xl bg-gradient-to-br from-red-100 to-orange-100" />
              <div className="relative rotate-[2deg] rounded-2xl border border-red-100 bg-white p-6 text-slate-800 shadow-[0_20px_40px_rgba(127,29,29,.14)] transition-transform duration-500 hover:rotate-0 motion-reduce:transition-none">
                <div className="flex items-center justify-between">
                  <p className="text-lg font-black text-red-900">
                    {t("সিটিজেন সায়েন্স", "Citizen Science")}
                  </p>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                    {t("পর্যবেক্ষণ", "Observation")}
                  </span>
                </div>
                <div className="mt-5 space-y-4">
                  {[t("বৃষ্টিপাত (মিমি)", "Rainfall (mm)"), t("আবহাওয়ার অবস্থা", "Weather conditions")].map(
                    (label) => (
                      <div key={label}>
                        <p className="text-xs font-bold text-slate-500">{label}</p>
                        <div className="mt-1.5 h-8 rounded-md border border-slate-200 bg-slate-50" />
                      </div>
                    ),
                  )}
                  <div>
                    <p className="text-xs font-bold text-slate-500">
                      {t("পূর্বাভাসের সঙ্গে মিলেছে?", "Matches the forecast?")}
                    </p>
                    <div className="mt-2 space-y-2">
                      {[
                        t("হ্যাঁ", "Yes"),
                        t("আংশিক", "Partly"),
                        t("না", "No"),
                      ].map((district, index) => (
                        <div
                          key={district}
                          className="flex items-center gap-2 text-sm"
                        >
                          <span
                            className={`grid h-4 w-4 place-items-center rounded-full border-2 ${index === 0 ? "border-red-600" : "border-slate-300"}`}
                          >
                            {index === 0 && (
                              <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                            )}
                          </span>
                          {district}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex h-10 items-center justify-center gap-2 rounded-lg bg-red-700 text-sm font-bold text-white">
                  <CheckCircle2 size={16} />
                  {t("জমা দিন", "Submit")}
                </div>
              </div>
              <div className="absolute -right-3 -top-4 rotate-6 rounded-xl bg-orange-400 px-3 py-2 text-sm font-black text-red-950 shadow-lg">
                {t("আপনার তথ্য গুরুত্বপূর্ণ!", "Your data matters!")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
