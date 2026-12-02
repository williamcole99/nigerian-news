import type { Article } from "@/types/article";

const article: Article = {
  slug: "pidgin-the-language-we-share",
  title: "How far? Pidgin, the language almost every Nigerian shares",
  dek: "In a country of more than five hundred languages, one grew up in the markets and buses and became the language of everyone.",
  excerpt: "Born in markets and buses, Pidgin became the one language almost everyone can speak.",
  category: "Unity",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "“How far?” “I dey o.” “No wahala.” If you have spent a day in any Nigerian city, you have heard these phrases. They are Nigerian Pidgin, often called Naija, and they may be the most widely spoken words in the country.",
    },

    { type: "h2", text: "A language with no single owner" },
    {
      type: "p",
      text: "Nigeria has more than five hundred living languages. Hausa, Yoruba and Igbo each have tens of millions of speakers, and hundreds of smaller languages are spoken by communities across the country. That diversity is a treasure, but it also raises a practical question: what do people speak when they meet someone from somewhere else?",
    },
    {
      type: "p",
      text: "Increasingly, the answer is Pidgin. It grew up along the coast and in the trading towns, borrowing from English and from Nigerian languages, and it spread through markets, motor parks, barracks, campuses and the street. Because it belongs to no single ethnic group, it belongs to everyone.",
    },

    { type: "h2", text: "Tens of millions of speakers" },
    {
      type: "p",
      text: "Nobody knows exactly how many people speak Pidgin, because most learn it alongside another language rather than as their first. Estimates range from about 75 million to more than 100 million in Nigeria alone, which would make it one of the most spoken languages in Africa.",
    },
    {
      type: "p",
      text: "In 2017, the BBC launched BBC News Pidgin, a news service in the language based in Lagos. Musicians use it in songs that are sung from Lagos to London. Comedians build whole careers on its rhythm and wit.",
    },

    { type: "h2", text: "The sound of meeting halfway" },
    {
      type: "p",
      text: "Pidgin is sometimes dismissed as broken English. Linguists disagree: it has its own grammar, its own vocabulary and its own way of making a point. But perhaps its greatest feature is social. When two strangers from different corners of Nigeria switch into Pidgin, they are meeting each other halfway, in a language neither of them has to give up anything to speak.",
    },
    { type: "end", text: "We dey together. In Pidgin, that is not a slogan. It is just how people talk." },
  ],
};

export default article;
