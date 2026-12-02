import type { Article } from "@/types/article";

const article: Article = {
  slug: "weddings-across-cultures",
  title: "Palm wine, prostration and henna: how love is celebrated across Nigeria",
  dek: "A Nigerian wedding is rarely one event. It is a meeting of two families, and often of two cultures, with customs that make everyone part of the promise.",
  excerpt: "A Nigerian wedding joins two families, and often two cultures. Here is how love is celebrated.",
  category: "Love",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "In Nigeria, two people do not simply get married. Two families do. Long before the white gown or the reception hall, there are visits, introductions, negotiations, prayers and traditional ceremonies, and every one of them is about bringing people together.",
    },

    { type: "h2", text: "The Igbo wine-carrying" },
    {
      type: "p",
      text: "At the heart of an Igbo traditional wedding is igba nkwu, the wine-carrying ceremony. The bride is given a cup of palm wine and must search the crowd for her groom, while friends and relatives try playfully to distract her. When she finds him, she kneels and offers him the cup. He drinks, she sips, and the guests cheer: she has chosen him in front of everyone.",
    },

    { type: "h2", text: "The Yoruba engagement" },
    {
      type: "p",
      text: "Yoruba weddings often begin with an introduction, where the two families meet formally. Later comes the traditional engagement. One of its best-loved moments is when the groom and his friends prostrate themselves flat on the floor before the bride's family, a gesture of respect and humility that is met with laughter, applause and prayers.",
    },

    { type: "h2", text: "The Hausa celebration" },
    {
      type: "p",
      text: "In Hausa communities, shaped by Islamic tradition, the marriage itself is sealed with the Fatiha prayer, often at a mosque, with the dower, known as sadaki, agreed between the families. Around it are days of celebration, including gatherings where the bride's hands and feet are decorated with intricate henna patterns.",
    },

    { type: "h2", text: "When two cultures marry" },
    {
      type: "p",
      text: "Many Nigerians marry across ethnic lines. A Yoruba groom waits in the crowd for his Igbo bride to find him with her cup of palm wine. A Hausa bride learns the right Yoruba greeting for her new grandmother-in-law. Some couples hold two traditional ceremonies so that both families can celebrate in their own way.",
    },
    {
      type: "p",
      text: "These marriages build bridges that last for generations. The children grow up with two sets of stories, two languages at grandma's house and two kinds of food at Christmas or Sallah. They are living proof that Nigeria's cultures do not have to compete. They can belong to the same family.",
    },
    { type: "end", text: "Every wedding in Nigeria is a small lesson in unity: two families, one table, one future." },
  ],
};

export default article;
