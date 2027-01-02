const img = (src: string, alt: string, position = "50% 50%") => ({ src, alt, position });

export const aboutPage = {
  intro: {
    kicker: "About",
    title: "Sales taught me people.",
    subtitle: "Building taught me everything else.",
    lead: "Two countries and a few companies later, the method hasn't changed. Show up prepared. Tell the truth. Close it clean.",
    image: img(
      "/images/portraits/about-sofa.jpg",
      "Navid Rashid seated on a cream sofa in a black suit against a grey panelled wall",
    ),
    facts: [
      { value: "$250M+", label: "USD career deal volume" },
      { value: "Top 2%", label: "of agents in Canada, twice" },
      { value: "Bilingual", label: "English and Kurdish" },
    ],
  },
  /** One photo, a few sentences and at most one number each. */
  chapters: [
    {
      id: "origin",
      label: "Origins",
      title: "I come from humble beginnings.",
      text: [
        "I'm Kurdish by descent. I moved to Canada when I was two, and Dubai is home now. I didn't grow up with much, and I don't say that for sympathy. It's the reason I work the way I do.",
        "I tell the truth, even when a softer answer would be easier. And I almost always give more than I get.",
      ],
      image: img(
        "/images/portraits/hero-toronto.jpg",
        "Navid Rashid in a camel coat walking in downtown Toronto with the CN Tower behind him",
        "50% 42%",
      ),
    },
    {
      id: "sales",
      label: "First sales",
      title: "I started selling at 16.",
      text: [
        "Phone plans and home services, from a kiosk in a busy mall. I started with nothing, and it taught me the only edge that lasts: keep moving.",
      ],
      facts: [{ value: "No. 1", label: "in sales in every corporate role I've held" }],
      image: img(
        "/images/portraits/about-glentel.jpg",
        "A young Navid Rashid selling phones at a busy Glentel mall kiosk",
        "70% 40%",
      ),
    },
    {
      id: "toronto",
      label: "Toronto, 2017",
      title: "Then I found real estate.",
      text: [
        "I closed $20M USD in my first year selling homes that didn't exist yet. There was nothing to walk through, only floor plans, a model and my word.",
        "From there I moved into resale, became Head of Sales at Ferrow and led sales on two launches, while still closing my own deals.",
      ],
      facts: [
        { value: "$25M", label: "USD, the largest deal of my career" },
        { value: "Top 2%", label: "of agents in Canada, 2021 and 2022" },
      ],
      image: img(
        "/images/portraits/about-showroom.jpg",
        "Navid Rashid standing beside a condo model in a sales gallery",
        "50% 40%",
      ),
    },
    {
      id: "vvs",
      label: "VVS Vapes, 2019",
      title: "I built a company too.",
      text: [
        "At 21 I opened VVS Vapes, a store and café that doubled as a brand incubator. We launched 30 brands with partner labs and won an award for the storefront. Then I sold it.",
        "The point was never only to open a store. It was to prove I could build a brand end to end.",
      ],
      facts: [{ value: "$600K+", label: "USD revenue in year one" }],
      image: img(
        "/images/vvs-vapes/store-lounge.jpg",
        "The VVS Vapes store, with its street-art mural and lit product shelves",
      ),
    },
    {
      id: "dubai",
      label: "Dubai, 2023",
      title: "Then I moved to Dubai.",
      text: [
        "I advised Canadian investors on more than AED 100M in transactions. Then I was recruited to lead sales on the first JW Marriott-branded residences on Dubai Islands: the team, the pricing and the launch.",
      ],
      facts: [{ value: "AED 400M", label: "gross development value, JW Marriott Residences" }],
      image: img(
        "/images/portraits/gallery-dubai-penthouse.jpg",
        "Navid Rashid in a Dubai penthouse overlooking the skyline",
        "62% 50%",
      ),
    },
  ],
  building: {
    label: "Now",
    title: "I used to scale my work with software.",
    subtitle: "Now software is the work.",
    text: "Keybox shows the future skyline of Dubai in 3D. Vessbook brings oil tanker deals onto one platform. And Pay Bill turns the fight over the dinner bill into a real one.",
    cta: { label: "See my work", href: "/work" },
  },
  beyond: {
    title: "Away from the desk.",
    items: [
      { title: "I make my own content.", text: "I write, shoot and edit it myself, so people arrive already knowing how I think." },
      { title: "I love the stage.", text: "I speak in public, from launch nights to the sales floor." },
      { title: "I pass it on.", text: "I make time to motivate the younger generation coming up behind me." },
    ],
  },
  record: {
    title: "The full record.",
    subtitle: "Roles, in order.",
  },
  close: {
    title: "Let's talk.",
    lead: "Based in Dubai. A role, a partnership or just a question, reach me whichever way suits you.",
  },
} as const;
