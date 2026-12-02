# Server

This server exposes a streaming AI shopping assistant for the product catalog.

## Run

Install dependencies and start the server:

```bash
bun install
bun run index.ts
```

## Chat API

Send a `POST` request to `/api/chat` with the conversation's AI SDK UI messages.
`selectedModelId` is optional; when omitted, the configured default model is used.
`selectedToolName` is optional; when provided, it selects one tool from
`getProducts`, `getProductById`, `webSearch`, `webCrawl`, `webExtract`, or
`webResearch`. Without it, the assistant chooses whether a tool is needed.
The response is streamed in the AI SDK UI message format.

```bash
curl -N http://localhost:3000/api/chat \
  -H 'Content-Type: application/json' \
  -d '{
    "selectedModelId": "google/gemma-4-26b-a4b-it:free",
    "messages": [
      {
        "id": "message-1",
        "role": "user",
        "parts": [{ "type": "text", "text": "Show me products under $50" }]
      }
    ]
  }'
```

The assistant can read products from MongoDB and search the web. It cannot change
the product catalog. Configure `MONGO_URI`, `OPENROUTER_API_KEY`, and
`TAVILY_API_KEY` in the server environment.

## Type check

```bash
bun run typecheck
```
