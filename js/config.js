/* =========================================================
   PORTFOLIO CONFIG
   Edit this file to update your site.
   - Leave a social url as "" to hide that network.
   - icon names: instagram, facebook, x, tiktok, youtube,
     github, linkedin, whatsapp, website, mail
   - Project demo/github: paste a full https URL.
     Empty URLs show a "Link coming soon" button.
   - Facebook below uses the handle you gave (Yassin3).
     Replace it if your real profile URL is different.
   ========================================================= */

window.PORTFOLIO = {
  name: "Yassine Ajgoune",
  email: "iv4net09@gmail.com",
  eyebrow: "Hello, I'm",
  headline: "Coder. Creator. Cybersecurity Enthusiast. Photographer.",
  intro:
    "I turn ideas into reality through code, creativity, and technology. From building modern websites and exploring cybersecurity to capturing extraordinary moments through photography, I love creating things that make an impact.",
  availability: "Open to new ideas",
  aboutTitle: "More Than Just a Coder.",
  aboutText:
    "I'm a passionate digital creator who combines technology and creativity. I enjoy coding, experimenting with AI-powered development, exploring cybersecurity and ethical hacking, creating websites, and expressing my creativity through photography.",
  goals:
    "My goal is to keep learning, building, innovating, and turning ambitious ideas into reality.",

  interests: [
    "Vibe coding",
    "Programming",
    "Cybersecurity",
    "Ethical hacking",
    "Website design",
    "Photography",
    "Visual storytelling",
    "AI-assisted building"
  ],

  facts: [
    { label: "Name", value: "Yassine Ajgoune" },
    { label: "Email", value: "iv4net09@gmail.com", href: "mailto:iv4net09@gmail.com" },
    { label: "Practice", value: "Code, security, and photography" },
    { label: "Instagram", value: "@yassin3_ajg", href: "https://www.instagram.com/yassin3_ajg/" },
    { label: "X", value: "@iv4net_", href: "https://x.com/iv4net_" },
    { label: "Facebook", value: "Yassin3", href: "https://www.facebook.com/Yassin3" }
  ],

  path: [
    {
      label: "01",
      title: "Creator",
      text: "I use AI-powered tools and my own ideas to shape digital projects, from first sketch to something people can actually use."
    },
    {
      label: "02",
      title: "Coder",
      text: "I like understanding how code works, solving real problems, and building small tools and websites with care."
    },
    {
      label: "03",
      title: "Security learner",
      text: "I study cybersecurity and ethical hacking so I can understand risk and help keep systems protected. The work stays defensive and responsible."
    },
    {
      label: "04",
      title: "Photographer",
      text: "I photograph cities, water, light, and quiet moments — looking for a frame that feels like a story."
    }
  ],

  services: [
    {
      icon: "vibe",
      title: "Vibe Coding",
      text: "Building creative digital experiences using AI-powered development tools."
    },
    {
      icon: "code",
      title: "Software Development",
      text: "Writing code, solving problems, and developing digital solutions."
    },
    {
      icon: "shield",
      title: "Cybersecurity & Ethical Hacking",
      text: "Learning how systems are attacked so they can be defended — with a focus on security fundamentals and responsible, ethical practice."
    },
    {
      icon: "layout",
      title: "Website Creation",
      text: "Designing and developing modern, beautiful, responsive websites with a clear structure and a premium feel."
    },
    {
      icon: "camera",
      title: "Photography",
      text: "Capturing places, light, and personal stories through a creative lens."
    }
  ],

  /* Levels are a personal snapshot. Change the numbers (0–100) to match you. */
  skills: [
    {
      group: "Development",
      items: [
        { name: "HTML & CSS", level: 84 },
        { name: "JavaScript", level: 72 },
        { name: "Problem solving", level: 80 }
      ]
    },
    {
      group: "Creative tech",
      items: [
        { name: "AI-assisted building", level: 86 },
        { name: "Interface design", level: 78 },
        { name: "Responsive layout", level: 82 }
      ]
    },
    {
      group: "Cybersecurity",
      items: [
        { name: "Security fundamentals", level: 70 },
        { name: "Ethical hacking basics", level: 64 },
        { name: "Safe digital habits", level: 76 }
      ]
    },
    {
      group: "Photography",
      items: [
        { name: "Composition", level: 80 },
        { name: "Natural light", level: 77 },
        { name: "Photo editing", level: 68 }
      ]
    }
  ],

  projects: [
    {
      title: "Night Signal",
      category: "Web",
      image: "images/city-night.webp",
      width: 960,
      height: 1280,
      alt: "Night balcony above a lit city, used as the Night Signal cover",
      summary:
        "A dark, responsive website concept with glass panels, motion, and a strong opening screen — a place to present work with clarity.",
      tags: ["HTML", "CSS", "Responsive UI"],
      demo: "",
      github: ""
    },
    {
      title: "Vibe Bench",
      category: "Code",
      image: "images/laser-game.webp",
      width: 968,
      height: 1280,
      alt: "Neon indoor scene used as the Vibe Bench cover",
      summary:
        "An experimental interface shaped with AI-powered tools, where a layout idea moves quickly from a sketch into something you can click.",
      tags: ["AI-assisted", "UI", "Prototype"],
      demo: "",
      github: ""
    },
    {
      title: "Clearance",
      category: "Security",
      image: "images/highway.webp",
      width: 960,
      height: 1280,
      alt: "Night highway seen through a metal grid, used as the Clearance cover",
      summary:
        "A personal notebook for defensive security: accounts, risk, and the basics of ethical hacking, written for learning and protection.",
      tags: ["Cybersecurity", "Notes", "Practice"],
      demo: "",
      github: ""
    },
    {
      title: "Field Glass",
      category: "Photo",
      image: "images/horses.webp",
      width: 960,
      height: 1280,
      alt: "Two horses in a green field, used as the Field Glass cover",
      summary:
        "A photography layout for cities, water, and open land, designed so the pictures carry the story.",
      tags: ["Photography", "Gallery", "Light"],
      demo: "",
      github: ""
    },
    {
      title: "Harbor Tools",
      category: "Code",
      image: "images/harbor.webp",
      width: 960,
      height: 1280,
      alt: "Harbor and boats, used as the Harbor Tools cover",
      summary:
        "Small coding exercises and utilities: practical problems, simple interfaces, and scripts that make one task easier.",
      tags: ["JavaScript", "Logic", "Tools"],
      demo: "",
      github: ""
    }
  ],

  gallery: [
    { src: "images/city-night.webp", w: 960, h: 1280, alt: "Yassine on a balcony above palm trees and city lights at night", caption: "City lights" },
    { src: "images/pool.webp", w: 1280, h: 960, alt: "Yassine sitting in a window overlooking a pool, palms, and statues", caption: "Still water" },
    { src: "images/horses.webp", w: 960, h: 1280, alt: "Yassine on a tiled terrace looking at two horses in a green field", caption: "Open field" },
    { src: "images/ocean-dusk.webp", w: 960, h: 1280, alt: "Yassine seen from behind, facing the sea at dusk", caption: "Dusk tide" },
    { src: "images/terrace.webp", w: 960, h: 1280, alt: "Yassine beside a stone balustrade above a garden and distant city", caption: "High garden" },
    { src: "images/lounge.webp", w: 960, h: 1280, alt: "Yassine seated in a wood-paneled lounge", caption: "Warm room" },
    { src: "images/coast.webp", w: 1216, h: 1280, alt: "Yassine in a blue hoodie looking over a rocky coastline", caption: "Cold coast" },
    { src: "images/harbor.webp", w: 960, h: 1280, alt: "Yassine leaning on a railing beside a harbor full of small boats", caption: "Harbor" },
    { src: "images/night-lamp.webp", w: 768, h: 1024, alt: "Yassine standing under a bright street lamp at night, with trees and a palm", caption: "Street lamp" },
    { src: "images/laser-game.webp", w: 968, h: 1280, alt: "Yassine playing pool in a neon laser-game room", caption: "Neon room" },
    { src: "images/highway.webp", w: 960, h: 1280, alt: "Yassine looking through a triangular grate at night traffic", caption: "Night grid" },
    { src: "images/portrait-full.webp", w: 960, h: 953, alt: "Yassine standing in front of a white modern building", caption: "Daylight" },
    { src: "images/car.webp", w: 960, h: 1280, alt: "Yassine in the passenger seat of a car", caption: "Passenger seat" }
  ],

  socials: [
    { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/yassin3_ajg/" },
    { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/Yassin3" },
    { name: "X", icon: "x", url: "https://x.com/iv4net_" },
    { name: "TikTok", icon: "tiktok", url: "" },
    { name: "YouTube", icon: "youtube", url: "" },
    { name: "GitHub", icon: "github", url: "" },
    { name: "LinkedIn", icon: "linkedin", url: "" },
    { name: "WhatsApp", icon: "whatsapp", url: "" },
    { name: "Website", icon: "website", url: "" }
  ]
};
