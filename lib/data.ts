// Edit this file to change everything shown on the portfolio.

export const profile = {
  name: "Aadil",
  role: "Web Developer & Designer",
  tagline: "I design and build fast, modern web experiences that people remember.",
  email: "you@example.com",
  socials: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
  ],
};

export const projects = [
  {
    title: "Humi's Fragrance",
    kind: "E-commerce",
    url: "https://humisfragrance.com",
    image: "/projects/humis.png",
    blurb: "A premium perfume store with a hero slider, featured fragrances, wishlist, cart and login.",
    tags: ["Storefront", "Cart & wishlist", "Responsive"],
  },
  {
    title: "Accountune",
    kind: "Web app",
    url: "https://bookwisely.netlify.app",
    image: "/projects/accountune.png",
    blurb: "A modern invoicing landing page and dashboard preview for creating invoices and tracking payments.",
    tags: ["Dashboard", "Invoicing", "UI design"],
  },
  {
    title: "Addelicius",
    kind: "Food ordering",
    url: "https://addelicius.netlify.app",
    image: "/projects/addelicius.png",
    blurb: "A bold food-ordering site with a menu explorer, cart and a vibrant orange brand look.",
    tags: ["Food", "Menu", "Landing page"],
  },
];

export const skills = [
  "HTML", "CSS", "JavaScript", "React", "Next.js", "Node.js", "Express.js", "Razorpay", "Cloudinary", "Shipmozo", "AWS", "Claude", "UI Design", "Animation", "Git",
];

// Levels (0-100) are placeholders. Set them to what you honestly feel.
export const skillGroups = [
  {
    name: "Frontend",
    items: [
      { name: "HTML & CSS", level: 90, note: "Semantic, accessible, responsive layouts" },
      { name: "JavaScript", level: 80, note: "Modern ES, DOM, async code" },
      { name: "React", level: 80, note: "Components, hooks, state" },
      { name: "Next.js", level: 75, note: "App Router, SSR and static builds" },
    ],
  },
  {
    name: "Design",
    items: [
      { name: "UI Design", level: 80, note: "Layout, type and colour systems" },
      { name: "Animation", level: 75, note: "CSS motion, canvas, micro-interactions" },
      { name: "Branding", level: 70, note: "Visual identity for small businesses" },
    ],
  },
  {
    name: "Tools",
    items: [
      { name: "Git & GitHub", level: 70, note: "Branches, commits, collaboration" },
      { name: "Netlify", level: 75, note: "Deploying and hosting sites" },
      { name: "VS Code", level: 85, note: "Daily editor and workflow" },
    ],
  },
  {
    name: "Backend",
    items: [
      { name: "Node.js", level: 80, note: "Server-side JavaScript and APIs" },
      { name: "Express.js", level: 80, note: "REST APIs, routes and middleware" },
      { name: "AWS", level: 65, note: "Cloud hosting and infrastructure" },
      { name: "Claude (AI)", level: 80, note: "AI-assisted coding, research and content" },
    ],
  },
  {
    name: "Integrations",
    items: [
      { name: "Razorpay", level: 80, note: "Payments: orders, checkout, signature checks, webhooks" },
      { name: "Cloudinary", level: 80, note: "Image upload, optimization and delivery" },
      { name: "Shipmozo", level: 75, note: "Shipping: booking shipments and tracking" },
    ],
  },
];

export const extras = [
  { title: "Club & community", body: "Add the clubs, teams or societies you take part in." },
  { title: "Sports & fitness", body: "Add any sports, tournaments or fitness achievements." },
  { title: "Volunteering", body: "Add events, drives or causes you have helped with." },
  { title: "Creative hobbies", body: "Add design, photography, music or writing you do on the side." },
];

export const marquee = [
  "Node.js", "Express.js", "Razorpay", "Cloudinary", "Shipmozo", "AWS", "Claude", "Next.js", "E-commerce", "Animation",
];

// SAMPLE voices that fill the testimonial layout. Replace each one with a real client's words and name
// (and set sample to false). While any entry has sample: true, the section says so on the page.
export const testimonials = [
  { name: "Aarav", role: "Store owner", hue: 215, sample: true, quote: "Our online store finally loads fast, and checkout feels simple for customers." },
  { name: "Meera", role: "Founder", hue: 345, sample: true, quote: "Payments, shipping and images all just worked together. I never had to chase anything." },
  { name: "Rohan", role: "Café owner", hue: 140, sample: true, quote: "The menu and ordering page looks sharp on every phone our guests use." },
  { name: "Isha", role: "Product designer", hue: 275, sample: true, quote: "Clear updates and quick replies. It felt like having a developer on our own team." },
  { name: "Kabir", role: "Agency lead", hue: 25, sample: true, quote: "Clean code and a tidy handover meant we could keep building on it ourselves." },
  { name: "Sana", role: "Boutique owner", hue: 170, sample: true, quote: "Our site looks premium, and it finally shows up when people search for us." },
  { name: "Dev", role: "Startup founder", hue: 0, sample: true, quote: "From idea to live site in a few weeks, with no surprises along the way." },
];
