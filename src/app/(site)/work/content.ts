const img = (src: string, alt: string, width: number, height: number) => ({
  src,
  alt,
  width,
  height,
});

/** Something worth pointing out about a project. With an image it gets a large tile, without one a smaller one. */
export type Highlight = { title: string; text: string; label?: string; image?: ReturnType<typeof img> };

export const workPage = {
  hero: {
    title: "Work.",
    subtitle: "Built, launched and sold.",
    lead: "I turn ideas into products, and launches into sales. Here's the work I'm proudest of.",
  },
  /** Small versions for the fan of pictures at the top, so they show straight away. */
  fan: ["/images/work/jw-stage.webp", "/images/work/paybill-fan.webp", "/images/work/keybox-marina.webp"],
  built: { id: "built", title: "Built." },
  keybox: {
    slug: "keybox",
    name: "Keybox",
    role: "Founder & CEO",
    period: "2025 to now",
    line: "The UAE's first dedicated off-plan property portal.",
    problem:
      "Buying off-plan means choosing a home that doesn't exist yet, usually from brochures and scattered information.",
    did: [
      "Led product, design and technology from idea to launch.",
      "Created a live 3D map of Dubai, Abu Dhabi and Ras Al Khaimah.",
      "Designed it for buyers and brokers, in English and Arabic.",
    ],
    results: [
      { value: "2,200+", label: "registered members in the first 35 days" },
      { value: "3", label: "emirates on one live 3D map" },
      { value: "Zero", label: "ad spend" },
    ],
    card: img("/images/work/keybox-card.webp", "Off-plan towers highlighted in red on the Keybox 3D map of Dubai", 1700, 918),
    map: img("/images/work/keybox-map.webp", "The Keybox 3D map of Downtown Dubai, with off-plan towers highlighted in red", 2200, 1238),
    mapPhone: img("/images/work/keybox-map-phone.webp", "The Keybox 3D map of Downtown Dubai on a phone", 900, 1125),
    highlights: [
      {
        title: "Future towers, modelled one by one",
        text: "More than 1,000 off-plan projects have their own 3D design, each drawn individually and placed on its real plot. Buyers see the building before it exists.",
        image: img("/images/work/keybox-tower.webp", "A curved off-plan tower in Business Bay, modelled floor by floor in red on the Keybox map", 1400, 875),
      },
      {
        title: "The view and the sun, before you buy",
        text: "Pick a floor and look out from it. Move the sun and watch the shadows change from morning to evening.",
        image: img("/images/work/keybox-sun.webp", "Downtown Dubai on the Keybox map in the morning, at midday and in the evening, with the shadows moving", 1400, 875),
      },
      {
        title: "Public profiles for brokers",
        text: "Verified brokers get their own page to show their expertise, with a track record of sales that Keybox has checked.",
        label: "Example",
        image: img("/images/work/keybox-broker-profile.webp", "An example Keybox broker profile, with a verified badge and verified off-plan sales", 1080, 675),
      },
      {
        title: "A design you haven't seen before",
        text: "No endless lists. Launches, projects and market data are laid out so anyone can take them in quickly and find the right home.",
        image: img("/images/work/keybox-home.webp", "The Keybox home page, with the newest Dubai launches", 1600, 900),
      },
      {
        title: "Serious protection",
        text: "Built-in protection keeps bots and scrapers out, so the data stays safe.",
      },
      {
        title: "A portfolio tracker for buyers",
        text: "What they've paid, what's left, when they get the keys and an estimate of what each home is worth today.",
      },
    ],
    cta: { label: "Visit keybox.ae", href: "https://keybox.ae" },
  },
  paybill: {
    slug: "pay-bill",
    name: "Pay Bill:",
    nameEnd: "Fight for the Bill",
    role: "Creator",
    period: "2027",
    line: "Two uncles. One bill. Nobody leaves until somebody pays.",
    idea: "Everyone knows the fight over who pays for dinner. I turned it into a real one.",
    did: [
      "Designed and built a 3D fighting game that runs in the browser, with nothing to download.",
      "Six characters, four places, and single player or online multiplayer with a public ranking.",
      "Every character has a voice and accent.",
    ],
    title: img("/images/work/paybill-title.webp", "The Pay Bill title screen: a furious cartoon uncle shouting and waving a fistful of cash", 1800, 1125),
    highlights: [
      {
        title: "Six uncles, six ways to fight",
        text: "Each has his own style and special move. Abu Khalid fakes a bathroom trip. Zio Enzo drinks one tiny coffee, then lands seven slaps in a second.",
        image: img("/images/work/paybill-uncles.webp", "The Choose your uncle screen, with six cartoon uncles and their special moves", 1400, 875),
      },
      {
        title: "Break it and it's on the bill",
        text: "Every glass, plate and table that gets smashed is added to the total while you fight.",
        image: img("/images/work/paybill-fight-1.webp", "Zio Enzo kicks Abu Khalid in the Arabic Restaurant while the bill climbs to $119", 1600, 1000),
      },
      {
        title: "Fourteen combos, all about dinner",
        text: "Split the Bill. Tip Included. Check, Please. Six of them belong to just one uncle.",
        image: img("/images/work/paybill-fight-2.webp", "Abu Samir leaps at Sharma Ji in the Fancy Restaurant, telling him to keep his money for the kids", 1600, 1000),
      },
      {
        title: "Four places to lose an argument",
        text: "From a shawarma shop with plastic chairs to a restaurant where the water costs more than your shoes.",
        image: img("/images/work/paybill-places.webp", "The Where are we eating screen: Shawarma Shop, Arabic Restaurant, Fancy Restaurant and Karak Stop", 1400, 875),
      },
      {
        title: "Play in seconds",
        text: "Send a friend a link or press Play anyone. No app, no email and no password.",
      },
      {
        title: "A ranking of generosity",
        text: "Win online and the bill you paid counts. The public ranking shows who has paid the most.",
      },
      {
        title: "Voices with character",
        text: "Dozens of recorded lines, each spoken in that uncle's own accent.",
      },
    ],
    outcome: "An original idea, live for anyone to play in the browser.",
    cta: { label: "Play the game", href: "https://fightforthebill.com" },
  },
  tools: {
    name: "Broker intelligence",
    tag: "Private demo on request",
    line: "Hours of property research, done in minutes.",
    did: "Designed and built a private workspace with building briefs, unit lookup, a CRM and AI-assisted content.",
    image: img("/images/work/tools-brief.webp", "A building brief for a made-up tower, with sample prices, rents and sales by unit size", 1700, 1179),
  },
  trading: {
    name: "Automated trading",
    tag: "Private",
    line: "Strategies that are tested before they are trusted.",
    did: "Designed and built a private system for automated trading, with testing and safety checks built in.",
    alt: "Abstract illustration: a line moving between two dotted lines",
  },
  vessbook: {
    slug: "vessbook",
    name: "Vessbook",
    role: "CTO & Co-Founder",
    period: "2026 to now",
    line: "A simpler way to charter oil tankers.",
    problem:
      "Chartering still runs on phone calls and scattered messages. Vessbook brings owners, brokers and traders onto one platform.",
    did: [
      "Led product design and development.",
      "Took a business run on calls and chats and gave it one clear process.",
    ],
    image: img("/images/work/vessbook.webp", "The Vessbook home page, with two oil tankers at sea", 2200, 1238),
    highlights: [
      {
        title: "One deal, one room",
        text: "Broker, owner and charterer share one thread for every message, document and signature, from the first inquiry to the signed deal.",
        image: img("/images/work/vessbook-steps.webp", "How Vessbook works: find a vessel, negotiate in one room, then follow the voyage", 1400, 875),
      },
      {
        title: "Eight calculators on one desk",
        text: "Freight, voyage costs, bunkers, laytime and more. The sums that usually live in old spreadsheets, in one place.",
        image: img("/images/work/vessbook-tools.webp", "The Vessbook desk tools, eight calculators for a chartering desk", 1400, 875),
      },
      {
        title: "A view for every side",
        text: "Brokers, owners and charterers each get a dashboard built around how they work.",
      },
      {
        title: "Paperwork once, not every time",
        text: "Company documents and certificates are uploaded once and reused on every deal, with alerts before anything expires.",
      },
      {
        title: "Real shipping routes",
        text: "The route planner follows real sea lanes, including canals and straits, and works out the arrival time.",
      },
    ],
    outcome: "A full platform for a complex industry, with its desk tools already free to use.",
    cta: { label: "Visit vessbook.com", href: "https://vessbook.com" },
  },
  /** `icon` names a logo in public/images/work/tools.svg. Skills without a logo have none. */
  skills: {
    id: "tools",
    title: "Tools.",
    subtitle: "What I work with.",
    groups: [
      {
        name: "AI and automation",
        size: "ai",
        tools: [
          { name: "AI agents" },
          { name: "Workflow automation" },
          { name: "Language models" },
          { name: "Prompt design" },
          { name: "AI voice" },
        ],
      },
      {
        name: "Code and data",
        size: "third",
        tools: [
          { name: "Python", icon: "python" },
          { name: "TypeScript", icon: "typescript" },
          { name: "SQL" },
          { name: "PostgreSQL", icon: "postgresql" },
          { name: "Google Analytics", icon: "google-analytics" },
        ],
      },
      {
        name: "Cloud",
        size: "third",
        tools: [
          { name: "AWS", icon: "aws" },
          { name: "Cloudflare", icon: "cloudflare" },
          { name: "Vercel", icon: "vercel" },
          { name: "AWS Amplify", icon: "aws-amplify" },
          { name: "GitHub", icon: "github" },
        ],
      },
      {
        name: "Web, 3D and maps",
        size: "half",
        tools: [
          { name: "React", icon: "react" },
          { name: "Next.js", icon: "next-js" },
          { name: "Node.js", icon: "node-js" },
          { name: "Three.js", icon: "three-js" },
          { name: "Tailwind CSS", icon: "tailwind-css" },
          { name: "Mapbox", icon: "mapbox" },
          { name: "MapLibre", icon: "maplibre" },
        ],
      },
      {
        name: "Design and video",
        size: "half",
        tools: [
          { name: "Photoshop", icon: "photoshop" },
          { name: "Illustrator", icon: "illustrator" },
          { name: "Final Cut Pro" },
          { name: "Product design" },
        ],
      },
      {
        name: "Leadership and strategy",
        size: "leadership",
        tools: [
          { name: "Executive communication" },
          { name: "Shareholder relations" },
          { name: "Investor presentations" },
          { name: "Public speaking" },
          { name: "Sales leadership" },
          { name: "Team building" },
          { name: "Go-to-market strategy" },
          { name: "Pricing strategy" },
          { name: "High-value negotiation" },
          { name: "Developer relations" },
          { name: "Brand and creative direction" },
          { name: "Performance marketing" },
        ],
      },
    ],
  },
  sold: { id: "sold", title: "Sold.", subtitle: "Three launches, run from the inside." },
  projects: [
    {
      id: "jw-marriott",
      name: "JW Marriott Residences",
      place: "Dubai Islands, Dubai",
      client: "CG Developers",
      role: "Sales Director",
      period: "2025 — 2026",
      card: { value: "AED 400M", label: "gross development value" },
      headline: "The first JW Marriott-branded private residences on Dubai Islands.",
      stats: [
        { value: "AED 400M", label: "gross development value" },
        { value: "First", label: "JW Marriott-branded residences on Dubai Islands" },
      ],
      highlights: [
        { title: "A sales team from zero", text: "Built the sales team from the ground up." },
        { title: "Pricing at the top", text: "Set the luxury pricing and built the pipeline of buyers behind it." },
        { title: "The wider market on board", text: "Got brokers from across the market behind the project." },
        { title: "In the room with ownership", text: "Ran the ownership meetings and presented to investors." },
        { title: "Launch day, led", text: "Led the launch activations." },
      ],
      photos: [
        img(
          "/images/portraits/gallery-jw-marriott.jpg",
          "Navid Rashid presenting the JW Marriott Residences at Dubai Islands",
          3584,
          4800,
        ),
        img(
          "/images/portraits/gallery-jw-groundbreaking.jpg",
          "JW Marriott Residences groundbreaking ceremony with CG Developers at Dubai Islands",
          4032,
          3024,
        ),
      ],
    },
    {
      id: "8188-yonge",
      name: "8188 Yonge",
      place: "Toronto",
      client: "Constantine",
      role: "Senior Sales Manager",
      period: "2020 — 2021",
      card: { value: "90%", label: "sold in 120 days" },
      headline: "Retained by the developer to lead sales.",
      stats: [
        { value: "90%", label: "sold in 120 days" },
        { value: "25+", label: "units brokered personally" },
        { value: "10%+", label: "of the building, on my own" },
      ],
      highlights: [
        { title: "Trusted by the developer", text: "Constantine retained me to lead sales for the whole building." },
        { title: "A network, not just a team", text: "Built and ran the outside broker network that carried the project to 90% sold in 120 days." },
        { title: "Leading and selling", text: "Personally brokered 25+ units, more than 10% of the building, while running the launch." },
        { title: "Recognised for it", text: "Received the Outstanding Achievement award for 8188 Yonge in 2020." },
      ],
      photos: [
        img(
          "/images/portraits/gallery-8188-yonge-groundbreaking.jpg",
          "8188 Yonge Street groundbreaking ceremony with Constantine and Trulife Developments",
          1440,
          1440,
        ),
        img(
          "/images/portraits/gallery-8188-yonge-award.jpg",
          "Outstanding Achievement award for Navid Rashid at 8188 Yonge Street, 2020",
          6000,
          4000,
        ),
      ],
    },
    {
      id: "hills-on-bayview",
      name: "Hills on Bayview",
      place: "Toronto",
      client: "Armour Heights Developments",
      role: "Senior Sales Manager",
      period: "2021",
      card: { value: "$125M+", label: "USD in sales" },
      headline: "Closed out the townhome development.",
      stats: [
        { value: "100+", label: "units" },
        { value: "$125M+", label: "USD in sales" },
      ],
      highlights: [
        { title: "Closed out the development", text: "100+ townhome units and more than $125M USD in sales." },
        { title: "On the developer's side", text: "Ran the in-house sales operation alongside the development team." },
        { title: "Brokers and buyers together", text: "Handled broker relations and guided clients through their consultations." },
      ],
      photos: [
        img(
          "/images/portraits/work-hills-model.jpg",
          "Navid Rashid pointing at the Hills on Bayview townhome model in the sales centre",
          1500,
          2000,
        ),
        img(
          "/images/portraits/work-hills-render.jpg",
          "Rendering of the Hills on Bayview townhomes",
          1200,
          800,
        ),
      ],
    },
  ],
  record: {
    id: "awards",
    title: "Awarded.",
    subtitle: "Recognition along the way.",
    items: [
      { look: "gold", value: "Top 2%", label: "of agents in Canada, 2021 and 2022" },
      { look: "diamond", value: "Diamond", label: "Award, 2022" },
      { look: "emerald", value: "Emerald", label: "Award, 2021" },
      { look: "silver", value: "Top 5%", label: "of agents in Canada, 2020" },
    ],
  },
  experience: {
    title: "This is only part of the story.",
    line: "Every role and company, from Toronto to Dubai, is on my About page.",
    label: "See my full experience",
    href: "/about#roles",
  },
  cta: {
    title: "Have something worth building?",
    line: "I'm open to leading AI, technology and product work in the UAE.",
    label: "Get in touch",
    href: "/#contact",
    portrait: img("/images/portraits/navid-hero2.png", "Navid Rashid in a black T-shirt with his arms crossed", 1200, 1800),
  },
} as const;

/** Every project with its own page, in the order the "Next project" link follows. */
export const workSlugs = [
  workPage.keybox.slug,
  workPage.paybill.slug,
  workPage.vessbook.slug,
  ...workPage.projects.map((project) => project.id),
];

/** What a project page needs for its title, share image and the link to it. */
export function workSummary(slug: string) {
  const { keybox, paybill, vessbook, projects } = workPage;
  if (slug === keybox.slug) return { name: keybox.name, line: keybox.line };
  if (slug === paybill.slug) return { name: `${paybill.name} ${paybill.nameEnd}`, line: paybill.line };
  if (slug === vessbook.slug) return { name: vessbook.name, line: vessbook.line };
  const project = projects.find((item) => item.id === slug);
  return project ? { name: project.name, line: project.headline } : null;
}
