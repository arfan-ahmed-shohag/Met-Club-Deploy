import { CloudSunRain, Thermometer, Umbrella } from "lucide-react";
import type { ComicChapter } from "./types";

// Chapter 2, "রাজার গ্র্যান্ড পিকনিক ও আনপ্রেডিক্টেবল আবহাওয়া" (pages 6-10): why weather is uncertain.
export const chapterTwo: ComicChapter = {
  id: 2,
  title: { bn: "রাজার গ্র্যান্ড পিকনিক ও আনপ্রেডিক্টেবল আবহাওয়া", en: "The King's Grand Picnic and the Unpredictable Weather" },
  summary: {
    bn: "নদীর পাড়ে রাজার রাজকীয় পিকনিকে হঠাৎ ঝড়-বৃষ্টি! গোপালের সাথে জেনে নাও আবহাওয়া কেন সবসময় নিখুঁতভাবে আগে থেকে বলা যায় না, আর কেন একটা ‘প্ল্যান-বি’ রাখা দরকার।",
    en: "A sudden storm hits the King's royal picnic by the river! Find out with Gopal why the weather can't always be forecast exactly, and why it pays to keep a 'Plan B'.",
  },
  takeaways: [
    {
      icon: CloudSunRain,
      tone: "bg-amber-100 text-amber-700",
      title: { bn: "আবহাওয়া অনিশ্চিত", en: "Weather is uncertain" },
      text: {
        bn: "আবহাওয়া কোনো নাটকের স্ক্রিপ্ট নয়। এখন সব ঠিকঠাক দেখালেও যেকোনো সময় বদলে যেতে পারে, তাই ১০০% নিখুঁত পূর্বাভাস দেওয়া যায় না।",
        en: "Weather doesn't follow a script. Even when everything looks perfect it can change at any time, so no forecast is ever 100% exact.",
      },
    },
    {
      icon: Thermometer,
      tone: "bg-sky-100 text-sky-700",
      title: { bn: "চারটি উপাদান", en: "Four ingredients" },
      text: {
        bn: "তাপমাত্রা, বায়ুচাপ, বাতাস আর আর্দ্রতা মিলে আবহাওয়া ঠিক হয়। তাপমাত্রা বাড়লে বাতাস হালকা হয়ে ওপরে ওঠে, নিম্নচাপ তৈরি হয়, আর চারপাশের বাতাস তীব্র বেগে ছুটে আসে।",
        en: "Temperature, air pressure, wind and humidity make the weather together. When it warms up, the air rises, leaving low pressure, and the wind rushes in from all around.",
      },
    },
    {
      icon: Umbrella,
      tone: "bg-emerald-100 text-emerald-700",
      title: { bn: "প্ল্যান-বি রাখো", en: "Keep a Plan B" },
      text: {
        bn: "পূর্বাভাসের পাশাপাশি স্থানীয় লক্ষণ খেয়াল রাখো, আর ছাতা বা রেইনকোটের মতো আপৎকালীন প্রস্তুতি সবসময় সাথে রাখো।",
        en: "Along with the forecast, watch for signs around you, and always keep something for emergencies, like an umbrella or a raincoat.",
      },
    },
  ],
  scenes: [
    {
      title: { bn: "রাজকীয় পিকনিক", en: "The royal picnic" },
      panels: [
        {
          file: "panel-01.webp",
          size: [2032, 897],
          speaker: "king",
          text: {
            bn: "হাহা! গোপাল, মন্ত্রী! জলদি তৈরি হও। আজ আমি নদীর পাড়ে এক মস্ত বড় রাজকীয় পিকনিকের আয়োজন করেছি। আজ আমার মন বলছে—সারাদিন ১০০% ঝকঝকে রোদ থাকবে!",
            en: "Haha! Gopal, Minister! Get ready, quick. Today I have planned a grand royal picnic by the river. My heart tells me it will be 100% bright sunshine all day!",
          },
        },
        {
          file: "panel-02.webp",
          size: [2032, 848],
          speaker: "minister",
          text: {
            bn: "চমৎকার মহারাজ! আমার গণনাও বলছিল আজ আকাশ একদম পরিষ্কার। আজ কোনো মেঘের সাধ্য নেই যে আপনার পিকনিক নষ্ট করে! কিন্তু মহারাজ, ঐ ভাঁড়টা পিঠে এত বড় ব্যাগ ঝুলিয়ে রেইনকোট নিয়ে কেন এসেছে?",
            en: "Wonderful, Your Majesty! My calculations also said the sky would be perfectly clear today. No cloud would dare spoil your picnic! But Your Majesty, why has that jester come with a huge bag on his back and a raincoat?",
          },
        },
        {
          file: "panel-03.webp",
          size: [2032, 789],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, আপনার অনুমানকে সম্মান করি। তবে প্রকৃতির খামখেয়ালিপনাকে তার চেয়েও বেশি নজরে রাখি! আবহাওয়া কখন যে কী ডিগবাজি খাবে, কেউ গ্যারান্টি দিতে পারে না।",
            en: "Minister, I respect your guess. But I keep an even closer eye on nature's whims! Nobody can guarantee what somersault the weather will do next.",
          },
        },
        {
          file: "panel-04.webp",
          size: [2034, 855],
          speaker: "king",
          text: {
            bn: "দূর গোপাল! এই নদীর পাড়ে এসে দেখো, নীল জল আর ঝলমলে রোদ! তোমার ওই ব্যাকপ্যাক একদম ফালতু। চারপাশের অবস্থা দেখেছ? এক ফোঁটা মেঘের নামগন্ধ নেই। বাবুর্চিরা ডেকচিতে বিরিয়ানি চড়িয়ে দিয়েছে। আবহাওয়া তো একদম আমাদের প্ল্যান মাফিক চলছে!",
            en: "Oh, Gopal! Look around the riverbank: blue water and dazzling sunshine! That backpack of yours is useless. Have you seen it out here? Not a trace of a cloud. The cooks have put the biryani on. The weather is going exactly to our plan!",
          },
        },
        {
          file: "panel-05.webp",
          size: [2034, 718],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, আবহাওয়া কোনো নাটকের স্ক্রিপ্ট নয় যে আমাদের নির্দেশ মতো চলবে। এটা হলো চঞ্চল। এই যে এখন সব পারফেক্ট দেখছেন, এর ভেতরেই লুকিয়ে আছে পরিবর্তনের আসল খেলা!",
            en: "Your Majesty, the weather is not a play's script that follows our directions. It is restless. Inside this moment that looks so perfect, the real game of change is hiding!",
          },
        },
      ],
    },
    {
      title: { bn: "আবহাওয়ার চার খেলোয়াড়", en: "Weather's four players" },
      panels: [
        {
          file: "panel-06.webp",
          size: [2034, 673],
          speaker: "king",
          text: {
            bn: "আচ্ছা গোপাল, তুমি যে বললে অনিশ্চয়তা, আবহাওয়া কেন সব সময় ১০০% নিখুঁতভাবে আগে থেকে বলা যায় না রে?",
            en: "Tell me, Gopal, about this uncertainty you mention: why can't the weather always be predicted 100% exactly in advance?",
          },
        },
        {
          file: "panel-07.webp",
          size: [2034, 634],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, কারণ আবহাওয়া কোনো একটা কারণ মেনে চলে না। বায়ুচাপ, তাপমাত্রা, বাতাসের দিক আর আর্দ্রতা—এই চারজন মিলে সারাক্ষণ প্রকৃতির পেছনে খেলা করে। যেকোনো একটা উপাদান বদলে গেলেই পুরো হিসাব ভুল প্রমাণিত হতে পারে!",
            en: "Your Majesty, because the weather doesn't follow just one thing. Air pressure, temperature, wind direction and humidity: these four play behind nature's back all the time. If any one of them changes, the whole calculation can turn out wrong!",
          },
        },
        {
          file: "panel-08.webp",
          size: [2032, 855],
          speaker: "king",
          text: {
            bn: "উফ! হঠাৎ করে এত গরম লাগছে কেন? বাতাসটাও যেন কেমন থমকে গেছে! বুকটা কেমন হাঁসফাঁস করছে! কপাল বেয়ে ঘাম পড়ছে!",
            en: "Phew! Why has it suddenly got so hot? The air seems to have stopped still! I can hardly breathe! Sweat is running down my forehead!",
          },
        },
        {
          file: "panel-09.webp",
          size: [2032, 720],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, প্রথম কারণটা খেয়াল করুন—‘তাপমাত্রা’। দুপুরের কড়া রোদে এই অঞ্চলের তাপমাত্রা হঠাৎ খুব বেড়ে গেছে। আর তাপমাত্রা বাড়লেই এর সাথে যুক্ত হবে আমাদের দ্বিতীয় খলনায়ক!",
            en: "Your Majesty, notice the first cause: 'temperature'. In the harsh midday sun, the temperature here has suddenly shot up. And when the temperature rises, our second villain joins in!",
          },
        },
        {
          file: "panel-10.webp",
          size: [2032, 671],
          speaker: "minister",
          text: {
            bn: "কিসের খলনায়ক? এই তো দিব্যি বাতাস ছাড়ল— ওরে বাপরে! আমার মাথার দামি পাগড়িটা উড়ে গিয়ে নদীতে পড়ল কেন?",
            en: "What villain? There's a nice breeze now— oh my! Why did my expensive turban fly off my head into the river?",
          },
        },
        {
          file: "panel-11.webp",
          size: [2032, 636],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, জলদি মুকুট সামলান! কারণ তাপমাত্রা বাড়ায় এখানকার বাতাস হালকা হয়ে ওপরে উঠে গেছে, তৈরি হয়েছে ‘নিম্নচাপ’। আর সেই ফাঁকা জায়গা পূরণ করতে তিন নম্বর উপাদান অর্থাৎ উচ্চচাপের ‘বাতাস তীব্র বেগে’ আমাদের দিকে ধেয়ে আসছে!",
            en: "Minister, hold on to your crown! The heat made the air here light, so it rose up and created 'low pressure'. To fill that empty space, ingredient number three, 'strong wind' from high pressure, is rushing towards us!",
          },
        },
        {
          file: "panel-12.webp",
          size: [893, 827],
          speaker: "king",
          text: {
            bn: "কিন্তু গোপাল, রোদ চলে গিয়ে চারপাশ এমন অন্ধকার আর আঠালো লাগছে কেন? হাত-পা কেমন চটচট করছে!",
            en: "But Gopal, why has the sun gone and everything turned so dark and sticky? My hands and feet feel all clammy!",
          },
        },
        {
          file: "panel-13.webp",
          size: [1137, 831],
          speaker: "gopal",
          text: {
            bn: "এটি চার নম্বর উপাদান—‘আর্দ্রতা’ বা হিউমিডিটি! নদী থেকে প্রচুর জলীয় বাষ্প বাতাসে মিশে গেছে। তাপমাত্রা, নিম্নচাপ, বাতাসের গতি আর আর্দ্রতা—সব মিলিয়ে এখন খেলা শুরু করবে!",
            en: "That is ingredient number four: 'humidity'! Lots of water vapour from the river has mixed into the air. Temperature, low pressure, wind speed and humidity: now they'll all start the game together!",
          },
        },
      ],
    },
    {
      title: { bn: "ঝড়-বৃষ্টি আর প্ল্যান-বি", en: "The storm and Plan B" },
      panels: [
        {
          file: "panel-14.webp",
          size: [2050, 648],
          speaker: "minister",
          text: {
            bn: "মহারাজ! আজ তো এমন আকাশ থাকার কথা ছিল না! এই মেঘগুলো হঠাৎ কোত্থেকে এলো!",
            en: "Your Majesty! The sky wasn't supposed to look like this today! Where did these clouds suddenly come from?",
          },
        },
        {
          file: "panel-15.webp",
          size: [2050, 656],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, অবাক হয়ে লাভ নেই! লোকাল লেভেলে এই ৪টি উপাদান এত দ্রুত বদলায় যে আগে থেকে পুরোপুরি হিসাব মিলানো কঠিন হয়ে পড়ে!",
            en: "Minister, no use being surprised! Locally these 4 ingredients change so fast that it's hard to work everything out in advance!",
          },
        },
        {
          file: "panel-16.webp",
          size: [2050, 763],
          speaker: "king",
          text: {
            bn: "ওরে বাবাগো! ঝমঝমিয়ে বৃষ্টি নেমে গেল! বিরিয়ানির ডেকচিতে তো জল ঢুকে যাবে! দৌড়াও, ওই মাটির ঘরের বারান্দায় আশ্রয় নাও!",
            en: "Oh my goodness! It's pouring with rain! Water will get into the biryani pot! Run, take shelter on the veranda of that mud house!",
          },
        },
        {
          file: "panel-17.webp",
          size: [2052, 829],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, এই নিন আমার ব্যাকপ্যাক থেকে রেইনকোট আর তোয়ালে! আমি তো আগেই বলেছিলাম, যখনই দেখবেন হুট করে বাতাস থমকে গিয়ে প্রচণ্ড গরম পড়ছে আর গা চটচট করছে, বুঝবেন আবহাওয়া যেকোনো মুহূর্তে ‘ডিগবাজি’ খাবে!",
            en: "Your Majesty, here's a raincoat and a towel from my backpack! I told you: whenever the air suddenly stops, it turns very hot and your skin feels sticky, you know the weather may do a 'somersault' at any moment!",
          },
        },
        {
          file: "panel-18.webp",
          size: [2052, 664],
          speaker: "king",
          text: {
            bn: "উফ! বাঁচার জন্য একটা শুকনো তোয়ালে দেওয়ার মতো লোক তুমিই গোপাল! কিন্তু আবহাওয়ার পূর্বসংকেত কি তবে পুরোটাই ভুল?",
            en: "Phew! You're the one to hand me a dry towel just in time, Gopal! But then, are weather forecasts completely wrong?",
          },
        },
        {
          file: "panel-19.webp",
          size: [2052, 695],
          speaker: "gopal",
          text: {
            bn: "তা কেন মহারাজ? আগে থেকে জানা প্রয়োজন, তবে আবহাওয়া পরিবর্তনশীল। তাই পূর্বাভাসের পাশাপাশি স্থানীয় লক্ষণ খেয়াল রাখতে হয় এবং সবসময় একটি ‘প্ল্যান-বি’ বা আপৎকালীন প্রস্তুতি (যেমন ছাতা, রেইনকোট) সাথে রাখতে হয়।",
            en: "Not at all, Your Majesty! It's important to know in advance, but the weather is changeable. So along with the forecast, we must watch the signs around us and always keep a 'Plan B', something ready for emergencies (like an umbrella or a raincoat).",
          },
        },
        {
          file: "panel-20.webp",
          size: [1027, 712],
          speaker: "king",
          text: {
            bn: "একদম খাঁটি কথা! আজ তোমার এই ‘প্ল্যান-বি’-এর বুদ্ধি না থাকলে শীতে কাঁপতে হতো।",
            en: "Absolutely true! Without your 'Plan B' idea today, I'd be shivering with cold.",
          },
        },
        {
          file: "panel-21.webp",
          size: [1015, 700],
          speaker: "gopal",
          text: {
            bn: "কী বন্ধুরা? আবহাওয়া কেন হুটহাট মুড সুইং করে তা বুঝতে পারলে তো?",
            en: "So, friends? Do you see now why the weather has sudden mood swings?",
          },
        },
      ],
    },
  ],
};
