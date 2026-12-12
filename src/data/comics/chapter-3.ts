import { Flag, ShieldCheck, Tornado } from "lucide-react";
import type { ComicChapter } from "./types";

// Chapter 3, "রাজপ্রাসাদে সমুদ্রের ঘূর্ণিপাক" (pages 11-16): cyclones, their warning signals, and what to do before, during and after one.
export const chapterThree: ComicChapter = {
  id: 3,
  title: { bn: "রাজপ্রাসাদে সমুদ্রের ঘূর্ণিপাক", en: "A Sea Whirlwind at the Palace" },
  summary: {
    bn: "মন্ত্রী হাঁপাতে হাঁপাতে খবর আনলেন, সমুদ্র থেকে এক ‘দানব’ ধেয়ে আসছে! গোপালের সাথে জেনে নাও ঘূর্ণিঝড় কীভাবে তৈরি হয়, বিপদ সংকেতের নম্বরগুলোর মানে কী, আর ঝড়ের আগে, সময়ে ও পরে কী করতে হয়।",
    en: "The Minister rushes in: a 'monster' is coming from the sea! Find out with Gopal how a cyclone forms, what the warning signal numbers mean, and what to do before, during and after the storm.",
  },
  takeaways: [
    {
      icon: Tornado,
      tone: "bg-sky-100 text-sky-700",
      title: { bn: "ঘূর্ণিঝড় কীভাবে তৈরি হয়", en: "How a cyclone forms" },
      text: {
        bn: "সমুদ্রের জল খুব গরম হলে (প্রায় ২৬.৫ ডিগ্রি সেলসিয়াসের বেশি) ওপরের বাতাস গরম হয়ে উঠে যায় আর নিম্নচাপ তৈরি হয়। চারপাশের বাতাস ছুটে এসে পৃথিবীর ঘূর্ণনের কারণে গোল হয়ে ঘুরতে ঘুরতে উপকূলের দিকে ধেয়ে আসে।",
        en: "When the sea gets very warm (above about 26.5 °C), the air over it heats up and rises, leaving low pressure. Air rushes in from all around and, because the Earth spins, whirls round and races towards the coast.",
      },
    },
    {
      icon: Flag,
      tone: "bg-red-100 text-red-700",
      title: { bn: "বিপদ সংকেত", en: "Warning signals" },
      text: {
        bn: "১–৩ নম্বর: দূর সমুদ্রে ঝোড়ো হাওয়া, সতর্ক থাকো। ৪ নম্বর: স্থানীয় হুঁশিয়ারি। ৫–৭ নম্বর: বিপদ, ঝড় উপকূলে আসছে। ৮–১০ নম্বর: মহাবিপদ, তীব্র ঝড় সরাসরি আঘাত হানবে।",
        en: "1–3: stormy winds far out at sea, stay alert. 4: local warning. 5–7: danger, the storm will cross the coast. 8–10: great danger, a severe storm will strike directly.",
      },
    },
    {
      icon: ShieldCheck,
      tone: "bg-emerald-100 text-emerald-700",
      title: { bn: "আগে, সময়ে আর পরে", en: "Before, during and after" },
      text: {
        bn: "আগে: শুকনো খাবার, পানি, টর্চ আর দলিল গুছিয়ে আশ্রয়কেন্দ্রে যাও। সময়ে: শক্ত ঘরে থাকো, ঝড়ের চোখে বাতাস থামলেও বাইরে যেও না। পরে: বিশুদ্ধ পানি খাও, ছেঁড়া তার ছুঁয়ো না, উদ্ধারে সাহায্য করো।",
        en: "Before: pack dry food, water, a torch and your papers, and go to a shelter. During: stay in a strong building, and don't go out when the wind stops in the eye. After: drink safe water, keep away from fallen wires, and help with rescue.",
      },
    },
  ],
  scenes: [
    {
      title: { bn: "ঘূর্ণিঝড় কী?", en: "What is a cyclone?" },
      panels: [
        {
          file: "panel-01.webp",
          size: [2096, 899],
          speaker: "king",
          text: {
            bn: "একি মন্ত্রী! তুমি লাঠির মাথায় লাল গামছা বেঁধে এভাবে হাঁসফাঁস করতে করতে রাজসভায় দৌড়াচ্ছ কেন? ডাকাতি হলো নাকি?",
            en: "What's this, Minister! Why are you running into court all out of breath, with a red cloth tied to the top of a stick? Has there been a robbery?",
          },
        },
        {
          file: "panel-02.webp",
          size: [1139, 816],
          speaker: "minister",
          text: {
            bn: "মহারাজ! মারাত্মক বিপদ! সমুদ্রের ওপর থেকে নাকি এক বিশালাকার দানব ধেয়ে আসছে! এর নাম—ঘূর্ণিঝড়!",
            en: "Your Majesty! Terrible danger! They say a giant monster is rushing in from the sea! Its name is: cyclone!",
          },
        },
        {
          file: "panel-03.webp",
          size: [943, 816],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, অনর্থক প্যানিক সৃষ্টি করবেন না! সমুদ্রের ওপর কোনো কাল্পনিক দানব জন্মায়নি, ওটা প্রকৃতিরই এক তীব্র রূপ।",
            en: "Minister, don't cause needless panic! No imaginary monster was born over the sea. It is one of nature's fierce forms.",
          },
        },
        {
          file: "panel-04.webp",
          size: [2094, 881],
          speaker: "king",
          text: {
            bn: "কিন্তু গোপাল, এই ঘূর্ণিঝড় তৈরি হয় কীভাবে? শান্ত সমুদ্রের জল হঠাৎ এমন ক্ষিপ্ত হয়ে ঘুরতে শুরু করে কেন?",
            en: "But Gopal, how does a cyclone form? Why does the calm sea suddenly get so wild and start to whirl?",
          },
        },
        {
          file: "panel-05.webp",
          size: [2096, 817],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, খুব সোজা হিসাব! সমুদ্রের জল যখন প্রচণ্ড রোদে খুব গরম হয়ে যায় (প্রায় ২৬.৫ ডিগ্রি সেলসিয়াসের বেশি), তখন সেই গরম জল সংলগ্ন বাতাসও গরম হয়ে দ্রুত ওপরে উঠে যায়।",
            en: "Your Majesty, it's simple! When strong sunshine makes the sea very warm (above about 26.5 degrees Celsius), the air touching that warm water heats up too and rises quickly.",
          },
        },
        {
          file: "panel-06.webp",
          size: [615, 710],
          speaker: "minister",
          text: {
            bn: "ওহ! বাতাস ওপরে উঠে গেল তো কী হয়েছে? ফাঁকা জায়গায় বাতাস তো বিশ্রাম নেবে!",
            en: "Oh! So what if the air goes up? The air will just rest in the empty space!",
          },
        },
        {
          file: "panel-07.webp",
          size: [1465, 710],
          speaker: "gopal",
          text: {
            bn: "মোটেই না মন্ত্রী মশাই! বাতাস শূন্যস্থান পছন্দ করে না। ওপরে বাতাস উঠে যাওয়ায় সেখানে তৈরি হয় ‘নিম্নচাপ’। আর সেই ফাঁকা জায়গা বা নিম্নচাপ পূরণ করতে চারপাশের ঠান্ডা ও উচ্চচাপের বাতাস প্রচণ্ড বেগে গোল হয়ে সেখানে ছুটে আসে।",
            en: "Not at all, Minister! Air doesn't like an empty space. As the air rises, 'low pressure' forms there. To fill that gap, cool high-pressure air from all around rushes in at great speed, swirling round.",
          },
        },
        {
          file: "panel-08.webp",
          size: [2096, 626],
          speaker: "king",
          text: {
            bn: "ওহ্! তার মানে চারপাশের বাতাস যখন হুড়মুড় করে গোল হয়ে সেই কেন্দ্রে ঢোকে, তখনই সেটা ঘূর্ণির মতো ঘুরতে থাকে?",
            en: "Oh! So when the air all around comes tumbling round into that centre, it starts spinning like a whirlpool?",
          },
        },
        {
          file: "panel-09.webp",
          size: [2096, 779],
          speaker: "gopal",
          text: {
            bn: "একদম ধরেছেন মহারাজ! পৃথিবীর ঘূর্ণনের কারণে এই বাতাস গোল হয়ে ঘুরতে ঘুরতে ভয়ানক গতিতে উপকূলের দিকে ধেয়ে আসে। এটাই হলো ঘূর্ণিঝড়!",
            en: "Exactly, Your Majesty! Because the Earth spins, this air whirls round and round and races towards the coast at a terrible speed. That is a cyclone!",
          },
        },
      ],
    },
    {
      title: { bn: "বিপদ সংকেত", en: "Warning signals" },
      panels: [
        {
          file: "panel-10.webp",
          size: [1483, 809],
          speaker: "king",
          text: {
            bn: "গোপাল, বন্দরের দিকে তাকাও তো! ওখানে নানা পতাকা উড়ছে। শোনা যাচ্ছে ৩ নম্বর, ৪ নম্বর, আবার কোথাও ১০ নম্বর বিপদ সংকেত! এই নম্বরগুলোর অর্থ কী?",
            en: "Gopal, look at the port! All kinds of flags are flying there. We hear of signal number 3, number 4, and somewhere even danger signal number 10! What do these numbers mean?",
          },
        },
        {
          file: "panel-11.webp",
          size: [601, 809],
          speaker: "minister",
          text: {
            bn: "মহারাজ, এগুলো হলো জ্যোতিষ শাস্ত্রের নম্বর! সংখ্যা যত বাড়বে, বুঝতে হবে শনি গ্রহ তত বেশি রেগে গেছে!",
            en: "Your Majesty, these are astrology numbers! The higher the number, the angrier the planet Saturn is!",
          },
        },
        {
          file: "panel-12.webp",
          size: [2094, 690],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, আপনার জ্যোতিষশাস্ত্র থামান! এগুলো বিজ্ঞানের সতর্ক সংকেত।",
            en: "Minister, stop your astrology! These are science's warning signals.",
          },
        },
        {
          file: "panel-13.webp",
          size: [1037, 682],
          speaker: "gopal",
          text: {
            bn: "১ থেকে ৩ নম্বর সংকেত: এর অর্থ দূর সমুদ্রে ঝোড়ো হাওয়া বা নিম্নচাপ তৈরি হয়েছে, সমুদ্র উত্তাল। (সতর্কতা অবস্থা)।",
            en: "Signals 1 to 3: stormy winds or low pressure have formed far out at sea, and the sea is rough. (Be alert.)",
          },
        },
        {
          file: "panel-14.webp",
          size: [1043, 682],
          speaker: "gopal",
          text: {
            bn: "৪ নম্বর স্থানীয় হুঁশিয়ারি সংকেত: বন্দর ঘূর্ণিঝড় দ্বারা আক্রান্ত হতে পারে।",
            en: "Signal 4, local warning: the port may be hit by the cyclone.",
          },
        },
        {
          file: "panel-15.webp",
          size: [1039, 757],
          speaker: "gopal",
          text: {
            bn: "৫, ৬ ও ৭ নম্বর বিপদ সংকেত: মাঝারি বা তীব্র দুর্যোগপূর্ণ ঘূর্ণিঝড় উপকূল অতিক্রম করবে।",
            en: "Danger signals 5, 6 and 7: a moderate or severe cyclone will cross the coast.",
          },
        },
        {
          file: "panel-16.webp",
          size: [1043, 757],
          speaker: "gopal",
          text: {
            bn: "৮, ৯ ও ১০ নম্বর মহাবিপদ সংকেত: তীব্র থেকে চরম ভয়াবহ ঘূর্ণিঝড় সরাসরি নির্দিষ্ট বন্দর বা উপকূলীয় এলাকার উপর দিয়ে আঘাত হানবে!",
            en: "Great danger signals 8, 9 and 10: a severe to extremely dangerous cyclone will strike right over the port or coastal area!",
          },
        },
      ],
    },
    {
      title: { bn: "ঝড়ের আগে, সময়ে আর পরে", en: "Before, during and after" },
      panels: [
        {
          file: "panel-17.webp",
          size: [2088, 857],
          speaker: "king",
          text: {
            bn: "বাপরে! ১০ নম্বর মহাবিপদ সংকেতের কথা শুনলেই তো গায়ে কাঁটা দেয়! গোপাল, কিন্তু যখন এমন ঘূর্ণিঝড় ধেয়ে আসে, তখন প্রজা ও আমাদের সুরক্ষিত থাকার জন্য কী করণীয়?",
            en: "My goodness! Just hearing about great danger signal 10 gives me goosebumps! But Gopal, when such a cyclone is coming, what should our people and we do to stay safe?",
          },
        },
        {
          file: "panel-18.webp",
          size: [2088, 708],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, তিনটি ধাপে পদক্ষেপ নিতে হয়—",
            en: "Your Majesty, we take steps in three stages:",
          },
        },
        {
          file: "panel-19.webp",
          size: [2088, 1375],
          speaker: "gopal",
          text: {
            bn: "১. ঝড়ের পূর্বে: পাকা সাইক্লোন শেল্টারে (আশ্রয়কেন্দ্র) যাওয়া, শুকনা খাবার (মুড়ি, গুড়), খাবার জল, ব্যাটারিচালিত লাইট, ফার্স্ট এইড বাক্স নিরাপদ প্লাস্টিক বা পলিথিনে পেঁচিয়ে রাখা। দলিলপত্র ও গয়না শুকনো স্থানে পুঁতে বা গুটিয়ে রাখা।",
            en: "1. Before the storm: go to a solid cyclone shelter. Wrap dry food (puffed rice, molasses), drinking water, a battery torch and a first aid box safely in plastic or polythene. Keep documents and jewellery in a dry place, buried or packed away.",
          },
        },
        {
          file: "panel-20.webp",
          size: [2032, 866],
          speaker: "gopal",
          text: {
            bn: "২. ঝড়ের সময়: শক্ত ঘরে বা আশ্রয়কেন্দ্রে অবস্থান করা, বিদ্যুৎ সংযোগ বন্ধ রাখা। মাঝপথে ঝড়ের চোখ (কেন্দ্র) অতিক্রম করার সময় সাময়িক বাতাস থেমে গেলে ভুলেও বের হওয়া যাবে না—কারণ কিছুক্ষণ পরেই উল্টোদিক থেকে আবার তীব্র ঝড় আসবে!",
            en: "2. During the storm: stay in a strong building or a shelter, and switch off the electricity. When the eye (centre) of the storm passes and the wind stops for a while, never go out: soon a fierce storm comes again from the other side!",
          },
        },
        {
          file: "panel-21.webp",
          size: [2032, 1163],
          speaker: "gopal",
          text: {
            bn: "(ছবি) আশ্রয়কেন্দ্রের ভেতরে একটি পরিবার শুকনো খাবার, পানি, টর্চ আর ফার্স্ট এইড বাক্স নিয়ে নিরাপদে বসে আছে, বাইরে প্রবল ঝড়।",
            en: "(Picture) Inside a shelter, a family sits safely with dry food, water, a torch and a first aid box while a fierce storm blows outside.",
          },
        },
        {
          file: "panel-22.webp",
          size: [994, 911],
          speaker: "gopal",
          text: {
            bn: "(ছবি) উঁচু খুঁটির ওপর পাকা আশ্রয়কেন্দ্র, ভেতরে মানুষ; বাইরে আবহাওয়া শান্ত।",
            en: "(Picture) A solid shelter raised on pillars, with people inside; outside, the weather is calm.",
          },
        },
        {
          file: "panel-23.webp",
          size: [1020, 911],
          speaker: "gopal",
          text: {
            bn: "(ছবি) একই আশ্রয়কেন্দ্র, এবার বাইরে প্রবল ঝড়-বৃষ্টি, কিন্তু ভেতরের মানুষ নিরাপদ।",
            en: "(Picture) The same shelter, now with a fierce storm outside, but the people inside are safe.",
          },
        },
        {
          file: "panel-24.webp",
          size: [2088, 857],
          speaker: "gopal",
          text: {
            bn: "৩. ঝড়ের পরে: ফুটানো বা বিশুদ্ধ জল পান করা, ছিঁড়ে থাকা কারেন্টের তার না ছোঁয়া এবং উদ্ধার কাজে সাহায্য করা।",
            en: "3. After the storm: drink boiled or purified water, don't touch fallen electric wires, and help with rescue work.",
          },
        },
        {
          file: "panel-25.webp",
          size: [2088, 1274],
          speaker: "gopal",
          text: {
            bn: "(ছবি) একটি পরিবার বিশুদ্ধ পানি পান করছে; মানুষ ছিঁড়ে পড়া বিদ্যুতের তার থেকে দূরে দাঁড়িয়ে; স্বেচ্ছাসেবকেরা বয়স্কদের হাতে ত্রাণ তুলে দিচ্ছেন।",
            en: "(Picture) A family drinks clean water; people keep away from fallen power lines; volunteers hand relief to elderly people.",
          },
        },
        {
          file: "panel-26.webp",
          size: [2088, 809],
          speaker: "king",
          text: {
            bn: "ধন্যবাদ গোপাল। তোমার কারণে আজ ঘূর্ণিঝড়ের কনসেপ্টটা আমার ক্লিয়ার হয়ে গেল।",
            en: "Thank you, Gopal. Thanks to you, I now understand cyclones clearly.",
          },
        },
      ],
    },
  ],
};
