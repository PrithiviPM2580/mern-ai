import { chatModels } from "@/ai/models";
import { chatToolNames } from "@/ai/tool-names";
import type { UIMessage } from "ai";
import { z } from "zod";

export const createMessageSchema = z.object({
  message: z.custom<UIMessage>(),
  selectedModelId: z
    .string()
    .refine(
      (selectedModelId) =>
        chatModels.some((chatModel) => chatModel.id === selectedModelId),
      "Unsupported chat model",
    ),
  selectedToolName: z.enum(chatToolNames).optional(),
});
