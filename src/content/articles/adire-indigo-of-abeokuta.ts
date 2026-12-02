import type { Article } from "@/types/article";

const article: Article = {
  slug: "adire-indigo-of-abeokuta",
  title: "Adire: the indigo cloth that women of Abeokuta made famous",
  dek: "Cassava paste, raffia, a needle and a pot of indigo. With these, generations of Yoruba women created one of Africa's best-loved textiles.",
  excerpt: "Cassava paste, raffia and indigo: how generations of Yoruba women made a cloth the world loves.",
  category: "Culture",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "Adire is the deep blue patterned cloth of the Yoruba people. The word means, roughly, “tied and dyed”, but that description hardly does justice to the range of patterns that adire makers have created over more than a century.",
    },
    {
      type: "p",
      text: "Its home is Abeokuta, in Ogun State, where the craft became a pillar of local life. Markets such as Itoku have long been known for their stalls of adire, piled high in every shade from pale sky to near-black indigo.",
    },

    { type: "h2", text: "How the patterns are made" },
    {
      type: "p",
      text: "Adire is a resist-dyed cloth. Before the cloth goes into the dye, parts of it are protected so that the indigo cannot reach them. When the protection is removed, those areas stay pale and the pattern appears.",
    },
    {
      type: "p",
      text: "There are several ways of doing this. In adire eleko, a paste made from cassava starch is painted or stencilled onto the cloth, sometimes in intricate designs drawn freehand with a feather or a palm-leaf rib. In adire oniko, parts of the cloth are tied tightly with raffia before dyeing. In adire alabere, the cloth is stitched and gathered with needle and thread. Each method gives its own kind of beauty.",
    },
    {
      type: "p",
      text: "The traditional blue came from the leaves of a local indigo plant known as elu. Cloth was dipped again and again, and aired between dips, until the colour was as deep as the maker wanted.",
    },

    { type: "h2", text: "A craft passed between women" },
    {
      type: "p",
      text: "Adire has always been, above all, women's work. Patterns and techniques were passed from mother to daughter, and the women who made and sold adire were central to the economy of Abeokuta. In the early twentieth century, when large amounts of imported plain cotton cloth reached Yoruba towns, adire making boomed, and Abeokuta's dyers supplied buyers across West Africa.",
    },
    {
      type: "p",
      text: "Many designs carry names and meanings, from proverbs to everyday objects to the pillars of a town's famous buildings. To wear a particular pattern was, and still is, to carry a small piece of shared knowledge.",
    },

    { type: "h2", text: "Old cloth, new wardrobes" },
    {
      type: "p",
      text: "Today adire is everywhere: in shirts and gowns, on fashion runways in Lagos and abroad, in cushions and wall hangings. Young designers are reinventing the patterns while dyers in Abeokuta keep the old techniques alive.",
    },
    { type: "end", text: "Every adire pattern is a reminder that beauty can be made from patience, starch and a pot of blue." },
  ],
};

export default article;
