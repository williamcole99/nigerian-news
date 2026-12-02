import type { Article } from "@/types/article";

const article: Article = {
  slug: "nollywood-stories-that-travel",
  title: "Nollywood: how Nigerian stories found their way into every home",
  dek: "It started with a low-budget film on videotape in 1992. Today Nigeria makes more films than almost any country on earth.",
  excerpt: "From a videotape in 1992 to one of the biggest film industries in the world.",
  category: "Culture",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "In 1992, a film called Living in Bondage was shot quickly, on a small budget, and released straight to videotape. It told the story of a man who sacrifices his wife for wealth and is haunted by what he has done. It was not the first Nigerian video film, but it was the first to become a huge commercial hit, and it is widely seen as the start of the modern industry known as Nollywood.",
    },

    { type: "h2", text: "A giant built on videotape" },
    {
      type: "p",
      text: "What followed was astonishing. Producers in Lagos, Onitsha and elsewhere began making films fast and cheaply, selling them in markets and roadside stalls. Audiences loved seeing their own lives, languages, cities and dilemmas on screen.",
    },
    {
      type: "p",
      text: "By 2009, a UNESCO survey ranked Nigeria's film industry the second largest in the world by number of films produced, behind India and ahead of the United States. Estimates of output since then range from over a thousand to more than two thousand films a year.",
    },

    { type: "h2", text: "Many languages, one industry" },
    {
      type: "p",
      text: "Nollywood speaks many languages. There are films in English, Yoruba, Igbo, Pidgin and more. In Kano, the Hausa-language film industry, often called Kannywood, has its own stars and loyal fans.",
    },
    {
      type: "p",
      text: "Through these films, Nigerians from one region get to know the humour, food, family life and traditions of another. A viewer in Maiduguri can laugh at a Lagos comedy. A family in Enugu can be moved by a story set in the north. Few things have done more to make Nigerians familiar to each other.",
    },

    { type: "h2", text: "Watched far beyond Nigeria" },
    {
      type: "p",
      text: "Nollywood films are watched across Africa and wherever the African diaspora lives, and streaming services now carry Nigerian films and series to audiences worldwide. The stars are recognised in Accra, Nairobi, Johannesburg, London and Houston.",
    },
    {
      type: "p",
      text: "The industry has grown up, too. Budgets are bigger, cinematography is sharper and new directors are telling stories in fresh ways. But the heart of Nollywood is the same as it was in 1992: Nigerians telling Nigerian stories, for everyone.",
    },
    { type: "end", text: "Nollywood proved that our stories are worth telling, and that the whole world wants to hear them." },
  ],
};

export default article;
