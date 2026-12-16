# AI-DLC Production Starter

Provider-neutral TypeScript foundation for an AI-Driven Development Lifecycle across ChatGPT, Claude, and GitHub Copilot.

## Current status
This is a starter scaffold, not a production deployment. It includes typed workflow contracts, guarded stage transitions, provider/tool interfaces, portable Skills, JSON schemas, a mock demo, and a CI workflow. Jira, live LLM providers, MCP, Playwright execution, persistence, and real PR creation still require environment-specific adapters and security review.

## Architecture
- **Core orchestrator:** workflow state, context retrieval, stage progression.
- **Skills:** reusable instructions for Build Plan, Test Plan, Test Script, Execute Plan, and Create PR.
- **MCP/tool adapters:** controlled access to Jira, GitHub, documentation, and CI.
- **Provider adapters:** interchangeable ChatGPT, Claude, and Copilot-facing integrations.
- **Governance:** human approvals before write operations and execution.

## Quick start
Requires Node.js 20+ and npm 10+.
```bash
npm install
npm run build
npm test
npm run demo
```

## First integration target
Jira is the first work-item adapter; keep the domain model source-neutral so other ticket systems can be added later. Start read-only, then add write scopes only behind approval gates.

See `docs/` and `mcp/README.md`. Never commit credentials, customer data, or proprietary company material. Use synthetic examples in this starter.
