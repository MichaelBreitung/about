---
page_canonical: "projects/trace-analysis-ger.html"
page_active_navigation: "Projects" 
permalink: "/projects/trace-analysis-ger.html"
page_en: "trace-analysis.html"
german: true
layout: "layouts/content.njk"
---
# Agentic Trace Analysis

Ziel dieses Projekts ist es, komplexe Trace-Analysen für alle Beteiligten im Softwareentwicklungszyklus zugänglich und effizient zu machen – von Managern und Product Ownern bis hin zu Softwareentwicklern. Durch die Kombination aus automatisierter Datenverarbeitung und KI-gestützter Analyse reduziert das System den manuellen Aufwand zur Untersuchung von Problemen und zur Identifikation ihrer Ursachen erheblich.

## Problemstellung

Tests spielen eine wesentliche Rolle in der Softwareentwicklung, und in Automotive-Projekten besteht ein signifikanter Anteil daraus, Tests auf realer Hardware durchzuführen – häufig während Testfahrten.

Während dieser Tests erfassen Logger Daten aus den verschiedenen Komponenten des Systems. Immer dann, wenn sich das System nicht wie erwartet verhält, werden Tickets erstellt und die entsprechenden Traces angehängt.

In größeren Entwicklungsprojekten ist es nicht ungewöhnlich, dass pro Tag mehr als 100 solcher Tickets erstellt werden. Die angehängten Traces können groß, komplex und in unterschiedlichen Formaten hochgeladen sein.

Die vollständig manuelle Analyse dieser Tickets ist ein zeitaufwändiger Prozess. Sie beginnt typischerweise mit dem Extrahieren und Aufbereiten der Traces, gefolgt von der Korrelation gemeldeter Anomalien mit Zeitstempeln in den Logs, dem Filtern relevanter Daten und schließlich der Analyse der Ergebnisse mithilfe des Domänenwissens der untersuchenden Person.

Erschwert wird dieser Prozess zusätzlich dadurch, dass Tickets anfangs häufig nicht dem richtigen Team zugeordnet werden. Zunächst muss jemand das Problem ausreichend untersuchen, um die verantwortliche Komponente oder das zuständige Team zu identifizieren. Das erzeugt zusätzlichen Kommunikationsaufwand und kann zu Engpässen führen – insbesondere dann, wenn Domänenexpertise knapp ist.

## Lösung & Architektur
Im aktuellen Zeitalter agentischer KI können wir die Fähigkeiten von LLMs nutzen und die Analyse von Traces in hohem Maße automatisieren. Allerdings können wir die Traces nicht einfach in ein LLM einspeisen und es bitten, das Problem zu finden. Die Traces sind zu groß, und LLMs sind nicht darauf trainiert, die domänenspezifischen Daten in den Traces zu verstehen.

Deshalb habe ich eine mehrstufige Verarbeitungspipeline entworfen, die deterministische Workflows mit gezielter LLM-basierter Schlussfolgerung kombiniert. Jede Stufe hat eine klar definierte Verantwortung, wodurch sich komplexe Analyseaufgaben in beherrschbare, unabhängig optimierbare Schritte zerlegen lassen.

Die Pipeline läuft innerhalb eines Kubernetes-Clusters und kann über verschiedene Einstiegspunkte ausgelöst werden, sodass Nutzer Analysen direkt aus ihren bestehenden Workflows starten können, ohne mit einer separaten Anwendung interagieren zu müssen.

Das System verarbeitet eingehende Anfragen asynchron über eine queue-basierte Architektur. Ressourcenintensive Operationen wie Trace-Extraktion und -Konvertierung werden sequenziell ausgeführt, um CPU- und Speicherverbrauch unter Kontrolle zu halten. Andere Stufen, insbesondere die verschiedenen Analyseaufgaben, können parallel laufen, um den Durchsatz zu maximieren.

### Spezialisierte Agentenarchitektur

Im Kern der Analysepipeline stehen mehrere spezialisierte Agenten. Jeder Agent konzentriert sich auf einen spezifischen Aspekt der Analyse, etwa Wissenssynthese, zeitliche Verankerung oder das Finden von Belegen für gemeldetes Verhalten.

Diese Architektur schafft klare Grenzen hinsichtlich Verantwortlichkeiten und Fähigkeiten einzelner Agenten. Dadurch lässt sich die Pipeline einfacher optimieren, überwachen und mit neuen Anforderungen weiterentwickeln.

