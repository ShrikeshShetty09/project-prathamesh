export const SITE = {
  name: "Devamrut",
  legalName: "Devamrut Farms",
  tagline: "Pure • Natural • Authentic",
  subTagline: "Pure Jaggery & Natural Sweeteners",
  description:
    "Naturally crafted sugarcane jaggery, patented wellness nutrition, and instant beverage & dessert premixes from the heart of Maharashtra.",
  phoneDisplay: "+91 95033 01177",
  phoneHref: "tel:+919503301177",
  whatsappNumber: "919503301177",
  email: "customercare@devamrut.in",
  emailHref: "mailto:customercare@devamrut.in",
  emails: [
    {
      label: "Customer Care",
      address: "customercare@devamrut.in",
      href: "mailto:customercare@devamrut.in",
    },
    {
      label: "Sales",
      address: "sales@devamrut.in",
      href: "mailto:sales@devamrut.in",
    },
  ],
  origin: "Maharashtra, India",
  manufacturerName: "CYBAS AGRO NUTRACEUTICALS",
  address:
    "2B, 5, 5/6, Flat No, MBP Chambers, 2nd Floor, Sno-156, Pune - Solapur Rd, Lohiya Nagar, Laxmi Vihar, Hadapsar, Pune, Maharashtra 411028",
  marketingUnitAddress:
    "Shop No:-2, Balaji Heights, Plot No-7, Sector-31, Kamothe, Panvel, Maharashtra 410209",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.4!2d73.9288222!3d18.5023685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c1f0bd265665%3A0xc19ad3ceeb499f6e!2sCYBAS%20AGRO%20NUTRACEUTICALS!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  hours: "Monday – Saturday, 10:00 AM – 6:30 PM IST",
  logo: "/images/devamrut-logo.png",
};

export function getWhatsAppEnquiryUrl(productName?: string): string {
  const message = productName
    ? `Hello Devamrut, I would like to enquire about: ${productName}`
    : "Hello Devamrut, I would like to enquire about your pure jaggery and natural sweetener range.";
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const TRUST_PILLARS = [
  "100% Natural Sugarcane",
  "Zero Refined Sugar",
  "Patented Formulations",
  "Strict Hygiene Standards",
  "Lab-Tested Purity",
  "Retail & Bulk Supply",
];

export const VISION_MISSION_VALUES = [
  {
    title: "Our Vision",
    eyebrow: "Purpose",
    body: "To reimagine everyday sweetness by bringing unrefined, mineral-rich jaggery and innovative natural nutrition to modern kitchens across India and beyond.",
  },
  {
    title: "Our Mission",
    eyebrow: "Commitment",
    body: "To preserve authentic Maharashtra jaggery craftsmanship while innovating convenient instant premixes, travel sachets, and patented health formulations without chemical additives.",
  },
  {
    title: "Core Values",
    eyebrow: "Foundation",
    body: "Purity and wellness first, innovation rooted in tradition, responsible farmer partnerships, and uncompromising hygienic packaging in every batch.",
  },
];

export const COMPANY_GLIMPSE = [
  { label: "Brand & Manufacturer", value: "Devamrut (Cybas Agro Nutraceuticals)" },
  { label: "Founder", value: "Mr. Chetan Sasane" },
  { label: "Established", value: "2019 • Pune, Maharashtra, India" },
  {
    label: "Production Facility",
    value: "Patas, Pune — 500 TCD 304 Stainless Steel Plant",
  },
  {
    label: "Core Product Lines",
    value: "Plain & Flavoured Jaggery, Patented Health Mixes, Tea & Coffee Premixes, Single-Serve Sachets",
  },
  {
    label: "Quality & Accreditations",
    value: "ISO 9001:2015 Certified, U.S. FDA Registered Facility & Lab-Tested Batches",
  },
];

export const QUALITY_STANDARDS = [
  {
    title: "Selected Maharashtra Sugarcane",
    description:
      "Sourced from trusted partner farms cultivating naturally ripened sugarcane, retaining iron, potassium, magnesium, and natural antioxidants.",
  },
  {
    title: "Hygienic & Controlled Processing",
    description:
      "Prepared under strict cleanliness and quality control benchmarks with zero synthetic bleaches, refined white sugar, or artificial preservatives.",
  },
  {
    title: "Patented & Lab-Tested Nutrition",
    description:
      "Flagship innovations like JVITAL and jaggery-based instant mixes undergo batch verification for balanced nutrition, aroma, and consistent solubility.",
  },
  {
    title: "Multi-Format Food-Grade Packaging",
    description:
      "Packed securely in airtight 500g jars, 900g tubs, moisture-locked pouches, and 5g–10g single-serve sachets to preserve natural freshness.",
  },
];

export const PACKAGING_FORMATS = [
  {
    format: "Airtight Kitchen Jars & Tubs",
    sizes: "425g, 500g Jar, 900g Tub",
    idealFor: "Daily household pantry use, family nutrition drinks, and regular culinary sweetening.",
  },
  {
    format: "Resealable Value Packs & Pouches",
    sizes: "250g, 450g, 500g, 1kg (500g × 2)",
    idealFor: "Instant tea & coffee premixes, halwa/daliya/kheer mixes, and bulk family consumption.",
  },
  {
    format: "Hygienic Single-Serve Sachets",
    sizes: "5g & 10g Travel Sachets",
    idealFor: "Offices, hospitality, airlines/rail travel, portion control, and quick tea breaks.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "We switched our morning tea and household sweets to Devamrut jaggery powder and basundi tea premix. The aroma is authentic and never overly processed.",
    author: "Snehal Kulkarni",
    role: "Pune, Maharashtra",
  },
  {
    quote:
      "JVITAL and the Instant Daliya mix have become staples for our family breakfast. Knowing there is no refined sugar gives genuine peace of mind.",
    author: "Rajesh Deshmukh",
    role: "Mumbai, Maharashtra",
  },
  {
    quote:
      "The 5g sugar-free jaggery sachets and 10g lemon tea sachets are practical for our office pantry and travel kits — neat, hygienic, and consistent in taste.",
    author: "Ananya Joshi",
    role: "Bengaluru, Karnataka",
  },
];
