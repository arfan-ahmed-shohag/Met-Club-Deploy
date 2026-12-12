import { CloudRainWind, Recycle, Thermometer } from "lucide-react";
import type { ComicChapter } from "./types";

// Chapter 9, "এক গ্রহের দুই মহাকাব্য" (pages 41-45): global warming, climate change, their effects, and what we can do.
export const chapterNine: ComicChapter = {
  id: 9,
  title: { bn: "এক গ্রহের দুই মহাকাব্য", en: "Two Epics of One Planet" },
  summary: {
    bn: "রাজ্যের একদিকে খরা, আরেকদিকে অসময়ের বন্যা! মন্ত্রী দোষ দেন মঙ্গল গ্রহের। গোপালের সাথে জেনে নাও বৈশ্বিক উষ্ণায়ন আর জলবায়ু পরিবর্তন কী, এদের তফাৎ কোথায়, আর পৃথিবীকে বাঁচাতে আমরা কী করতে পারি।",
    en: "Drought on one side of the kingdom, untimely floods on the other! The Minister blames the planet Mars. Find out with Gopal what global warming and climate change are, how they differ, and what we can do to save the Earth.",
  },
  takeaways: [
    {
      icon: Thermometer,
      tone: "bg-orange-100 text-orange-700",
      title: { bn: "বৈশ্বিক উষ্ণায়ন", en: "Global warming" },
      text: {
        bn: "কলকারখানা, গাড়ি আর ইটভাটায় জ্বালানি পোড়ালে বাতাসে কার্বন ডাই অক্সাইডের মতো গ্যাস বাড়ে, আর পুরো পৃথিবীর গড় তাপমাত্রা বেড়ে যায়। এটাই পৃথিবীর জ্বর।",
        en: "Burning fuel in factories, cars and brick kilns adds gases like carbon dioxide to the air, and the whole Earth's average temperature rises. This is the Earth's fever.",
      },
    },
    {
      icon: CloudRainWind,
      tone: "bg-sky-100 text-sky-700",
      title: { bn: "জলবায়ু পরিবর্তন", en: "Climate change" },
      text: {
        bn: "উষ্ণায়নের ফলে আবহাওয়ার দীর্ঘমেয়াদী ধরণ বদলে যায়: বরফ গলে সাগর ফুলে ওঠে, খরা, বন্যা, ঘূর্ণিঝড় আর দাবানল বাড়ে, ফসল নষ্ট হয়, পশুপাখি হারিয়ে যায়।",
        en: "Warming changes long-term weather patterns: ice melts and seas rise, droughts, floods, cyclones and wildfires increase, crops fail, and animals and plants disappear.",
      },
    },
    {
      icon: Recycle,
      tone: "bg-emerald-100 text-emerald-700",
      title: { bn: "আমরা যা করতে পারি", en: "What we can do" },
      text: {
        bn: "বেশি করে গাছ লাগাও, সৌরশক্তি আর বায়ুশক্তির মতো নবায়নযোগ্য শক্তি ব্যবহার করো, আর ৩-আর মেনে চলো: অপচয় কমাও, বারবার ব্যবহার করো, পুনর্ব্যবহার করো।",
        en: "Plant more trees, use renewable energy such as solar and wind power, and follow the 3Rs: reduce waste, reuse, and recycle.",
      },
    },
  ],
  scenes: [
    {
      title: { bn: "পৃথিবীর দুই জটলা", en: "The Earth's two troubles" },
      panels: [
        {
          file: "panel-01.webp",
          size: [2082, 1123],
          speaker: "king",
          text: {
            bn: "ওরে বাপরে গোপাল! আজ রাজপ্রাসাদের জানলা দিয়ে রাজ্যের অবস্থা দেখে বুকটা কেঁপে উঠল! একদিকে চৈত্রের আগেই রোদ আর খরায় মাঠ ফেটে চৌচির, আবার অন্যদিকে ভাদ্রের আগেই অসময়ে নদী উপচে গাঁয়ের পর গাঁ ভাসছে! আবহাওয়ার এই খামখেয়ালী রূপ তো আগে দেখিনি! এ কি কোনো মহাজাগতিক অভিশাপ?",
            en: "Oh my, Gopal! My heart shook when I looked at the kingdom from the palace window today! On one side the fields are cracked by sun and drought even before the hot season, and on the other the rivers have flooded village after village before the rainy season! I've never seen the weather this wild! Is it some curse from the heavens?",
          },
        },
        {
          file: "panel-02.webp",
          size: [809, 829],
          speaker: "minister",
          text: {
            bn: "মহারাজ! আমি গণনায় দেখেছি, মঙ্গল গ্রহের লাল চোখ নাকি সরাসরি আমাদের প্রাসাদের ওপর এসে পড়েছে! তাই এই মহাজাগতিক উলটপালট!",
            en: "Your Majesty! I've worked it out: the red eye of the planet Mars is staring straight at our palace! That's why the heavens are all upside down!",
          },
        },
        {
          file: "panel-03.webp",
          size: [1253, 829],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, মঙ্গল গ্রহের দোষ দিয়ে নিজের দায় এড়াবেন না! এটা কোনো গ্রহের রাগ নয়, এটা হলো আমাদের প্রিয় পৃথিবীর দুই জটলা—‘বৈশ্বিক উষ্ণায়ন’ (Global Warming) আর ‘জলবায়ু পরিবর্তন’ (Climate Change)!",
            en: "Minister, don't dodge our own responsibility by blaming Mars! This isn't a planet's anger. These are our dear Earth's two troubles: 'global warming' and 'climate change'!",
          },
        },
        {
          file: "panel-04.webp",
          size: [2080, 684],
          speaker: "king",
          text: {
            bn: "বৈশ্বিক উষ্ণায়ন আর জলবায়ু পরিবর্তন? এদের তো আমি জমজ ভাই ভাবতাম! এরা কি আলাদা কিছু গোপাল?",
            en: "Global warming and climate change? I thought they were twin brothers! Are they different things, Gopal?",
          },
        },
        {
          file: "panel-05.webp",
          size: [2080, 739],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, দুটো সম্পর্কিত হলেও বেশ তফাৎ আছে:",
            en: "Your Majesty, the two are related, but quite different:",
          },
        },
        {
          file: "panel-06.webp",
          size: [2076, 1034],
          speaker: "gopal",
          text: {
            bn: "বৈশ্বিক উষ্ণায়ন (Global Warming): মানুষ যখন কলকারখানা, গাড়ি আর ইটভাটায় অনবরত জ্বালানি পুড়িয়ে বাতাসে কার্বন ডাই অক্সাইডের মতো ক্ষতিকর গ্যাস বাড়ায়, তখন পুরো পৃথিবীর গড় তাপমাত্রা দিন দিন বেড়ে যায়। এটাই হলো বৈশ্বিক উষ্ণায়ন—অর্থাৎ পৃথিবীর জ্বর ওঠা!",
            en: "Global warming: when people keep burning fuel in factories, cars and brick kilns and add harmful gases like carbon dioxide to the air, the whole Earth's average temperature rises day by day. That is global warming: the Earth running a fever!",
          },
        },
        {
          file: "panel-07.webp",
          size: [2080, 1157],
          speaker: "gopal",
          text: {
            bn: "জলবায়ু পরিবর্তন (Climate Change): এই বৈশ্বিক উষ্ণায়ন বা গরম বাড়ার কারণে যখন পৃথিবীর দীর্ঘমেয়াদী আবহাওয়ার ধরণ (যেমন: অসময়ে বৃষ্টিপাত, মেরুর বরফ গলা, সমুদ্রের জলস্তর বৃদ্ধি ও ঋতুচক্র) স্থায়ীভাবে বদলে যায়, তাকে বলে জলবায়ু পরিবর্তন!",
            en: "Climate change: when this global warming, the rising heat, permanently changes the Earth's long-term weather patterns (such as untimely rain, melting polar ice, rising sea levels and the cycle of seasons), that is called climate change!",
          },
        },
      ],
    },
    {
      title: { bn: "পৃথিবীর জ্বরের ফল", en: "What the fever does" },
      panels: [
        {
          file: "panel-08.webp",
          size: [1409, 907],
          speaker: "king",
          text: {
            bn: "গোপাল, পৃথিবীর জ্বর উঠলে তো মারাত্মক কাণ্ড! কিন্তু এই যে দীর্ঘমেয়াদে জলবায়ু বদলে যাচ্ছে, এর দীর্ঘমেয়াদী প্রভাবগুলো ঠিক কতটা ভয়ানক হতে পারে?",
            en: "Gopal, the Earth having a fever is terrible! But with the climate changing over the long term, how dreadful could the long-term effects be?",
          },
        },
        {
          file: "panel-09.webp",
          size: [659, 907],
          speaker: "minister",
          text: {
            bn: "মহারাজ, প্রভাব আর কী হবে? গরম একটু বাড়লে আমরা রাজকীয় বরফের শরবত বেশি করে খাব!",
            en: "Your Majesty, what effects? If it gets a little hotter, we'll just drink more royal iced sherbet!",
          },
        },
        {
          file: "panel-10.webp",
          size: [2084, 436],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, শরবত খেয়ে এই ধ্বংসলীলা থামানো যাবে না! জলবায়ু পরিবর্তনের দীর্ঘমেয়াদী প্রভাবগুলো গোটা পৃথিবীর অস্তিত্বকেই হুমকি দিচ্ছে-",
            en: "Minister, drinking sherbet won't stop this destruction! The long-term effects of climate change threaten the very existence of the whole Earth:",
          },
        },
        {
          file: "panel-11.webp",
          size: [2084, 644],
          speaker: "gopal",
          text: {
            bn: "মেরু অঞ্চলের বরফ গলা ও জলস্তর বৃদ্ধি: পৃথিবীর তাপমাত্রা বাড়ায় উত্তর ও দক্ষিণ মেরুর প্রকাণ্ড বরফের পাহাড় গলে সমুদ্রের জলস্তর উঁচুতে উঠে যাচ্ছে। এতে উপকূলীয় নিচু দেশ বা অঞ্চল চিরতরে জলের নিচে তলিয়ে যাওয়ার ঝুঁকিতে আছে।",
            en: "Melting polar ice and rising seas: as the Earth warms, the huge mountains of ice at the North and South Poles are melting and the sea is rising. Low-lying coastal countries and regions are at risk of sinking under water forever.",
          },
        },
        {
          file: "panel-12.webp",
          size: [1017, 933],
          speaker: "gopal",
          text: {
            bn: "চরম প্রাকৃতিক দুর্যোগের পুনরাবৃত্তি: অনাবৃষ্টির কারণে দীর্ঘস্থায়ী খরা, আবার অসময়ে প্রলয়ংকারী বন্যা, শক্তিশালী ঘূর্ণিঝড় ও দাবানলের প্রকোপ বহুগুণ বেড়ে যাচ্ছে।",
            en: "More frequent extreme disasters: long droughts from lack of rain, and devastating untimely floods, powerful cyclones and wildfires are becoming many times more common.",
          },
        },
        {
          file: "panel-13.webp",
          size: [1053, 933],
          speaker: "gopal",
          text: {
            bn: "খাদ্য সংকট ও জীববৈচিত্র্য ধ্বংস: ঋতুর ধরণ বদলে যাওয়ায় ফসলের উৎপাদন মারাত্মক মার খাচ্ছে, এবং সহস্র প্রজাতির পশুপাখি ও গাছপালা পৃথিবীর বুক থেকে চিরতরে বিলুপ্ত হয়ে যাচ্ছে।",
            en: "Food shortages and loss of wildlife: with the seasons changing, harvests are badly hit, and thousands of species of animals, birds and plants are disappearing from the Earth forever.",
          },
        },
      ],
    },
    {
      title: { bn: "পৃথিবী বাঁচানোর তিন উপায়", en: "Three ways to save the Earth" },
      panels: [
        {
          file: "panel-14.webp",
          size: [1249, 949],
          speaker: "king",
          text: {
            bn: "ওরে বাপরে! এ তো পুরো পৃথিবীর বেঁচে থাকার লড়াই! গোপাল, এই মহা সংকট বা জলবায়ু পরিবর্তন রোধে আমাদের অবিলম্বে কী কী পদক্ষেপ নেওয়া উচিত?",
            en: "Oh my! This is a fight for the whole world's survival! Gopal, what steps should we take right away to stop this great crisis, climate change?",
          },
        },
        {
          file: "panel-15.webp",
          size: [815, 949],
          speaker: "minister",
          text: {
            bn: "মহারাজ! আমি কাল সকালেই বাতাসকে ঠান্ডা করার জন্য রাজ্যের সব মোড়ে মোড়ে বিশাল বিশাল হাতপাখা বসিয়ে দেওয়ার নির্দেশ দিচ্ছি!",
            en: "Your Majesty! Tomorrow morning I'll order giant fans put up at every crossroads in the kingdom to cool the air!",
          },
        },
        {
          file: "panel-16.webp",
          size: [2080, 554],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, বিশাল হাতপাখা নয়, প্রকৃতিকে বাঁচাতে বিজ্ঞানের সঠিক নিয়ম মানতে হবে! জলবায়ু পরিবর্তন রোধে মূল ৩টি করণীয় হলো:",
            en: "Minister, not giant fans! To save nature we have to follow the right rules of science! The 3 main things to do to stop climate change are:",
          },
        },
        {
          file: "panel-17.webp",
          size: [2080, 692],
          speaker: "gopal",
          text: {
            bn: "১. বেশি করে গাছ লাগানো (Afforestation): গাছ বাতাস থেকে ক্ষতিকর কার্বন ডাই অক্সাইড শুষে নেয়। তাই নির্বিচারে বন উজাড় বন্ধ করে ব্যাপক হারে বৃক্ষরোপণ করতে হবে।",
            en: "1. Plant more trees: trees soak up harmful carbon dioxide from the air. So we must stop cutting down forests carelessly and plant trees on a large scale.",
          },
        },
        {
          file: "panel-18.webp",
          size: [2080, 724],
          speaker: "gopal",
          text: {
            bn: "২. নবায়নযোগ্য শক্তির ব্যবহার (Renewable Energy): কয়লা, তেল বা গ্যাস পোড়ানো কমিয়ে সৌরশক্তি (Solar Energy) ও বায়ুকে কাজে লাগিয়ে বিদ্যুৎ উৎপাদন বাড়াতে হবে।",
            en: "2. Use renewable energy: burn less coal, oil and gas, and make more electricity from solar energy and the wind.",
          },
        },
        {
          file: "panel-19.webp",
          size: [2080, 1171],
          speaker: "gopal",
          text: {
            bn: "৩. ৩-আর (3Rs) নীতি অনুসরণ: অপচয় কমানো (Reduce), বারবার ব্যবহার করা (Reuse) এবং পুনর্ব্যবহার (Recycle) করার অভ্যাস গড়ে তুলতে হবে। প্লাস্টিক পোড়ানো বা অপচয় একদম বন্ধ করতে হবে।",
            en: "3. Follow the 3Rs: build the habit to reduce waste, reuse things again and again, and recycle. Burning plastic and wasting things must stop completely.",
          },
        },
        {
          file: "panel-20.webp",
          size: [2080, 894],
          speaker: "king",
          text: {
            bn: "সাবাশ গোপাল! আজ থেকে আমাদের রাজপ্রাসাদ থেকেই এই সবুজ বিপ্লব শুরু হবে। এসো সবাই মিলে গাছে গাছে রাজ্য ভরিয়ে দিই!",
            en: "Bravo, Gopal! From today this green revolution starts right here at our palace. Come, let's all fill the kingdom with trees together!",
          },
        },
        {
          file: "panel-21.webp",
          size: [2078, 861],
          speaker: "gopal",
          text: {
            bn: "কী বন্ধুরা? 'বৈশ্বিক উষ্ণায়ন' আর 'জলবায়ু পরিবর্তনের' আসল পার্থক্যটা বুঝতে পারলে তো?",
            en: "So, friends? Do you see the real difference between 'global warming' and 'climate change' now?",
          },
        },
      ],
    },
  ],
};