Ein wichtiger Aspekt ist die Fähigkeit, den LLM-Tokenverbrauch zu steuern. Durch die Prüfung der Tokennutzung vor einzelnen Tool-Ausführungen kann das System konfigurierbare Ausführungsbudgets durchsetzen und eingreifen, bevor ein Agent seine Grenzen überschreitet.

Die einzelnen Agenten erzeugen strukturierte Ergebnisse, die zu einem umfassenden Bericht zusammengeführt und an die Person zurückgegeben werden, die die Analyse initiiert hat.

### Designphilosophie

Die Architektur unterscheidet sich bewusst von typischen agentischen Systemen, in denen ein General-Purpose-Agent den gesamten Prozess steuert und dabei potenziell Aufgaben an Subagenten delegiert.

Das bietet zwar erhebliche Flexibilität, ich habe jedoch festgestellt, dass es auch zu weniger vorhersehbaren Ergebnissen, höherem Tokenverbrauch und komplexeren Sicherheitsanforderungen führen kann.

Durch die Kombination deterministischer Verarbeitung mit eng abgegrenzten Agenten zielt das System darauf ab, eine bessere Balance zwischen Flexibilität, Zuverlässigkeit, Ressourceneffizienz und operativer Kontrolle zu erreichen.

### Designprinzipien

Das System folgt einigen zentralen Designprinzipien:

- **Begrenzte Autonomie:** Agenten arbeiten innerhalb klar definierter Verantwortlichkeiten und mit kontrolliertem Zugriff auf Tools und Ressourcen.
- **Deterministisch, wo möglich:** Konventionelle Software übernimmt vorhersehbare Verarbeitungsaufgaben; LLM-basierte Schlussfolgerung wird für Probleme reserviert, die davon profitieren.
- **Modulare Architektur:** Einzelne Verarbeitungsstufen und Agenten können unabhängig voneinander optimiert, ersetzt oder erweitert werden.
- **Adaptives Ressourcenmanagement:** Tokenverbrauch und Ausführungsbudgets werden kontinuierlich überwacht, sodass Agenten ihr Verhalten vor Erreichen von Ressourcenlimits anpassen können.
- **Kontinuierliche Evaluation:** Analyseergebnisse werden bewertet, um Schwachstellen zu identifizieren und die Pipeline systematisch zu verbessern.
- **Produktionsreife:** Ressourcenmanagement, Observability, Fehlertoleranz und operative Stabilität werden als erstklassige architektonische Anforderungen behandelt.

### Evaluation & Kontinuierliche Verbesserung

Die Zuverlässigkeit und Konsistenz von KI-generierten Analysen wird mithilfe eines LLM-as-a-judge-Ansatzes bewertet. Ein kuratierter Satz repräsentativer Fälle wird verwendet, um die Stabilität der Ergebnisse zu beurteilen und potenzielle Regressionen zu identifizieren.

Ich führe diese Bewertungen regelmäßig durch, wenn Modelle, Ausführungsparameter oder Pipeline-Komponenten geändert werden. Dies bietet einen wiederholbaren Feedback-Loop zur Bewertung von Änderungen und zur kontinuierlichen Verbesserung der Qualität des Systems.

## Herausforderungen

Zu den zentralen Herausforderungen bei der Konzeption und Implementierung des Systems gehören:

- Große Datenmengen effizient verarbeiten und dabei CPU- sowie Speicherverbrauch unter Kontrolle halten.
- Zuverlässige, evidenzbasierte Analysen sicherstellen, wenn LLM-basierte Schlussfolgerung mit domänenspezifischen Daten kombiniert wird.
- Systematische Evaluationsmechanismen etablieren, um Analysequalität zu messen und Verbesserungspotenziale zu identifizieren.
- Asynchrone KI-Workflows nahtlos in bestehende Entwicklungsprozesse und Tools integrieren.
- Sequenzielle, ressourcenintensive Verarbeitungsstufen mit parallelen Analyseaufgaben in Einklang bringen, um hohen Durchsatz zu erreichen.
- Observability für verteilte Agentenausführung implementieren, einschließlich Monitoring von Performance, Tokenverbrauch und Fehlerdiagnose.
- Mit sich weiterentwickelnden Datenformaten umgehen und die Analysepipeline an bislang unbekannte Szenarien anpassen.
- Operative Stabilität bei Updates von Agenten, Workflows und zugrunde liegender Infrastruktur aufrechterhalten.