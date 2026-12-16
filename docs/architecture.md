# Architecture
A provider-neutral TypeScript core separates workflow state from model vendors and external systems.

## Layers
1. Domain: work items, stages, source references, and contracts.
2. Orchestrator: context retrieval, state transitions, correlation IDs.
3. LLM provider port: interchangeable model adapters.
4. Tool port/MCP: narrow Jira, docs, GitHub, and test execution capabilities.
5. Governance: approvals, policy checks, audit trail, and environment controls.

Skills are reusable instructions; MCP exposes tools; the orchestrator owns state and approvals. Do not conflate these responsibilities.