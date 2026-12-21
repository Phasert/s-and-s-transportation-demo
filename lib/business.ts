export const instagram =
  "https://www.instagram.com/s_and_s_transportation_ltd/";
export const phone = "(868) 374-0138";
export const services = [
  {
    slug: "general-transport",
    title: "General transport",
    eyebrow: "GOODS & SUPPLIES",
    description:
      "Transport for everyday goods, supplies and business loads. Share your cargo details and preferred locations to plan the right transport arrangement.",
    image: "/images/flatbed-cropped.jpg",
    alt: "White dropside truck loaded with packaged goods",
    source: "https://www.instagram.com/p/DeQPoZDRWNa/",
    uses: [
      "Business stock and supplies",
      "Personal items and general goods",
      "Planned pickups and deliveries",
    ],
    mode: "route",
  },
  {
    slug: "building-materials",
    title: "Building materials",
    eyebrow: "CONSTRUCTION & PROJECTS",
    description:
      "Arrange transportation for materials such as blocks and steel for your next project. Tell us the quantity, dimensions and delivery access requirements.",
    image: "/images/actual-materials.jpg",
    alt: "Flatbed with secured concrete blocks and reinforcing steel",
    source: "https://www.instagram.com/p/DV_kB-sEbc2/",
    uses: [
      "Building supplies from a merchant",
      "Blocks and reinforcing steel",
      "Material deliveries for ongoing projects",
    ],
    mode: "route",
  },
  {
    slug: "tobago-deliveries",
    title: "Tobago deliveries",
    eyebrow: "INTER-ISLAND TRANSPORT",
    description:
      "Transport your goods to Tobago. Share your shipment, collection point, destination and preferred timing to discuss the arrangements for your delivery.",
    image: "/images/road.webp",
    alt: "Winding tropical road viewed from above, illustrative photograph",
    source: "https://www.instagram.com/reel/DdDGTVtRqSD/",
    uses: [
      "Goods destined for Tobago",
      "Business supplies between islands",
      "Scheduled delivery enquiries",
    ],
    mode: "inter-island",
  },
] as const;
export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Values", href: "/our-values" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];
export const values = [
  {
    title: "Punctuality",
    body: "Respecting your time through thoughtful planning and clear discussions about scheduling.",
    detail:
      "Every move has a timeline. Understanding preferred collection dates, delivery windows and access requirements helps us plan the journey around what matters to you.",
  },
  {
    title: "Efficiency",
    body: "Taking a practical approach to every load, from collection to delivery.",
    detail:
      "We believe transport begins with the right information. Knowing the cargo, dimensions and locations helps shape an appropriate transport arrangement and a more straightforward experience.",
  },
  {
    title: "Commitment",
    body: "Keeping the requirements of each job at the centre of the transport experience.",
    detail:
      "Whether it is everyday goods, building supplies or a delivery to Tobago, our focus is understanding the job and giving the details the attention they deserve.",
  },
  {
    title: "Communication",
    body: "An open conversation about the job, its requirements and the next steps.",
    detail:
      "Clear communication helps customers and transport providers work together. Sharing the details early makes it easier to discuss timing, availability and the practical arrangements for your load.",
  },
] as const;
export const gallery = [
  {
    src: "/images/flatbed-cropped.jpg",
    title: "Loaded dropside truck",
    category: "Company photograph",
    source: "https://www.instagram.com/p/DeQPoZDRWNa/",
  },
  {
    src: "/images/actual-materials.jpg",
    title: "Materials in transit",
    category: "Company photograph",
    source: "https://www.instagram.com/p/DV_kB-sEbc2/",
  },
  {
    src: "/images/actual-small.jpg",
    title: "Covered general goods",
    category: "Company photograph",
    source: "https://www.instagram.com/p/DM0ads2RLCU/",
  },
  {
    src: "/images/road.webp",
    title: "The road ahead",
    category: "Illustrative photograph",
    source: null,
  },
  {
    src: "/images/hero.webp",
    title: "Driven by the journey",
    category: "Illustrative photograph",
    source: null,
  },
  {
    src: "/images/detail.webp",
    title: "The details matter",
    category: "Illustrative photograph",
    source: null,
  },
];
