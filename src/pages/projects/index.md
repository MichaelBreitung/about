---
page_canonical: "/projects/index.html"
page_active_navigation: "Projects"
page_de: "index-ger.html"
layout: "layouts/content.njk"
---
{% from "macros/card-grid.njk" import cardGrid %}
{% set projectCards = [
  {
    image: "/projects/images/trace-analysis.jpg",
    imageAlt: "Trace Analysis",
    imageTitle: "Trace Analysis",
    title: "Agentic Trace Analysis",
    description: "Service that performs agentic trace analysis on automotive traces",
    cta: { text: "View Details", url: "/projects/trace-analysis.html" }
  },
  {
    image: "/projects/images/ai-platform.jpg",
    imageAlt: "AI Platform",
    imageTitle: "AI Platform",
    title: "AI Platform",
    description: "AI platform to help run custom AI workflows",
    cta: { text: "View Details", url: "/projects/ai-platform.html" }
  }
] %}

# Projects

This is a small selection of projects I have worked on. It's not a comprehensive list, but highlights some work I've done in the past two years. Until I find the time to add more projects, you can also check my [open-source contributions on GitHub](https://github.com/MichaelBreitung).

{{ cardGrid(projectCards, "Projects", false, true) }}
