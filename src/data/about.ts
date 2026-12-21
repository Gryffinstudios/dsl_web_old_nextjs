export type Person = { name: string; role: string; companies?: string[]; image: string };

export const board: Person[] = [
  { name: "Saroj Perera", role: "Chairman / Managing Director", image: "frame-1984078261" },
  { name: "Kanchana Perera", role: "Director", image: "kanchana-perera" },
  {
    name: "Gayara Perera",
    role: "Director – Product Development and Innovation",
    companies: ["dsl Lanka (Pvt) Ltd", "dsl Tikiri Essence (Pvt) Ltd"],
    image: "gayara",
  },
  { name: "Jayan Perera", role: "Director", image: "jayan-perera" },
  { name: "Dr. Dulip Perera", role: "Director", image: "dr-dulip-perera" },
  { name: "Jayendra Pinidiyapathirage", role: "Joint Managing Director", image: "jayendra-pinidiyapathirage" },
  { name: "Suren Rajanathan", role: "Group Executive Director", image: "suren-rajanathan" },
  { name: "Mangala Goonetileke", role: "Group Executive Director", image: "mangala-goonetileke" },
  // The old site showed this card under the name "Mangala Goonetileke"; the photo is Duminda Ranasinghe.
  {
    name: "Duminda Ranasinghe",
    role: "Director",
    companies: ["douglas & sons (pvt) ltd", "Ronet Marketing (Pvt) Ltd"],
    image: "duminda-ranasinghe",
  },
  { name: "Srimal Dabarera", role: "Director", companies: ["douglas & sons (pvt) ltd", "Ekway Lanka (Pvt) Ltd"], image: "srimal-dabarera" },
  { name: "Ruwan Pandithage", role: "Director", companies: ["douglas & sons (pvt) ltd", "Ekway Lanka (Pvt) Ltd"], image: "ruwan-pandithage" },
  { name: "Dineka Withanachchi", role: "Director – Finance", image: "dineka-withanachchi" },
  {
    name: "Ajith Perera",
    role: "Director / Chief Executive Officer",
    companies: ["dsl Lanka (Pvt) Ltd", "dsl Tikiri Essence (Pvt) Ltd"],
    image: "ajith-perera",
  },
  { name: "Inoka Liyanagama", role: "Non-Executive Director", companies: ["dsl Lanka (Pvt) Ltd"], image: "inoka-liyanagama" },
  { name: "Maxwell Fernando", role: "Non-Executive Director", companies: ["douglas & sons (pvt) ltd"], image: "maxwell-fernando-1" },
  { name: "Manjula Sirimane", role: "Non-Executive Director", companies: ["douglas & sons (pvt) ltd"], image: "bod-manjula-sirimane" },
  { name: "Yudhishtran Kanagasabai", role: "Non-Executive Director", companies: ["douglas & sons (pvt) ltd"], image: "yudhishtran-kanagasabai-1" },
];

export const management: Person[] = [
  { name: "Dhammika Jayaweera", role: "Senior General Manager – Tyre", image: "dhammika-jayaweera" },
  { name: "Neranjan Jayasinghe", role: "Senior General Manager – Energy Division", image: "neranjan-jayasinghe" },
  { name: "Nadira Perera", role: "General Manager – IT & Digital Transformation", image: "nadira-perera" },
  { name: "Udaya Batawala", role: "Deputy General Manager – Tyre", image: "udaya-batawala" },
  { name: "Haritha Nanayakkara", role: "Deputy General Manager – Supply Chain", image: "haritha-nanayakkara" },
  { name: "Pradeep Gamage", role: "Deputy General Manager – People & Culture", image: "pradeep-gamage" },
  { name: "Shantha Perera", role: "Assistant General Manager – Auto Parts", image: "shantha-perera-1-1" },
  { name: "Sunil Rathnaweera", role: "Assistant General Manager – Auto Parts", image: "sunil-rathnaweera" },
  { name: "Lahiru Madushanka", role: "Assistant General Manager – Internal Audit", image: "lahiru-managment-team" },
];

export type Award = { year?: string; title: string; image: string };

