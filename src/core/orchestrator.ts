import { randomUUID } from "node:crypto";
import type { WorkItem, WorkflowRun } from "../domain/types.js";
import { transition } from "../domain/transitions.js";
import type { LLMProvider } from "../ports/llm-provider.js";
import type { ToolAdapter } from "../ports/tool-adapter.js";
export class Orchestrator {
  constructor(private readonly llm: LLMProvider, private readonly tools: ToolAdapter) {}
  createRun(workItem: WorkItem): WorkflowRun {
    const now = new Date().toISOString();
    return { runId: randomUUID(), workItem, stage: "RECEIVED", createdAt: now, updatedAt: now, sources: [] };
  }
  move(run: WorkflowRun, next: WorkflowRun["stage"]): WorkflowRun {
    run.stage = transition(run.stage, next); run.updatedAt = new Date().toISOString(); return run;
  }
  async retrieveContext(run: WorkflowRun): Promise<WorkflowRun> {
    const result = await this.tools.searchContext(`${run.workItem.id} ${run.workItem.title}`, run.workItem.application);
    if (!result.ok) { run.blockedReason = result.error?.message ?? "Context retrieval failed"; return this.move(run, "BLOCKED"); }
    run.sources = result.data ?? []; return this.move(run, "CONTEXT_READY");
  }
  async generateBuildPlan(run: WorkflowRun): Promise<WorkflowRun> {
    if (run.stage !== "CONTEXT_READY") throw new Error("Context must be retrieved first");
    await this.llm.generate({ skillName: "build-plan", instructions: "Use skills/build-plan/SKILL.md. Do not invent requirements.", input: { workItem: run.workItem, sources: run.sources }, correlationId: run.runId });
    return this.move(run, "BUILD_PLAN_READY");
  }
}