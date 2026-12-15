---
page_canonical: "projects/ai-platform-ger.html"
page_active_navigation: "Projekte" 
permalink: "/projects/ai-platform-ger.html"
page_en: "ai-platform.html"
german: true
layout: "layouts/content.njk"
---

# AI Platform

Als ich 2024 anfing bei e.solutions zu arbeiten, wurden Entwickler-Workflows bereits durch KI-Assistenten unterstützt. Aber es gab noch keinen verlässlichen Weg, KI-gestützte Workflows organisationsweit zu teilen, zu steuern und zu betreiben. Meine Aufgabe war es, eine interne Plattform aufzubauen, die Teams kontrollierten Zugriff auf Cloud- und lokal gehostete KI-Modelle bietet und sich gleichzeitig in bestehende Anwendungen und Entwicklungsprozesse einfügt.

## Problemstellung

KI-gestützte Workflows hatten im gesamten Unternehmen bereits an Dynamik gewonnen, doch die wachsende Zahl vielversprechender Experimente zeigte auch den Bedarf nach einer gemeinsamen Grundlage.

Einige Teams entwickelten KI-Workflows lokal und unabhängig voneinander. Mit zunehmender Verbreitung bestand die nächste Herausforderung darin, erfolgreiche Ansätze wiederverwendbar zu machen, in bestehende Prozesse zu integrieren und konsistent zu betreiben - ohne unnötige Einschränkungen einzuführen oder für jeden neuen Anwendungsfall die gemeinsame Infrastruktur neu aufzubauen.

Teams benötigten gemeinsamen Zugriff auf cloudgehostete und lokal bereitgestellte KI-Modelle sowie Authentifizierung, Monitoring und Ressourcenmanagement. Gleichzeitig mussten einzelne Workflows flexibel bleiben, da sich LLM-Fähigkeiten und Anwendungsanforderungen laufend weiterentwickeln.

Ziel war es, eine Plattform zu schaffen, die den betrieblichen Aufwand von den Anwendungsteams nimmt und eine praxistaugliche Grundlage bietet, um neue KI-gestützte Workflows organisationsweit zu skalieren.

## Lösung & Architektur

Ich habe die Plattform als Microservice-Architektur auf einem internen Kubernetes-Cluster aufgebaut. Die Architektur schafft eine gemeinsame Grundlage für KI-gestützte Anwendungen und ermöglicht gleichzeitig die unabhängige Weiterentwicklung workflowspezifischer Funktionalität.

Ein zentraler Einstiegspunkt leitet Anfragen an die passenden Services weiter und übernimmt Aufgaben, die nicht von jeder KI-Anwendung selbst implementiert werden sollten. Hinter dieser Grenze können workflowspezifische Services schrittweise ergänzt werden, ohne Änderungen an der bestehenden Plattform oder an bereits angebundenen Anwendungen zu erfordern.

### API-Gateway und Authentifizierung

APISIX dient als gemeinsames API-Gateway. Es stellt Routing, Traffic-Management und den Integrationspunkt für Authentifizierungs- und Autorisierungsrichtlinien bereit.

Keycloak stellt zentrales Identity- und Access-Management bereit und integriert sich mit dem bestehenden Identity Provider. Gemeinsam geben APISIX und Keycloak Anwendungen einen einheitlichen Einstiegspunkt für authentifizierten Zugriff, während Identitäts- und plattformweites Routing außerhalb einzelner Services bleiben.

<iframe title="APISIX und Keycloak" width="1080" height="608" src="about:blank" data-src="https://www.youtube-nocookie.com/embed/viwfha1gQgg" allowfullscreen></iframe>

Dieses Video erklärt die Grundlagen des Zusammenspiels von APISIX und Keycloak.

### Modulare API

Die API ist als erweiterbare REST-Schnittstelle statt als einzelner monolithischer Service konzipiert. Neue Fähigkeiten können über dedizierte Module und Endpunkte bereitgestellt werden, während das gemeinsame Gateway weiterhin konsistentes Routing und Zugriffskontrolle gewährleistet.

