import hero1 from "@/assets/photo-hero-laptop.jpg.asset.json";
import hero2 from "@/assets/photo-hero-phone.jpg.asset.json";
import hero3 from "@/assets/photo-hero-packing.jpg.asset.json";
import hero4 from "@/assets/photo-hero-working.jpg.asset.json";
import pf1 from "@/assets/photo-pf-mobile.jpg.asset.json";
import pf2 from "@/assets/photo-pf-desk.jpg.asset.json";
import pf3 from "@/assets/photo-pf-box.jpg.asset.json";
import pf4 from "@/assets/photo-pf-workspace.jpg.asset.json";

export const CONTACT_EMAIL = "info@ecomsaleshub.com";
export const SUPPORT_EMAIL = "support@ecomsaleshub.online";

export const heroSlides = [
  {
    image: hero1.url,
    eyebrow: "eCommerce growth company",
    title: "We grow online stores into real businesses.",
    text: "Our team combines strategy and execution to turn your store into a steady source of sales.",
  },
  {
    image: hero2.url,
    eyebrow: "Ads and marketing",
    title: "More buyers. Less wasted ad spend.",
    text: "We run focused ad campaigns that bring the right shoppers to your products and keep them coming back.",
  },
  {
    image: hero3.url,
    eyebrow: "Product listings",
    title: "Products that sell themselves.",
    text: "Clear photos, sharp descriptions and smart pricing that turn visitors into customers.",
  },
  {
    image: hero4.url,
    eyebrow: "Store management",
    title: "We run the store. You run the business.",
    text: "From orders to stock to customer care, our team keeps every part of your store moving.",
  },
];

