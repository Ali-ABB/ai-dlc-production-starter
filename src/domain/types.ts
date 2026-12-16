export type WorkflowStage =
  | "RECEIVED" | "CONTEXT_READY" | "BUILD_PLAN_READY" | "BUILD_PLAN_APPROVED"
  | "TEST_PLAN_READY" | "TEST_PLAN_APPROVED" | "SCRIPTS_READY" | "EXECUTED"
  | "PR_READY" | "HUMAN_REVIEW" | "COMPLETE" | "BLOCKED";

export type Application = "service-care" | "premium" | "api-management" | "unknown";
export interface WorkItem {
  id: string; title: string; description: string;
  acceptanceCriteria: Array<{ id: string; text: string }>;
  application: Application; sourceUrl?: string;
}
export interface SourceReference { id: string; uri: string; title: string; retrievedAt: string; }
export interface WorkflowRun {
  runId: string; workItem: WorkItem; stage: WorkflowStage;
  createdAt: string; updatedAt: string; sources: SourceReference[];
  blockedReason?: string;
}
export interface ToolResult<T> { ok: boolean; data?: T; error?: { code: string; message: string }; }
