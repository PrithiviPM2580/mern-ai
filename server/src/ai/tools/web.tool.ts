import { tavilyClient } from "../provider";
import { tool } from "ai";
import { z } from "zod";
import { type TavilyExtractOptions } from "@tavily/core";

export const webSearch = tool({
  description: "Search the web for information",
  inputSchema: z.object({
    query: z.string().min(1, "Query is required"),
  }),
  execute: async ({ query }) => {
    try {
      const response = await tavilyClient.search(query);
      return JSON.stringify({
        success: true,
        message: "Search completed successfully",
        data: response,
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: "Error occurred while searching",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  },
});

export const webCrawl = tool({
  description: "Crawl a website for information",
  inputSchema: z.object({
    url: z.url("Invalid URL"),
  }),
  execute: async ({ url }) => {
    try {
      const response = await tavilyClient.crawl(url);
      return JSON.stringify({
        success: true,
        message: "Crawl completed successfully",
        data: response,
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: "Error occurred while crawling",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  },
});

export const webExtract = tool({
  description: "Extract information from a website",
  inputSchema: z.object({
    urls: z.array(z.url("Invalid URL")),
    query: z.custom<TavilyExtractOptions>().optional(),
  }),
  execute: async ({ urls, query }) => {
    try {
      const response = await tavilyClient.extract(urls, query);
      return JSON.stringify({
        success: true,
        message: "Extraction completed successfully",
        data: response,
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: "Error occurred while extracting",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  },
});

export const webResearch = tool({
  description: "Research a topic on the web",
  inputSchema: z.object({
    input: z.string().min(1, "Input is required"),
  }),
  execute: async ({ input }) => {
    try {
      const response = await tavilyClient.research(input);
      return JSON.stringify({
        success: true,
        message: "Research completed successfully",
        data: response,
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        message: "Error occurred while researching",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  },
});