export const services = [
  {
    slug: "store-setup",
    title: "Store setup and design",
    text: "A professional, fast and trustworthy online store built to turn visitors into buyers from day one.",
    detail:
      "Your store is the first impression most customers get of your brand. We plan, build and design online stores on platforms such as Shopify, WooCommerce and similar tools, with a clear layout, a smooth checkout and pages that load quickly on phones. Whether you are launching your first store or replacing one that is not converting, our team handles the structure, design and setup so you can launch with confidence.",
    problem:
      "Many stores look unfinished, load slowly or confuse shoppers at checkout. Visitors leave before buying, and the money spent bringing them in is wasted.",
    includes: [
      "Platform setup and theme selection or customisation",
      "Homepage, collection, product and checkout page design",
      "Mobile-first layout and speed improvements",
      "Payment, shipping and tax settings",
      "Trust pages: About, Contact, Shipping and Returns policies",
      "Basic search-friendly page titles and descriptions",
    ],
    benefits: [
      "A store that looks credible and consistent with your brand",
      "Fewer abandoned visits and a simpler path to checkout",
      "A solid foundation for ads and marketing later",
    ],
    who: "New brands preparing to launch, and existing sellers whose store looks dated, is slow or does not convert.",
  },
  {
    slug: "product-listings",
    title: "Product listings",
    text: "Clear titles, descriptions, images and pricing that help your products get found and bought.",
    detail:
      "A product page has one job: answer the shopper's questions and make it easy to buy. We write and structure product titles, descriptions, specifications and FAQs, organise images, and set up variants, collections and bundles. We also review pricing and presentation so each product is easy to compare and understand, both on your own store and on marketplaces.",
    problem:
      "Thin descriptions, inconsistent photos and messy variants make shoppers unsure. Unsure shoppers do not buy, and poorly written listings are hard to find in search.",
    includes: [
      "Product titles and descriptions written around customer benefits",
      "Image ordering, editing guidance and consistent presentation",
      "Variants, collections, tags and filters set up correctly",
      "Bundles, upsells and cross-sell suggestions",
      "Search-friendly wording for your store and marketplaces",
      "Bulk upload and catalogue clean-up",
    ],
    benefits: [
      "Shoppers understand what they are buying and why",
      "Better visibility in store and marketplace search",
      "A tidy catalogue that is easier to manage and grow",
    ],
    who: "Sellers with large or growing catalogues, brands moving to a new platform, and stores with traffic but few sales.",
  },
  {
    slug: "ads-and-marketing",
    title: "Ads and marketing",
    text: "Targeted campaigns on social media and search that bring real customers, not just clicks.",
    detail:
      "We plan, launch and manage paid campaigns on platforms such as Meta (Facebook and Instagram), Google and TikTok, and support them with email marketing and promotional calendars. Every campaign starts with a clear audience and goal, uses creative made for that audience, and is tracked so we know which spend is bringing in sales and which is not.",
    problem:
      "Many businesses spend on ads without proper tracking, the right audience or a clear offer, and cannot tell whether their marketing is working.",
    includes: [
      "Audience research and campaign strategy",
      "Ad account and conversion tracking setup",
      "Ad copy and creative direction",
      "Campaign launch, testing and weekly optimisation",
      "Email flows such as welcome, abandoned cart and post-purchase",
      "Plain-language performance reports",
    ],
    benefits: [
      "Ad spend focused on the people most likely to buy",
      "Clear reporting on what each campaign returns",
      "Repeat customers through ongoing email marketing",
    ],
    who: "Stores ready to grow traffic, brands launching new products, and businesses unhappy with their current ad results.",
  },
  {
    slug: "store-management",
    title: "Store management",
    text: "Day-to-day running of your store: orders, stock, updates and customer messages handled for you.",
    detail:
      "Running a store takes hours every day. Our team can take over the routine work: processing and tracking orders, keeping stock levels and listings up to date, answering customer messages, adding new products and running seasonal updates. You get regular reports and a single point of contact, so you can focus on products, suppliers and the bigger decisions.",
    problem:
      "Owners get buried in daily admin. Orders go out late, messages wait too long and the store falls out of date, which costs reviews and repeat sales.",
    includes: [
      "Order processing, tracking and fulfilment coordination",
      "Stock and inventory monitoring",
      "Customer message and enquiry handling",
      "New product uploads and store content updates",
      "Seasonal sales and promotion setup",
      "Weekly or monthly reporting",
    ],
    benefits: [
      "Faster replies and a better customer experience",
      "A store that stays current without taking your time",
      "Clear visibility of how the business is running",
    ],
    who: "Busy founders, growing stores that have outgrown one person, and businesses selling across several channels.",
  },
];

export const steps = [
  {
    title: "Discover",
    text: "We learn your business, your products, your customers and your goals.",
    happens:
      "We start with a strategy call and a review of your current store, listings, ads and analytics where they exist. We ask about your products, margins, target customers, competitors and what success looks like for you.",
    expect: "A short questionnaire, one or two calls, and access to the accounts we need to review.",
    work: ["Store and listing audit", "Competitor and market review", "Customer and offer analysis", "Review of current tracking and results"],
    contributes: "Everything that follows is based on facts about your business rather than guesswork.",
  },
  {
    title: "Plan",
    text: "We build a clear growth plan with priorities, timelines and targets.",
    happens:
      "We turn what we learned into a written plan: what needs fixing first, which services you need, timelines, responsibilities and the measures we will use to judge progress.",
    expect: "A plan you can read in one sitting, a clear quote, and the chance to adjust priorities before work begins.",
    work: ["Prioritised list of improvements", "Project timeline and milestones", "Budget and scope agreement", "Agreed goals and reporting format"],
    contributes: "Both sides know exactly what will be done, when and why, so there are no surprises.",
  },
  {
    title: "Build",
    text: "Our team sets up and improves your store, listings and campaigns.",
    happens:
      "Our team carries out the agreed work: designing or improving the store, rewriting listings, setting up tracking and launching campaigns. We share progress as we go and ask for your approval at key points.",
    expect: "Regular updates, previews to review before anything goes live, and quick answers to your questions.",
    work: ["Store design and setup", "Product listing creation and clean-up", "Tracking and ad account setup", "Campaign and email launch"],
    contributes: "This is where the plan becomes a working store and marketing system ready to bring in sales.",
  },
  {
    title: "Grow",
    text: "We track results every week and keep improving what drives sales.",
    happens:
      "Once everything is live we monitor performance, test new ideas and adjust what is not working. With ongoing services, we also handle day-to-day store management.",
    expect: "Regular reports in plain language, review calls, and recommendations for the next steps.",
    work: ["Weekly performance monitoring", "Ad and listing testing", "Store updates and promotions", "Reporting and review calls"],
    contributes: "Growth is ongoing. This stage turns a good launch into steady, long-term improvement.",
  },
];

