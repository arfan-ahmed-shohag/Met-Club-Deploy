import { Mountain, Sprout, TriangleAlert } from "lucide-react";
import type { ComicChapter } from "./types";

// Chapter 6, "পাহাড়ের অদ্ভুত কান্ডকারখানা" (pages 27-31): landslides, their causes and warning signs, and how to stay safe.
export const chapterSix: ComicChapter = {
  id: 6,
  title: { bn: "পাহাড়ের অদ্ভুত কান্ডকারখানা", en: "Strange Goings-On in the Hills" },
  summary: {
    bn: "মন্ত্রী পাহাড় কেটে রাজকীয় রিসোর্ট বানাতে চান, কিন্তু গোপাল জানে তার ফল কী হতে পারে! জেনে নাও ভূমিধস কেন হয়, মাটি ধসে পড়ার আগে কী কী লক্ষণ দেখা যায়, আর কীভাবে নিরাপদ থাকতে হয়।",
    en: "The Minister wants to cut into the hills for a royal resort, but Gopal knows what that could lead to! Find out why landslides happen, the signs before the ground gives way, and how to stay safe.",
  },
  takeaways: [
    {
      icon: Mountain,
      tone: "bg-amber-100 text-amber-700",
      title: { bn: "ভূমিধস কেন হয়", en: "Why landslides happen" },
      text: {
        bn: "টানা ভারী বৃষ্টিতে মাটি জল শুষে ভারি হয়ে যায়, গাছ কেটে ফেললে শিকড় আর মাটি ধরে রাখে না, আর খাড়া পাহাড় কাটলে মাধ্যাকর্ষণের টানে দুর্বল ঢাল ধসে পড়ে।",
        en: "Long heavy rain makes the soil soaked and heavy, cutting down trees leaves no roots to hold the soil, and cutting steep hillsides weakens slopes that gravity then pulls down.",
      },
    },
    {
      icon: TriangleAlert,
      tone: "bg-red-100 text-red-700",
      title: { bn: "আগাম লক্ষণ", en: "Warning signs" },
      text: {
        bn: "মাটি, রাস্তা বা মেঝেতে নতুন ফাটল, গাছ বা বিদ্যুতের খুঁটি হঠাৎ হেলে পড়া, দরজা-জানালা আটকে যাওয়া, আর ঝরনা বা নালার জল হঠাৎ ঘোলা ও কাদাটে হয়ে যাওয়া।",
        en: "New cracks in the ground, roads or floors; trees or power poles suddenly leaning; doors and windows sticking; and stream water suddenly turning muddy.",
      },
    },
    {
      icon: Sprout,
      tone: "bg-emerald-100 text-emerald-700",
      title: { bn: "নিরাপদ থাকো", en: "Stay safe" },
      text: {
        bn: "বিপজ্জনক ঢাল চিহ্নিত করে সেখানে ঘর বানিয়ো না, লক্ষণ দেখামাত্র উঁচু ও সমতল নিরাপদ আশ্রয়ে চলে যাও, আর পাহাড়ে গভীর শিকড়ের গাছ লাগাও ও জল নামার নালা রাখো।",
        en: "Mark dangerous slopes and don't build there, move to high, level, safe shelter as soon as you see the signs, and plant deep-rooted trees and keep drains on the hills.",
      },
    },
  ],
  scenes: [
    {
      title: { bn: "পাহাড় কাটার পরিকল্পনা", en: "A plan to cut the hill" },
      panels: [
        {
          file: "panel-01.webp",
          size: [2078, 786],
          speaker: "king",
          text: {
            bn: "আহা গোপাল! আমাদের এই পার্বত্য সীমানার দৃশ্যটা দেখে মনটা একেবারে জুড়িয়ে যায়। প্রকাণ্ড পাহাড়গুলো যেন অনন্তকাল ধরে মাথা উঁচু করে ঠায় দাঁড়িয়ে আছে, এদের নড়ানোর সাধ্য কারোর নেই!",
            en: "Ah, Gopal! The view of our hill country is such a joy. These huge hills seem to have stood tall forever; no one could ever move them!",
          },
        },
        {
          file: "panel-02.webp",
          size: [2078, 734],
          speaker: "minister",
          text: {
            bn: "একদম ঠিক বলেছেন মহারাজ! পাহাড় মানেই শক্তির প্রতীক! আমি তো পরিকল্পনা করছি এই পাহাড়ের গায়ে কেটে কুটে বিশাল এক রাজকীয় রিসোর্ট বানাব। পাথর আর মাটি কেটে সাফ করে রাজকীয় মহল উঠবে!",
            en: "Quite right, Your Majesty! Hills are a symbol of strength! I'm planning to cut into this hillside and build a huge royal resort. We'll clear the rock and soil, and a royal palace will rise!",
          },
        },
        {
          file: "panel-03.webp",
          size: [2078, 615],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, অতিরিক্ত বাহাদুরির ফল কিন্তু মিষ্টি হয় না! অমনে পাহাড় কেটে সাফ করতে গেলে পুরো পাহাড়টাই আপনার মাথার ওপর এসে ভেঙে পড়তে পারে! যাকে বিজ্ঞানের ভাষায় বলে ‘ভূমিধস’ (Landslide)।",
            en: "Minister, showing off doesn't end sweetly! If you cut away the hill like that, the whole hill could come crashing down on your head! In science, that's called a 'landslide'.",
          },
        },
        {
          file: "panel-04.webp",
          size: [2078, 600],
          speaker: "king",
          text: {
            bn: "ওরে বাপরে! মাটি আর পাথর পাহাড় থেকে গড়িয়ে নিচে নেমে আসবে? প্রকাণ্ড পাহাড় কি এতই দুর্বল নাকি গোপাল?",
            en: "Goodness! Soil and rocks will roll down the hill? Is a huge hill really that weak, Gopal?",
          },
        },
      ],
    },
    {
      title: { bn: "ভূমিধসের কারণ", en: "What causes landslides" },
      panels: [
        {
          file: "panel-05.webp",
          size: [2087, 1001],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, শক্ত পাহাড়কেও ৩টি মূল কারণ একজোট হয়ে নিমেষেই ভাসিয়ে নিচে নামিয়ে আনতে পারে: ১. তীব্র ও টানা বৃষ্টিপাত: পাহাড়ের মাটি জল শুষে যখন ভারি আর থকথকে হয়ে যায়, তখন তা আর খাড়া ঢালে জমে থাকতে পারে না।",
            en: "Your Majesty, 3 main causes together can bring even a solid hill down in moments: 1. Heavy, long rain: when the hill's soil soaks up water and turns heavy and mushy, it can no longer stay on a steep slope.",
          },
        },
        {
          file: "panel-06.webp",
          size: [2084, 964],
          speaker: "gopal",
          text: {
            bn: "২. বন উজাড় ও গাছপালা কাটা: গাছের শিকড়গুলো মাটিকে মাটির ওপর শক্ত মুষ্টিতে ধরে রাখে। যখন মানুষ নির্বিচারে পাহাড়ের গাছ কেটে ফেলে, তখন মাটির সেই জোড় আলগা হয়ে যায়।",
            en: "2. Cutting down forests and trees: tree roots hold the soil in a firm grip. When people cut down the hill's trees without thinking, that grip comes loose.",
          },
        },
        {
          file: "panel-07.webp",
          size: [2082, 969],
          speaker: "gopal",
          text: {
            bn: "৩. মাধ্যাকর্ষণ বল (Gravity) ও পাহাড় কাটা: পৃথিবীর অভিকর্ষ টান বা মাধ্যাকর্ষণ বল সব সময়ই মাটিকে নিচের দিকে টানে। তার ওপর মন্ত্রী মশাইয়ের মতো মানুষ যখন বসতি বা রাস্তা বানাতে খাড়া পাহাড় কাটে, তখন ঢাল দুর্বল হয়ে মাটি নিচে ধসে পড়ে!",
            en: "3. Gravity and cutting hills: the Earth's pull, gravity, always pulls the soil downwards. On top of that, when people like the Minister cut steep hills for houses or roads, the slope weakens and the soil comes crashing down!",
          },
        },
      ],
    },
    {
      title: { bn: "আগাম লক্ষণ", en: "Warning signs" },
      panels: [
        {
          file: "panel-08.webp",
          size: [1031, 885],
          speaker: "king",
          text: {
            bn: "উফ! টানা তিন দিন ধরে বৃষ্টি নামছে! গোপাল, পাহাড়ি গ্রামের দিকে একটু খোঁজ খবর নেওয়া দরকার। কিন্তু আমরা কীভাবে বুঝব যে কোনো পাহাড়ে ধস নামতে যাচ্ছে? মাটি ধসে পড়ার কি কোনো আগে থেকে বার্তা বা সংকেত পাওয়া যায়?",
            en: "Phew! It has rained for three days straight! Gopal, we should check on the hill villages. But how can we tell a hill is about to slide? Is there any message or signal before the ground gives way?",
          },
        },
        {
          file: "panel-09.webp",
          size: [1033, 885],
          speaker: "minister",
          text: {
            bn: "মহারাজ! পাহাড়ি মাটির আবার কথা বলার ক্ষমতা আছে নাকি যে আগে থেকে সংকেত দেবে?",
            en: "Your Majesty! Can hill soil talk, to give us a signal in advance?",
          },
        },
        {
          file: "panel-10.webp",
          size: [1027, 763],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, মাটি মুখে কথা না বললেও প্রকৃতি তার নিজের ভাষায় বেশ কিছু ‘পূর্ব লক্ষণ’ বা আগাম সতর্কবার্তা দিয়ে দেয়! শুধু খেয়াল রাখার চোখ থাকতে হয়!",
            en: "Minister, the soil may not speak, but nature gives quite a few 'early signs', or warnings, in its own language! You just need eyes that notice!",
          },
        },
        {
          file: "panel-11.webp",
          size: [1031, 763],
          speaker: "king",
          text: {
            bn: "বাহ্! কী কী সেই লক্ষণ, গোপাল?",
            en: "Well! What are those signs, Gopal?",
          },
        },
        {
          file: "panel-12.webp",
          size: [1027, 631],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, পাহাড়ি এলাকায় ভূমিধসের ৪টি স্পষ্ট পূর্ব লক্ষণ হলো: মাটিতে ফাটল সৃষ্টি: পাহাড়ি রাস্তা, বাড়ির মেঝে বা ঢালের মাটিতে ছোট-বড় দীর্ঘ ফাটল দেখা দেওয়া।",
            en: "Your Majesty, in hill areas there are 4 clear early signs of a landslide. Cracks in the ground: long cracks, small or large, appearing in hill roads, house floors or the soil of slopes.",
          },
        },
        {
          file: "panel-13.webp",
          size: [1031, 631],
          speaker: "gopal",
          text: {
            bn: "গাছ ও খুঁটি হেলে পড়া: পাহাড়ের গায়ের গাছপালা, বিদ্যুতের খুঁটি বা বেড়া হঠাৎ একদিকে বাঁকা বা হেলে পড়া।",
            en: "Trees and poles leaning: trees, power poles or fences on the hillside suddenly bending or tilting to one side.",
          },
        },
        {
          file: "panel-14.webp",
          size: [1029, 631],
          speaker: "gopal",
          text: {
            bn: "দরজা-জানলা আটকে যাওয়া: ঘরের কাঠামো মাটির সামান্য সরে যাওয়ার কারণে দরজা ও জানলা হঠাৎ শক্ত হয়ে আটকে যাওয়া বা ঠিকমতো বন্ধ না হওয়া।",
            en: "Doors and windows sticking: as the ground shifts a little under a house, doors and windows suddenly jam or won't close properly.",
          },
        },
        {
          file: "panel-15.webp",
          size: [1031, 629],
          speaker: "gopal",
          text: {
            bn: "কাদাজলের প্রবাহ: পাহাড়ের ঝরনা বা নালার জল হঠাৎ অতিরিক্ত ঘোলা ও কাদাটে হয়ে তীব্র গতিতে নিচে নেমে আসা।",
            en: "Muddy water flowing: water in hill streams or drains suddenly turning very cloudy and muddy and rushing down fast.",
          },
        },
      ],
    },
    {
      title: { bn: "নিরাপদ থাকার উপায়", en: "Staying safe" },
      panels: [
        {
          file: "panel-16.webp",
          size: [2080, 799],
          speaker: "king",
          text: {
            bn: "ওহ্! এই লক্ষণগুলো দেখা দেওয়া মানেই বিপদ দরজায় কড়া নাড়ছে! কিন্তু গোপাল, প্রজা ও নিজেদের এই বিপজ্জনক দুর্যোগ থেকে রক্ষা করার উপায় কী?",
            en: "Oh! When these signs appear, danger is knocking at the door! But Gopal, how do we protect our people and ourselves from this dangerous disaster?",
          },
        },
        {
          file: "panel-17.webp",
          size: [1025, 865],
          speaker: "minister",
          text: {
            bn: "খুব সোজা মহারাজ! আমি পাহাড়ি ঢালে মস্ত একটা লোহার খাঁচা বানিয়ে মাটি চেপে ধরে রাখব!",
            en: "Very simple, Your Majesty! I'll build a huge iron cage on the hillside and hold the soil in place!",
          },
        },
        {
          file: "panel-18.webp",
          size: [1033, 867],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, প্রকৃতির এই বিপুল শক্তির সামনে লোহার খাঁচা দুমড়ে-মুচড়ে যাবে! বুদ্ধিমান মানুষ সব সময় বিপদ আসার আগেই এলাকা চিহ্নিত করে নিরাপদে সরে যায়।",
            en: "Minister, an iron cage would be crushed by nature's enormous power! Wise people always mark out the danger area and move to safety before trouble comes.",
          },
        },
        {
          file: "panel-19.webp",
          size: [2080, 533],
          speaker: "king",
          text: {
            bn: "তাহলে আমাদের করণীয় কী, গোপাল?",
            en: "Then what should we do, Gopal?",
          },
        },
        {
          file: "panel-20.webp",
          size: [2080, 721],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, ভূমিধস থেকে বাঁচার ও এলাকা এড়ানোর ৩টি মূল নিয়ম মানতেই হবে: বিপজ্জনক এলাকা চিহ্নিত করা: তীব্র খাড়া ঢাল, নদীর তীরবর্তী পাহাড়ি ফুটপিল এবং আগে যেখানে ধস নেমেছে—সেই সব বিপজ্জনক এলাকা চিহ্নিত করে সেখানে ঘরবাড়ি না বানানো বা বর্ষায় না থাকা।",
            en: "Your Majesty, there are 3 main rules for staying safe from landslides. Mark the danger areas: very steep slopes, hill paths beside rivers and places where slides have happened before. Don't build houses there, or stay there in the rainy season.",
          },
        },
        {
          file: "panel-21.webp",
          size: [2082, 999],
          speaker: "gopal",
          text: {
            bn: "দ্রুত নিরাপদ স্থানে সরে যাওয়া: টানা ভারী বৃষ্টির সময় এবং ভূমিধসের পূর্ব লক্ষণ দেখামাত্রই পাহাড়ের পাদদেশ বা ঢাল ছেড়ে দ্রুত উঁচু ও সমতল নিরাপদ আশ্রয়ে চলে যাওয়া।",
            en: "Move to safety quickly: during long heavy rain, and as soon as you see the early signs of a landslide, leave the foot or slope of the hill and go quickly to a high, level, safe shelter.",
          },
        },
        {
          file: "panel-22.webp",
          size: [2078, 846],
          speaker: "gopal",
          text: {
            bn: "পাহাড় রক্ষা ও বৃক্ষরোপণ: পাহাড়ের গায়ে ঢালু জায়গায় বেশি করে গভীর শিকড়যুক্ত গাছ লাগানো, খাড়া পাহাড় কাটা বন্ধ করা এবং জল নিষ্কাশনের জন্য সঠিক নালা বা ড্রেন তৈরি রাখা।",
            en: "Protect the hills and plant trees: plant plenty of deep-rooted trees on the slopes, stop cutting steep hills, and build proper drains to carry the water away.",
          },
        },
        {
          file: "panel-23.webp",
          size: [2078, 585],
          speaker: "king",
          text: {
            bn: "চমৎকার গোপাল! তোমার সতর্কবার্তায় আজ পাহাড়ি গ্রামের বহু মানুষের প্রাণ বেঁচে গেল! গাছ লাগানো আর সঠিক সচেতনতাই যে এই দুর্যোগ এড়ানোর আসল চাবিকাঠি—তা আজকে হাড়ে হাড়ে বুঝলাম!",
            en: "Wonderful, Gopal! Your warning saved many lives in the hill villages today! Today I truly understood that planting trees and being aware are the real keys to avoiding this disaster!",
          },
        },
        {
          file: "panel-24.webp",
          size: [2078, 492],
          speaker: "gopal",
          text: {
            bn: "কী বন্ধুরা? পাহাড় কেটে গাছপালা উজাড় করলে কেন ধস নামে, তা বুঝতে পারলে তো?",
            en: "So, friends? Do you see now why landslides happen when we cut hills and clear their trees?",
          },
        },
      ],
    },
  ],
};
