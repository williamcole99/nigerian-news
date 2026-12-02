import type { Article } from "@/types/article";

const article: Article = {
  slug: "argungu-fishing-festival",
  title: "Argungu: the fishing festival that began as a handshake",
  dek: "Every year thousands of fishers jump into a river in Kebbi at the same moment. The tradition started as a way of ending centuries of hostility.",
  excerpt: "Thousands of fishers, one river, one signal — and a festival born from the end of an old rivalry.",
  category: "Peace",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "On the banks of the Matan Fada river in Argungu, in north-west Nigeria, thousands of men wait with hand nets and large gourds. When the signal sounds, they rush into the water together, and for about an hour the river becomes the busiest place in the country.",
    },
    {
      type: "p",
      text: "The prize goes to whoever lands the biggest fish. But the story of how the festival began is the reason it matters beyond Kebbi.",
    },

    { type: "h2", text: "A visit that ended a long rivalry" },
    {
      type: "p",
      text: "For generations, the Kebbi kingdom and the Sokoto Caliphate were rivals. Most accounts trace the first Argungu festival to 1934, when the Sultan of Sokoto, Hassan Dan Mu'azu, made a historic visit to Argungu, and the fishing contest was staged to mark the end of that long hostility. Some accounts give more credit to the ruler of Argungu at the time. Every version agrees on the heart of it: the festival was born as a celebration of peace between neighbours who had spent centuries as enemies.",
    },
    {
      type: "p",
      text: "That is an unusual origin for a festival. Many celebrations remember a victory. Argungu remembers a reconciliation.",
    },

    { type: "h2", text: "More than fishing" },
    {
      type: "p",
      text: "Over four days, usually between late February and March, the festival fills with water sports known locally as kabanci: canoe racing, swimming, diving and catching fish by hand, alongside wrestling, archery, music and displays of local crafts. Visitors come from across Nigeria and beyond.",
    },
    {
      type: "p",
      text: "In 2016, UNESCO added the Argungu International Fishing and Cultural Festival to its Representative List of the Intangible Cultural Heritage of Humanity, recognising it as a living tradition kept alive by the communities around the river.",
    },
    {
      type: "p",
      text: "The festival has been paused more than once over the years. Each time it returns, the crowds come back to the riverbank, which says something about how much it means to the people who grew up with it.",
    },

    { type: "h2", text: "What the river remembers" },
    {
      type: "p",
      text: "It is easy to see Argungu as a spectacle: the splash, the nets, the giant fish held up for the cameras. But the moment that defines it is the one before the signal, when thousands of people from different towns stand side by side on the same bank, waiting to share the same water.",
    },
    { type: "end", text: "It began with former rivals choosing to celebrate together. Nearly a century later, it still does." },
  ],
};

export default article;
