export type PortfolioProject = {
  title: string;
  category: string;
  description: string;
  video?: string;
  client?: string;
  placeholder?: boolean;
};

export type VaultFolder = {
  title: string;
  url: string;
  description: string;
};

export type PricingPlan = {
  title: string;
  price: string;
  unit: string;
  description: string;
  note: string;
  details: string[];
  cta: string;
};

export const WHATSAPP_NUMBER = "916305050779";

export const introProject: PortfolioProject = {
  title: "INTRO",
  category: "Hero Preview",
  description: "The Rawly Creatives opening sequence and main cinematic showreel.",
  video: "/assets/videos/intro.mp4",
  client: "Rawly Creatives",
};

export const reelProjects: PortfolioProject[] = [
  {
    title: "CRAVE MENU",
    category: "Reels",
    description: "A menu-focused restaurant reel built to make the food, variety, and CRAVE experience feel immediate.",
    video: "/assets/videos/crave-menu.mp4",
    client: "CRAVE",
  },
  {
    title: "For Website",
    category: "Reels",
    description: "A premium vertical cut built to introduce work quickly and hold attention.",
    video: "/assets/videos/for-website.mp4",
    client: "Rawly Creatives",
  },
  {
    title: "CRAVE INTRO",
    category: "Reels",
    description: "A polished introduction reel designed to establish the CRAVE brand with a clear visual identity.",
    video: "/assets/videos/crave-intro.mp4",
    client: "CRAVE",
  },
  {
    title: "Theme Reveal",
    category: "Reels",
    description: "A cinematic event reveal edit designed for hype, mood, and announcement value.",
    video: "/assets/videos/theme-reveal.mp4",
    client: "Skyhigh",
  },
];

export const longFormProjects: PortfolioProject[] = [
  {
    title: "Date Reveal",
    category: "Long Form Content",
    description: "An event-led reveal piece with room for cinematic build-up and story pacing.",
    video: "/assets/videos/date-reveal.mp4",
    client: "Skyhigh",
  },
  {
    title: "Final Real Estate",
    category: "Long Form Content",
    description: "A polished real estate film shaped to present the property with clarity, atmosphere, and premium visual flow.",
    video: "/assets/videos/final-real-estate.mp4",
    client: "Real Estate",
  },
  {
    title: "Divine Center V2",
    category: "Long Form Content",
    description: "An extended center showcase balancing location, detail, and story in a clean cinematic presentation.",
    video: "/assets/videos/divine-center-v2.mp4",
    client: "Divine Center",
  },
];

export const shortFormFolders: VaultFolder[] = [
  ["Corporate", "https://drive.google.com/drive/folders/1ry6FW-VRVQjdo86mIP4Reb5JTXg_7ShF?usp=drive_link"],
  ["Real Estate", "https://drive.google.com/drive/folders/1vq1xvkTlpWwJAb22yzfBB6I45Jq7Fg-m?usp=drive_link"],
  ["MUN", "https://drive.google.com/drive/folders/1JUfwlq1Ag0T2y8QeEHxSHbYzr44W89Cb?usp=drive_link"],
  ["Pooja", "https://drive.google.com/drive/folders/13Ps_JzxCulb1qij1xPphDhHCP2knpXCn?usp=drive_link"],
  ["Political", "https://drive.google.com/drive/folders/15mzRyf3e8ptiCkMQeqvgN0rD_E722SgL?usp=drive_link"],
  ["Music", "https://drive.google.com/drive/folders/1FdvgtWC9bhzfzSDIvBZUA-u_SMAtp7yc?usp=drive_link"],
  ["Doctor", "https://drive.google.com/drive/folders/1bcvP8d2kSOCsbZ6HzJxEZe17Bq5nb7FO?usp=drive_link"],
  ["Boutique", "https://drive.google.com/drive/folders/1DTnCEwpzLiB5qrGkWM6oJKwPAbxkayc5?usp=drive_link"],
].map(([title, url]) => ({
  title,
  url,
  description: `${title} reels and short-form edits from the Rawly archive.`,
}));

export const longFormFolders: VaultFolder[] = [
  ["SAAS Style edits", "https://drive.google.com/drive/folders/1Tffv_gjYS-5DrdHjgzz2gY7gMSqUtiCV?usp=drive_link"],
  ["Company production", "https://drive.google.com/drive/folders/1aU617WxqZdCSmpUvVv95tEYggUmJQpsD?usp=drive_link"],
  ["Podcast", "https://drive.google.com/drive/folders/1AtS10WlVMf73yA6t2-2fuNuwvvDQ69Fj?usp=drive_link"],
  ["Music", "https://drive.google.com/drive/folders/1SYmyh93l-VgKxauNkvDKOwrIQd2zZasW?usp=drive_link"],
  ["Dance", "https://drive.google.com/drive/folders/1OF0pwL-15pn840yD_HOLZ0aIOLZmiZGp?usp=drive_link"],
  ["Birthday shoots", "https://drive.google.com/drive/folders/1A31BUKoJ1h6Qw0u6bA8acZSNpcVEnQUz?usp=drive_link"],
].map(([title, url]) => ({
  title,
  url,
  description: `${title} long-form projects and extended edits from the Rawly archive.`,
}));

