export interface GenerateRequest {
  skillName: string; instructions: string; input: unknown; correlationId: string;
}
export interface GenerateResponse<T> {
  output: T; provider: string; model: string;
}
export interface LLMProvider {
  readonly name: string;
  generate<T>(request: GenerateRequest): Promise<GenerateResponse<T>>;
}
