export const siteConfig = {
  name: "LayerKenzy",
  email: "isthatkenzy@gmail.com",
  xUrl: "https://x.com/LayerKenzy",
  telegramUrl: "https://t.me/layerkenzy",
  telegramHandle: "@layerkenzy",
  linkedInUrl: "",
  instagramUrl: "",
  title: "LayerKenzy — Creator, Marketer, Growth",
  description:
    "Social Media Manager, Growth Marketer & Content Strategist specializing in Web3. Helping brands grow through creator-led storytelling and organic distribution.",
  sidebarLabel: "WEB3 CREATOR — INDEX 2026",
};

export const brands = [
  "Cineflicks",
  "Nowory",
  "Bitget Wallet",
  "Stellar",
  "Aptos",
  "Bybit",
  "Ledger",
  "Huddle01",
  "HeyElsa AI",
  "Avantis",
  "Indian Blockchain Week",
] as const;

export const skills = [
  "Social Media Management",
  "Growth Marketing",
  "Creator Marketing",
  "GTM Strategy",
  "Content Strategy",
  "Short-form Video Production",
  "Community Building",
] as const;

export const services = [
  {
    number: "01",
    title: "Social Media Management & Strategy",
    description:
      "End-to-end social presence for Web3 brands — content calendars, platform strategy, and community-first storytelling that compounds over time.",
    accent: "coral",
  },
  {
    number: "02",
    title: "Creator Marketing & Campaign Execution",
    description:
      "Creator-led campaigns that turn product moments into cultural ones — briefing, coordination, and distribution built for reach and trust.",
    accent: "amber",
  },
  {
    number: "03",
    title: "Go-to-Market Strategy for Web3 Products",
    description:
      "Launch playbooks from awareness to adoption — positioning, narrative, launch assets, and ecosystem amplification for crypto products.",
    accent: "teal",
  },
  {
    number: "04",
    title: "Content Strategy & Short-Form Video",
    description:
      "Educational and cinematic short-form that makes complex tech feel clear — scripts, creative direction, and production for social-first formats.",
    accent: "violet",
  },
] as const;

export const caseStudies = [
  {
    client: "Bitget Wallet",
    role: "Creator, marketing & community growth",
    work: "Produced educational and promotional content on wallet features and ecosystem updates. Drove community engagement through creator-focused campaigns and storytelling.",
    outcome:
      "Expanded product visibility and community engagement across the Bitget Wallet ecosystem.",
    videoUrl: "https://x.com/LayerKenzy/status/2079205386046054439?s=20",
  },
  {
    client: "Stellar",
    role: "Singularity Residency, Goa & Build Station, Delhi",
    work: "Designed and executed GTM strategy for products built during Stellar ecosystem programs. Created launch assets and creator content; represented projects via demos and presentations.",
    outcome:
      "Helped residency and build-station products go from build to launch-ready narrative and visibility.",
    videoUrl: undefined,
  },
  {
    client: "Bybit",
    role: "Official contract creator — India's First IRL Trading Competition",
    work: "Selected as an official contract creator to cover the event. Produced cinematic event coverage and social-first storytelling designed to maximize reach.",
    outcome:
      "Delivered high-impact event storytelling built to maximize reach and brand presence.",
    videoUrl: undefined,
  },
] as const;

export type Accent = "coral" | "amber" | "teal" | "violet" | "gold";

export type WorkItem = {
  id: string;
  number: string;
  title: string;
  titleItalic?: string;
  titleAfter?: string;
  subtitle?: string;
  badge: string;
  tags: string[];
  client: string;
  date: string;
  views?: string;
  videoUrl: string;
  /** Direct MP4 for muted in-view playback */
  mediaSrc: string;
  thumbnail: string;
  accent: Accent;
};

