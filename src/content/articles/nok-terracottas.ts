import type { Article } from "@/types/article";

const article: Article = {
  slug: "nok-terracottas",
  title: "The scarecrow that rewrote history: Nigeria's Nok sculptures",
  dek: "In 1943, a clay head was found guarding a farm. It turned out to be one of the oldest sculptures in Africa south of the Sahara.",
  excerpt: "A clay head on a farm led to one of the oldest art traditions in Africa south of the Sahara.",
  category: "Culture",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "In 1943, at a tin mine near the village of Nok in what is now Kaduna State, someone noticed an unusual object standing in a field. A terracotta head was being used as a scarecrow.",
    },
    {
      type: "p",
      text: "It was passed to Bernard Fagg, an archaeologist working in Nigeria, who saw that it looked like another clay sculpture found in the area years earlier. Fagg began to search, and with the help of local people he uncovered many more. What they found became known as the Nok culture.",
    },

    { type: "h2", text: "Older than anyone expected" },
    {
      type: "p",
      text: "The Nok sculptures are more than two thousand years old. Museums commonly date them to roughly 500 BC to AD 200, and some researchers place the culture's beginnings much earlier. They are among the oldest figurative sculptures known from Africa south of the Sahara.",
    },
    {
      type: "p",
      text: "Excavations at Nok sites also turned up the remains of iron-smelting furnaces, some of the earliest evidence of ironworking in the region. The people who made these sculptures were farmers, artists and metalworkers, living in central Nigeria long before most of the world's famous monuments were built.",
    },

    { type: "h2", text: "Faces that look back" },
    {
      type: "p",
      text: "Nok figures are easy to recognise. The eyes are large and carefully shaped, often with pierced pupils that give the faces a striking, alert expression. The hair is styled in elaborate buns and braids. Many figures wear jewellery, and some are shown seated, as if lost in thought.",
    },
    {
      type: "p",
      text: "Looking at them, you are struck by how much care went into the details: the curl of a lock of hair, the beads at a neck. These were made by people who paid close attention to each other.",
    },

    { type: "h2", text: "A shared inheritance" },
    {
      type: "p",
      text: "The Nok sculptures belong to all Nigerians. They are a reminder that the land the country stands on has been home to artists and inventors for thousands of years, long before any modern map was drawn.",
    },
    { type: "end", text: "A scarecrow on a farm turned out to be one of the country's oldest portraits of itself." },
  ],
};

export default article;
