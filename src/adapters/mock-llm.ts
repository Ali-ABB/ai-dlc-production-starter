import type { LLMProvider, GenerateRequest, GenerateResponse } from "../ports/llm-provider.js";
export class MockLLMProvider implements LLMProvider {
  readonly name = "mock";
  async generate<T>(request: GenerateRequest): Promise<GenerateResponse<T>> {
    return { output: { note: "Deterministic mock output", input: request.input } as T, provider: this.name, model: "mock-demo" };
  }
}