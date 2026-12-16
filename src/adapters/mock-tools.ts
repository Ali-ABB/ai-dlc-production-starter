import type { ToolAdapter } from "../ports/tool-adapter.js";
import type { ToolResult, SourceReference, WorkItem } from "../domain/types.js";
export class MockToolAdapter implements ToolAdapter {
  readonly name = "mock-tools";
  async getWorkItem(id: string): Promise<ToolResult<WorkItem>> {
    return { ok: false, error: { code: "NOT_FOUND", message: `No synthetic work item configured for ${id}` } };
  }
  async searchContext(query: string, _application: string): Promise<ToolResult<SourceReference[]>> {
    return { ok: true, data: [{ id: "SYNTH-001", uri: "examples/sample-ticket.md", title: `Synthetic context: ${query}`, retrievedAt: new Date().toISOString() }] };
  }
  async readRepositoryFile(_repository: string, path: string, _ref: string): Promise<ToolResult<string>> {
    return { ok: true, data: `Mock read: ${path}` };
  }
}