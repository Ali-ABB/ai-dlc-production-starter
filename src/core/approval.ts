export type ApprovalKind = "build-plan" | "test-plan" | "scripts" | "execution" | "create-pr";
export interface ApprovalRecord { approved: boolean; approvedBy?: string; approvedAt?: string; }
export function requireApproval(record: ApprovalRecord | undefined, kind: ApprovalKind): void {
  if (record?.approved !== true) throw new Error(`Human approval required for action: ${kind}`);
}
