import hero1 from "@/assets/hero1.jpg.asset.json";
import hero2 from "@/assets/hero2.jpg.asset.json";
import hero3 from "@/assets/hero3.jpg.asset.json";
import hero4 from "@/assets/hero4.jpg.asset.json";
import pf1 from "@/assets/pf1.jpg.asset.json";
import pf2 from "@/assets/pf2.jpg.asset.json";
import pf3 from "@/assets/pf3.jpg.asset.json";
import pf4 from "@/assets/pf4.jpg.asset.json";

export const CONTACT_EMAIL = "info@ecomsaleshub.com";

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
    title: "Store setup and design",
    text: "A professional, fast and trustworthy online store built to convert visitors into buyers from day one.",
  },
  {
    title: "Product listings",
    text: "Compelling titles, descriptions, images and pricing that help your products get found and bought.",
  },
  {
    title: "Ads and marketing",
    text: "Targeted campaigns on social media and search that bring real customers, not just clicks.",
  },
  {
    title: "Store management",
    text: "Day-to-day running of your store: orders, stock, updates and customer messages handled for you.",
  },
];

export const steps = [
  { title: "Discover", text: "We learn your business, your products, your customers and your goals." },
  { title: "Plan", text: "We build a clear growth plan with priorities, timelines and targets." },
  { title: "Build", text: "Our team sets up and improves your store, listings and campaigns." },
  { title: "Grow", text: "We track results every week and keep improving what drives sales." },
];

export const portfolio = [
  {
    image: pf1.url,
    name: "Nova Threads",
    category: "Fashion store",
    work: "Store setup and design",
    result: "+180% online sales in 4 months",
    text: "A complete store redesign with a cleaner product grid and a faster checkout for a growing fashion label.",
  },
  {
    image: pf2.url,
    name: "Glow Botanics",
    category: "Skincare brand",
    work: "Product listings",
    result: "2.4x conversion rate",
    text: "Rewrote and reshot 60+ product pages with clear benefits, reviews and bundles that lift order value.",
  },
  {
    image: pf3.url,
    name: "Hearth & Home",
    category: "Home decor",
    work: "Ads and marketing",
    result: "4.1x return on ad spend",
    text: "Social media ad campaigns built around lifestyle content that brought in new buyers every week.",
  },
  {
    image: pf4.url,
    name: "PeakGear Supply",
    category: "Sports equipment",
    work: "Store management",
    result: "Orders up 3x, zero backlog",
    text: "Full day-to-day store management covering orders, stock, reporting and customer care.",
  },
];
