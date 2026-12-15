---
page_canonical: "/projects/index-ger.html"
page_active_navigation: "Projekte"
permalink: "/projects/index-ger.html"
page_en: "index.html"
german: true
layout: "layouts/content.njk"
---
{% from "macros/card-grid.njk" import cardGrid %}
{% set projectCards = [
  {
    image: "/projects/images/Trace-Analysis.jpg",
    imageAlt: "Trace Analysis",
    imageTitle: "Trace Analysis",
    title: "Agentische Trace-Analyse",
    description: "Agentische Trace-Analyse für Automotive-Traces",
    cta: { text: "Details ansehen", url: "/projects/trace-analysis-ger.html" }
  },
  {
    image: "/projects/images/AI-Platform.jpg",
    imageAlt: "AI Platform",
    imageTitle: "AI Platform",
    title: "AI Platform",
    description: "KI-Plattform, um benutzerdefinierte KI-Workflows auszuführen",
    cta: { text: "Details ansehen", url: "/projects/ai-platform-ger.html" }
  }
] %}

# Projekte

Hier ist eine kleine Auswahl an Projekten, an denen ich gearbeitet habe. Es ist keine vollständige Liste, sondern hebt einige Projekte hervor, an denen ich in den letzten zwei Jahren gearbeitet habe. Bis ich die Zeit finde, weitere Projekte hinzuzufügen, können Sie auch meine [Open-Source-Beiträge auf GitHub](https://github.com/MichaelBreitung) einsehen.

{{ cardGrid(projectCards, "Projekte", false, true) }}
