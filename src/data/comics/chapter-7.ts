import { CloudLightning, Ear, House } from "lucide-react";
import type { ComicChapter } from "./types";

// Chapter 7, "গোপালের সুরক্ষাকবচ" (pages 32-36): lightning, the lightning safety position, and what to do and not do in a thunderstorm.
export const chapterSeven: ComicChapter = {
  id: 7,
  title: { bn: "গোপালের সুরক্ষাকবচ", en: "Gopal's Shield" },
  summary: {
    bn: "মেঘ ডাকছে, আর রাজা মাঠে গলফ খেলছেন, মন্ত্রী এনেছেন মস্ত লোহার ছাতা! গোপালের সাথে জেনে নাও বজ্রপাতের সময় কোথায় যাওয়া উচিত, খোলা মাঠে আটকা পড়লে কীভাবে বসতে হয়, আর কোন কাজগুলো একদম করা যাবে না।",
    en: "Thunder is rumbling, the King is playing golf in the field, and the Minister has brought a huge iron umbrella! Find out with Gopal where to go when lightning strikes, how to sit if you're caught in the open, and what never to do.",
  },
  takeaways: [
    {
      icon: CloudLightning,
      tone: "bg-amber-100 text-amber-700",
      title: { bn: "গাছ আর ধাতু থেকে দূরে", en: "Away from trees and metal" },
      text: {
        bn: "মেঘ ডাকলে যেকোনো মুহূর্তে বাজ পড়তে পারে। তখন উঁচু গাছ, বিদ্যুতের খুঁটি বা ধাতব টাওয়ারের নিচে দাঁড়াবে না, আর ছাতা, দা বা কোদালের মতো ধাতব জিনিস হাতে রাখবে না।",
        en: "When thunder rumbles, lightning can strike at any moment. Don't stand under tall trees, power poles or metal towers, and don't hold metal things like umbrellas, knives or spades.",
      },
    },
    {
      icon: Ear,
      tone: "bg-sky-100 text-sky-700",
      title: { bn: "বজ্রপাত পজিশন", en: "Lightning safety position" },
      text: {
        bn: "খোলা মাঠে আটকা পড়লে মাটিতে শুয়ো না। হাঁটু মুড়ে যতটা পারো নিচু হয়ে বসো, দুই পায়ের গোড়ালি জোড়া রাখো, আর হাত দিয়ে দুই কান চেপে মাথা হাঁটুতে গুঁজে রাখো।",
        en: "If you're caught in the open, don't lie down. Crouch as low as you can, keep your heels together, cover both ears with your hands and tuck your head to your knees.",
      },
    },
    {
      icon: House,
      tone: "bg-emerald-100 text-emerald-700",
      title: { bn: "পাকা ঘরে আশ্রয়", en: "Shelter in a solid building" },
      text: {
        bn: "দ্রুত পাকা দালানে যাও, নৌকায় থাকলে তীরে ওঠো। ঘরে তারযুক্ত ফোন বা চার্জে থাকা জিনিস ছুঁয়ো না। বাজে আহত কাউকে ছোঁয়া নিরাপদ, তাকে দ্রুত হাসপাতালে নাও।",
        en: "Get into a solid building quickly, and come ashore if you're in a boat. Indoors, don't touch wired phones or things on charge. It is safe to touch someone hit by lightning; take them to hospital fast.",
      },
    },
  ],
  scenes: [
    {
      title: { bn: "মেঘের গর্জন", en: "Thunder in the sky" },
      panels: [
        {
          file: "panel-01.webp",
          size: [2062, 899],
          speaker: "king",
          text: {
            bn: "উফ গোপাল! আজ মেঘের ডাকটা একটু বেশিই ভারী মনে হচ্ছে না? বিদ্যুৎ চমকালে আকাশটা কেমন ঝকমক করে ওঠে! আমার তো দেখে বেশ আনন্দই লাগছে!",
            en: "Ah, Gopal! Doesn't the thunder sound extra heavy today? How the sky sparkles when the lightning flashes! I quite enjoy watching it!",
          },
        },
        {
          file: "panel-02.webp",
          size: [2062, 834],
          speaker: "minister",
          text: {
            bn: "মহারাজ! আকাশের এই বিজলি হলো আপনার শক্তির প্রতীক! আর দেখুন, আপনার নিরাপত্তার জন্য আমি মস্ত এক লোহার তৈরি ধাতব ছাতা বানিয়ে এনেছি। বিজলি এসে ছাতায় লাগলে ছাতা দিয়েই নিচে নেমে যাবে!",
            en: "Your Majesty! The lightning in the sky is a symbol of your power! And look, for your safety I've had a huge umbrella made of iron. If lightning hits the umbrella, it will just run down through it!",
          },
        },
        {
          file: "panel-03.webp",
          size: [2062, 865],
          speaker: "gopal",
          text: {
            bn: "মন্ত্রী মশাই! বেঁচে থাকতে চাইলে ঐ লোহার ছাতা এখনই দূরে ছুড়ে ফেলে দিন! আর মহারাজ, হাতের ধাতুর রাজদণ্ডটা মাটিতে ফেলে দিন! আকাশে মেঘের কড়কড়ানির অর্থ হলো যেকোনো মুহূর্তে মস্ত বড় ‘বজ্রপাত’ বা বিদ্যুৎ আমাদের ওপর আছড়ে পড়তে পারে!",
            en: "Minister! If you want to live, throw that iron umbrella far away right now! And Your Majesty, drop the metal club in your hand! Thunder in the clouds means a huge bolt of lightning could crash down on us at any moment!",
          },
        },
        {
          file: "panel-04.webp",
          size: [2078, 813],
          speaker: "king",
          text: {
            bn: "ওরে বাপরে মাগো! কান তো একবারে ঝালাপালা হয়ে গেল! গোপাল, এই বিজলির আলো আর বজ্রপাত থেকে বাঁচতে আমরা এই উঁচু আমগাছটার নিচে গিয়ে আশ্রয় নিই চলো!",
            en: "Oh my goodness! That nearly deafened me! Gopal, let's take shelter under this tall mango tree to be safe from the lightning!",
          },
        },
        {
          file: "panel-05.webp",
          size: [2080, 628],
          speaker: "gopal",
          text: {
            bn: "একদম না মহারাজ! বজ্রপাতের সময় উঁচু গাছ বা ধাতব বস্তুর নিচে দাঁড়ানো হলো সবচেয়ে বড় ভুল কাজ!",
            en: "Absolutely not, Your Majesty! Standing under a tall tree or something metal is the worst thing to do in a lightning storm!",
          },
        },
        {
          file: "panel-06.webp",
          size: [2078, 688],
          speaker: "king",
          text: {
            bn: "ওরে বাপরে! তবে কোথায় যাব? বজ্রপাতের সময় নিরাপদ থাকার আসল নিয়মগুলো কী?",
            en: "Oh dear! Then where do we go? What are the real rules for staying safe from lightning?",
          },
        },
      ],
    },
    {
      title: { bn: "বজ্রপাত পজিশন", en: "The lightning safety position" },
      panels: [
        {
          file: "panel-07.webp",
          size: [2078, 781],
          speaker: "king",
          text: {
            bn: "উফ! ভেতরে এসে বাঁচা গেল! কিন্তু গোপাল, খোলা মাঠে যদি কেউ আটকা পড়ে, আর আশেপাশে কোনো পাকা ঘর না থাকে—তবে তখন তার কী করণীয়?",
            en: "Phew! What a relief to be inside! But Gopal, if someone is stuck in an open field with no solid building nearby, what should they do?",
          },
        },
        {
          file: "panel-08.webp",
          size: [2082, 1073],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, তখন একটাই সুরক্ষাকবচ—‘বজ্রপাত পজিশন’ (Lightning Safety Position)!",
            en: "Your Majesty, then there's only one shield: the 'Lightning Safety Position'!",
          },
        },
        {
          file: "panel-09.webp",
          size: [2095, 942],
          speaker: "gopal",
          text: {
            bn: "হাঁটু গেড়ে গুটিশুটি বসা: মাটিতে শুয়ে না পড়ে হাঁটু মুড়ে যতটা সম্ভব নিচু হয়ে বসে পড়তে হবে। পায়ের গোড়ালি স্পর্শ করানো: দুই পায়ের গোড়ালি একসাথে লাগিয়ে রাখতে হবে, যাতে বিদ্যুৎ এক পা দিয়ে ঢুকে অন্য পা দিয়ে বেরিয়ে যেতে পারে এবং শরীরের মূল অঙ্গ স্পর্শ না করে।",
            en: "Crouch down low: don't lie on the ground; bend your knees and squat as low as you can. Heels together: keep both heels touching, so electricity can go in through one foot and out through the other without passing through the body's main organs.",
          },
        },
        {
          file: "panel-10.webp",
          size: [2082, 921],
          speaker: "gopal",
          text: {
            bn: "কান চেপে ধরা: হাত দিয়ে দু’কান শক্ত করে চেপে ধরে মাথা হাঁটুতে গুঁজে রাখতে হবে, যাতে শব্দের প্রচণ্ড আঘাতে কানের পর্দা ফেটে না যায়।",
            en: "Cover your ears: press both ears hard with your hands and tuck your head into your knees, so the huge blast of sound doesn't burst your eardrums.",
          },
        },
      ],
    },
    {
      title: { bn: "করণীয় আর বর্জনীয়", en: "Do's and don'ts" },
      panels: [
        {
          file: "panel-11.webp",
          size: [2076, 1011],
          speaker: "king",
          text: {
            bn: "বাহ্ গোপাল! চমৎকার কৌশল! এবার বলো, বজ্রপাতের সময় আমরা আর কী কী করব, আর কোনগুলো একদম করব না?",
            en: "Well done, Gopal! A wonderful trick! Now tell me, what else should we do in a lightning storm, and what should we never do?",
          },
        },
        {
          file: "panel-12.webp",
          size: [2072, 728],
          speaker: "gopal",
          text: {
            bn: "মহারাজ, খুব সহজে মনে রাখার জন্য এগুলোকে করণীয় ও বর্জনীয় হিসেবে চিনে রাখা দরকার",
            en: "Your Majesty, to remember them easily, it's best to know them as do's and don'ts.",
          },
        },
        {
          file: "panel-13.webp",
          size: [2076, 601],
          speaker: "gopal",
          text: {
            bn: "১. পাকা দালান বা কংক্রিটের ছাদের নিচে দ্রুত আশ্রয় নেওয়া। ২. নৌকায় বা জলে থাকলে দ্রুত তীরে উঠে আসা। ৩. বজ্রপাতে কেউ আহত হলে তাকে দ্রুত হাসপাতালে নেওয়া (কারণ বজ্রাহত ব্যক্তির শরীরে কোনো বিদ্যুৎ জমে থাকে না, তাকে ছোঁয়া একদম নিরাপদ)।",
            en: "1. Quickly take shelter in a solid building or under a concrete roof. 2. If you're in a boat or in the water, get to the bank quickly. 3. If someone is hurt by lightning, take them to hospital quickly (a person struck by lightning holds no electricity, so it's completely safe to touch them).",
          },
        },
        {
          file: "panel-14.webp",
          size: [2076, 582],
          speaker: "gopal",
          text: {
            bn: "বর্জনীয় কাজ: ১. উঁচু গাছপালা, বিদ্যুতের খুঁটি বা ধাতব টাওয়ারের নিচে দাঁড়ানো চলবে না। ২. হাতে বা মাথায় কোনো ধাতব জিনিস (যেমন: লোহার ছাতা, রাজদণ্ড, দা, কোদাল) রাখা যাবে না। ৩. ঘরে থাকার সময় তারযুক্ত টেলিফোন, চার্জে থাকা ইলেকট্রনিক্স জিনিস ছোঁয়া এবং জানলা বা ধাতব গ্রিলের কাছে দাঁড়ানো যাবে না।",
            en: "Don'ts: 1. Don't stand under tall trees, power poles or metal towers. 2. Don't hold anything metal in your hand or on your head (such as an iron umbrella, a club, a knife or a spade). 3. Indoors, don't touch wired telephones or electronics on charge, and don't stand near windows or metal grilles.",
          },
        },
        {
          file: "panel-15.webp",
          size: [2076, 1013],
          speaker: "minister",
          text: {
            bn: "উফ! তার মানে আমার এই পেঁচানো লোহার ছাতাটা ছিল সাক্ষাৎ যমদূত!",
            en: "Phew! So my fancy iron umbrella was death itself!",
          },
        },
        {
          file: "panel-16.webp",
          size: [2076, 1012],
          speaker: "king",
          text: {
            bn: "একদম ঠিক ধরেছ মন্ত্রী! বিজ্ঞানের সঠিক নিয়ম জানলে প্রকৃতির এই ভয়ঙ্কর আলোকেও জয় করা সম্ভব!",
            en: "Exactly right, Minister! If we know the right rules of science, we can beat even nature's terrible light!",
          },
        },
        {
          file: "panel-17.webp",
          size: [2074, 911],
          speaker: "gopal",
          text: {
            bn: "কী বন্ধুরা? বজ্রপাতের সময় গাছের নিচে দাঁড়ানো কেন বিপজ্জনক আর খোলা মাঠে কী পজিশনে বসতে হয়—তা বুঝতে পারলে তো?",
            en: "So, friends? Do you see now why standing under a tree in a lightning storm is dangerous, and how to sit in an open field?",
          },
        },
      ],
    },
  ],
};
