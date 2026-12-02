import type { Article } from "@/types/article";

const article: Article = {
  slug: "a-year-in-someone-elses-hometown",
  title: "A year in someone else's hometown: what youth service teaches",
  dek: "Since 1973, Nigerian graduates have spent a year serving in a part of the country that is not their own. Many come home changed.",
  excerpt: "Every year, young graduates are sent to live in a part of Nigeria they have never seen.",
  category: "Unity",
  author: { name: "The editors", initials: "ED" },
  body: [
    {
      type: "p",
      text: "Every year, hundreds of thousands of young Nigerian graduates pack a bag, put on the white and khaki uniform and travel to a state they may never have visited. For the next year, they will live, work and serve there. This is the National Youth Service Corps, known to everyone simply as NYSC.",
    },

    { type: "h2", text: "Born after a war" },
    {
      type: "p",
      text: "The scheme was created on 22 May 1973, three years after the end of the civil war. The country was still healing, and the idea was simple and ambitious: if young Nigerians from every region spent time living among each other, they would build the understanding and friendships that hold a nation together.",
    },
    {
      type: "p",
      text: "Its motto is “Service and Humility”. More than fifty years later, the year of service is still a rite of passage for Nigerian graduates.",
    },

    { type: "h2", text: "Camp, and then the community" },
    {
      type: "p",
      text: "The year begins with orientation camp: weeks of early mornings, drills, cultural activities and new friendships with young people from every corner of the country. Then corps members, known as “corpers”, are posted to their places of primary assignment: schools, clinics, offices and community projects.",
    },
    {
      type: "p",
      text: "Many end up teaching in rural schools, helping in health centres or starting community development projects. They learn to greet in a new language, to eat new foods and to understand customs they had only heard about. Hosts get to know a young person from somewhere else, too.",
    },

    { type: "h2", text: "Friendships that last" },
    {
      type: "p",
      text: "Ask any former corper and they will have a story: the family that treated them like a son or daughter, the market woman who always kept the best tomatoes for them, the friend from the other end of the country who became a best friend for life. Some even met their husband or wife during service year, and many families today are the result.",
    },
    {
      type: "p",
      text: "The scheme has its challenges, and people debate how to improve it. But its central idea remains powerful. It is hard to be suspicious of people you have lived among, eaten with and learned from.",
    },
    { type: "end", text: "One year in someone else's hometown can make the whole country feel like home." },
  ],
};

export default article;
