import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { tavily } from "@tavily/core";

export const openRouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY!,
});

export const tavilyClient = tavily({
  apiKey: process.env.TAVILY_API_KEY!,
});