/** Featured films — Cineflicks, Nowory, Opaque, Bitget, Ledger, Crash breakdown, IBW, Aptos */
export const works: WorkItem[] = [
  {
    id: "cineflicks",
    number: "01",
    title: "Watch content. ",
    titleItalic: "Earn tokens.",
    subtitle: "Cineflicks — streaming that pays you back",
    badge: "PRODUCT STORY",
    tags: ["PRODUCT STORY", "CINEFLICKS"],
    client: "CINEFLICKS",
    date: "AUG 2026",
    views: "269 VIEWS",
    videoUrl: "https://x.com/LayerKenzy/status/2093728540743381038?s=20",
    mediaSrc: "/videos/cineflicks.mp4",
    thumbnail:
      "https://pbs.twimg.com/amplify_video_thumb/2093728429376233472/img/29W8Nk1PboiIZi6W.jpg",
    accent: "coral",
  },
  {
    id: "nowory",
    number: "02",
    title: "Don't judge a project ",
    titleItalic: "by its token",
    subtitle: "Nowory — built around Indian crypto users",
    badge: "PRODUCT STORY",
    tags: ["PRODUCT STORY", "NOWORY"],
    client: "NOWORY",
    date: "AUG 2026",
    views: "3.7K VIEWS",
    videoUrl: "https://x.com/LayerKenzy/status/2092997382627787209?s=20",
    mediaSrc: "/videos/nowory.mp4",
    thumbnail:
      "https://pbs.twimg.com/amplify_video_thumb/2092997238515707904/img/hi9t-zlietoRx6Hb.jpg",
    accent: "teal",
  },
  {
    id: "opaque",
    number: "03",
    title: "Why should everyone see ",
    titleItalic: "your balance?",
    subtitle: "opaque protocol — privacy payments, coming soon",
    badge: "GTM / CREATIVE",
    tags: ["PRODUCT STORY", "OPAQUE", "STELLAR"],
    client: "OPAQUE PROTOCOL",
    date: "JAN 2026",
    views: "3.8K VIEWS",
    videoUrl: "https://x.com/opaque_protocol/status/2017446212996370566?s=20",
    mediaSrc: "/videos/opaque.mp4",
    thumbnail:
      "https://pbs.twimg.com/amplify_video_thumb/2017446078275342336/img/dpOnpDvj4hIRu6B5.jpg",
    accent: "gold",
  },
  {
    id: "bitget",
    number: "04",
    title: "Tokens you own. ",
    titleItalic: "Clarity you need.",
    subtitle: "Reserve DTFs on Bitget Wallet",
    badge: "PAID PARTNERSHIP",
    tags: ["PRODUCT STORY", "BITGET WALLET"],
    client: "BITGET WALLET",
    date: "JUL 2026",
    views: "2.2K VIEWS",
    videoUrl: "https://x.com/LayerKenzy/status/2079205386046054439?s=20",
    mediaSrc: "/videos/bitget.mp4",
    thumbnail:
      "https://pbs.twimg.com/amplify_video_thumb/2079205292966035456/img/3e_UANIAsJUo8jw2.jpg",
    accent: "amber",
  },
  {
    id: "ledger",
    number: "05",
    title: "What's mine ",
    titleItalic: "stays mine",
    subtitle: "Ledger — protection, control, peace of mind",
    badge: "PAID PARTNERSHIP",
    tags: ["CINEMATIC STORY", "LEDGER"],
    client: "LEDGER",
    date: "OCT 2025",
    views: "3.1K VIEWS",
    videoUrl: "https://x.com/LayerKenzy/status/1976661715090903196?s=20",
    mediaSrc: "/videos/ledger.mp4",
    thumbnail:
      "https://pbs.twimg.com/amplify_video_thumb/1976661616855814144/img/zOV0FeP9SLmfzv_d.jpg",
    accent: "violet",
  },
  {
    id: "crash",
    number: "06",
    title: "The biggest crypto ",
    titleItalic: "shake-up",
    titleAfter: " of the month",
    subtitle: "breaking down what caused the crash",
    badge: "MARKET STORY",
    tags: ["BREAKDOWN", "CRYPTO"],
    client: "LAYERKENZY",
    date: "OCT 2025",
    views: "6.6K VIEWS",
    videoUrl: "https://x.com/LayerKenzy/status/1977046343173783935?s=20",
    mediaSrc: "/videos/crash.mp4",
    thumbnail:
      "https://pbs.twimg.com/amplify_video_thumb/1977046147744075776/img/v7XPs308NY8nus4I.jpg",
    accent: "coral",
  },
  {
    id: "ibw",
    number: "07",
    title: "The fever of ",
    titleItalic: "India Blockchain Week",
    subtitle: "creators, builders, founders — one moment",
    badge: "EVENT COVERAGE",
    tags: ["CINEMATIC STORY", "IBW"],
    client: "INDIAN BLOCKCHAIN WEEK",
    date: "NOV 2025",
    views: "6.1K VIEWS",
    videoUrl: "https://x.com/LayerKenzy/status/1990429503995466006?s=20",
    mediaSrc: "/videos/ibw.mp4",
    thumbnail:
      "https://pbs.twimg.com/amplify_video_thumb/1990429254518259713/img/X07hMW1jb5GvR5qg.jpg",
    accent: "teal",
  },
  {
    id: "aptos",
    number: "08",
    title: "Wrapping ",
    titleItalic: "Aptos Zone",
    titleAfter: " at IBW",
    subtitle: "networking, side events, late-night connections",
    badge: "ECOSYSTEM",
    tags: ["EVENT RECAP", "APTOS"],
    client: "APTOS × IBW",
    date: "DEC 2025",
    views: "3.3K VIEWS",
    videoUrl: "https://x.com/LayerKenzy/status/1996643949403083131?s=20",
    mediaSrc: "/videos/aptos.mp4",
    thumbnail:
      "https://pbs.twimg.com/amplify_video_thumb/1996643875038117888/img/jQNnWPud4DvqeDu9.jpg",
    accent: "gold",
  },
];

