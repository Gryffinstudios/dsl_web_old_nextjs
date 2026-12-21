export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://douglasdsl.com";

export const company = {
  name: "douglas & sons (pvt) ltd.",
  short: "dsl",
  legalName: "Douglas & Sons (Private) Limited",
  tagline: "We lead the way…!",
  phone: "+94 11 795 9900",
  phoneHref: "tel:+94117959900",
  email: "info@douglas.lk",
  careersEmail: "careers@douglas.lk",
  careersPhone: "+94 11 769 3200",
  address: "290/25, Sri Sangaraja Mawatha, Colombo 10, Sri Lanka",
  mapUrl: "https://maps.app.goo.gl/?q=290%2F25+Sri+Sangaraja+Mawatha+Colombo+10",
  // One source of truth for opening hours (the old site showed two versions).
  hours: [
    { days: "Monday – Friday", time: "8:30 AM – 4:30 PM" },
    { days: "Saturday & Sunday", time: "Closed" },
  ],
  whatsapp: "https://wa.me/94705909674",
  video: "https://youtu.be/ugBy--QKro0",
  tikiriShop: "https://tikiritoys.com/",
};

export const socials = [
  { name: "Facebook", href: "https://www.facebook.com/DSLautoparts", icon: "facebook" },
  { name: "Instagram", href: "https://www.instagram.com/dsl_douglas_and_sons", icon: "instagram" },
  { name: "YouTube", href: "https://www.youtube.com/@DouglasSonsPvtLtd", icon: "youtube" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/douglas-sons-pvt-ltd/", icon: "linkedin" },
  { name: "TikTok", href: "https://www.tiktok.com/@douglasandsons", icon: "tiktok" },
  { name: "WhatsApp", href: company.whatsapp, icon: "whatsapp" },
] as const;

export const groupCompanies = [
  { name: "douglas & sons (pvt) ltd." },
  { name: "dsl IT Solutions (pvt) ltd.", href: "/it-solutions/" },
  { name: "Ronet Marketing (pvt) ltd.", href: "/ronet-marketing/" },
  { name: "Ekway Lanka (pvt) ltd." },
  { name: "G. C. Roach (pvt) ltd." },
  { name: "dsl Marketing (pvt) ltd." },
  { name: "dsl Investments (pvt) ltd." },
  { name: "dsl Lanka (pvt) ltd." },
  { name: "Douglas Travels & Tours" },
  { name: "dsl Logistics (pvt) ltd.", href: "/supply-chain-management/" },
  { name: "dsl Tikiri Essence (pvt) ltd.", href: "/soft-toys/" },
];

export type NavLink = { label: string; href: string };
export type NavItem = NavLink & { mega?: "auto" | "industrial"; children?: NavLink[] };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Auto Parts", href: "/product-category/all-vehicles/", mega: "auto" },
  { label: "Industrial", href: "/product-category/power-hand-tools/", mega: "industrial" },
  { label: "Industrial Battery", href: "/product-category/industrial-batteries/" },
  { label: "Baby Apparel & Toys", href: "/soft-toys/" },
  {
    label: "Other Services",
    href: "/supply-chain-management/",
    children: [
      { label: "Renewable Energy", href: "/product-category/renewable-energy/" },
      { label: "Agricultural Implements", href: "/product-category/agricultural-implements/" },
      { label: "Supply Chain Management", href: "/supply-chain-management/" },
      { label: "IT Solutions", href: "/it-solutions/" },
    ],
  },
  {
    label: "About Us",
    href: "/about-us/",
    children: [
      { label: "About dsl", href: "/about-us/" },
      { label: "Our Journey", href: "/timeline/" },
      { label: "Ronet Marketing", href: "/ronet-marketing/" },
      { label: "Contact Us", href: "/contact-us/" },
    ],
  },
  {
    label: "Business Partners",
    href: "/local-partners/",
    children: [
      { label: "Local Partners", href: "/local-partners/" },
      { label: "Foreign Partners", href: "/foreign-partners/" },
      { label: "Become a Dealer", href: "/become-a-dealer/" },
    ],
  },
  { label: "News & Events", href: "/news/" },
  { label: "Careers", href: "/careers/" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Products & Services",
    links: [
      { label: "All Brands", href: "/brands/" },
      { label: "Auto Parts", href: "/product-category/all-vehicles/" },
      { label: "Motorbike Parts", href: "/product-category/motorbikes/" },
      { label: "Power & Hand Tools", href: "/product-category/power-hand-tools/" },
      { label: "Industrial Batteries", href: "/product-category/industrial-batteries/" },
      { label: "Renewable Energy", href: "/product-category/renewable-energy/" },
      { label: "Agricultural Implements", href: "/product-category/agricultural-implements/" },
      { label: "Baby Apparel & Toys", href: "/soft-toys/" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Supply Chain Management", href: "/supply-chain-management/" },
      { label: "IT Solutions", href: "/it-solutions/" },
      { label: "Ronet Marketing", href: "/ronet-marketing/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us/" },
      { label: "Our Journey", href: "/timeline/" },
      { label: "News & Events", href: "/news/" },
      { label: "Careers", href: "/careers/" },
      { label: "Contact Us", href: "/contact-us/" },
    ],
  },
  {
    title: "Business Partners",
    links: [
      { label: "Local Partners", href: "/local-partners/" },
      { label: "Foreign Partners", href: "/foreign-partners/" },
      { label: "Become a Dealer", href: "/become-a-dealer/" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms & Conditions", href: "/terms-conditions/" },
];
