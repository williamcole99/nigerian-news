import type { Article } from "@/types/article";

// Card entry only: /articles/atiku is rendered by its own full page (video, countdown, sign-up).
// The dynamic [slug] route skips this slug so the two do not collide.
const article: Article = {
  slug: "atiku",
  title: "Still in, and here to win",
  dek: "The headlines said he was quitting. Atiku Abubakar says Nigerians will have their choice on 16 January 2027.",
  excerpt: "The headlines said he was quitting. Atiku Abubakar says Nigerians will have their choice.",
  category: "Reportage",
  author: { name: "Atiku 2027", initials: "A27" },
  readTime: "1 min read",
  hero: {
    src: "/poster.jpg",
    alt: "Atiku Abubakar answering the rumours that he is stepping down.",
    width: 720,
    height: 1280,
  },
  body: [
    {
      type: "p",
      text: "For weeks, stories claimed the ADC candidate was about to step aside. On 22 November he answered them himself.",
    },
    {
      type: "quote",
      text: "“I do not need anyone to step down for me, and I am stepping down for no one.”",
      cite: "Atiku Abubakar, 22 November 2026",
    },
    {
      type: "p",
      text: "His ask to supporters is simple: keep your PVC ready and organise from ward to ward. The fastest way to stay in the loop is the campaign's WhatsApp community.",
    },
    { type: "end", text: "Election day, 16 January 2027. Is your PVC ready?" },
  ],
};

export default article;
