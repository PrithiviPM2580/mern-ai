import {
  convertToModelMessages,
  pipeUIMessageStreamToResponse,
  safeValidateUIMessages,
  stepCountIs,
  streamText,
  toUIMessageStream,
  type UIMessage,
  type UIMessagePart,
} from "ai";
import type { NextFunction, Request, Response } from "express";
import { DEFAULT_CHAT_MODEL } from "@/ai/models";
import { getSystemPrompt } from "@/ai/prompt";
import { openRouter } from "@/ai/provider";
import type { ChatToolName } from "@/ai/tool-names";
import {
  getProductById,
  getProducts,
  createProduct,
  deleteProduct,
  updateProduct,
} from "@/ai/tools/db.tool";
import {
  webCrawl,
  webExtract,
  webResearch,
  webSearch,
} from "@/ai/tools/web.tool";
import { createMessageSchema } from "@/schema/message.schema";
import Message from "@/models/message.model";

export const createChatController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const parsedBody = createMessageSchema.safeParse({
    ...req.body,
    selectedModelId: req.body?.selectedModelId ?? DEFAULT_CHAT_MODEL,
  });

  if (!parsedBody.success) {
    res.status(400).json({
      message: "Invalid chat request",
      errors: parsedBody.error.issues,
    });
    return;
  }

  const tools = {
    createProduct,
    updateProduct,
    deleteProduct,
    getProducts,
    getProductById,
    webSearch,
    webCrawl,
    webExtract,
    webResearch,
  } satisfies Record<ChatToolName, unknown>;
  const validation = await safeValidateUIMessages({
    messages: parsedBody.data.message,
    tools,
  });

  if (!validation.success) {
    res.status(400).json({
      message: "Invalid chat messages",
      error: validation.error.message,
    });
    return;
  }

  await Message.create({
    _id: parsedBody.data.message.id,
    role: "user",
    parts: parsedBody.data.message.parts,
  });

  try {
    const result = streamText({
      model: openRouter(parsedBody.data.selectedModelId),
      system: getSystemPrompt(parsedBody.data.selectedToolName),
      messages: await convertToModelMessages(validation.data, { tools }),
      tools,
      toolChoice: parsedBody.data.selectedToolName
        ? { type: "tool", toolName: parsedBody.data.selectedToolName }
        : "auto",
      prepareStep: parsedBody.data.selectedToolName
        ? ({ stepNumber }) =>
            stepNumber > 0 ? { toolChoice: "none" } : undefined
        : undefined,
      stopWhen: stepCountIs(5),
    });

    await pipeUIMessageStreamToResponse({
      response: res,
      stream: toUIMessageStream({ stream: result.stream }),
    });
  } catch (error) {
    next(error);
  }
};

export const getMessagesController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const messages = await Message.find().sort({ createdAt: -1 });

  if (!messages) {
    res.status(404).json({
      message: "No messages found",
    });
    return;
  }

  const uiMessages: UIMessage[] = messages.map((m) => ({
    id: m._id.toString(),
    role: m.role,
    parts: m.parts as UIMessagePart<any, any>[],
    metadata: {
      createdAt: m.createdAt,
    },
  }));

  res.status(200).json({
    message: "Messages retrieved successfully",
    data: uiMessages,
  });
};
