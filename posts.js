/*
  YOUR BLOG POSTS: edit this file to manage the Writing section.

  For each post:
    title    – the headline
    summary  – one or two sentences
    url      – link to the post (Medium, Dev.to, Hashnode, your own page...).
               Leave it "" and the card shows as "Coming soon".
    date     – "YYYY-MM-DD" (optional)
    readTime – e.g. "6 min read" (optional)
    tags     – short topic labels, used for the filter buttons

  The first post with a url is shown as the featured post.
  The entries below are placeholders based on your experience. Replace them with your real articles.
*/

window.BLOG = {
  // Optional: link to your full blog (Medium profile, Hashnode, etc.). Defaults to your Blogspot blog.
  allPostsUrl: "https://pragyavs.blogspot.com/",

  posts: [
    {
      title: "Designing DynamoDB partition keys that don't run hot",
      summary: "How uneven access patterns create hot partitions, and the key design changes that spread load evenly.",
      url: "",
      date: "",
      readTime: "",
      tags: ["AWS", "DynamoDB"],
    },
    {
      title: "Event-driven systems with SNS, SQS and Lambda",
      summary: "Decoupling services with events: what you gain, what you have to handle, and how to monitor it.",
      url: "",
      date: "",
      readTime: "",
      tags: ["AWS", "Architecture"],
    },
    {
      title: "Keeping subscription data in sync with webhooks",
      summary: "Lessons from integrating a billing provider: idempotency, ordering and reconciling state.",
      url: "",
      date: "",
      readTime: "",
      tags: ["Backend", "Integrations"],
    },
    {
      title: "Writing Jest tests for APIs and Lambdas that actually catch bugs",
      summary: "A practical approach to unit testing handlers, services and data transformations.",
      url: "",
      date: "",
      readTime: "",
      tags: ["Testing", "Node.js"],
    },
  ],
};
