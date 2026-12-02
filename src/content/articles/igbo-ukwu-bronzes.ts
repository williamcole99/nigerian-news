import type { Article } from "@/types/article";

const article: Article = {
  slug: "igbo-ukwu-bronzes",
  title: "The bronzes found while digging a well in Igbo-Ukwu",
  dek: "In 1938, a man digging for water in his compound found metal objects in the earth. They turned out to be some of the most delicate bronze castings ever made in Africa.",
  excerpt: "A man digging for water found treasures more than a thousand years old.",
  category: "Culture",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "In 1938, Isaiah Anozie was digging a water cistern in his compound in Igbo-Ukwu, a town in what is now Anambra State. A little way down, his spade struck metal. He pulled out a number of strange, beautifully made bronze objects.",
    },
    {
      type: "p",
      text: "He did not know their importance at first, and some were given away. Others were later collected by officials interested in Nigeria's antiquities. Two decades later, the archaeologist Thurstan Shaw led excavations at the site, in 1959–60 and again in 1964, and the world began to understand what had been found.",
    },

    { type: "h2", text: "More than a thousand years old" },
    {
      type: "p",
      text: "Shaw's radiocarbon dating placed the Igbo-Ukwu finds around the ninth to eleventh centuries AD. Researchers still debate the exact dates, but there is no doubt that these objects were made many centuries before any European ship reached the West African coast.",
    },
    {
      type: "p",
      text: "The excavations uncovered three main sites: a store of ceremonial objects, a burial of an important person, and a pit of ritual items. Alongside the bronzes were tens of thousands of glass and stone beads, evidence of trade networks that stretched far beyond the region.",
    },

    { type: "h2", text: "Astonishing detail" },
    {
      type: "p",
      text: "What makes the Igbo-Ukwu bronzes famous is their delicacy. They were made using the lost-wax method, in which a model is shaped in wax, covered in clay and heated so that the wax melts away, leaving a mould for the molten metal. The Igbo-Ukwu artists pushed this technique to an extraordinary level.",
    },
    {
      type: "p",
      text: "One of the best-known pieces is a vessel cast to look as if it is held in a net of knotted rope. Others are covered in fine patterns, tiny raised dots and small insects resting on the surface. The level of detail amazed metalworkers who studied them, and is still admired today.",
    },

    { type: "h2", text: "A heritage to be proud of" },
    {
      type: "p",
      text: "The Igbo-Ukwu bronzes stand alongside the Nok terracottas, the Ife heads and the Benin bronzes as proof of Nigeria's deep and brilliant artistic past. Each came from a different people and a different time. Together, they tell the story of a land where art has flourished for thousands of years.",
    },
    { type: "end", text: "A man went looking for water and found a reason for a whole country to be proud." },
  ],
};

export default article;
