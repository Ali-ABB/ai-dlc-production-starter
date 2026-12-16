import type { ToolResult, SourceReference, WorkItem } from "../domain/types.js";
export interface ToolAdapter {
  readonly name: string;
  getWorkItem(id: string): Promise<ToolResult<WorkItem>>;
  searchContext(query: string, application: string): Promise<ToolResult<SourceReference[]>>;
  readRepositoryFile(repository: string, path: string, ref: string): Promise<ToolResult<string>>;
}
