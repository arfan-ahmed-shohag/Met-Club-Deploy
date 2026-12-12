import { MapPin, Phone, Users } from "lucide-react";
import type { ComicChapter } from "./types";

// Chapter 10, "গোপালের ফ্যামিলি মিশন" (pages 46-49): making a family emergency plan and why everyone in the family must know it.
export const chapterTen: ComicChapter = {
  id: 10,
  title: { bn: "গোপালের ফ্যামিলি মিশন", en: "Gopal's Family Mission" },
  summary: {
    bn: "প্রকাণ্ড ঝড় আসছে, আর রাজা ভাবছেন রাজপরিবারের কে কোথায় যাবে! গোপালের সাথে জেনে নাও পরিবারের জরুরি পরিকল্পনা কীভাবে বানাতে হয়: দেখা করার জায়গা, যোগাযোগের উপায় আর কার কী দায়িত্ব—আর কেন পরিবারের সবাইকে তা জানাতে হয়।",
    en: "A huge storm is coming, and the King wonders where everyone in the royal family will go! Find out with Gopal how to make a family emergency plan (a meeting spot, a way to stay in touch, and who does what) and why the whole family must know it.",
  },
  takeaways: [
    {
      icon: MapPin,
      tone: "bg-red-100 text-red-700",
      title: { bn: "দেখা করার জায়গা", en: "A meeting spot" },
      text: {
        bn: "দুর্যোগে আলাদা হয়ে গেলে সবাই কোথায় জড়ো হবে, তা আগে থেকে ঠিক করো, যেমন উঁচু কোনো গাছতলা বা পাকা স্কুলের ছাদ।",
        en: "Decide in advance where everyone will gather if you get separated in a disaster, such as a big tree on high ground or the roof of a solid school.",
      },
    },
    {
      icon: Phone,
      tone: "bg-sky-100 text-sky-700",
      title: { bn: "যোগাযোগের উপায়", en: "A way to stay in touch" },
      text: {
        bn: "এলাকার বাইরে থাকা একজন আত্মীয়ের ফোন নম্বর সবাই মুখস্থ রাখো। নেটওয়ার্ক না থাকলে বা ফোন বন্ধ হলেও সবাই তাঁকে জানাতে পারবে কে কোথায় আছে।",
        en: "Everyone should know by heart the phone number of a relative who lives outside the area. Even if the network or a phone goes down, everyone can tell them where they are.",
      },
    },
    {
      icon: Users,
      tone: "bg-emerald-100 text-emerald-700",
      title: { bn: "সবার দায়িত্ব ভাগ", en: "A job for everyone" },
      text: {
        bn: "কে ছোটদের দেখবে, কে বয়স্কদের সাহায্য করবে, কে গো-ব্যাগ নেবে আর কে গ্যাস ও বিদ্যুতের সুইচ বন্ধ করবে—আগে ভাগ করে নাও, আর পরিকল্পনাটা পরিবারের সবাইকে জানাও।",
        en: "Decide beforehand who looks after the little ones, who helps older people, who takes the go-bag and who turns off the gas and electricity, and make sure the whole family knows the plan.",
      },
    },
  ],
  scenes: [
    {
      title: { bn: "ঝড় এলে কে কোথায়?", en: "Where will everyone go?" },
      panels: [
        {
          file: "panel-01.webp",
          size: [2064, 1022],
          speaker: "king",
          text: {
            bn: "ওরে বাপরে গোপাল! প্রকাণ্ড ঝড় এলো বলে! এখন আমি কোথায় যাব, মহারানী কোথায় যাবে, আর রাজপুত্রই বা কোথায় লুকাবে? ভয়াবহ দুর্যোগের সময় আমরা সবাই আলাদা হয়ে গেলে তো মহা বিপদ!",
            en: "Oh my, Gopal! A huge storm is about to hit! Where will I go, where will the Queen go, and where will the Prince hide? If we all get separated in a terrible disaster, we'll be in great danger!",
          },
        },
        {
          file: "panel-02.webp",
          size: [711, 870],
          speaker: "minister",
          text: {
            bn: "মহারাজ! আমি গণনায় দেখেছি, দুর্যোগের সময় যে যার মতো দৌড় দেওয়াই নাকি মহাজাগতিক নিয়ম!",
            en: "Your Majesty! I've worked it out: in a disaster, the law of the heavens is that everyone runs off on their own!",
          },
        },
        {
          file: "panel-03.webp",
          size: [1337, 868],
          speaker: "gopal",
          text: {
            bn: "বাহ্ মন্ত্রী মশাই! যে যার মতো দৌড় দিলে মাঝপথে কেউ বিপদে পড়লে তাকে উদ্ধার করবে কে? মহারাজ, হঠাৎ কোনো বন্যা, ভূমিকম্প বা ঘূর্ণিঝড় এলে পরিবার যাতে ছত্রভঙ্গ না হয়ে সুরক্ষিত থাকে, তার জন্য দরকার একটি ‘পরিবারের জরুরি পরিকল্পনা’ (Family Emergency Plan)।",
            en: "Well, Minister! If everyone runs off on their own, who will rescue someone who gets into trouble on the way? Your Majesty, so that a family stays together and safe when a sudden flood, earthquake or cyclone comes, you need a 'family emergency plan'.",
          },
        },
        {
          file: "panel-04.webp",
          size: [2062, 791],
          speaker: "king",
          text: {
            bn: "পরিবারের জরুরি পরিকল্পনা? তা এই কাগজের খণ্ড দিয়ে পরিবারকে কীভাবে সুরক্ষিত রাখা যাবে রে গোপাল?",
            en: "A family emergency plan? And how will this scrap of paper keep a family safe, Gopal?",
          },
        },
      ],
    },
    {
      title: { bn: "তিনটি মূল সিদ্ধান্ত", en: "Three key decisions" },
      panels: [
        {
          file: "panel-05.webp",
          size: [2080, 724],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, একটি আদর্শ ফ্যামিলি ইমার্জেন্সি প্ল্যানে মূলত ৩টি মূল সিদ্ধান্ত আগে থেকেই ঠিক করে রাখা হয়:",
            en: "Your Majesty, a good family emergency plan settles 3 key decisions in advance:",
          },
        },
        {
          file: "panel-06.webp",
          size: [2080, 786],
          speaker: "gopal",
          text: {
            bn: "১. সুনির্দিষ্ট দেখা করার জায়গা (Meeting Spot): দুর্যোগের সময় পরিবারের সদস্যরা বিচ্ছিন্ন হয়ে গেলে কোথায় গিয়ে জমা হবে—তা আগে থেকে ঠিক করা। (যেমন: রাজবাড়ির পেছনের উঁচু বটতলা বা গ্রামের পাকা প্রাইমারি স্কুলের ছাদ)।",
            en: "1. A fixed meeting spot: decide in advance where family members will gather if they get separated in a disaster (for example, the big banyan tree on high ground behind the palace, or the roof of the village's solid primary school).",
          },
        },
        {
          file: "panel-07.webp",
          size: [2080, 606],
          speaker: "gopal",
          text: {
            bn: "২. যোগাযোগের সহজ পদ্ধতি (Communication Plan): ফোনের নেটওয়ার্ক না থাকলে বা মোবাইল বন্ধ থাকলে কীভাবে খোঁজ নেওয়া হবে। পাড়ার বাইরে থাকা কোনো পরিচিত আত্মীয়ের নম্বর (Emergency Contact) সবার মুখস্থ রাখা, যাতে সবাই তাঁর কাছে কল করে নিজের অবস্থান জানাতে পারে।",
            en: "2. A simple way to stay in touch: how you'll check on each other if there's no phone network or a phone is off. Everyone should know by heart the number of a relative who lives outside the neighbourhood (an emergency contact), so everyone can call them and say where they are.",
          },
        },
        {
          file: "panel-08.webp",
          size: [2080, 787],
          speaker: "gopal",
          text: {
            bn: "৩. প্রত্যেক সদস্যের নির্দিষ্ট ভূমিকা (Roles & Responsibilities): বিপদের মুখে কে কী করবে তা আগে থেকে ভাগ করে নেওয়া। যেমন—একজন ছোট বাচ্চাদের সামলাবে, একজন প্রবীণদের সাহায্য করবে, একজন জরুরি গো-ব্যাগ নেবে এবং অন্যজন বাড়ি থেকে বের হওয়ার সময় গ্যাস ও বিদ্যুতের মূল সুইচ বন্ধ করবে।",
            en: "3. A set role for each member: decide in advance who does what when danger comes. For example, one person looks after the little children, one helps the older people, one takes the emergency go-bag, and another turns off the main gas and electricity switches when leaving the house.",
          },
        },
      ],
    },
    {
      title: { bn: "সবাইকে জানাতে হবে", en: "Everyone must know" },
      panels: [
        {
          file: "panel-09.webp",
          size: [2086, 993],
          speaker: "king",
          text: {
            bn: "গোপাল, তুমি তো চমৎকার একটা নকশা বানিয়েছ! কিন্তু এই কাগজটি তোমার টেবিলে রেখে দিলে কি রাজপরিবার সুরক্ষিত থাকবে?",
            en: "Gopal, you've made a wonderful plan! But will the royal family be safe if this paper just sits on your table?",
          },
        },
        {
          file: "panel-10.webp",
          size: [2084, 647],
          speaker: "minister",
          text: {
            bn: "মহারাজ! গোপালের এই পরিকল্পনা আমার কাছে থাকলেই হবে, রাজ্যের সবাইকে জানানোর কী দরকার?",
            en: "Your Majesty! It's enough if I keep Gopal's plan. Why does the whole kingdom need to know?",
          },
        },
        {
          file: "panel-11.webp",
          size: [2084, 1280],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই, এই ভুল একদম করবেন না! একটি সুন্দর পরিকল্পনা বানিয়ে বাক্সে বন্ধ করে রাখলে দুর্যোগে এক আনাও কাজে আসবে না। পরিবারের সবাইকে এই পরিকল্পনা জানানোর ৩টি প্রকাণ্ড গুরুত্ব রয়েছে:",
            en: "Minister, don't make that mistake! A fine plan locked away in a box won't help one bit in a disaster. There are 3 big reasons to share the plan with the whole family:",
          },
        },
        {
          file: "panel-12.webp",
          size: [1033, 859],
          speaker: "gopal",
          text: {
            bn: "১. আতঙ্ক ও হুড়োহুড়ি দূর হয়: বিপদের সময় কোথায় দৌড়াতে হবে তা জানা থাকলে কেউ ভয় পেয়ে ভুল সিদ্ধান্ত নেবে না।",
            en: "1. No panic or rushing: if everyone knows where to run in danger, no one will make a wrong choice out of fear.",
          },
        },
        {
          file: "panel-13.webp",
          size: [1031, 859],
          speaker: "gopal",
          text: {
            bn: "২. হারিয়ে যাওয়ার ঝুঁকি থাকে না: ছোট শিশু থেকে প্রবীণ সদস্য পর্যন্ত সবাই জানে কোথায় গিয়ে একত্র হতে হবে।",
            en: "2. No risk of getting lost: everyone, from the youngest child to the oldest member, knows where to gather.",
          },
        },
        {
          file: "panel-14.webp",
          size: [2082, 557],
          speaker: "gopal",
          text: {
            bn: "৩. প্রত্যেকে দায়িত্বশীল হয়: কাকে কোন কাজ করতে হবে তা জানা থাকলে জরুরি মুহূর্তে সময় নষ্ট না করে দ্রুত জীবন রক্ষা করা যায়।",
            en: "3. Everyone takes responsibility: when people know their jobs, no time is wasted in an emergency and lives can be saved quickly.",
          },
        },
        {
          file: "panel-15.webp",
          size: [2082, 665],
          speaker: "king",
          text: {
            bn: "সাবাশ গোপাল! আজই আমি রাজপরিবারের সবাইকে নিয়ে বসব এবং কাকে কোন কাজ করতে হবে তা বুঝিয়ে দেব।",
            en: "Bravo, Gopal! Today I'll sit down with the whole royal family and explain who has to do what.",
          },
        },
        {
          file: "panel-16.webp",
          size: [2082, 837],
          speaker: "gopal",
          text: {
            bn: "কী বন্ধুরা? দুর্যোগের হাত থেকে নিজের পরিবারকে সুরক্ষিত রাখতে ‘পরিবারের জরুরি পরিকল্পনা’ বানানোর নিয়ম বুঝতে পারলে তো? তাহলে আর এক মুহূর্তও দেরি নয়! আজই সন্ধ্যায় পরিবারের সব সদস্যকে (বাবা, মা, ভাই-বোন) একসাথে নিয়ে বসে পড়ো।",
            en: "So, friends? Do you see how to make a 'family emergency plan' to keep your family safe from disasters? Then don't wait a moment longer! This evening, sit down together with everyone in your family (father, mother, brothers and sisters).",
          },
        },
      ],
    },
  ],
};