Diese Trennung ermöglicht es Teams, neue KI-Workflows oder Integrationen einzuführen, ohne dass die Plattform-API selbst für jeden unterstützten Anwendungsfall verantwortlich werden muss. Ein Beispiel dafür ist der [Agentic Trace Analysis Service](trace-analysis.html), den ich Ende 2025 eingeführt habe.

### Monitoring und Observability

Prometheus, Loki und Grafana übernehmen das Monitoring von Plattformzustand, Nutzung, Logs und Troubleshooting. Zusätzlich habe ich einen spezialisierten Logging-Service entwickelt, der es KI-Anwendungen ermöglicht, angepasste betriebliche Informationen bereitzustellen.

Dadurch wird allgemeine Plattform-Observability von anwendungsspezifischen Diagnosedaten getrennt, während beides innerhalb einer gemeinsamen betrieblichen Grundlage verfügbar bleibt.

### Zugriff auf Cloud- und lokale Modelle

Die Plattform bietet Teams einen konsistenten Integrationspunkt für die Nutzung verschiedener KI-Modelle, einschließlich cloudgehosteter und lokal bereitgestellter Modelle. Dadurch bleiben Anwendungen von Bereitstellungsdetails unabhängig, und Modelle lassen sich bei veränderten Anforderungen leichter einführen oder austauschen.

### Designprinzipien

- **Plattforminfrastruktur von workflowspezifischer Logik trennen:** Gemeinsame Authentifizierung, Routing, Observability und Modellzugriff bleiben in der Plattform, während Anwendungen ihr Domänenverhalten selbst verantworten.
- **Inkrementelle Weiterentwicklung bevorzugen:** Bestehende Workflows und Consumer sollten nicht angepasst werden müssen, wenn ein neues KI-Modell, ein Service oder eine Integration hinzukommt.
- **Services unabhängig deploybar halten:** Komponenten haben klare Verantwortlichkeiten und können sich weiterentwickeln, ohne über die Kern-API eng gekoppelt zu werden.
- **Betriebliche Aspekte standardisieren:** Zugriffskontrolle, Monitoring, Logging und Ressourcenmanagement folgen gemeinsamen Plattformmustern.
- **Integration sinnvoll abstrahieren:** Anwendungen nutzen gemeinsame Schnittstellen für geteilte betriebliche Belange und können gleichzeitig anbieterspezifische Fähigkeiten sowie Unterschiede in der Bereitstellung berücksichtigen.
- **Produktionsreife als Standard:** Zuverlässigkeit, Observability, Zugriffskontrolle und Ressourcennutzung sind architektonische Anforderungen und keine nachgelagerten Ergänzungen nach einer ersten Workflow-Demo.

## Herausforderungen

Die Entwicklung und der Betrieb der Plattform unter sich ändernden Anforderungen brachten mehrere Herausforderungen mit sich:

- **Flexibilität und Stabilität ausbalancieren:** Neue Workflows schnell einführen, ohne bestehende Produktivanwendungen zu beeinträchtigen.
- **Stabile Abstraktionen finden:** Gemeinsame Schnittstellen und Datenschemata schaffen, die unterschiedliche Workflows unterstützen.
- **Modellintegration portabel halten:** Einen konsistenten Weg zur Nutzung von Cloud- und lokal gehosteten Modellen bereitstellen und zugleich die notwendige Flexibilität für modellspezifische Fähigkeiten erhalten.
- **Konsistente Betriebsprozesse etablieren:** Verteilten KI-Anwendungen gemeinsame Muster für Authentifizierung, Monitoring, Logging und Troubleshooting geben, ohne sie untereinander zu koppeln.
- **Gemeinsame Infrastruktur sicher skalieren:** Nutzungswachstum und ressourcenintensive Workloads unterstützen und dabei vorhersehbares Verhalten sowie kontrollierten Zugriff sicherstellen.
- **Schnelle Weiterentwicklung beherrschen:** Modelle, Komponenten und Integrationen aktualisieren, ohne Anwendungen fragil zu machen oder koordinierte Migrationen zu erzwingen.

## Fazit

Während KI- und agentische Workflows inzwischen im Zentrum der meisten Abläufe im Unternehmen stehen, ist die von mir aufgebaute Plattform, die ich fortlaufend betreibe und weiterentwickle, weiterhin ein integraler Bestandteil vieler Automatisierungs-Workflows.

