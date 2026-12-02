import type { Article } from "@/types/article";

const article: Article = {
  slug: "atlanta-1996",
  title: "Atlanta 1996: the summer football made Nigeria one voice",
  dek: "Two comebacks, two giants beaten, and the first Olympic football gold ever won by an African country. For a few days, the whole nation shouted together.",
  excerpt: "Brazil, Argentina, and the night an entire country celebrated as one.",
  category: "Unity",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "Ask Nigerians of a certain age where they were in early August 1996, and many will tell you exactly. They were crowded around a television, in a living room, a bar or a viewing centre, watching a young team do something no African side had done before.",
    },

    { type: "h2", text: "Down 3-1 against Brazil" },
    {
      type: "p",
      text: "Nigeria's Olympic football team arrived in the United States with talent but few expectations from outside the country. In the semi-final they met Brazil, a squad that included Ronaldo, Bebeto and Roberto Carlos.",
    },
    {
      type: "p",
      text: "With less than fifteen minutes left, Nigeria were losing 3-1. Then they fought back to 3-3, and in extra time Nwankwo Kanu scored a golden goal to win the match 4-3. It remains one of the most famous results in Nigerian sporting history.",
    },

    { type: "h2", text: "Behind twice against Argentina" },
    {
      type: "p",
      text: "The final, on 3 August 1996 at Sanford Stadium in Athens, Georgia, was played in front of more than 86,000 people. The opponents were Argentina, with Hernán Crespo and Claudio López up front. Twice Argentina took the lead. Twice Nigeria came back. And in the final minutes, Emmanuel Amunike scored the winner. Nigeria won 3-2.",
    },
    {
      type: "p",
      text: "It was the first time an African country had won Olympic gold in football. Players such as Kanu, Jay-Jay Okocha, Celestine Babayaro, Daniel Amokachi, Sunday Oliseh and Taribo West became heroes overnight.",
    },

    { type: "h2", text: "A country on its feet" },
    {
      type: "p",
      text: "Back home, the celebrations crossed every line that usually divides people. People poured into the streets to celebrate. The players came from different regions and backgrounds, and nobody cared, because they were all simply Nigeria.",
    },
    {
      type: "p",
      text: "Sport does that better than almost anything. For ninety minutes, and sometimes a little longer, the only question is whether the ball goes in.",
    },
    { type: "end", text: "In Atlanta, a team showed what happens when Nigerians refuse to give up, together." },
  ],
};

export default article;
