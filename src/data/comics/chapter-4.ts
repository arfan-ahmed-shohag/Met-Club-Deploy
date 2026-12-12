import { Gauge, LifeBuoy, Waves } from "lucide-react";
import type { ComicChapter } from "./types";

// Chapter 4, "রাজপ্রাসাদের ‘ওয়াটার পার্ক’" (pages 17-21): floods, what causes them, how they are forecast, and how to stay safe.
export const chapterFour: ComicChapter = {
  id: 4,
  title: { bn: "রাজপ্রাসাদের ‘ওয়াটার পার্ক’", en: "The Palace 'Water Park'" },
  summary: {
    bn: "প্রাসাদের ভেতরেই নদী নেমে এসেছে, আর মন্ত্রী উঠে বসেছেন চৌকিতে! গোপালের সাথে জেনে নাও বন্যা কেন হয়, এর আগাম বার্তা কীভাবে পাওয়া যায়, আর বন্যার সময় কীভাবে নিরাপদ থাকতে হয়।",
    en: "A river has flowed right into the palace, and the Minister has climbed onto a cot! Find out with Gopal why floods happen, how we get warned in advance, and how to stay safe in a flood.",
  },
  takeaways: [
    {
      icon: Waves,
      tone: "bg-sky-100 text-sky-700",
      title: { bn: "বন্যা কেন হয়", en: "Why floods happen" },
      text: {
        bn: "টানা ভারী বৃষ্টি আর উজানের ঢল, জলোচ্ছ্বাস, বরফ গলা ও ভূমিধস, বন উজাড়, খাল-বিল ভরাট, আর পানি নামার ব্যবস্থা দুর্বল হলে নদী-নালা উপচে সমতল ভূমি প্লাবিত হয়।",
        en: "Days of heavy rain and water from upstream, storm surges, melting snow and landslides, cut-down forests, filled-in canals and wetlands, and poor drainage all make rivers overflow onto the land.",
      },
    },
    {
      icon: Gauge,
      tone: "bg-amber-100 text-amber-700",
      title: { bn: "বন্যার আগাম বার্তা", en: "Flood warnings" },
      text: {
        bn: "নদীর পানির সমতল মাপা হয়। পানি বিপদসীমা পার হতে শুরু করলে ‘বন্যা পূর্বাভাস ও সতর্কীকরণ কেন্দ্র’ জানিয়ে দেয় কোন নদী প্লাবিত হতে পারে আর কোন এলাকাকে সতর্ক থাকতে হবে।",
        en: "River water levels are measured. When the water starts to pass the danger level, the Flood Forecasting and Warning Centre tells us which rivers may flood and which areas must stay alert.",
      },
    },
    {
      icon: LifeBuoy,
      tone: "bg-emerald-100 text-emerald-700",
      title: { bn: "বন্যায় নিরাপদ থাকো", en: "Stay safe in a flood" },
      text: {
        bn: "উঁচু বাঁধ বা পাকা আশ্রয়কেন্দ্রে যাও, ফোটানো বা বিশুদ্ধ পানি খাও, সাপ-পোকামাকড় থেকে সাবধান থাকো, বিদ্যুতের লাইন বন্ধ রাখো আর গবাদিপশু আগেই উঁচু জায়গায় সরিয়ে নাও।",
        en: "Go to high embankments or a solid shelter, drink boiled or purified water, watch out for snakes and insects, switch off the electricity, and move livestock to high ground early.",
      },
    },
  ],
  scenes: [
    {
      title: { bn: "বন্যা কী?", en: "What is a flood?" },
      panels: [
        {
          file: "panel-01.webp",
          size: [2072, 863],
          speaker: "king",
          text: {
            bn: "ওরে বাপরে! এ তো প্রাসাদের ভেতরেই নদী নেমে এসেছে! মন্ত্রী, তোমার কি সাঁতার জানা আছে?",
            en: "Oh my! A river has come right inside the palace! Minister, can you swim?",
          },
        },
        {
          file: "panel-02.webp",
          size: [1025, 854],
          speaker: "minister",
          text: {
            bn: "মহারাজ! এ নিশ্চয়ই ওই সমুদ্রের দানবের ছোট ভাই—‘বন্যা’! ও জল ঢেলে আমাদের রাজপ্রাসাদ ডুবিয়ে দিল!",
            en: "Your Majesty! This must be the little brother of that sea monster: 'Flood'! He has poured water in and drowned our palace!",
          },
        },
        {
          file: "panel-03.webp",
          size: [1031, 854],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, বন্যা কোনো অলৌকিক ঘটনা নয়। বন্যা হলো অতিরিক্ত জলের কারণে নদী, নালা বা সমতল ভূমি প্লাবিত হওয়া।",
            en: "Minister, a flood is nothing supernatural. A flood is when too much water makes rivers, canals or flat land overflow and go under water.",
          },
        },
        {
          file: "panel-04.webp",
          size: [2070, 826],
          speaker: "king",
          text: {
            bn: "কিন্তু গোপাল, এত জল হঠাৎ কোত্থেকে এলো? বন্যার মূল কারণগুলো কী কী?",
            en: "But Gopal, where did so much water suddenly come from? What are the main causes of floods?",
          },
        },
      ],
    },
    {
      title: { bn: "বন্যার কারণ", en: "What causes floods" },
      panels: [
        {
          file: "panel-05.webp",
          size: [2072, 737],
          speaker: "gopal",
          text: {
            bn: "বলছি মহারাজ। বন্যার মূল কারণগুলো হলো—",
            en: "I'll tell you, Your Majesty. The main causes of floods are:",
          },
        },
        {
          file: "panel-06.webp",
          size: [2072, 734],
          speaker: "gopal",
          text: {
            bn: "অতিবৃষ্টি ও নদীর পানিবৃদ্ধি: একই এলাকায় টানা কয়েকদিন ভারী বৃষ্টি হলে মাটি পানি শোষণ করতে পারে না। আর উজানের ঢল বা পাহাড়ি পানির সঙ্গে মিলিয়ে নদীর পানি যখন তীর উপচে পড়ে, তখন আশপাশের এলাকা প্লাবিত হয়।",
            en: "Heavy rain and rising rivers: when it rains hard in one area for days, the soil can't soak up the water. And when the river, swollen with water rushing down from upstream and the hills, spills over its banks, the land around is flooded.",
          },
        },
        {
          file: "panel-07.webp",
          size: [2072, 696],
          speaker: "gopal",
          text: {
            bn: "জলোচ্ছ্বাস ও ঘূর্ণিঝড়: সমুদ্রে প্রবল ঝড় হলে পানির উচ্চতা অস্বাভাবিক বেড়ে যায়, যা উপকূলীয় অঞ্চলে সরাসরি পানি ঢেলে দেয়।",
            en: "Storm surges and cyclones: a strong storm at sea raises the water unusually high, pouring it straight onto the coast.",
          },
        },
        {
          file: "panel-08.webp",
          size: [2072, 747],
          speaker: "gopal",
          text: {
            bn: "বরফ গলা ও ভূমিধস: গ্রীষ্মে পাহাড়ের বরফ দ্রুত গললে নদীতে পানির চাপ বাড়ে। আবার ভূমিধসের কারণে নদীর গতিপথ বন্ধ হয়ে গেলে পানি জমে বন্যায় রূপ নেয়।",
            en: "Melting snow and landslides: when mountain snow melts fast in summer, rivers fill up. And when a landslide blocks a river's path, the water builds up and becomes a flood.",
          },
        },
        {
          file: "panel-09.webp",
          size: [2068, 598],
          speaker: "gopal",
          text: {
            bn: "বন উজাড়: পাহাড়-পাড়ের গাছ কেটে ফেলায় বৃষ্টির পানি মাটিতে শোষিত হওয়ার বদলে সরাসরি নদী বা পানিতে চলে যায়, ফলে বন্যা দ্রুত নামে।",
            en: "Cutting down forests: with the trees on hills and banks cut down, rainwater runs straight into the river instead of soaking into the ground, so floods come quickly.",
          },
        },
        {
          file: "panel-10.webp",
          size: [2068, 579],
          speaker: "gopal",
          text: {
            bn: "নদী-খাল ও জলাভূমি ভরাট: মানুষ খাল-বিল, পুকুর বা নদীর তীর ভরাট করে ফেলায় বৃষ্টি বা জোয়ারের অতিরিক্ত পানি ধরে রাখার জায়গা থাকে না, যা আশপাশে ছড়িয়ে পড়ে।",
            en: "Filling in rivers, canals and wetlands: when people fill in canals, marshes, ponds or riverbanks, there's no room left to hold extra rain or tide water, so it spreads all around.",
          },
        },
        {
          file: "panel-11.webp",
          size: [2068, 562],
          speaker: "gopal",
          text: {
            bn: "অপরিকল্পিত নগরায়ণ ও ড্রেনেজ স্বল্পতা: শহরে পাকা রাস্তা ও বাড়ি বেশি হওয়ায় বৃষ্টির পানি মাটির নিচে ঢুকতে পারে না; নিষ্কাশন ব্যবস্থা দুর্বল থাকলে অল্প বৃষ্টিতেই জলাবদ্ধতা তৈরি হয়, যা বন্যার আকার নেয়।",
            en: "Unplanned cities and poor drainage: with so many paved roads and buildings, rainwater can't sink into the ground; if the drains are weak, even a little rain causes waterlogging that turns into a flood.",
          },
        },
      ],
    },
    {
      title: { bn: "আগাম বার্তা আর নিরাপদ থাকা", en: "Warnings and staying safe" },
      panels: [
        {
          file: "panel-12.webp",
          size: [2068, 547],
          speaker: "king",
          text: {
            bn: "তাই বলো! জল তো তাহলে উপচে সমতলে আসবেই। কিন্তু ঝড়-বৃষ্টির মতো বন্যারও কি কোনো সতর্কতা সংকেত বা পূর্বাভাস বোঝা যায়?",
            en: "I see! Then of course the water will spill onto the flat land. But like storms, can we tell a flood is coming from some warning signal or forecast?",
          },
        },
        {
          file: "panel-13.webp",
          size: [2068, 620],
          speaker: "gopal",
          text: {
            bn: "অবশ্যই মহারাজ! নদীর জলের সমতল (Water Level) মাপা হয়। জল যখন বিপদসীমা (Danger Level) অতিক্রম করতে শুরু করে, তখন পানি উন্নয়ন বোর্ড বা আবহাওয়া দপ্তর থেকে ‘বন্যা পূর্বাভাস ও সতর্কীকরণ কেন্দ্র’ আগাম বার্তা দেয়—কোন নদী প্লাবিত হতে পারে এবং কোন কোন এলাকা সতর্ক থাকতে হবে।",
            en: "Of course, Your Majesty! The river's water level is measured. When the water starts to pass the danger level, the Flood Forecasting and Warning Centre of the Water Development Board or the weather office sends an early warning: which rivers may flood and which areas must stay alert.",
          },
        },
        {
          file: "panel-14.webp",
          size: [2066, 791],
          speaker: "king",
          text: {
            bn: "গোপাল, রাজ্যের চারদিকে তো জল থইথই করছে! এই অবস্থায় আমার প্রজারা কীভাবে নিরাপদ থাকবে?",
            en: "Gopal, there's water everywhere across the kingdom! How will my people stay safe now?",
          },
        },
        {
          file: "panel-15.webp",
          size: [2066, 480],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, বন্যার সময় নিরাপদ থাকার সুনির্দিষ্ট কিছু উপায় আছে—",
            en: "Your Majesty, there are some clear ways to stay safe in a flood:",
          },
        },
        {
          file: "panel-16.webp",
          size: [2066, 736],
          speaker: "gopal",
          text: {
            bn: "১. উঁচু স্থানে আশ্রয়: ঘরবাড়িতে জল উঠলে দ্রুত উঁচু বাঁধ, পাকা আশ্রয়কেন্দ্র বা বহুতল ভবনে আশ্রয় নিতে হবে।",
            en: "1. Shelter on high ground: if water comes into the house, quickly take shelter on a high embankment, in a solid shelter or a tall building.",
          },
        },
        {
          file: "panel-17.webp",
          size: [2067, 905],
          speaker: "gopal",
          text: {
            bn: "২. বিশুদ্ধ জল ও শুকনো খাবার: বন্যার জলের মাধ্যমে ডায়রিয়া, কলেরার মতো রোগ ছড়ায়। তাই সর্বদা ফোটানো জল বা পানি বিশুদ্ধকরণ ট্যাবলেট দিয়ে জল শোধন করে খেতে হবে।",
            en: "2. Safe water and dry food: flood water spreads diseases like diarrhoea and cholera. So always drink boiled water, or water cleaned with purification tablets.",
          },
        },
        {
          file: "panel-18.webp",
          size: [2066, 600],
          speaker: "gopal",
          text: {
            bn: "৩. সাপ ও পোকামাকড়ের সতর্কতা: প্লাবিত এলাকায় সাপের উপদ্রব বাড়ে, তাই লাঠি সাথে রাখতে হবে এবং উঁচু স্থানে শুকনো জায়গায় নজর রাখতে হবে।",
            en: "3. Watch out for snakes and insects: there are more snakes in flooded areas, so carry a stick and keep an eye on dry spots on high ground.",
          },
        },
        {
          file: "panel-19.webp",
          size: [2066, 717],
          speaker: "gopal",
          text: {
            bn: "৪. বিদ্যুৎ ও গবাদিপশু: বন্যাকবলিত স্থানে বিদ্যুতের লাইন বন্ধ রাখতে হবে এবং গবাদিপশুকে আগে থেকেই উঁচু নিরাপদ স্থানে সরিয়ে নিতে হবে।",
            en: "4. Electricity and livestock: switch off the power lines in flooded places, and move cattle to safe high ground in advance.",
          },
        },
        {
          file: "panel-20.webp",
          size: [2066, 706],
          speaker: "king",
          text: {
            bn: "চমৎকার বলেছ গোপাল! এই নিয়মগুলো জানলে আমাদের প্রজারা বন্যার মুখোমুখি হয়েও নিজেদের রক্ষা করতে পারবে।",
            en: "Well said, Gopal! If our people know these rules, they can protect themselves even when a flood comes.",
          },
        },
        {
          file: "panel-21.webp",
          size: [1023, 897],
          speaker: "minister",
          text: {
            bn: "মহারাজ, আমিও তো উঁচু চৌকিতে উঠে আত্মরক্ষা করেছি! তাই আমি বিজ্ঞানীর চেয়ে কম কীসে?",
            en: "Your Majesty, I saved myself too by climbing onto a high cot! So how am I any less than a scientist?",
          },
        },
        {
          file: "panel-22.webp",
          size: [1026, 897],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, চৌকিতে ওঠা আর পুরো রাজ্যকে বন্যার হাত থেকে বাঁচানোর উপায় জানা এক কথা নয়!",
            en: "Minister, climbing onto a cot is not the same as knowing how to save the whole kingdom from a flood!",
          },
        },
      ],
    },
  ],
};
