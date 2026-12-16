import { Orchestrator } from "./core/orchestrator.js";
import { MockLLMProvider } from "./adapters/mock-llm.js";
import { MockToolAdapter } from "./adapters/mock-tools.js";
const workItem = { id: "DEMO-101", title: "Validate required registration fields", description: "Synthetic demo ticket", acceptanceCriteria: [{ id: "AC-1", text: "Email is required." }], application: "unknown" as const };
const orchestrator = new Orchestrator(new MockLLMProvider(), new MockToolAdapter());
const run = orchestrator.createRun(workItem);
await orchestrator.retrieveContext(run);
await orchestrator.generateBuildPlan(run);
console.log(JSON.stringify({ runId: run.runId, stage: run.stage, sources: run.sources }, null, 2));