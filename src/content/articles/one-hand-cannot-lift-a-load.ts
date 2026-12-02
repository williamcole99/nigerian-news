import type { Article } from "@/types/article";

const article: Article = {
  slug: "one-hand-cannot-lift-a-load",
  title: "One hand cannot lift a load: the proverb every Nigerian language knows",
  dek: "Yoruba, Igbo and Hausa grandmothers have been teaching the same lesson for generations, in different words.",
  excerpt: "Three languages, three proverbs, one lesson: nobody carries the load alone.",
  category: "Unity",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "Nigeria has more than five hundred languages. Yet if you sit with elders from almost any part of the country and ask them about working together, you will hear versions of the same idea.",
    },
    {
      type: "p",
      text: "Proverbs are how many Nigerian cultures pass wisdom from one generation to the next. They are short, memorable and often funny. And when it comes to unity, they agree with each other to a remarkable degree.",
    },

    { type: "h2", text: "In Yoruba" },
    { type: "quote", text: "Àjèjé ọwọ́ kan kò gbé ẹrù dórí.", cite: "One hand alone cannot lift a load onto the head." },
    {
      type: "p",
      text: "Anyone who has watched market women help each other lift a heavy basin onto the head understands this one immediately. It takes a second pair of hands to get the load up. Once it is up, the carrier can walk for miles.",
    },

    { type: "h2", text: "In Hausa" },
    { type: "quote", text: "Hannu ɗaya ba ya ɗaukar jinka.", cite: "One hand cannot lift a thatched roof." },
    {
      type: "p",
      text: "A thatched roof is built on the ground and then raised onto the walls of a house, and it has always taken a group of neighbours to do it. The proverb turns an everyday building job into a lesson about life: some things simply cannot be done alone.",
    },

    { type: "h2", text: "In Igbo" },
    { type: "quote", text: "Igwe bụ ike.", cite: "There is strength in numbers." },
    {
      type: "p",
      text: "So popular is this saying that Igwebuike is also used as a name. Another well-loved Igbo phrase carries the same spirit: Onye aghala nwanne ya, which means “let no one leave their brother or sister behind.”",
    },

    { type: "h2", text: "The same lesson, everywhere" },
    {
      type: "p",
      text: "These proverbs grew up separately, in different languages and landscapes. Nobody coordinated them. They agree because the people who made them faced the same truth: a load is lighter when it is shared, a roof goes up faster with neighbours, and a community is stronger than any one of its members.",
    },
    {
      type: "p",
      text: "Many of Nigeria's other languages have their own sayings on the same theme. Ask an elder in yours.",
    },
    { type: "end", text: "Our grandparents already agreed with each other. We only need to listen." },
  ],
};

export default article;