export const services = [
  ["Video Editing", "Cinematic edits, pacing, sound, color, graphics, and delivery-ready exports."],
  ["Reels & Short-form Content", "High-retention vertical edits for Instagram, YouTube Shorts, and brand growth."],
  ["Long-form Video Editing", "Story-led edits for YouTube, events, launches, podcasts, and brand films."],
  ["Podcast Editing", "Clean episode edits, promo cuts, audio cleanup, reels, and episode-ready exports."],
  ["Motion Graphics", "Animated text, logo motion, explainers, visual transitions, and premium movement."],
  ["Thumbnails", "Clickable visual hooks for YouTube, podcasts, reels, campaigns, and launches."],
  ["Posters & Social Media Creatives", "Premium posters, carousels, event creatives, and social visuals."],
  ["Content Strategy", "Creative direction, posting plans, content pillars, hooks, and campaign thinking."],
  ["Social Media Management", "Content planning, publishing support, brand consistency, and growth systems."],
  ["Event Content", "Hype reels, recap videos, date reveals, theme reveals, and launch assets."],
  ["Brand Launch Content", "Launch films, teasers, reels, posters, graphics, and content packages."],
  ["Creator Content Packages", "Repeatable edits and visuals for creators who need consistent output."],
] as const;

export const pricingPlans: PricingPlan[] = [
  {
    title: "Short-Form Editing",
    price: "₹450",
    unit: "/ basic video",
    description: "For reels, shorts, short social content, and quick promotional edits.",
    note: "Starting price for basic short-form work.",
    details: ["Basic edit structure", "Clean cuts", "Music/sound sync if needed", "Simple color polish", "Export-ready vertical video"],
    cta: "Enquire for Short Edit",
  },
  {
    title: "Long-Form Editing",
    price: "₹700",
    unit: "/ basic video",
    description: "For YouTube videos, event videos, explainers, interviews, and longer edits.",
    note: "Starting price for basic long-form work.",
    details: ["Clean timeline edit", "Basic audio cleanup", "Simple color correction", "Structured video flow", "Export-ready final file"],
    cta: "Enquire for Long Edit",
  },
  {
    title: "Shoot + Edit",
    price: "₹1,500",
    unit: "starting at",
    description: "For clients who need Rawly Creatives to shoot and edit the content.",
    note: "Additional travel/location charges may apply if the location is far. Final pricing depends on requirements, shoot duration, location, and delivery expectations.",
    details: ["On-location shoot support", "Basic production planning", "Editing included", "Delivery-ready output"],
    cta: "Plan a Shoot",
  },
];

export const processSteps = [
  ["Brief", "We understand the goal, audience, content type, and timeline."],
  ["Research", "References, platform behavior, tone, and visual direction are shaped."],
  ["Raw Content", "Footage, brand assets, scripts, and reference links are collected."],
  ["Edit", "The core cut, pacing, graphics, sound, and polish come together."],
  ["Review", "Feedback is handled cleanly so the edit moves forward fast."],
  ["Final Export", "The final files are prepared for the right platforms and formats."],
  ["Delivery", "You get ready-to-post assets with clear next steps for publishing."],
] as const;

export const founders = [
  {
    name: "Srikanth Nagandla",
    role: "Founder",
    image: "/assets/images/srikanth-nagandla.jpeg",
    instagram: "https://www.instagram.com/srikanth_.21_/",
    bio: "Creative execution, production support, editing coordination, and project delivery.",
  },
  {
    name: "Vimal Yalamarthy",
    role: "Founder",
    image: "/assets/images/vimal-yalamarthy.jpg",
    instagram: "https://www.instagram.com/vimalyalamarthy/",
    bio: "Creative direction, editing systems, brand storytelling, and client strategy.",
  },
];

export const network = [
  {
    title: "Rawly Creatives",
    handle: "@rawlycreatives",
    href: "https://instagram.com/rawlycreatives",
    description: "The main creative agency for edits, visuals, campaigns, reels, long-form content, and brand work.",
  },
  {
    title: "Inside Rawly",
    handle: "@insiderawly",
    href: "https://instagram.com/insiderawly",
    description: "Behind-the-scenes proof, shoot days, editing process, agency life, and raw-to-final content.",
  },
  {
    title: "Eleva By Rawly",
    handle: "@elevabyrawly",
    href: "https://instagram.com/elevabyrawly",
    description: "A Rawly-built food brand experiment supplying fresh fruit bowls in Hyderabad.",
  },
];

export const faqs = [
  ["What services does Rawly Creatives offer?", "Video editing, reels, long-form edits, podcasts, motion graphics, thumbnails, posters, content strategy, social media management, event content, and brand content packages."],
  ["Do you only edit videos or also shoot content?", "We can handle editing-only projects and shoot-based projects depending on the brief, location, and timeline."],
  ["Can I book only editing?", "Yes. You can send footage, references, brand assets, and goals, and we can take it from raw files to final exports."],
  ["Do you handle social media management?", "Yes. We can help with content planning, posting support, campaign visuals, and consistent brand output."],
  ["How do I share my footage?", "Most clients share footage through Google Drive. You can include the Drive link in the enquiry form or send it through WhatsApp."],
  ["How long does delivery take?", "Delivery depends on content type, complexity, revisions, and urgency. Reels are usually faster than long-form edits or full campaign packages."],
  ["Can I view more work before booking?", "Yes. Featured work is shown on the website, and Rawly Vault opens categorized Google Drive folders with more projects."],
  ["Where does the Rawly Vault open?", "The active Rawly Vault cards open external Google Drive folders in a new browser tab."],
] as const;
