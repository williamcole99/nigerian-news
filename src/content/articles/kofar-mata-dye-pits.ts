import type { Article } from "@/types/article";

const article: Article = {
  slug: "kofar-mata-dye-pits",
  title: "Kofar Mata: five centuries of indigo in the heart of Kano",
  dek: "In a walled compound in old Kano, dyers still lower cloth into deep pits of indigo, as their predecessors have done for more than five hundred years.",
  excerpt: "Deep pits of indigo, dyers' stained hands, and a craft that has outlived empires.",
  category: "Culture",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "Near one of the old gates of Kano's ancient city walls lies a compound of round, deep pits filled with dark liquid. This is Kofar Mata, home of the Kano dye pits, where cloth has been dyed with indigo for centuries.",
    },
    {
      type: "p",
      text: "The pits are commonly dated to 1498, which would make them more than five hundred years old. They are often described as among the oldest working dye pits in Africa.",
    },

    { type: "h2", text: "How the dyeing works" },
    {
      type: "p",
      text: "Each pit is deep and lined to hold the dye. Indigo is mixed with ash and other natural ingredients and left to ferment until it is ready. The dyers lower white cloth into the pit, lift it out, let the air work on it and dip it again. The cloth emerges green and turns blue as it meets the air.",
    },
    {
      type: "p",
      text: "Many cloths are tied or folded in patterns before dyeing, so that they come out marked with white designs against the indigo. Others are dyed so many times that they become almost black, with a deep shine once they are beaten and finished.",
    },

    { type: "h2", text: "A crossroads of trade" },
    {
      type: "p",
      text: "For centuries, Kano was one of the great trading cities of West Africa, at a crossroads of routes running across the Sahel and the Sahara. Kano's indigo cloth was prized far beyond the city, and travellers and traders came from across the region to buy it.",
    },
    {
      type: "p",
      text: "Kano once had many dye-pit complexes. Kofar Mata is the best known of those that remain, and the knowledge of the work has been handed down within dyeing families from one generation to the next.",
    },

    { type: "h2", text: "Keeping it alive" },
    {
      type: "p",
      text: "Like many traditional crafts, the dye pits face challenges, from cheap imported fabrics to the cost of maintaining the old pits. But they remain a working site and a favourite stop for visitors to Kano, and a new generation of designers is rediscovering hand-dyed indigo.",
    },
    { type: "end", text: "Every cloth lifted from the Kofar Mata pits carries five centuries of patience and skill." },
  ],
};

export default article;
