import type { Article } from "@/types/article";

const article: Article = {
  slug: "small-kindnesses",
  title: "The small kindnesses that hold Nigeria together",
  dek: "Nigeria is described as divided so often that the description stops meaning anything. The daily evidence says otherwise — usually quietly, usually in a market.",
  excerpt: "Nigeria is described as divided so often that the description stops meaning anything.",
  category: "Reportage",
  author: { name: "Chidinma Okafor", initials: "CO" },
  readTime: "4 min read",
  featured: true,
  hero: {
    src: "/small-kindnesses-hero.jpg",
    alt: "Traders and produce at a crowded open-air market.",
    width: 1280,
    height: 720,
    caption: "Mile 12 Market, Lagos.",
  },
  body: [
    { type: "p", text: "The test is always the same and it is always passed." },
    {
      type: "p",
      text: "At Mile 12 a woman selling tomatoes asks the trader beside her to hold her stock while she goes to pray. He does. He does not ask how long. She comes back, counts her tubers, and the two of them argue about the price of a bag of rice for four minutes, which is how they say hello.",
    },
    {
      type: "p",
      text: "None of this is remarkable. That is the point. It happens ten thousand times a day in a country that is routinely told it cannot hold together.",
    },

    { type: "h2", text: "The arithmetic of a shared street" },
    {
      type: "figure",
      image: {
        src: "/neighbours-bag.jpg",
        alt: "One neighbour holding a bag for another at a shopfront.",
        width: 1280,
        height: 960,
        caption: "A bag held across a shopfront.",
      },
    },
    {
      type: "p",
      text: "A street in Nigeria is a set of arrangements nobody wrote down. Whose generator gets switched on, whose child gets minded, whose gate gets watched. It works because it has to.",
    },
    {
      type: "p",
      text: "Ask anyone on a mixed street and they will describe something less romantic than unity and more useful: a system. The Christian family does not cook on Friday and the Muslim family does not cook on Sunday, so plates move both ways. At Christmas there is more food on the street than the street can eat, and at Eid the same is true again. Nobody coordinates this. It simply happens, and has happened for as long as anyone can remember.",
    },

    { type: "h2", text: "Borrowed and repaid" },
    {
      type: "p",
      text: "Money moves in Nigeria in ways that would look chaotic from outside. Somebody pays a fare short and a stranger covers the difference. A trader writes a figure in a notebook and is paid in a fortnight. A neighbour's generator powers a phone charger and, the following month, a bag of rice arrives.",
    },
    { type: "p", text: "Almost none of this is recorded. All of it is remembered." },
    { type: "p", text: "There is no invoice for a country. There is only whether the plate comes back." },

    { type: "h2", text: "The places where it shows" },
    {
      type: "figure",
      image: {
        src: "/viewing-centre.jpg",
        alt: "A crowd watching a football match on a screen.",
        width: 1280,
        height: 853,
        caption: "A viewing centre, mid-match.",
      },
    },
    {
      type: "p",
      text: "Football viewing centres do more for this than any slogan ever has. Ninety minutes, one small room, everybody shouting at the same screen in three languages. It is the only time many people spend in a room with that spread of the country at all.",
    },
    {
      type: "p",
      text: "Naming ceremonies, funerals, market associations, tenants' meetings, the queue at a filling station — each one is a small forced mixing that turns out to be tolerable and, over years, turns out to be the point.",
    },

    { type: "h2", text: "What is actually being asked" },
    { type: "p", text: "Not agreement. Nobody is claiming the country has the same opinion about anything, or should." },
    {
      type: "p",
      text: "The ask is narrower and older: that people keep the arrangement going even in the weeks they would rather not. That the plate is still held while somebody prays, and that it is still returned.",
    },
    { type: "end", text: "Simple things, done slowly, in a country that rarely gets them slowly." },
  ],
};

export default article;