export type XPost = {
  snippet: string;
  link: string;
  thumbnail?: string;
  views?: string;
};

export const xPosts: XPost[] = [
  {
    snippet:
      "India AI Impact Summit — prohibited items list that went viral across the timeline.",
    link: "https://x.com/LayerKenzy/status/2023263872581546050?s=20",
    thumbnail: "https://pbs.twimg.com/media/HBQTuIZa0AAVh7p.jpg?name=orig",
    views: "392K VIEWS",
  },
];

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Approach", href: "#approach" },
  { label: "Index", href: "#index" },
  { label: "Contact", href: "#contact" },
] as const;

export const accentClass: Record<
  Accent,
  { text: string; border: string; bg: string; glow: string; badge: string }
> = {
  coral: {
    text: "text-coral",
    border: "border-coral",
    bg: "bg-coral",
    glow: "shadow-[0_0_40px_-8px_rgba(209,77,50,0.55)]",
    badge: "border-coral/60 text-coral",
  },
  amber: {
    text: "text-amber",
    border: "border-amber",
    bg: "bg-amber",
    glow: "shadow-[0_0_40px_-8px_rgba(232,168,56,0.5)]",
    badge: "border-amber/60 text-amber",
  },
  teal: {
    text: "text-teal",
    border: "border-teal",
    bg: "bg-teal",
    glow: "shadow-[0_0_40px_-8px_rgba(45,179,158,0.5)]",
    badge: "border-teal/60 text-teal",
  },
  violet: {
    text: "text-violet",
    border: "border-violet",
    bg: "bg-violet",
    glow: "shadow-[0_0_40px_-8px_rgba(167,139,250,0.45)]",
    badge: "border-violet/60 text-violet",
  },
  gold: {
    text: "text-gold",
    border: "border-gold",
    bg: "bg-gold",
    glow: "shadow-[0_0_40px_-8px_rgba(212,175,106,0.5)]",
    badge: "border-gold/60 text-gold",
  },
};
