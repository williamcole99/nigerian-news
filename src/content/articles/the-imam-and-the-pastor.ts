import type { Article } from "@/types/article";

const article: Article = {
  slug: "the-imam-and-the-pastor",
  title: "The imam and the pastor: from enemies to partners in peace",
  dek: "In the early 1990s, two young religious leaders in Kaduna were on opposite sides of deadly violence. Today their names are spoken together.",
  excerpt: "Two men who once led rival militias in Kaduna now spend their lives making peace.",
  category: "Peace",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "Muhammad Ashafa and James Wuye grew up in the same city, Kaduna, in the same country, but in the early 1990s they had come to see each other as enemies.",
    },
    {
      type: "p",
      text: "Both were young, committed religious leaders: Ashafa a Muslim cleric, Wuye a Christian pastor. During outbreaks of violence between Muslims and Christians in Kaduna, each led a militia defending his own community. Both paid a terrible price. In clashes in 1992, Wuye lost his right hand. Ashafa lost two cousins and his teacher.",
    },

    { type: "h2", text: "A change that began in faith" },
    {
      type: "p",
      text: "What happened next is the reason their story is told around the world. Over time, both men came to believe that the faiths they had been fighting for were calling them to something else. Both have described their turning points as coming from inside their own traditions, through teachings about forgiveness and love for one's neighbour.",
    },
    {
      type: "p",
      text: "Slowly, cautiously, they began to meet. It was not easy. Each had to face the man connected to his own loss. But they kept talking, and the conversations turned into a partnership.",
    },

    { type: "h2", text: "The Interfaith Mediation Centre" },
    {
      type: "p",
      text: "In 1995, they founded the Interfaith Mediation Centre in Kaduna. Its work is practical: bringing Muslim and Christian leaders together, training young people in resolving conflict, and stepping into tense communities to help people talk before disputes turn violent.",
    },
    {
      type: "p",
      text: "Over three decades, the imam and the pastor have mediated in communities across Nigeria and shared their experience with peacemakers in other countries. Their story was told in a documentary film, The Imam and the Pastor, and they have received international recognition for their work.",
    },

    { type: "h2", text: "Why their story matters" },
    {
      type: "p",
      text: "It would be easy to tell a story about peace between strangers. This one is harder and more hopeful: peace between men who had real reasons to hate each other, who chose not to.",
    },
    {
      type: "p",
      text: "They have never asked anyone to give up their faith. Their message is that two faiths can share a city, a street and a future, and that the work of building that future can be done side by side.",
    },
    { type: "end", text: "If these two men could become partners, very few divides are too wide to cross." },
  ],
};

export default article;
