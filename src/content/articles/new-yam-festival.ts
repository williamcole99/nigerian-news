import type { Article } from "@/types/article";

const article: Article = {
  slug: "new-yam-festival",
  title: "Iri ji: the New Yam Festival and the art of saying thank you",
  dek: "When the first yams of the season are harvested, Igbo communities do not simply eat them. They give thanks first, together.",
  excerpt: "Before the first yam of the season is eaten, a whole community stops to give thanks.",
  category: "Culture",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "In Igbo culture, the yam is often called the king of crops. For generations it was the main food that carried families through the year, and a good yam harvest meant a secure future. It is no surprise, then, that the arrival of the new yams is one of the biggest celebrations of the year.",
    },
    {
      type: "p",
      text: "The New Yam Festival goes by several names: Iri ji, which means “eating new yam”, Iwa ji, Ikeji and others, depending on the community. It is usually held around August, towards the end of the rainy season, though each community sets its own date.",
    },

    { type: "h2", text: "Thanks before eating" },
    {
      type: "p",
      text: "The heart of the festival is gratitude. In many communities, it has long been taboo to eat the new season's yams before the festival has been held. A traditional ruler, priest or respected elder performs the first rites, giving thanks for the harvest, and only then does the community share in the new yams.",
    },
    {
      type: "p",
      text: "The festival also marks the end of a hard season. In the months between planting and harvest, food can be scarce. The new yams signal that the lean time is over, and that there will be enough for everyone.",
    },

    { type: "h2", text: "Dancing, masquerades and homecoming" },
    {
      type: "p",
      text: "Once the rites are done, the celebration begins: music, dancing, masquerades, wrestling and feasting on yam prepared in every possible way, roasted, boiled, pounded and served with rich soups. Families travel home from cities across Nigeria to be part of it, so the festival is also a reunion.",
    },
    {
      type: "p",
      text: "Igbo communities abroad hold their own New Yam celebrations too, in places from Ghana to the United Kingdom and the United States, keeping the tradition alive for children who may never have planted a yam.",
    },

    { type: "h2", text: "A lesson in gratitude" },
    {
      type: "p",
      text: "Harvest festivals are found across Nigeria, from the north to the south, each with its own crops and customs. What they share is a simple and timeless habit: before enjoying what the land has given, stop and say thank you, and make sure everyone is fed.",
    },
    { type: "end", text: "Iri ji teaches that a harvest is not complete until it has been shared." },
  ],
};

export default article;
