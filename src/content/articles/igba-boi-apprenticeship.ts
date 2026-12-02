import type { Article } from "@/types/article";

const article: Article = {
  slug: "igba-boi-apprenticeship",
  title: "Igba boi: the apprenticeship that lifts the next person up",
  dek: "For generations, Igbo traders have taken young people into their businesses, trained them for years and then helped them start out on their own.",
  excerpt: "Train someone for years, then set them up as your competitor. It sounds strange. It has built thousands of businesses.",
  category: "Love",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "Walk through a big market in Onitsha, Aba or Lagos and you will see young people working alongside established traders: opening shops, carrying goods, keeping records, talking to customers. Many of them are not employees in the usual sense. They are apprentices in one of Nigeria's oldest and most remarkable systems of mentorship.",
    },

    { type: "h2", text: "How it works" },
    {
      type: "p",
      text: "The Igbo apprenticeship system is often called igba boi or igba odibo. A young person, usually from a family the trader knows, joins the trader's household and business. For a set number of years, commonly five to seven, the apprentice works without a salary. In return they receive food, shelter and, most importantly, a complete education in the trade.",
    },
    {
      type: "p",
      text: "They learn where to buy, how to price, how to treat customers, how to keep accounts and how to survive bad months. They learn by doing, beside someone who has done it for years.",
    },

    { type: "h2", text: "The settlement" },
    {
      type: "p",
      text: "The defining moment comes at the end. When the apprenticeship is complete, the master “settles” the apprentice, providing the capital, stock or even a shop they need to start their own business. The new trader often sets up nearby, in the same line of goods, using the network they built during their training.",
    },
    {
      type: "p",
      text: "To an outsider, it looks strange: why would anyone train a competitor and then fund them? But in this system, a trader's success is measured partly by how many people they have raised up. The new business strengthens the network, the market and the community, and one day the former apprentice will take on apprentices of their own.",
    },

    { type: "h2", text: "A model the world is studying" },
    {
      type: "p",
      text: "Nobody knows exactly when the system began, but it has helped generations of young people start businesses with little more than discipline and a mentor's trust. Business schools and economists have studied it as a model of shared prosperity, and many successful Nigerian entrepreneurs began as apprentices.",
    },
    {
      type: "p",
      text: "At its heart is something simple and generous: the belief that your success is not complete until you have helped someone else succeed.",
    },
    { type: "end", text: "Igba boi turns a shop into a ladder, and keeps the ladder down for whoever comes next." },
  ],
};

export default article;
