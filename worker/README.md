# Buddha Prayer AI chat Worker

The static GitHub Pages site stays on GitHub Pages. This Worker keeps the OpenAI API key server-side.

## Configure and deploy

1. Create a Cloudflare account and deploy this repository's `worker/index.js` with the root `wrangler.jsonc`.
2. In Cloudflare Workers & Pages > buddha-prayer-chat > Settings > Variables and Secrets, add `OPENAI_API_KEY` as a Secret.
3. Deploy the Worker. Copy its `workers.dev` URL and append `/chat`.
4. Set that URL in `chat-config.js` as `window.BUDDHA_CHAT_API_URL`, then publish the GitHub Pages update.

The Worker accepts requests only from `https://minjunkwak94.github.io`, caps requests at 10 per minute per IP (Cloudflare's approximate edge rate limit), validates the last 12 messages, caps generated answers, and asks the Responses API not to store responses. User content is sent to the model provider when the Worker is configured; the website itself does not save conversation history.
