import type { Article } from "@/types/article";

const article: Article = {
  slug: "jollof-one-pot",
  title: "One pot, many kitchens: why jollof belongs to everyone",
  dek: "Nigerians argue about jollof with Ghanaians, with Senegalese and with each other. The arguing is half the fun. The sharing is the rest.",
  excerpt: "Tomatoes, peppers, rice and a lot of friendly arguing: the dish that brings everyone to the table.",
  category: "Unity",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "There is one dish that turns up at almost every Nigerian celebration, whatever the region, faith or occasion. Weddings, naming ceremonies, Christmas, Sallah, birthdays, Sunday lunch: if there is a gathering, there is probably jollof.",
    },
    {
      type: "p",
      text: "Rice cooked in a rich sauce of tomatoes, peppers and onions, seasoned and slowly simmered until every grain is red and full of flavour, jollof is simple to describe and endlessly argued over.",
    },

    { type: "h2", text: "A dish with a West African family" },
    {
      type: "p",
      text: "Jollof's roots are usually traced to the Senegambia region, to the Wolof people of what is now Senegal and The Gambia. Its name comes from the old Jolof state. From there, the dish travelled across West Africa, and each country made it its own.",
    },
    {
      type: "p",
      text: "Nigerians, Ghanaians and Senegalese all claim to make the best version, and the friendly rivalry, especially between Nigeria and Ghana, has become a much-loved running joke across the continent and online. Nobody ever wins. Everybody eats.",
    },

    { type: "h2", text: "The taste of a celebration" },
    {
      type: "p",
      text: "Many Nigerians will tell you that the best jollof is cooked outdoors over firewood, in huge pots, for a big event. The rice at the bottom of the pot picks up a smoky flavour that home kitchens struggle to match. Cooking it is a team effort: someone washes the rice, someone blends the peppers, someone watches the fire, and someone tastes it far more often than is strictly necessary.",
    },

    { type: "h2", text: "A plate for everyone" },
    {
      type: "p",
      text: "Food is how Nigerians show love. At Christmas and at Sallah, plates of jollof travel between neighbours of different faiths, and it is understood that the plate should come back with something on it. A visitor who refuses food is a puzzle. A visitor who asks for more is family.",
    },
    {
      type: "p",
      text: "Jollof is a reminder that the things we argue about most passionately can also be the things that bring us together. The debate is fun. The meal is the point.",
    },
    { type: "end", text: "Whatever kitchen it comes from, jollof tastes best when it is shared." },
  ],
};

export default article;
