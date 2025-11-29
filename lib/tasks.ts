import { generateWithOpenAI } from "./providers/openaiClient";
import { generateWithGemini } from "./providers/geminiClient";
import { debugWithGrok } from "./providers/grokClient";
import { deductCredits } from "./credits";

type TaskType = "generate" | "configure" | "debug";

type Provider = "openai" | "gemini" | "grok";

interface TaskSettings {
  provider: Provider;
  cost: number;
}

const DEFAULT_TASKS: Record<TaskType, TaskSettings> = {
  generate: { provider: "openai", cost: 1 },
  configure: { provider: "gemini", cost: 1 },
  debug: { provider: "grok", cost: 1 },
};

export async function runTask(
  userId: string,
  task: TaskType,
  input: string,
  customSettings?: Provider
) {
  const provider = customSettings || DEFAULT_TASKS[task].provider;
  const cost = DEFAULT_TASKS[task].cost;

  // Deduct credits
  await deductCredits(userId, cost);

  if (provider === "openai") {
    return generateWithOpenAI(input);
  }
  if (provider === "gemini") {
    return generateWithGemini(input);
  }
  if (provider === "grok") {
    return debugWithGrok(input);
  }

  throw new Error("Invalid provider");
}
