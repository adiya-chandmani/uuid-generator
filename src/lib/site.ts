export const siteConfig = {
  name: "UUID Generator",
  description:
    "Free UUID generator for creating random v4 UUIDs instantly with bulk generation, one-click copy, and search-friendly guides.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  email: "hello@example.com",
};

export const faqs = [
  {
    question: "What is a UUID?",
    answer:
      "A UUID is a universally unique identifier used to label records, users, sessions, orders, and other objects with a very low chance of collision.",
  },
  {
    question: "Is this UUID generator free?",
    answer:
      "Yes. You can generate and copy UUIDs in your browser without creating an account or sending data to a server.",
  },
  {
    question: "Which UUID version does this tool generate?",
    answer:
      "This tool generates random version 4 UUIDs, which are commonly used in web apps, databases, APIs, and testing workflows.",
  },
];
