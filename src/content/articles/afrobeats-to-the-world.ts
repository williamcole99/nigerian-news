import type { Article } from "@/types/article";

const article: Article = {
  slug: "afrobeats-to-the-world",
  title: "Afrobeats to the world: the sound that made Nigeria everyone's neighbour",
  dek: "From Fela's Lagos to stadiums in London and New York, Nigerian music has become one of the country's greatest gifts to the world.",
  excerpt: "From Fela's Lagos to Grammy stages and global charts, Nigerian music is everywhere.",
  category: "Culture",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "Play a song by Burna Boy, Wizkid, Davido, Tems or Rema almost anywhere in the world today, and someone nearby will probably start singing along. Nigerian pop music, known around the world as Afrobeats, has become one of the most popular sounds on the planet.",
    },

    { type: "h2", text: "Fela first" },
    {
      type: "p",
      text: "The story usually starts with Fela Anikulapo Kuti, who in the late 1960s and 1970s created Afrobeat, a powerful blend of highlife, jazz, funk and Yoruba rhythms, played by big bands in long, hypnotic grooves. His music, made in Lagos, influenced musicians across the world.",
    },
    {
      type: "p",
      text: "Today's Afrobeats, with an “s”, is a broader family of sounds. It mixes West African rhythms with hip-hop, dancehall, R&B and pop, and it is sung in English, Pidgin, Yoruba, Igbo and more, often in the same song.",
    },

    { type: "h2", text: "From Lagos to the Grammys" },
    {
      type: "p",
      text: "In 2021, Burna Boy won the Grammy for Best Global Music Album for Twice as Tall, and Wizkid won a Grammy for his part in Beyoncé's “Brown Skin Girl”. Rema's “Calm Down”, remixed with Selena Gomez, reached number three on the Billboard Hot 100 and was named Top Afrobeats Song at the 2023 Billboard Music Awards. Tems has won Grammys of her own, including Best African Music Performance.",
    },
    {
      type: "p",
      text: "Nigerian artists now fill some of the largest venues in London, New York and Paris. Their songs soundtrack weddings in Nairobi, football celebrations in Europe and dance videos shared by millions.",
    },

    { type: "h2", text: "Music that crosses every line" },
    {
      type: "p",
      text: "At home, Afrobeats is one of the things that truly belongs to everyone. The artists come from different regions and backgrounds, and so do their fans. In a bus in Abuja, a shop in Port Harcourt or a wedding in Kano, people dance to the same songs and know the same words.",
    },
    {
      type: "p",
      text: "Music has made Nigeria familiar to people who have never visited. It has made young Nigerians proud of their languages and accents. And it has shown that a sound born in Lagos studios can make the whole world move.",
    },
    { type: "end", text: "When Nigeria sings, the world dances, and for a moment everyone is on the same floor." },
  ],
};

export default article;
