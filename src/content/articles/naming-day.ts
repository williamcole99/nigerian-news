import type { Article } from "@/types/article";

const article: Article = {
  slug: "naming-day",
  title: "Honey, salt and a name: how Nigerian families welcome a child",
  dek: "A week after a baby is born, families across Nigeria gather to give it a name. The rituals differ from place to place. The love behind them does not.",
  excerpt: "A week after a birth, families gather to give a name — and a wish for the life ahead.",
  category: "Love",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "In much of Nigeria, a newborn is not formally named straight away. The family waits about a week, and then the whole household, and often half the street, gathers to welcome the child properly.",
    },
    {
      type: "p",
      text: "The naming day is one of the happiest gatherings in Nigerian life. It is also one of the most thoughtful, because a name here is rarely just a label. It is usually a message.",
    },

    { type: "h2", text: "A taste of the life ahead" },
    {
      type: "p",
      text: "Among the Yoruba, the naming ceremony, Ìsọmọlórúkọ, is traditionally held on the seventh or eighth day after birth. An elder touches small amounts of symbolic items to the baby's lips, and each one carries a wish.",
    },
    {
      type: "p",
      text: "Honey is for a sweet life. Bitter kola is for long life. Kola nut is offered to keep sickness and misfortune away. Water, which has no enemy, is a wish that the child will live at peace with everyone. Salt is often explained as a wish for a life full of flavour and wisdom. Family members taste the items too, sharing the blessing with the child.",
    },
    {
      type: "p",
      text: "Then the names are announced, and there are usually several: one from the parents, others from grandparents and relatives. Many Yoruba names describe the circumstances of a birth or the hopes of a family, so a child can carry a small piece of the family's story for life.",
    },

    { type: "h2", text: "The seventh day" },
    {
      type: "p",
      text: "In Hausa communities, the naming ceremony, suna, is held on the seventh day. Prayers are said, the name is announced, and in keeping with Islamic tradition a ram is often slaughtered and the meat shared with family, neighbours and people in need.",
    },
    {
      type: "p",
      text: "Igbo families, and many other communities across the country, hold their own naming rites, each with its own prayers, foods and customs. Many Igbo names carry a meaning the family wants the child to hold onto, from gratitude to faith to the strength of kinship.",
    },

    { type: "h2", text: "A name given by many" },
    {
      type: "p",
      text: "What the ceremonies share is that a child is named in company. Grandparents, aunts, uncles, neighbours and friends all have a part to play. The message is simple: this child does not belong to two parents alone, but to a whole community that has promised to look out for them.",
    },
    { type: "end", text: "In Nigeria, you are loved before you can say your own name." },
  ],
};

export default article;
