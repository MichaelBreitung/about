---
page_canonical: "projects/trace-analysis.html"
page_active_navigation: "Projects" 
permalink: "/projects/trace-analysis.html"
page_de: "trace-analysis-ger.html"
layout: "layouts/content.njk"
---
# Agentic Trace Analysis

The goal of this project is to make complex trace analysis accessible and efficient for everyone involved in the software development lifecycle, from managers and product owners to software developers. By combining automated data processing with AI-driven analysis, the system significantly reduces the manual effort required to investigate issues and identify their root causes.

## Problem Statement

Testing plays an essential role in software development, and in automotive projects a significant portion of it involves running tests on real hardware, often during test drives. 

During these tests, loggers capture data from the different components of the system. Whenever the system doesn't behave as expected, tickets are filed with the corresponding traces attached.

In larger development projects, it is not uncommon for more than 100 such tickets to be filed per day. The attached traces can be large, complex, and uploaded in various formats.

The fully manual analysis of these tickets is a time-consuming process. It typically starts with extracting and preparing the traces, followed by correlating reported anomalies with timestamps in the logs, filtering relevant data, and finally analyzing the findings using the domain knowledge of the person performing the investigation.

What makes this process even more challenging is that tickets are often not assigned to the correct team initially. Someone must first investigate the issue sufficiently to identify the responsible component or team. This creates additional communication overhead and can lead to bottlenecks, particularly when domain expertise is scarce.

## Solution & Architecture
In the current age of agentic AI, we can leverage the capabilities of LLMs and automate the analysis of traces to a large extent. But we cannot simply feed the traces into an LLM and ask it to find the issue. The traces are too large, and the LLMs are not trained to understand the domain-specific data contained in the traces.

So I designed a multi-stage processing pipeline that combines deterministic workflows with targeted LLM-based reasoning. Each stage has a clearly defined responsibility, allowing complex analysis tasks to be broken down into manageable, independently optimizable steps.

The pipeline runs within a Kubernetes cluster and can be triggered through different entry points to allow users to initiate analyses directly from their existing workflows without having to interact with a separate application.

The system processes incoming requests asynchronously through a queue-based architecture. Resource-intensive operations, such as trace extraction and conversion, are handled sequentially to keep CPU and memory consumption under control. Other stages, particularly the different analysis tasks, can run in parallel to maximize throughput.

### Specialized Agent Architecture

At the core of the analysis pipeline are several specialized agents. Each agent focuses on a specific aspect of the analysis, such as knowledge synthesis, time anchoring, or finding evidence for reported behavior.

This architecture provides clear boundaries around the responsibilities and capabilities of individual agents. It makes the pipeline easier to optimize, monitor, and evolve as new requirements emerge.

An important aspect is the ability to manage LLM token consumption. By inspecting token usage before individual tool executions, the system can enforce configurable execution budgets and intervene before an agent exceeds its limits.

The individual agents produce structured findings that are combined into a comprehensive report and returned to the person who initiated the analysis.

### Design Philosophy

The architecture deliberately differs from typical agentic systems in which a general-purpose agent drives the entire process, potentially delegating tasks to sub-agents along the way.

While this offers considerable flexibility, I found that it can also lead to less predictable results, higher token consumption, and more complex security requirements.

By combining deterministic processing with narrowly scoped agents, the system aims to achieve a better balance between flexibility, reliability, resource efficiency, and operational control.

### Design Principles

The system follows a few core design principles:

- **Bounded autonomy:** Agents operate within clearly defined responsibilities, with controlled access to tools and resources.
- **Deterministic where possible:** Conventional software handles predictable processing tasks, reserving LLM reasoning for problems that benefit from it.
- **Modular architecture:** Individual processing stages and agents can be optimized, replaced, or extended independently.
- **Adaptive resource management:** Token consumption and execution budgets are monitored continuously, allowing agents to adapt their behavior before reaching resource limits.
- **Continuous evaluation:** Analysis results are evaluated to identify weaknesses and systematically improve the pipeline.
- **Production readiness:** Resource management, observability, fault tolerance, and operational stability are treated as first-class architectural requirements.

### Evaluation & Continuous Improvement

The reliability and consistency of AI-generated analyses are evaluated using an LLM-as-a-judge approach. A curated set of representative cases is used to assess the stability of results and identify potential regressions.

I regularly run these evaluations when changing models, execution parameters, or pipeline components. This provides a repeatable feedback loop for assessing changes and continuously improving the quality of the system.

## Challenges

Some of the key challenges involved in designing and implementing the system include:

- Processing large datasets efficiently while keeping CPU and memory consumption under control.
- Ensuring reliable, evidence-based analysis when combining LLM reasoning with domain-specific data.
- Establishing systematic evaluation mechanisms to measure analysis quality, and identify opportunities for improvement.
- Integrating asynchronous AI workflows seamlessly into existing development processes and tools.
- Balancing sequential, resource-intensive processing stages with parallel analysis tasks to achieve high throughput.
- Implementing observability for distributed agent execution, including monitoring performance, token consumption, and diagnosing failures.
- Handling evolving data formats and adapting the analysis pipeline to previously unseen scenarios.
- Maintaining operational stability when updating agents, workflows, and underlying infrastructure.