/** Newest first. Titles cleaned of the old site's typos. */
export const awards: Award[] = [
  { year: "2026", title: "Great Workplaces for Young Talent in Sri Lanka", image: "20-great-workplaces" },
  { year: "2026", title: "#72 in Asia’s Best Small & Medium Workplaces", image: "72-in-asias-best-small-medium-workplaces" },
  { year: "2026", title: "Best Workplaces in Sri Lanka", image: "best-work-places-in-sri-lanka-2026" },
  { year: "2025", title: "Best Workplaces in Sri Lanka", image: "2025-logo-best-workplaces-in-sri-lanka-4" },
  { year: "2025", title: "The Great HR Award", image: "great-hr-1" },
  { year: "2024", title: "Best Workplace – Great Place to Work", image: "best-work-place-great-place-to-work-2024-scaled" },
  { year: "2024", title: "Company with Great Managers", image: "company-with-great-manager-2024" },
  {
    year: "2024",
    title: "Appreciation of the Invaluable Contribution Extended to Make a Highly Successful Fox Hill Supercross",
    image: "appreciation-of-the-invaluable-contribution-extended-to-make-2",
  },
  { year: "2023", title: "KYB Certificate of Appreciation for Dedication & Tireless Effort in Support", image: "kyb-certificate-of-appreciation-for-dedication-tireless-effo-2" },
  { year: "2023", title: "Authorised Business Partner for Suprajit Products", image: "authorised-business-partner-for-suprajit-products" },
  { year: "2022", title: "Toyo Certificate of Appreciation to dsl", image: "toyo-certificate-of-appreciation-to-dsl-2022" },
  { year: "2022", title: "Livguard Founder Award Winner – International Business", image: "livguard-funder-award-winner-international-business-2022-sca" },
  { year: "2021", title: "Gabriel Certificate of Appreciation", image: "gabriel-certificate-of-appreciation" },
  { year: "2021", title: "NGK NTK Certificate of Appreciation", image: "ngk-ntk-certificate-of-appreciation-2021-scaled" },
  { year: "2021", title: "NTN Bearing Certificate of Appreciation", image: "ntn-bearing-certification-of-appreciation" },
  { year: "2020", title: "Achievement Award 2019/2020", image: "achievement-award-20192020" },
  { year: "2020", title: "SUN Brand Appreciation Award", image: "sun-brand-appreciation-award-2020-scaled" },
  {
    year: "2020",
    title: "Yuasa Certificate in Recognition of Dedication & Commitment in Achievement of Annual Target",
    image: "yuasa-certification-in-recognition-of-dedication-commitment-2",
  },
  { year: "2020", title: "Certificate of Appreciation on Winning the Star Performer", image: "certificate-of-appreciation-on-winning-the-star-performer-20" },
  { year: "2020", title: "KYB Official Distribution Certification", image: "kyb-official-distribution-certification-2020-scaled" },
  { year: "2020", title: "Livguard – Winning the Star Performer", image: "livguard-on-winning-the-star-performer-2020-scaled" },
  { year: "2019", title: "Distributor Conference Pattaya – Esteemed Partner to dsl", image: "distributor-conference-pattaya-esteemed-partner-to-dsl-2019-2" },
  { year: "2018", title: "Gabriel Certificate of Appreciation", image: "director-douglas-and-sons-private-limted" },
  { year: "2018", title: "Livguard Founder Award – Sri Lanka No. 1", image: "livguard-founder-award-sri-lanka-no-1-2018-scaled" },
  { year: "2016", title: "Award on Achieving Targets & Participation – Mitsuboshi Belting Distributors Meeting", image: "award-on-achieving-targets-participation-of-mitsuboshi-belti" },
  { year: "2016", title: "FBK Systems Sdn Bhd Appreciation Award", image: "fbk-systems-sdn-bhd-appreciation-award" },
  { year: "2016", title: "PLT Tyres Distributor APAC Emerging Markets – First Runner-Up", image: "plt-tyres-distributor-apac-emerging-markets-first-runner-up-2" },
  { year: "2016", title: "FBK Appreciation Award", image: "fbk-appreciation-award" },
  { year: "2015", title: "Meritor Best Aftermarket Award – Merit", image: "13-no-need-scaled" },
  { year: "2014", title: "NGK Appreciation on dsl Support at the Seminar", image: "ngk-appreciation-on-dsl-support-at-the-seminar-2014-scaled" },
  { year: "2012", title: "Appreciation Award: Significant Contribution to the Growth & Success of Exedy", image: "appreciation-award-significant-contribution-to-the-growth-su" },
  { year: "2008", title: "Achieving Targets & Participation – Mitsuboshi Belting Distributors Meeting", image: "achieving-targets-participation-of-mitsuboshi-belting-distri-2" },
  { year: "2005", title: "Award for Achieving Targets & Participation – Mitsuboshi Belting Distributors Meeting", image: "award-for-achieving-targets-participation-of-mitsuboshi-belt" },
  { title: "Union Japan Certificate of Appreciation", image: "union-japan-certification-of-appreciation-1" },
];

/** The four highlighted on the home page. */
export const featuredAwards: Award[] = [
  { year: "2018", title: "Gabriel Certificate of Appreciation", image: "director-douglas-and-sons-private-limted" },
  { year: "2020", title: "Achievement Award 2019/2020", image: "achievement-award-2019-2020-2020" },
  { year: "2021", title: "Gabriel Certificate of Appreciation", image: "director-douglas-and-sons-private-limted-3" },
  { year: "2012", title: "Appreciation Award: Significant Contribution to the Growth & Success of Exedy", image: "director-douglas-and-sons-private-limted-4" },
];
