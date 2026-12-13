---
page_canonical: "projects/ai-platform.html"
page_active_navigation: "Projects" 
permalink: "/projects/ai-platform.html"
page_de: "ai-platform-ger.html"
layout: "layouts/content.njk"
---

# AI Platform

When I joined e.solutions in 2024, AI assistants were already improving developer workflows, but there was no reliable way to share, govern, or operate AI-enabled workflows across the organization yet. My goal was to build an internal platform that could provide teams with controlled access to cloud and locally hosted models while fitting into existing applications and development processes.

## Problem Statement

AI-assisted workflows were already gaining momentum across the company, but the growing number of promising experiments also exposed a need for a shared operational foundation.

Some teams were developing AI workflows locally or independently. As adoption expanded, the next challenge was to make successful approaches reusable, integrate them into existing processes, and operate them consistently - without introducing unnecessary constraints or rebuilding common infrastructure for every new use case.

Teams needed shared access to both cloud-hosted and locally deployed models, together with authentication, monitoring, and resource management. At the same time, individual workflows had to remain flexible because model capabilities and application requirements continued to evolve.

The goal was to create a platform that could remove the operational burden from application teams and provide a practical foundation for scaling new AI-enabled workflows across the organization.

## Solution & Architecture

I built the platform as a microservice architecture running on an internal Kubernetes cluster. The architecture creates a shared foundation for AI-enabled applications while allowing workflow-specific functionality to evolve independently.

A central entry point routes requests to the appropriate services and handles concerns that should not have to be implemented by every AI application. Behind that boundary, workflow-specific services can be added incrementally without requiring changes to the existing platform or applications that already use it.

### API Gateway and Authentication

APISIX acts as the common API gateway. It provides routing, traffic management, and the integration point for authentication and authorization policies.

Keycloak provides centralized identity and access management and integrates with the existing identity provider. Together, APISIX and Keycloak give applications one consistent entry point for authenticated access while keeping identity and platform-wide routing concerns outside individual services.

<iframe title="APISIX and Keycloak" width="1080" height="608" src="about:blank" data-src="https://www.youtube-nocookie.com/embed/viwfha1gQgg" allowfullscreen></iframe>

This video explains the fundamentals of how APISIX and Keycloak work together.

### Modular API

The API is designed as an extensible REST interface rather than as a single monolithic service. New capabilities can be exposed through dedicated modules and endpoints, while the shared gateway continues to provide consistent routing and access control.

This separation allows teams to introduce new AI workflows or integrations without requiring the platform API itself to become responsible for every supported use case. One such example is the [agentic trace analysis service](trace-analysis.html) I introduced in late 2025.

### Monitoring and Observability

Prometheus, Loki, and Grafana provide monitoring for platform health, usage, logs, and troubleshooting. In addition, I created a specialized logging service that enables AI applications to produce customized operational information.

This separates general platform observability from application-specific diagnostic data while keeping both available within one operational foundation.

### Cloud and Local Model Access

The platform provides teams with a consistent integration point for using different AI models, including cloud-hosted and locally deployed models. This allows applications to remain independent of deployment details and makes it easier to introduce or replace models as requirements change.

### Design Principles

- **Separate platform infrastructure from workflow-specific logic:** Shared authentication, routing, observability, and model access remain in the platform, while applications own their domain behavior.
- **Prefer incremental evolution:** Existing workflows and consumers should not need to change when a new model, service, or integration is added.
- **Keep services independently deployable:** Components have clear responsibilities and can evolve without becoming coupled through the core API.
- **Standardize operational concerns:** Access control, monitoring, logging, and resource management follow shared platform patterns.
- **Abstract integration where practical:** Applications use common interfaces for shared operational concerns while remaining able to account for provider-specific capabilities and deployment differences.
- **Production readiness by default:** Reliability, observability, access control, and resource usage are architectural requirements rather than concerns added after a workflow is demonstrated.

## Challenges

Developing and operating the platform under changing requirements presented several challenges:

- **Balancing flexibility with stability:** Allowing new workflows to be introduced quickly without disrupting existing production applications.
- **Finding stable abstractions:** Creating shared interfaces and data schemas that supported different workflows.
- **Keeping model integration portable:** Providing a consistent way to use cloud and locally hosted models while preserving the flexibility needed for model-specific capabilities.
- **Establishing consistent operations:** Giving distributed AI applications shared authentication, monitoring, logging, and troubleshooting patterns without coupling them to one another.
- **Scaling shared infrastructure safely:** Supporting usage growth and resource-intensive workloads while maintaining predictable behavior and controlled access.
- **Managing rapid evolution:** Updating models, components, and integrations without making applications brittle or requiring coordinated migrations.

## Conclusion

While AI and Agentic workflows are now at the core of most of the workflows at the company, the platform I built is still an integral part of many automation workflows and I still continue to maintain and evolve it.

