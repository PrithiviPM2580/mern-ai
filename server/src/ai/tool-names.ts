import { safeValidateUIMessages } from "ai";

export const chatToolNames = [
  "createProduct",
  "updateProduct",
  "deleteProduct",
  "getProducts",
  "getProductById",
  "webSearch",
  "webCrawl",
  "webExtract",
  "webResearch",
] as const;

export type ChatToolName = (typeof chatToolNames)[number];
