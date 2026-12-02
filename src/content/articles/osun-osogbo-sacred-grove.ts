import type { Article } from "@/types/article";

const article: Article = {
  slug: "osun-osogbo-sacred-grove",
  title: "Osun-Osogbo: the sacred forest that brings the world to Osogbo",
  dek: "On the edge of a busy city stands one of the last stretches of sacred high forest in southern Nigeria, and every August it fills with people.",
  excerpt: "A sacred forest, a river goddess, an Austrian artist and a festival that draws the world.",
  category: "Culture",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "Walk a short distance from the centre of Osogbo, in Osun State, and the city gives way to a dense forest along the Osun river. This is the Osun-Osogbo Sacred Grove, home of the Yoruba goddess Osun, a river deity associated with fertility, healing and abundance.",
    },
    {
      type: "p",
      text: "Sacred groves once stood on the edge of many Yoruba towns. Most have been lost. The grove at Osogbo survives, and in 2005 UNESCO inscribed it as a World Heritage Site, recognising about 75 hectares of forest, shrines and sculpture.",
    },

    { type: "h2", text: "An artist who stayed" },
    {
      type: "p",
      text: "Part of the grove's story belongs to Susanne Wenger, an Austrian artist who came to Osogbo in the 1950s and spent the rest of her life there. Working with local artists in what became known as the New Sacred Art movement, she helped protect the grove and filled it with extraordinary sculptures and shrines.",
    },
    {
      type: "p",
      text: "She was given the title Adunni Olorisha in recognition of her devotion to the grove's traditions. She died in 2009, but the work she began with her Nigerian collaborators continues.",
    },

    { type: "h2", text: "The August festival" },
    {
      type: "p",
      text: "Every August, the Osun-Osogbo festival draws thousands of worshippers, visitors and tourists from across Nigeria and around the world, including many from the Yoruba diaspora in Brazil, Cuba and the United States.",
    },
    {
      type: "p",
      text: "The high point is a procession from the town to the grove. It is led by the Arugba, a young maiden who carries a calabash of offerings on her head, accompanied by the Ataoja of Osogbo, the town's traditional ruler, and the priests. The procession moves to the shrine and on to the river, where the offerings are made to Osun.",
    },

    { type: "h2", text: "A place everyone can visit" },
    {
      type: "p",
      text: "You do not have to share the grove's faith to be moved by it. People of every religion walk its paths, listen to the river and stand in front of its sculptures. It is a place where an ancient tradition, a modern art movement and a crowd of visitors from everywhere share the same shade.",
    },
    { type: "end", text: "In a fast city, a quiet forest still has the power to gather the world." },
  ],
};

export default article;
