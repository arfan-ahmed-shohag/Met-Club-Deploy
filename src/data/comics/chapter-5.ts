import { Activity, DoorOpen, Shield } from "lucide-react";
import type { ComicChapter } from "./types";

// Chapter 5, "ধরণীর কাঁপুনি ও গোপালের বুদ্ধি" (pages 22-26): earthquakes, magnitude and intensity, Drop, Cover, Hold On, and what to do afterwards.
export const chapterFive: ComicChapter = {
  id: 5,
  title: { bn: "ধরণীর কাঁপুনি ও গোপালের বুদ্ধি", en: "The Earth Shakes, and Gopal's Wits" },
  summary: {
    bn: "আমগাছের নিচে চা খাওয়ার শান্ত বিকেলে হঠাৎ দুলে উঠল দোলনা! মন্ত্রী ভাবলেন ভূত, কিন্তু গোপাল জানে এটা ভূমিকম্প। জেনে নাও ভূমিকম্পের মাত্রা আর তীব্রতার পার্থক্য, আর কাঁপুনির সময় ও পরে কী করতে হয়।",
    en: "On a calm afternoon of tea under the mango tree, the swing suddenly starts to shake! The Minister thinks it's a ghost, but Gopal knows it's an earthquake. Learn the difference between magnitude and intensity, and what to do during and after the shaking.",
  },
  takeaways: [
    {
      icon: Activity,
      tone: "bg-amber-100 text-amber-700",
      title: { bn: "মাত্রা আর তীব্রতা", en: "Magnitude and intensity" },
      text: {
        bn: "মাত্রা হলো উৎসস্থলে কতটা শক্তি বের হলো, রিখটার স্কেলে মাপা একটিই সংখ্যা (যেমন ৬.৫)। তীব্রতা হলো কোনো জায়গায় কতটা ক্ষতি বা কাঁপুনি হলো, মার্সালি স্কেলে মাপা, যা জায়গাভেদে আলাদা।",
        en: "Magnitude is how much energy was released at the source: one number on the Richter scale (such as 6.5). Intensity is how much damage or shaking a place felt, on the Mercalli scale, and it differs from place to place.",
      },
    },
    {
      icon: Shield,
      tone: "bg-red-100 text-red-700",
      title: { bn: "ড্রপ, কভার, হোল্ড অন", en: "Drop, Cover, Hold On" },
      text: {
        bn: "কাঁপুনির সময় দৌড়াদৌড়ি নয়। হাঁটু গেড়ে বসো, শক্ত টেবিল বা খাটের নিচে মাথা ও ঘাড় ঢাকো, আর ঝাঁকুনি পুরোপুরি না থামা পর্যন্ত টেবিলের পা শক্ত করে ধরে থাকো।",
        en: "Don't run while the ground shakes. Drop to your knees, take cover under a strong table or bed with your head and neck covered, and hold on to its leg until the shaking stops completely.",
      },
    },
    {
      icon: DoorOpen,
      tone: "bg-emerald-100 text-emerald-700",
      title: { bn: "কাঁপুনি থামার পর", en: "After the shaking" },
      text: {
        bn: "লিফট নয়, সিঁড়ি দিয়ে ধীরে খোলা মাঠে যাও, কারণ আফটারশক আসতে পারে। গ্যাস আর বিদ্যুতের লাইন দেখো, আহতদের সাহায্য করো, আর রেডিওর মতো বিশ্বস্ত সূত্র ছাড়া গুজবে কান দিও না।",
        en: "Take the stairs, not the lift, and walk calmly to an open field, as aftershocks may come. Check gas and power lines, help anyone hurt, and listen to trusted sources like the radio, not rumours.",
      },
    },
  ],
  scenes: [
    {
      title: { bn: "দোলনায় কাঁপুনি", en: "A shake on the swing" },
      panels: [
        {
          file: "panel-01.webp",
          size: [2072, 992],
          speaker: "king",
          text: {
            bn: "উফ গোপাল! শান্ত বিকেলে আমগাছের হাওয়ায় বসে চা খাওয়ার আনন্দই আলাদা। চারপাশটা কেমন শান্ত-মার্জিত!",
            en: "Ah, Gopal! Sipping tea in the mango tree's breeze on a calm afternoon is a joy like no other. How calm and peaceful everything is!",
          },
        },
        {
          file: "panel-02.webp",
          size: [814, 804],
          speaker: "minister",
          text: {
            bn: "মহারাজ, এই শান্তি আমার কঠোর নজরদারির ফল! রাজ্য পরিচালনা আর প্রকৃতি—সবই আমার হাতের মুঠোয় শান্ত হয়ে থাকে!",
            en: "Your Majesty, this peace comes from my strict watch! Running the kingdom and nature too: they all stay calm in the palm of my hand!",
          },
        },
        {
          file: "panel-03.webp",
          size: [1240, 804],
          speaker: "king",
          text: {
            bn: "ওরে বাপরে বাবা! ভূতে মারল রে! পেত্নী দোলনা ধরে টানছে! মন্ত্রী, জলদি তলোয়ার বার করো!",
            en: "Oh my goodness! A ghost is attacking us! A witch is pulling the swing! Minister, draw your sword, quick!",
          },
        },
        {
          file: "panel-04.webp",
          size: [2070, 782],
          speaker: "gopal",
          text: {
            bn: "মহারাজ! ভূত নয়, ভূত নয়! এটা ভূমিকম্প! মাটিতে পা না দিয়ে ঝটপট মাথা ঢেকে নিচে বসুন!",
            en: "Your Majesty! It's not a ghost! It's an earthquake! Don't run about, quickly cover your head and get down low!",
          },
        },
      ],
    },
    {
      title: { bn: "মাত্রা আর তীব্রতা", en: "Magnitude and intensity" },
      panels: [
        {
          file: "panel-05.webp",
          size: [2076, 860],
          speaker: "king",
          text: {
            bn: "বাপরে গোপাল! মাটিটা যেভাবে কাঁপল, মনে হলো কেউ যেন ধরণীকে আছাড় দিলেন! তা গোপাল, বিজ্ঞানের খাতায় এই কাঁপুনিকে কীভাবে মাপা হয়? মন্ত্রী তো বলছিল রিখটার স্কেলে নাকি ৭ বা ৮ মেপে ফেলা যায়!",
            en: "Goodness, Gopal! The way the ground shook, it felt as if someone had slammed the Earth down! So Gopal, how does science measure this shaking? The Minister was saying it can be measured as 7 or 8 on the Richter scale!",
          },
        },
        {
          file: "panel-06.webp",
          size: [854, 496],
          speaker: "minister",
          text: {
            bn: "হ্যাঁ মহারাজ... রিখটার স্কেলে এই ধাক্কা মাপা যায়! আমি কাল সকালেই এটা নিয়ে বই লিখব!",
            en: "Yes, Your Majesty... this jolt can be measured on the Richter scale! I'll write a book about it first thing tomorrow!",
          },
        },
        {
          file: "panel-07.webp",
          size: [1202, 496],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, আবার শুরু করলেন! মহারাজ, ভূমিকম্প বোঝার জন্য বিজ্ঞানে দুটি আলাদা জিনিস আছে—মাত্রা (Magnitude) আর তীব্রতা (Intensity)। দুটিকে গুলিয়ে ফেললে চলবে না!",
            en: "There you go again, Minister! Your Majesty, science uses two different things to understand an earthquake: magnitude and intensity. We mustn't mix them up!",
          },
        },
        {
          file: "panel-08.webp",
          size: [1032, 372],
          speaker: "king",
          text: {
            bn: "মাত্রা আর তীব্রতার তফাৎ? এরা কি এক নয়?",
            en: "A difference between magnitude and intensity? Aren't they the same?",
          },
        },
        {
          file: "panel-09.webp",
          size: [1024, 370],
          speaker: "gopal",
          text: {
            bn: "একদম নয় মহারাজ! খুব সোজা করে বুঝুন-",
            en: "Not at all, Your Majesty! Here it is, very simply:",
          },
        },
        {
          file: "panel-10.webp",
          size: [2074, 516],
          speaker: "gopal",
          text: {
            bn: "মাত্রা (Magnitude): ভূমিকম্পের উৎসস্থলে ঠিক কতটা শক্তি নির্গত হলো, তার বৈজ্ঞানিক পরিমাপ। এটি মাপা হয় রিখটার স্কেলে (Richter Scale)। পুরো পৃথিবীর জন্য একটা ভূমিকম্পের মাত্রা একটিই নির্দিষ্ট সংখ্যা হয় (যেমন: ৬.৫)।",
            en: "Magnitude: the scientific measure of exactly how much energy was released at the earthquake's source. It is measured on the Richter scale. For the whole world, an earthquake has just one magnitude number (for example, 6.5).",
          },
        },
        {
          file: "panel-11.webp",
          size: [2074, 646],
          speaker: "gopal",
          text: {
            bn: "তীব্রতা (Intensity): ভূমিকম্পের ফলে ভূপৃষ্ঠের নির্দিষ্ট স্থানে কতটা ক্ষয়ক্ষতি হলো বা মানুষ কতটা কাঁপুনি অনুভব করল, তার হিসাব! এটি মাপা হয় মার্সালি স্কেলে (Mercalli Scale)। উৎসস্থল থেকে দূরের বা কাছের এলাকার ওপর ভিত্তি করে একই ভূমিকম্পের তীব্রতা একেক জায়গায় একেক রকম হতে পারে!",
            en: "Intensity: how much damage the earthquake did at a particular place on the ground, or how strongly people there felt the shaking! It is measured on the Mercalli scale. The same earthquake can have a different intensity in different places, depending on how near or far they are from the source!",
          },
        },
      ],
    },
    {
      title: { bn: "ড্রপ, কভার, হোল্ড অন", en: "Drop, Cover, Hold On" },
      panels: [
        {
          file: "panel-12.webp",
          size: [907, 909],
          speaker: "king",
          text: {
            bn: "ওরে বাপরে! আবার কাঁপুনি উঠেছে! মন্ত্রী, দৌড় দাও! রাজপ্রাসাদের পাঁচিলের বাইরে চলো!",
            en: "Oh no! It's shaking again! Minister, run! Get outside the palace walls!",
          },
        },
        {
          file: "panel-13.webp",
          size: [1157, 909],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, একদম দৌড়াদৌড়ি করবেন না! ভূমিকম্প চলাকালীন হুড়োহুড়ি করলে মাথার ওপর ইট-পাটকেল বা কাঁচ পড়ে প্রাণ যাওয়ার ঝুঁকি সবচেয়ে বেশি! এর একটি সোনার নিয়ম আছে, যাকে বলে ‘Drop, Cover, Hold On’!",
            en: "Your Majesty, don't run at all! Rushing about during an earthquake is the biggest risk of being killed by falling bricks or glass! There's a golden rule for this, called 'Drop, Cover, Hold On'!",
          },
        },
        {
          file: "panel-14.webp",
          size: [537, 545],
          speaker: "king",
          text: {
            bn: "ড্রপ... কভার... হোল্ড অন? সেটা আবার কী কাঠের নাম?",
            en: "Drop... Cover... Hold On? What sort of timber is that?",
          },
        },
        {
          file: "panel-15.webp",
          size: [1523, 547],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, নিয়মটি খুব সোজা:",
            en: "Your Majesty, the rule is very simple:",
          },
        },
        {
          file: "panel-16.webp",
          size: [681, 737],
          speaker: "gopal",
          text: {
            bn: "১. ড্রপ (Drop): হাঁটু গেড়ে মাটিতে বসে পড়ুন, যাতে ঝাঁকুনিতে পড়ে না যান।",
            en: "1. Drop: get down on your knees on the ground, so the shaking doesn't knock you over.",
          },
        },
        {
          file: "panel-17.webp",
          size: [672, 737],
          speaker: "gopal",
          text: {
            bn: "২. কভার (Cover): ঘরের মধ্যে শক্ত কাঠের টেবিল, ডেস্ক বা খাটের নিচে ঢুকে মাথা ও ঘাড় ঢেকে ফেলুন।",
            en: "2. Cover: get under a strong wooden table, desk or bed in the room, and cover your head and neck.",
          },
        },
        {
          file: "panel-18.webp",
          size: [691, 737],
          speaker: "gopal",
          text: {
            bn: "৩. হোল্ড অন (Hold On): টেবিলের পা দুটো শক্ত করে আঁকড়ে ধরে বসে থাকুন, যতক্ষণ না পর্যন্ত ঝাঁকুনি পুরোপুরি থামে।",
            en: "3. Hold On: hold the table's legs tight and stay there until the shaking stops completely.",
          },
        },
        {
          file: "panel-19.webp",
          size: [2076, 717],
          speaker: "gopal",
          text: {
            bn: "(ছবি) রাজা আর গোপাল শক্ত টেবিলের নিচে মাথা ঢেকে বসে আছেন, আর মন্ত্রী পাশে মাথায় হাত দিয়ে গুটিসুটি মেরে বসে।",
            en: "(Picture) The King and Gopal shelter under a strong table with their heads covered, while the Minister crouches beside it, hands on his head.",
          },
        },
      ],
    },
    {
      title: { bn: "কাঁপুনি থামার পর", en: "After the shaking stops" },
      panels: [
        {
          file: "panel-20.webp",
          size: [1269, 871],
          speaker: "king",
          text: {
            bn: "উফ! গোপাল, বাঁচালে! টেবিলের নিচে ছিলাম বলেই ওপর থেকে খসে পড়া ঝাড়বাতিটা মাথায় পড়ল না! এবার বলো, ঝাঁকুনি তো থামল, এখন কি আমরা নিশ্চিন্তে ঘরের মধ্যে ঘুমিয়ে পড়ব?",
            en: "Phew! Gopal, you saved me! Because I was under the table, the chandelier that fell didn't land on my head! Now tell me, the shaking has stopped, so can we go to sleep in the room without a worry?",
          },
        },
        {
          file: "panel-21.webp",
          size: [793, 871],
          speaker: "minister",
          text: {
            bn: "অবশ্যই মহারাজ! শত্রু তো পালিয়ে গেছে, এখন আবার রাজকীয় ভোজের আয়োজন করা যাক!",
            en: "Of course, Your Majesty! The enemy has fled, so let's arrange a royal feast again!",
          },
        },
        {
          file: "panel-22.webp",
          size: [2080, 507],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, থামুন! ভূমিকম্প থেমে যাওয়ার পরপরই ঘরে ঢুকে পড়া সবচেয়ে মারাত্মক ভুল! ভূমিকম্পের ঠিক পর পরই প্রধান ৩টি নিরাপত্তা ব্যবস্থা মানা জরুরী:",
            en: "Stop, Minister! Going back indoors right after an earthquake is the most dangerous mistake! Right after an earthquake we must follow 3 main safety steps:",
          },
        },
        {
          file: "panel-23.webp",
          size: [2080, 747],
          speaker: "gopal",
          text: {
            bn: "১. সতর্কভাবে বাইরে বের হওয়া: লিফট বা খাঁড়ি ব্যবহার না করে সিঁড়ি দিয়ে ধীরস্থিরে খোলা মাঠে চলে যাওয়া। কারণ মূল কম্পনের পর ছোট ছোট অনুকম্পন বা ‘Aftershock’ হতে পারে, যা ভাঙা ভবনকে গুঁড়িয়ে দিতে পারে।",
            en: "1. Go outside carefully: don't use the lift; take the stairs calmly and go to an open field. After the main quake, smaller tremors called 'aftershocks' can follow and bring down damaged buildings.",
          },
        },
        {
          file: "panel-24.webp",
          size: [2078, 777],
          speaker: "gopal",
          text: {
            bn: "২. গ্যাস ও বিজলির লাইন পরীক্ষা: গ্যাসে আগুন থাকলে তা সাথে সাথে বন্ধ করা এবং ইলেকট্রিকের তার ছেঁড়া আছে কিনা খেয়াল রাখা, যাতে অগ্নিকাণ্ড না ঘটে।",
            en: "2. Check gas and power lines: turn off any gas flame at once and look out for broken electric wires, so that no fire breaks out.",
          },
        },
        {
          file: "panel-25.webp",
          size: [2080, 1330],
          speaker: "gopal",
          text: {
            bn: "৩. আহতদের সাহায্য ও গুজব এড়ানো: ভয় না পেয়ে অন্যদের খোঁজ নেওয়া এবং রেডিও বা খবরের বিশ্বস্ত সূত্র থেকে নির্দেশনা শোনা—কোনো ভুল গুজবে কান না দেওয়া।",
            en: "3. Help the injured and avoid rumours: don't panic, check on others, and follow instructions from the radio or other trusted news sources, not false rumours.",
          },
        },
        {
          file: "panel-26.webp",
          size: [2078, 815],
          speaker: "king",
          text: {
            bn: "সাবাশ গোপাল! ভূমিকম্প থেকে বাঁচার এমন নিখুঁত কৌশল জানা থাকলে ভয়কে জয় করা কোনো ব্যাপারই নয়।",
            en: "Bravo, Gopal! Knowing such perfect ways to stay safe in an earthquake, beating fear is no trouble at all.",
          },
        },
        {
          file: "panel-27.webp",
          size: [2078, 783],
          speaker: "gopal",
          text: {
            bn: "কী বন্ধুরা? ভূমিকম্পের ‘মাত্রা’ আর ‘তীব্রতার’ আসল তফাৎটা ধরতে পারলে তো? আর ভূমিকম্প শুরু হলেই কী করতে হবে? ঠিক ধরেছ—ড্রপ, কভার আর হোল্ড অন!",
            en: "So, friends? Did you catch the real difference between 'magnitude' and 'intensity'? And what do you do as soon as an earthquake starts? That's right: Drop, Cover and Hold On!",
          },
        },
      ],
    },
  ],
};
