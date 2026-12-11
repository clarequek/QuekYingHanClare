// Each thought is a card on the home page that opens its own page at /thoughts/<slug>.
// To add a new one: add an entry here and a matching file in app/thoughts/<slug>.tsx.

export type Thought = {
  slug: "secret-santa" | "flowers";
  kind: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  cover: number;
  coverAspect: number;
  accent: string;
  tint: string;
};

const thoughts: Thought[] = [
  {
    slug: "secret-santa",
    kind: "Product concept",
    title: "Secret Santa, right inside Shopee",
    summary:
      'Every December my group chats turn into a mess of name-draw apps, wishlist spreadsheets and "what do I even buy?". So I designed a way to draw names, build wishlists and shop gifts in one flow.',
    date: "Dec 2026",
    tags: ["Product design", "Figma", "PRD"],
    cover: require("../assets/images/secret-santa/cover.jpg"),
    coverAspect: 4 / 5,
    accent: "#EE4D2D",
    tint: "#FFE3D8",
  },
  {
    slug: "flowers",
    kind: "Product talk",
    title: "What can products learn from flowers?",
    summary:
      "Flowers are expensive, temporary and need work, yet people keep buying them. I used that to explore product “delighters”: features nobody asks for, but everybody remembers.",
    date: "2026",
    tags: ["Product thinking", "Behavioural research", "Storytelling"],
    cover: require("../assets/images/flowers-product-talk/cover.jpg"),
    coverAspect: 16 / 9,
    accent: "#174FBA",
    tint: "#DCE8FF",
  },
];

export default thoughts;
