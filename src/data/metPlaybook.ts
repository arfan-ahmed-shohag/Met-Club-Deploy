// MET Playbook: the ten "MET Box" classroom game guides (Bangla PDFs by
// MET Club, child-centred anticipatory action). Shown in the navbar's
// "MET Playbook" menu and the Home page slider (`id="met-playbook"`).
//
// Files live in public/playbook/: the PDF, and a square cover in covers/ (the
// top of the PDF's first page, as WebP). To add a guide, add both files and an
// entry here.

export type PlaybookGuide = {
  number: number;
  /** PDF file name in public/playbook/. */
  file: string;
  pages: number;
  /** The cover's background colour, used as the card's accent. */
  color: string;
  title: { bn: string; en: string };
  tagline: { bn: string; en: string };
  hazard: { bn: string; en: string };
};

export const metPlaybook: PlaybookGuide[] = [
  {
    number: 1,
    file: "met-game-01-rong-tori.pdf",
    pages: 8,
    color: "#e6a400",
    title: { bn: "রঙ তরী", en: "Colour Steps" },
    tagline: {
      bn: "ধাপে ধাপে নিশানা, ধাপে ধাপে প্রস্তুতি!",
      en: "Aim step by step, get ready step by step!",
    },
    hazard: { bn: "সব দুর্যোগ", en: "All hazards" },
  },
  {
    number: 2,
    file: "met-game-02-go-bag-mission.pdf",
    pages: 8,
    color: "#1a7fc5",
    title: { bn: "গো-ব্যাগ মিশন", en: "Go-Bag Mission" },
    tagline: {
      bn: "অল্প সময়ে, দ্রুত প্রস্তুতি",
      en: "Get ready fast when time is short",
    },
    hazard: { bn: "সব দুর্যোগ", en: "All hazards" },
  },
  {
    number: 3,
    file: "met-game-03-memory-game.pdf",
    pages: 11,
    color: "#794fb5",
    title: { bn: "মেমোরি গেম", en: "Memory Game" },
    tagline: {
      bn: "ছবি দেখো, মনে রাখো!",
      en: "Look at the pictures, remember them!",
    },
    hazard: { bn: "নানা দুর্যোগ", en: "Many hazards" },
  },
  {
    number: 4,
    file: "met-game-04-nirapod-ashroy.pdf",
    pages: 8,
    color: "#19876e",
    title: { bn: "নিরাপদ আশ্রয়", en: "Safe Shelter" },
    tagline: {
      bn: "বৌছির নিয়মে বাধা পেরিয়ে আশ্রয়ে চলো!",
      en: "Cross the obstacles to the shelter, bouchi style!",
    },
    hazard: { bn: "বন্যা ও অন্যান্য দুর্যোগ", en: "Floods and more" },
  },
  {
    number: 5,
    file: "met-game-05-super-ludu.pdf",
    pages: 8,
    color: "#c33379",
    title: { bn: "সুপার লুডু", en: "Super Ludo" },
    tagline: {
      bn: "ভালো কাজে মই, ভুল কাজে সাপ!",
      en: "Ladders for good choices, snakes for mistakes!",
    },
    hazard: { bn: "সব দুর্যোগ", en: "All hazards" },
  },
  {
    number: 6,
    file: "met-game-06-cyclone-ghurnipak.pdf",
    pages: 8,
    color: "#315aac",
    title: { bn: "ঘূর্ণিঝড়ের ঘূর্ণিপাক", en: "Cyclone Spin" },
    tagline: {
      bn: "সংকেত শুনলেই ঝটপট অ্যাকশন!",
      en: "Hear the signal, act fast!",
    },
    hazard: { bn: "ঘূর্ণিঝড়", en: "Cyclone" },
  },
  {
    number: 7,
    file: "met-game-07-bonna-bondhu.pdf",
    pages: 8,
    color: "#108fa2",
    title: { bn: "বন্যা বন্ধু", en: "Flood Friend" },
    tagline: {
      bn: "না দেখে কাঠি ফেলো, শেখো বন্যার করণীয়!",
      en: "Drop the stick without looking, learn what to do in a flood!",
    },
    hazard: { bn: "বন্যা", en: "Flood" },
  },
  {
    number: 8,
    file: "met-game-08-bhumikompo-bhoymukto.pdf",
    pages: 10,
    color: "#995b22",
    title: { bn: "ভূমিকম্প ভয়মুক্ত", en: "Earthquake, No Fear" },
    tagline: { bn: "ড্রপ! কভার! হোল্ড অন!", en: "Drop! Cover! Hold on!" },
    hazard: { bn: "ভূমিকম্প", en: "Earthquake" },
  },
  {
    number: 9,
    file: "met-game-09-bojropate-bancho.pdf",
    pages: 8,
    color: "#5b49b5",
    title: { bn: "বজ্রপাতে বাঁচো", en: "Lightning Safe" },
    tagline: {
      bn: "সবুজে নিরাপদ, লালে বিপদ, লাফ দাও ঠিক দিকে!",
      en: "Green is safe, red is danger: jump the right way!",
    },
    hazard: { bn: "বজ্রপাত", en: "Lightning" },
  },
  {
    number: 10,
    file: "met-game-10-dabdaher-dawai.pdf",
    pages: 8,
    color: "#dc470f",
    title: { bn: "দাবদাহের দাওয়াই", en: "Heatwave Remedy" },
    tagline: {
      bn: "বল ছোঁড়ো, শেখো গরমে সুস্থ থাকার উপায়!",
      en: "Throw the ball, learn how to stay well in the heat!",
    },
    hazard: { bn: "তাপপ্রবাহ", en: "Heatwave" },
  },
];

export const playbookPdfUrl = (guide: PlaybookGuide) =>
  `/playbook/${guide.file}`;

export const playbookCoverUrl = (guide: PlaybookGuide) =>
  `/playbook/covers/met-game-${String(guide.number).padStart(2, "0")}.webp`;
