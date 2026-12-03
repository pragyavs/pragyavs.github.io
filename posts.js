/*
  YOUR BLOG POSTS: edit this file to manage the Writing section.

  For each post:
    title    – the headline
    summary  – one or two sentences
    url      – link to the post. Right now every post links to the blog home page;
               paste the direct post URL from Blogspot to link straight to it.
               Leave it "" and the card shows as "Coming soon".
    date     – "YYYY-MM-DD"
    readTime – e.g. "3 min read" (optional)
    tags     – short topic labels, used for the filter buttons

  The first post with a url is shown as the featured post (keep newest first).
*/

const BLOG_HOME = "https://pragyavs.blogspot.com/";

window.BLOG = {
  allPostsUrl: BLOG_HOME,

  posts: [
    {
      title: "Bully",
      summary:
        "A five-letter word that might seem cool but can hurt others deeply. On why putting people down never makes anyone superior, and how resilience grows from choosing the positive.",
      url: BLOG_HOME,
      date: "2024-07-27",
      readTime: "",
      tags: ["Life", "People"],
    },
    {
      title: "Random Thoughts",
      summary:
        "Sometimes we don't get what we desire because the timing isn't right. We should value what we hold, because nothing is permanent. Even the sun has to set before it rises again.",
      url: BLOG_HOME,
      date: "2024-05-04",
      readTime: "",
      tags: ["Life", "Reflections"],
    },
    {
      title: "People",
      summary:
        "It's hard to understand people. On making true friends, how someone behaves in front of many people versus a few, and not depending on others for your happiness.",
      url: BLOG_HOME,
      date: "2023-09-22",
      readTime: "",
      tags: ["People", "Reflections"],
    },
    {
      title: "😨",
      summary:
        "We worry that something bad will push us into bad decisions, but we rarely ask what happens if something good does. On standing up for yourself and facing a situation head-on.",
      url: BLOG_HOME,
      date: "2023-09-18",
      readTime: "",
      tags: ["Life", "Reflections"],
    },
  ],
};
