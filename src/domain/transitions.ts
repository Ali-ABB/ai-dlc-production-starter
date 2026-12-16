import type { WorkflowStage } from "./types.js";

const allowed: Record<WorkflowStage, WorkflowStage[]> = {
  RECEIVED: ["CONTEXT_READY", "BLOCKED"],
  CONTEXT_READY: ["BUILD_PLAN_READY", "BLOCKED"],
  BUILD_PLAN_READY: ["BUILD_PLAN_APPROVED", "BLOCKED"],
  BUILD_PLAN_APPROVED: ["TEST_PLAN_READY", "BLOCKED"],
  TEST_PLAN_READY: ["TEST_PLAN_APPROVED", "BLOCKED"],
  TEST_PLAN_APPROVED: ["SCRIPTS_READY", "BLOCKED"],
  SCRIPTS_READY: ["EXECUTED", "BLOCKED"],
  EXECUTED: ["PR_READY", "BLOCKED"],
  PR_READY: ["HUMAN_REVIEW", "BLOCKED"],
  HUMAN_REVIEW: ["COMPLETE", "BLOCKED"],
  COMPLETE: [],
  BLOCKED: ["RECEIVED", "CONTEXT_READY", "BUILD_PLAN_READY", "TEST_PLAN_READY", "SCRIPTS_READY", "EXECUTED", "PR_READY"]
};
export function canTransition(from: WorkflowStage, to: WorkflowStage): boolean {
  return allowed[from].includes(to);
}
export function transition(from: WorkflowStage, to: WorkflowStage): WorkflowStage {
  if (!canTransition(from, to)) throw new Error(`Illegal workflow transition: ${from} -> ${to}`);
  return to;
}
