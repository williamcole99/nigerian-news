import type { Article } from "@/types/article";

const article: Article = {
  slug: "durbar-horsemen-of-sallah",
  title: "Durbar: when the horsemen ride out for Sallah",
  dek: "At the end of Ramadan and again at Eid al-Adha, the cities of northern Nigeria fill with horses, drums and colour. Kano's durbar is the most famous of all.",
  excerpt: "Horses in bright regalia, drums, trumpets and a whole city out to watch the Sallah durbar.",
  category: "Culture",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "Few sights in Nigeria are as dazzling as a durbar. Hundreds of horsemen in flowing robes and turbans, their horses dressed in embroidered cloth and bright tassels, parade through the streets to the sound of drums and long trumpets. Crowds line the route, children climb onto walls to see, and the whole city seems to be outside.",
    },

    { type: "h2", text: "Riding for Sallah" },
    {
      type: "p",
      text: "Durbars take place in several cities of northern Nigeria, including Kano, Katsina, Zaria and Bida, around the two great Muslim festivals, Eid al-Fitr at the end of Ramadan and Eid al-Adha. In Hausa, the festival processions are known as hawan Sallah, from hawa, to mount, and Sallah, the festival.",
    },
    {
      type: "p",
      text: "In Kano, the emir rides from the palace to the Eid prayer ground and back, surrounded by his guards, titled officials and horsemen from across the emirate. Riders gallop towards the emir in groups and pull up at the last moment to salute him, a thrilling test of horsemanship.",
    },

    { type: "h2", text: "Centuries of tradition" },
    {
      type: "p",
      text: "The durbar grew out of the cavalry traditions of the northern emirates, when horsemen paraded to show their skill, readiness and loyalty. Over time, the parade became a celebration rather than a show of force.",
    },
    {
      type: "p",
      text: "In Kano, the series of processions includes Hawan Daushe, a ride that takes the emir and his entourage on a long procession around the city. Tradition credits its introduction to the reign of Muhammadu Rumfa, the celebrated ruler of Kano in the fifteenth century.",
    },

    { type: "h2", text: "Everyone's festival" },
    {
      type: "p",
      text: "Durbar is rooted in Islamic festivals and in the history of the northern emirates, but on the day, the crowd includes everyone: families from every background, traders, students, visitors from other parts of Nigeria and tourists from abroad. Photographers come from around the world.",
    },
    {
      type: "p",
      text: "It is a celebration of faith, history, craftsmanship and community, and of the bond between a city and its traditions. You do not need to be from Kano to feel the ground shake when the horsemen ride by.",
    },
    { type: "end", text: "For a few hours, a whole city stops to watch its history ride past in colour." },
  ],
};

export default article;
