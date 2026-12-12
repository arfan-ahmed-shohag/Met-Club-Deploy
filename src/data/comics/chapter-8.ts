import { Boxes, ClipboardList, HeartHandshake } from "lucide-react";
import type { ComicChapter } from "./types";

// Chapter 8, "গোপালের মাস্টারপ্ল্যান" (pages 37-40): mapping a community's resources and capabilities, and who is most vulnerable.
export const chapterEight: ComicChapter = {
  id: 8,
  title: { bn: "গোপালের মাস্টারপ্ল্যান", en: "Gopal's Masterplan" },
  summary: {
    bn: "মন্ত্রী ভাবেন দুর্যোগ এলে রাজকোষের সোনার মোহরই সব সমাধান করবে! গোপালের সাথে জেনে নাও এলাকার আসল শক্তি কী—ভৌত সম্পদ, মানুষের দক্ষতা আর স্বেচ্ছাসেবক দল—আর দুর্যোগে সবার আগে কাদের সাহায্য দরকার।",
    en: "The Minister thinks the treasury's gold coins will solve everything in a disaster! Find out with Gopal what a community's real strengths are (buildings and boats, people's skills, and volunteer groups) and who needs help first in a disaster.",
  },
  takeaways: [
    {
      icon: Boxes,
      tone: "bg-amber-100 text-amber-700",
      title: { bn: "তিন রকম সম্পদ", en: "Three kinds of resources" },
      text: {
        bn: "ভৌত সম্পদ: পাকা আশ্রয়কেন্দ্র, উঁচু জমি, নৌকা, লাইফ জ্যাকেট। মানবিক দক্ষতা: সাঁতার, উদ্ধার, প্রাথমিক চিকিৎসা। সামাজিক সংগঠন: সিপিপি, স্কাউট, রেড ক্রিসেন্টের মতো স্বেচ্ছাসেবক দল।",
        en: "Physical: solid shelters, high ground, boats and life jackets. Human: swimming, rescue and first-aid skills. Social: volunteer groups such as the CPP, scouts and the Red Crescent.",
      },
    },
    {
      icon: HeartHandshake,
      tone: "bg-red-100 text-red-700",
      title: { bn: "সবচেয়ে ঝুঁকিতে কারা", en: "Who is most at risk" },
      text: {
        bn: "শারীরিকভাবে দুর্বল ও প্রতিবন্ধী মানুষ, বয়স্ক মানুষ ও গর্ভবতী নারী, আর শিশুরা দুর্যোগ সামলাতে সবচেয়ে কম পারে। তাদের সবার আগে নিরাপদ আশ্রয়ে নিতে হয়।",
        en: "People who are frail or have disabilities, older people and pregnant women, and children are least able to cope with a disaster. They must be taken to safe shelter first.",
      },
    },
    {
      icon: ClipboardList,
      tone: "bg-emerald-100 text-emerald-700",
      title: { bn: "আগে থেকে তালিকা", en: "Make the list in advance" },
      text: {
        bn: "বিপদের আগেই জেনে রাখো এলাকায় কার কাছে নৌকা আছে, কে ভালো সাঁতার জানে, আর কাদের বিশেষ সাহায্য লাগবে। একে বলে সক্ষমতা নিরূপণ।",
        en: "Before trouble comes, find out who in your area has a boat, who swims well, and who will need special help. This is called a capability assessment.",
      },
    },
  ],
  scenes: [
    {
      title: { bn: "সোনার মোহর না স্থানীয় সম্পদ?", en: "Gold coins or local resources?" },
      panels: [
        {
          file: "panel-01.webp",
          size: [2099, 937],
          speaker: "king",
          text: {
            bn: "ওহে গোপাল! আমরা তো এলাকার কোথায় কোথায় বিপদ বা ঝুঁকি আছে তা চিনে নিলাম। কিন্তু বিপদের মুখে শুধু ঝুঁকি চিনলেই তো পেট ভরবে না, দুর্যোগের ধাক্কা সামলাতে আমাদের কাছে কী কী শক্তি বা অস্ত্র আছে, তা কীভাবে বুঝব?",
            en: "Well, Gopal! We've found where the dangers and risks are in our area. But knowing the risks isn't enough when trouble comes. How do we work out what strengths or tools we have to cope with a disaster?",
          },
        },
        {
          file: "panel-02.webp",
          size: [861, 870],
          speaker: "minister",
          text: {
            bn: "মহারাজ! আপনি মিছেই চিন্তা করছেন! আমাদের কাছে রাজকীয় খাজানার এই প্রকাণ্ড সোনার মোহর আছে! দুর্যোগ এলেই মোহর ছড়িয়ে দেব, ব্যাস! সব বিপদ হাওয়ায় মিলিয়ে যাবে!",
            en: "Your Majesty! You worry for nothing! We have these huge gold coins from the royal treasury! When disaster comes, I'll scatter the coins, and that's that! Every danger will vanish into thin air!",
          },
        },
        {
          file: "panel-03.webp",
          size: [1201, 870],
          speaker: "gopal",
          text: {
            bn: "বাহ্ মন্ত্রী মশাই! বন্যার হাঁটু সমান জলের ভেতর আপনার ওই সোনার মোহর কি সাঁতার কেটে প্রজা উদ্ধার করবে? নাকি ঝোড়ো বাতাসে ভেসে যাওয়া টিনের চালা আটকে রাখবে? মহারাজ, দুর্যোগের সময় আসল শক্তি হলো আমাদের ‘স্থানীয় সম্পদ ও সক্ষমতা’ (Local Resources and Capabilities)!",
            en: "Well, Minister! In knee-deep flood water, will your gold coins swim out and rescue people? Or hold down tin roofs blowing away in the storm? Your Majesty, in a disaster our real strength is our 'local resources and capabilities'!",
          },
        },
        {
          file: "panel-04.webp",
          size: [2082, 839],
          speaker: "king",
          text: {
            bn: "সম্পদ ও সক্ষমতা? সেটা আবার কী রে গোপাল? আমাদের রাজপ্রাসাদের বাইরে সাধারণ গাঁয়ে কী সম্পদ থাকতে পারে?",
            en: "Resources and capabilities? What's that, Gopal? What resources could an ordinary village outside our palace have?",
          },
        },
      ],
    },
    {
      title: { bn: "তিন রকম সম্পদ", en: "Three kinds of resources" },
      panels: [
        {
          file: "panel-05.webp",
          size: [2076, 895],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, এলাকার সম্পদ প্রধানত ৩ প্রকারের হয়, যা দুর্যোগের সময় জীবন বাঁচায়:",
            en: "Your Majesty, an area's resources are mainly of 3 kinds, and they save lives in a disaster:",
          },
        },
        {
          file: "panel-06.webp",
          size: [2076, 695],
          speaker: "gopal",
          text: {
            bn: "ভৌত সম্পদ (Physical Resources): এলাকার মজবুত পাকা সাইক্লোন শেল্টার, উঁচু জমি, পাকা স্কুলের ছাদ, শক্তপোক্ত কাঠের নৌকা, স্পিডবোট এবং লাইফ জ্যাকেট।",
            en: "Physical resources: the area's strong cyclone shelters, high ground, the roofs of solid schools, sturdy wooden boats, speedboats and life jackets.",
          },
        },
        {
          file: "panel-07.webp",
          size: [2076, 623],
          speaker: "gopal",
          text: {
            bn: "মানবিক সক্ষমতা ও দক্ষতা (Human Capabilities): এলাকার মানুষদের বিশেষ কিছু লাইফ-সেভিং দক্ষতা; যেমন—কারো ভালো সাঁতার জানা, উদ্ধারকাজে পারদর্শী হওয়া, আবার কারো প্রাথমিক চিকিৎসা (First Aid) বা সিপিআর দেওয়ার জ্ঞান থাকা।",
            en: "Human capabilities: special life-saving skills of the people in the area; for example, someone who swims well, someone skilled at rescue, someone who knows first aid or how to give CPR.",
          },
        },
        {
          file: "panel-08.webp",
          size: [2076, 727],
          speaker: "gopal",
          text: {
            bn: "সামাজিক সংগঠন ও স্বেচ্ছাসেবক দল (Social Volunteers): এলাকার তরুণদের নিয়ে গঠিত সিপিপি (CPP) বা রোভার স্কাউট, রেড ক্রিসেন্ট এবং স্বেচ্ছাসেবক দল, যারা দুর্যোগের বার্তা ছড়ায় ও উদ্ধার কাজে ঝাঁপিয়ে পড়ে।",
            en: "Social organisations and volunteers: groups of local young people such as the CPP, Rover Scouts, the Red Crescent and other volunteer teams, who spread disaster warnings and jump into rescue work.",
          },
        },
      ],
    },
    {
      title: { bn: "সবচেয়ে ঝুঁকিতে কারা", en: "Who is most at risk" },
      panels: [
        {
          file: "panel-09.webp",
          size: [2078, 1021],
          speaker: "king",
          text: {
            bn: "বাহ্ গোপাল! তুমি তো দেখছি গ্রামের কার কাছে নৌকা আছে, কে ভালো সাঁতার জানে, আর কার ফার্স্ট এইড জানা আছে—সব তথ্য টুকে রেখেছ! কিন্তু খাতার শেষ পাতায় আবার লাল কালি দিয়ে কিছু পরিবারের নাম আলাদা করে লিখেছ কেন?",
            en: "Well done, Gopal! I see you've noted down who in the village has a boat, who swims well and who knows first aid! But why have you written some families' names separately in red ink on the last page?",
          },
        },
        {
          file: "panel-10.webp",
          size: [985, 1036],
          speaker: "minister",
          text: {
            bn: "ওহ! এরা তো গ্রামের সবচেয়ে গরীব আর দুর্বল পরিবার! এদের কাছে তো কোনো সাঁতারের নৌকা বা টাকা-পয়সাই নেই! এরা আমাদের কী সাহায্য করবে?",
            en: "Oh! These are the poorest and weakest families in the village! They have no boats and no money! How will they help us?",
          },
        },
        {
          file: "panel-11.webp",
          size: [1075, 1038],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, এরা সাহায্য করবে না, দুর্যোগের সময় আমাদের প্রথম দায়িত্ব হলো এদের আগে সুরক্ষা দেওয়া! কারণ এরা হলো ‘সর্বাধিক ঝুঁকিপূর্ণ জনগোষ্ঠী’ (Most Vulnerable Group)।",
            en: "Minister, they won't be helping. In a disaster our first duty is to protect them before anyone else! Because they are the 'most vulnerable group'.",
          },
        },
        {
          file: "panel-12.webp",
          size: [2076, 871],
          speaker: "king",
          text: {
            bn: "সর্বাধিক ঝুঁকিপূর্ণ? কাদের বলছ গোপাল?",
            en: "Most vulnerable? Who do you mean, Gopal?",
          },
        },
        {
          file: "panel-13.webp",
          size: [2076, 1331],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, প্রতিটি গাঁয়েই ৩ ধরণের মানুষের দুর্যোগ সামলানোর ক্ষমতা অন্যদের চেয়ে অনেক কম থাকে: ১. শারীরিক দুর্বল ও প্রতিবন্ধী ব্যক্তি: যারা নিজে থেকে দ্রুত হেঁটে বা দৌড়ে আশ্রয়কেন্দ্রে যেতে পারেন না। ২. প্রবীণ বা বৃদ্ধ মানুষ ও গর্ভবতী নারী: যাদের বিশেষ যাতায়াত ব্যবস্থা ও শারীরিক যত্নের প্রয়োজন হয়। ৩. শিশু ও দুধের বাচ্চা: যারা বিপদের কথা নিজে থেকে বুঝতে বা সিদ্ধান্ত নিতে পারে না।",
            en: "Your Majesty, in every village 3 kinds of people are much less able to cope with a disaster than others: 1. People who are frail or have disabilities, who can't walk or run to a shelter quickly on their own. 2. Older people and pregnant women, who need special transport and care. 3. Children and babies, who can't understand danger or decide what to do by themselves.",
          },
        },
        {
          file: "panel-14.webp",
          size: [2072, 522],
          speaker: "king",
          text: {
            bn: "একদম ঠিক বলেছ গোপাল! দুর্যোগের আগাম সংকেত পেলে আমাদের প্রথম কাজই হবে এই বেশি ঝুঁকিতে থাকা পরিবারগুলোকে বিশেষ সহায়তায় উদ্ধার করে আগে নিরাপদ সাইক্লোন শেল্টারে পৌঁছে দেওয়া!",
            en: "Quite right, Gopal! When we get an early warning, our first job will be to help these most at-risk families with special support and get them to a safe cyclone shelter first!",
          },
        },
        {
          file: "panel-15.webp",
          size: [2072, 565],
          speaker: "gopal",
          text: {
            bn: "সাবাশ মহারাজ! এটিকে বলে ‘সক্ষমতার নিরূপণ ও সঠিক সময় বিশেষ সহায়তা’। বিপদের আগেই যদি আমরা জানি আমাদের কী কী সম্পদ আছে আর কাদের আগে বাঁচানো দরকার, তবে কোনো প্রাণই আর অকালে ঝরে পড়বে না!",
            en: "Bravo, Your Majesty! This is called 'assessing capabilities and giving special help at the right time'. If we know before trouble comes what resources we have and who must be saved first, no life will be lost before its time!",
          },
        },
        {
          file: "panel-16.webp",
          size: [2072, 502],
          speaker: "gopal",
          text: {
            bn: "কী বন্ধুরা? তোমার নিজের পাড়া বা গ্রামে কার কাছে একটা মজবুত নৌকা আছে, কে ভালো সাঁতার কাটতে পারে আর কোন দাদু-দিদিমার বিশেষ সাহায্য লাগবে—তা তোমার জানা আছে তো?",
            en: "So, friends? Do you know who in your own neighbourhood or village has a strong boat, who swims well, and which grandparents will need special help?",
          },
        },
      ],
    },
  ],
};
