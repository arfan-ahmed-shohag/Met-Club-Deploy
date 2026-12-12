import { CalendarRange, CloudSun, Wind } from "lucide-react";
import type { ComicChapter } from "./types";

// Chapter 1, "রাজার মুড সুইং" (pages 1-5): what weather and climate are.
export const chapterOne: ComicChapter = {
  id: 1,
  title: { bn: "রাজার মুড সুইং", en: "The King's Mood Swings" },
  summary: {
    bn: "রাজা কৃষ্ণচন্দ্র, গোপাল ভাঁড় আর মন্ত্রীর মজার গল্পে জেনে নাও আবহাওয়া আর জলবায়ু কী, আর এদের পার্থক্য কোথায়।",
    en: "Join King Krishnachandra, Gopal Bhar and the Minister to find out what weather and climate are, and how they differ.",
  },
  takeaways: [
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
  ],
  scenes: [
    {
      title: { bn: "আবহাওয়া কী?", en: "What is weather?" },
      panels: [
        {
          file: "panel-01.webp",
          size: [1009, 752],
          speaker: "king",
          text: {
            bn: "গোপাল! আজ সকালে ঘুম থেকে উঠেই মনটা কেমন যেন আকুপাকু করছে। আচ্ছা, মানুষ প্রতিদিন সকালে উঠেই কেন এমন হাঁ করে আকাশের দিকে তাকায় বলো তো?",
            en: "Gopal! I woke up this morning with a curious feeling. Tell me, why do people stare up at the sky every morning as soon as they wake up?",
          },
        },
        {
          file: "panel-02.webp",
          size: [1003, 752],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, আসলে আমরা অজান্তেই প্রতিদিন সকালে প্রকৃতির সবচেয়ে বড় ‘স্ট্যাটাস আপডেট’ খুঁজি! আর সেটা হলো—আবহাওয়া!",
            en: "Your Majesty, without even realizing it, every morning we look for nature's biggest ‘status update’. And that is the weather!",
          },
        },
        {
          file: "panel-03.webp",
          size: [1009, 702],
          speaker: "minister",
          text: {
            bn: "হা হা হা! মহারাজ! এই মূর্খ ভাঁড় কী বুঝবে? আবহাওয়া হলো গ্রহ-নক্ষত্রের এক জটিল মহাজাগতিক গেম! যা আমার মতো প্লেয়ার ছাড়া কেউ বুঝতেই পারবে না!",
            en: "Ha ha ha! Your Majesty, what would this foolish jester know? Weather is a complicated cosmic game of planets and stars! Only a player like me can understand it!",
          },
        },
        {
          file: "panel-04.webp",
          size: [1003, 702],
          speaker: "gopal",
          text: {
            bn: "ওহ মন্ত্রী মশাই! গেম তো আপনি ভালোই খেলেন, তবে সেটা প্রকৃতির গেম নয়, শুধুই মন ভোলানো কথার গেম!",
            en: "Oh, Minister! You do play games well, but not nature's game. Only the game of sweet talk!",
          },
        },
        {
          file: "panel-05.webp",
          size: [2035, 497],
          speaker: "minister",
          text: {
            bn: "কী বললে তুমি! এই যে আমি দূরবীণ দিয়ে আবহাওয়া মাপছি— এই দেখো, পরিষ্কার দেখা যাচ্ছে—",
            en: "What did you say? Here I am, measuring the weather with my telescope. Look, I can see it clearly—",
          },
        },
        {
          file: "panel-06.webp",
          size: [2036, 568],
          speaker: "gopal",
          text: {
            bn: "আরে মন্ত্রী মশাই! দূরবীণটা তো উল্টো ধরে নিজের পায়ের চটি জুতো দেখছেন! মহারাজ, ওনার ভুলভাল দূরবীণ ছাড়ুন। একদম সোজা কথায়—কোনো একটা নির্দিষ্ট জায়গার, অল্প সময়ের (যেমন কয়েক দিনের) রোদ, বৃষ্টি, বাতাস আর গরমের অবস্থাই হলো আবহাওয়া।",
            en: "Minister, you are holding the telescope backwards and looking at your own slippers! Your Majesty, forget his silly telescope. Put simply, weather is the sunshine, rain, wind and heat in one particular place over a short time, such as a few days.",
          },
        },
        {
          file: "panel-07.webp",
          size: [1004, 857],
          speaker: "king",
          text: {
            bn: "বলো কী! তার মানে এই যে এখন একটু মিষ্টি বাতাস বয়ে এসে আমার রাজকীয় গোঁফটা নাড়িয়ে দিল, এটাও আবহাওয়া?",
            en: "Really? So this sweet little breeze that just ruffled my royal moustache is weather too?",
          },
        },
        {
          file: "panel-08.webp",
          size: [1004, 857],
          speaker: "gopal",
          text: {
            bn: "একশো বার মহারাজ! এটাই তো আবহাওয়ার আসল ক্যারিশমা!",
            en: "A hundred times yes, Your Majesty! That is the real charm of weather!",
          },
        },
        {
          file: "panel-09.webp",
          size: [1005, 747],
          speaker: "king",
          text: {
            bn: "বাহ্! দারুণ তো! এই জানলা দিয়ে বাইরে দেখো, কী কড়া রোদ উঠেছে! উফ, আজ আমি শিকারে যাবই যাব। মন্ত্রী, জলদি তলোয়ার আনো, শিকারে যাব! আজ কিন্তু কোনো ছাতা-টাতা লাগবে না!",
            en: "Wonderful! Look out of this window, the sun is blazing! Today I am definitely going hunting. Minister, bring my sword, quick! And no umbrella needed today!",
          },
        },
        {
          file: "panel-10.webp",
          size: [1004, 747],
          speaker: "minister",
          text: {
            bn: "জো হুকুম মহারাজ! এই যে আপনার তলোয়ার! আমার গণনানুযায়ী আজ সূর্যদেব আপনার ওপর ২০০% খুশি। বৃষ্টির কোনো চান্সই নেই, গ্যারান্টি!",
            en: "As you command, Your Majesty! Here is your sword! By my calculations the Sun God is 200% pleased with you today. No chance of rain at all, guaranteed!",
          },
        },
      ],
    },
    {
      title: { bn: "বদলে যাওয়া আবহাওয়া", en: "Weather keeps changing" },
      panels: [
        {
          file: "panel-11.webp",
          size: [2032, 639],
          speaker: "king",
          text: {
            bn: "একি রে! এইমাত্র না কড়া রোদ ছিল? আকাশটা হঠাৎ এমন কুচকুচে অন্ধকার হয়ে গেল কেন? ওরে বাপরে, তীরের মতো বৃষ্টি নামল যে! জলদি ছাতা আনো!",
            en: "What is this? Wasn't the sun blazing a moment ago? Why has the sky suddenly gone pitch dark? Oh my, the rain is coming down like arrows! Bring an umbrella, quick!",
          },
        },
        {
          file: "panel-12.webp",
          size: [2032, 640],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, এটাই তো আবহাওয়ার আসল খেলা! প্রকৃতির এই ক্ষণে ক্ষণে বদলে যাওয়া বা ‘মুড সুইং’ করাই হলো আবহাওয়া! মন্ত্রী মশাই, আপনার রেশমি শালটা মাথায় দিন, নইলে ভিজে তো চপ হয়ে যাবেন!",
            en: "Your Majesty, this is the real game of weather! Nature changing from moment to moment, its ‘mood swings’, is what weather is! Minister, put your silk shawl over your head, or you will be soaked through!",
          },
        },
        {
          file: "panel-13.webp",
          size: [1012, 863],
          speaker: "king",
          text: {
            bn: "ওরে বাপরে! ঠান্ডা লেগে তো আমার হাঁচি শুরু হয়ে গেল! মুকুট বেয়ে জল পড়ছে! মন্ত্রী, তোমার ওই গণনায় কি কোনো ভুল ছিল?",
            en: "Oh my! The cold has started me sneezing! Water is dripping down my crown! Minister, was there some mistake in your calculations?",
          },
        },
        {
          file: "panel-14.webp",
          size: [1007, 863],
          speaker: "minister",
          text: {
            bn: "মহারাজ, মেঘেরা যে এভাবে বিনা নোটিশে আকস্মিক হানা দেবে, তা আমি স্বপ্নেও ভাবিনি! আমার গণনার খাতায় মনে হয় ভুল হয়ে গেছে!",
            en: "Your Majesty, I never dreamed the clouds would attack like this without any notice! I think there is a mistake in my book of calculations!",
          },
        },
        {
          file: "panel-15.webp",
          size: [1009, 768],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, গণনার হিসাব নয়, আবহাওয়া হলো খুবই চঞ্চল আর খামখেয়ালি। আজ সকালে রোদ দেখে যদি ভাবেন দুপুরেও রোদ থাকবে, তবে কিন্তু বড় ধোঁকা খাবেন! এটা কয়েক মিনিটেই ডিগবাজি খেতে পারে।",
            en: "Your Majesty, it is not the calculations. Weather is restless and moody. If you see sunshine in the morning and think it will still be sunny at noon, you may be badly fooled! It can turn a somersault in a few minutes.",
          },
        },
        {
          file: "panel-16.webp",
          size: [1005, 768],
          speaker: "king",
          text: {
            bn: "উফ! রাজসভায় চল আগে! গামছা দিয়ে মাথাটা না মুছলে বাঁচব না। আবহাওয়া যে এত জলদি ডিগবাজি খায়, তা হাড়ে হাড়ে বুঝলাম! কিন্তু গোপাল, আমরা কী করে বুঝবো যে কোনো জায়গার আবহাওয়া ঠিক কেমন?",
            en: "Ugh! To the royal court first! I must dry my head with a towel. Now I know in my bones how fast weather can flip! But Gopal, how can we tell what the weather in a place is really like?",
          },
        },
        {
          file: "panel-17.webp",
          size: [2035, 603],
          speaker: "gopal",
          text: {
            bn: "খুব সোজা মহারাজ! আবহাওয়া নির্ণয় করতে মূলত ৫টি জিনিস দেখতে হয়—বায়ুর তাপমাত্রা (কতটা গরম বা ঠান্ডা), বায়ুর চাপ, বাতাস কোন দিকে বইছে, বাতাসে জলীয় বাষ্প কতটুকু (আর্দ্রতা) আর বৃষ্টিপাত হচ্ছে কি না।",
            en: "Very simple, Your Majesty! To work out the weather we look at 5 things: air temperature (how hot or cold), air pressure, which way the wind blows, how much water vapour is in the air (humidity), and whether it is raining.",
          },
        },
        {
          file: "panel-18.webp",
          size: [1008, 641],
          speaker: "minister",
          text: {
            bn: "দাঁড়াও দাঁড়াও! এই যে আমি একটা মাটির ঘটি এনে ছাদের বৃষ্টির জল মেপে ফেলেছি! মহারাজ, আজ আমাদের পুরো রাজ্যের আবহাওয়া একদম ভেজা ভেজা! আমিই এই রাজ্যের সেরা বিজ্ঞানী!",
            en: "Wait, wait! I have measured the rain on the roof with this clay pot! Your Majesty, today the weather in our whole kingdom is wet, wet, wet! I am the greatest scientist in the kingdom!",
          },
        },
        {
          file: "panel-19.webp",
          size: [1004, 641],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, আপনি তো শুধু এই প্রাসাদের ছাদের ওপরের টুকু মেপেছেন! আপনি জানেন কি, আমাদের রাজপ্রাসাদে যখন ঝুম বৃষ্টি, ঠিক তিন মাইল দূরের গ্রামে তখন খটখটে রোদ? আবহাওয়া স্থানভেদে বদলে যায়!",
            en: "Minister, you have only measured the rain on this palace roof! Did you know that while it pours at our palace, a village just three miles away is in bright, dry sunshine? Weather changes from place to place!",
          },
        },
      ],
    },
    {
      title: { bn: "জলবায়ু কী?", en: "What is climate?" },
      panels: [
        {
          file: "panel-20.webp",
          size: [2034, 1037],
          speaker: "king",
          text: {
            bn: "ওফ! মাথাটা পুরো ঘুরেই গেল রে গোপাল! আবহাওয়া যদি এতই চঞ্চল আর স্থানভেদে আলাদা হয়, তবে ভূগোলে যে পড়েছিলাম ‘আমাদের দেশের জলবায়ু মনোরম’—এই ‘জলবায়ু’ জিনিসটা আবার কী? এটা কি আবহাওয়ারই কোনো বড় ভাই?",
            en: "Phew! My head is spinning, Gopal! If weather is so restless and different everywhere, then what is this ‘climate’ from my geography lessons, ‘our country has a pleasant climate’? Is it weather's big brother?",
          },
        },
        {
          file: "panel-21.webp",
          size: [1002, 654],
          speaker: "gopal",
          text: {
            bn: "সাবাশ মহারাজ! একদম ঠিক জায়গায় ঢিল মেরেছেন। জলবায়ু হলো আবহাওয়ারই বড় ভাই, তবে সে অনেক শান্ত, গম্ভীর আর ধৈর্যশীল! মন্ত্রী মশাই, একটু পাশে সরুন তো, ধুলো উড়বে!",
            en: "Well done, Your Majesty! You have hit the nail on the head. Climate is weather's big brother, but much calmer, more serious and patient! Minister, step aside a little, the dust is about to fly!",
          },
        },
        {
          file: "panel-22.webp",
          size: [1005, 654],
          speaker: "minister",
          text: {
            bn: "ধুলোর চোটে বিকট হাঁচি দিয়ে আচ্ছো! আহ্‌... এই পুরনো ধুলোমাখা খাতা নিয়ে কোথায় আসছ ভাঁড়?",
            en: "Aaa-choo! All this dust! Ah... where are you going with that dusty old book, jester?",
          },
        },
        {
          file: "panel-23.webp",
          size: [2033, 558],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, কোনো একটা নির্দিষ্ট এলাকায় সাধারণত ৩০ থেকে ৪০ বছরের আবহাওয়ার যে একটা গড় বা স্থায়ী স্বভাব তৈরি হয়, সেটাই হলো জলবায়ু। এই ধুলোমাখা বুড়ো খাতার ভেতরেই লুকিয়ে আছে আমাদের ৩০-৪০ বছরের আবহাওয়ার রেকর্ড!",
            en: "Your Majesty, the average, settled nature of the weather in a particular area, usually over 30 to 40 years, is its climate. Hidden in this dusty old book are 30 to 40 years of our weather records!",
          },
        },
        {
          file: "panel-24.webp",
          size: [2033, 638],
          speaker: "king",
          text: {
            bn: "বল কী! এত বছরের হিসাব? কিন্তু গোপাল, এত জটিল হিসাব সাধারণ মানুষ বুঝবে কীভাবে?",
            en: "Really! Records of so many years? But Gopal, how will ordinary people understand such complicated sums?",
          },
        },
        {
          file: "panel-25.webp",
          size: [2033, 1092],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, আমাদের তরুণরা যেভাবে ক্রিকেট বোঝে, সেভাবে বুঝুন। আবহাওয়া যদি হয় কোনো ক্রিকেট ম্যাচের ‘লাইভ স্কোরকার্ড’ (যা প্রতি বলেই বদলে যেতে পারে), তবে জলবায়ু হলো সেই খেলোয়াড়ের পুরো ক্যারিয়ারের ‘ব্যাটিং গড়’!",
            en: "Your Majesty, think of it the way our young people understand cricket. If weather is a match's ‘live scorecard’ (which can change with every ball), then climate is the player's ‘batting average’ over their whole career!",
          },
        },
        {
          file: "panel-26.webp",
          size: [999, 664],
          speaker: "king",
          text: {
            bn: "ওহ্! বুঝেছি! তার মানে আবহাওয়া বদলাতে কয়েক মিনিট লাগে, কিন্তু জলবায়ু সহজে চেঞ্জ হয় না?",
            en: "Oh! I understand! So weather can change in a few minutes, but climate does not change easily?",
          },
        },
        {
          file: "panel-27.webp",
          size: [1010, 664],
          speaker: "gopal",
          text: {
            bn: "বিন্দাস বুঝেছেন মহারাজ! এই দেখুন দেয়ালে ঝুলানো চার্ট—আবহাওয়া হলো স্বল্প সময়ের (৭ দিন) অবস্থা যা দ্রুত বদলায়। আর জলবায়ু হলো ৩০-৪০ বছরের আবহাওয়ার গড় অবস্থা, যা সহজে বদলায় না!",
            en: "Spot on, Your Majesty! Look at this chart on the wall: weather is the state over a short time (7 days), and it changes fast. Climate is the average weather over 30 to 40 years, and it does not change easily!",
          },
        },
        {
          file: "panel-28.webp",
          size: [2033, 574],
          speaker: "king",
          text: {
            bn: "সাবাশ গোপাল! তোমার এই স্কোরকার্ডের বুদ্ধি দিয়ে আজ আবহাওয়া আর জলবায়ুর পার্থক্যটা আমার মাথায় একদম পার্মানেন্টলি ঢুকে গেল!",
            en: "Bravo, Gopal! Thanks to your scorecard idea, the difference between weather and climate is now in my head for good!",
          },
        },
        {
          file: "panel-29.webp",
          size: [2033, 553],
          speaker: "gopal",
          text: {
            bn: "কী বন্ধুরা? কনসেপ্ট ক্রিস্টাল ক্লিয়ার তো?",
            en: "So, friends? Is the idea crystal clear?",
          },
        },
      ],
    },
  ],
};