// Sample concept projects: not real clients. Replace with verified client work when available.
export const portfolio = [
  {
    image: pf1.url,
    name: "Nova Threads",
    category: "Fashion store",
    work: "Store setup and design",
    text: "A concept redesign for a growing fashion label: a cleaner product grid, clearer size information and a shorter checkout.",
    deliverables: ["Custom homepage and collection layouts", "Size guide and product page template", "Simplified mobile checkout", "Returns and shipping pages"],
  },
  {
    image: pf2.url,
    name: "Glow Botanics",
    category: "Skincare brand",
    work: "Product listings",
    text: "A concept listings overhaul for a skincare range: benefit-led descriptions, ingredient sections and product bundles.",
    deliverables: ["Rewritten product titles and descriptions", "Ingredient and how-to-use sections", "Bundle and routine sets", "Consistent image order across the range"],
  },
  {
    image: pf3.url,
    name: "Hearth & Home",
    category: "Home decor",
    work: "Ads and marketing",
    text: "A concept social campaign for a home decor store, built around lifestyle content and seasonal collections.",
    deliverables: ["Audience and campaign plan", "Lifestyle ad creative direction", "Conversion tracking setup", "Welcome and abandoned cart emails"],
  },
  {
    image: pf4.url,
    name: "PeakGear Supply",
    category: "Sports equipment",
    work: "Store management",
    text: "A concept management setup for a sports equipment store selling across its own site and marketplaces.",
    deliverables: ["Order and fulfilment workflow", "Stock monitoring routine", "Customer message templates", "Monthly reporting dashboard"],
  },
];

export const budgets = ["Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000+", "Not sure yet"];

export const faqs = [
  {
    q: "What platforms do you work with?",
    a: "We mainly work with popular eCommerce platforms such as Shopify and WooCommerce, and support sellers on marketplaces. If you use another platform, tell us and we will confirm whether we can help.",
  },
  {
    q: "Do I need to use all four services?",
    a: "No. You can choose a single service, such as product listings, or combine several. During the planning stage we recommend only what your store actually needs.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on the scope. A focused listing or setup project can take a few weeks, while ongoing marketing and store management run month to month. You get a timeline in your plan before work starts.",
  },
  {
    q: "How much does it cost?",
    a: "Pricing depends on the services and the size of your store. After the strategy call we send a clear quote, so you know the cost before you commit.",
  },
  {
    q: "Can you guarantee sales results?",
    a: "No honest agency can guarantee exact results. What we do promise is careful work, transparent reporting and continuous improvement based on real data.",
  },
  {
    q: "How do we stay in touch during the project?",
    a: "You get a single point of contact, regular updates by email or messaging, and review calls at key points of the project.",
  },
];

export const reasons = [
  { title: "Strategy and execution together", text: "We do not just hand over advice. Our team plans the work and then carries it out with you." },
  { title: "One partner for the whole store", text: "Design, listings, marketing and daily management under one roof, so nothing falls between suppliers." },
  { title: "Honest, clear reporting", text: "Plain-language updates on what we did, what it achieved and what comes next. No inflated promises." },
  { title: "Built for the long term", text: "We focus on a store that keeps selling: solid foundations, loyal customers and steady improvement." },
];
