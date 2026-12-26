# Azam Ansari Portfolio + AI Chatbot

This package adds an AI chatbot to the supplied static portfolio while retaining its existing design and content. The recommended deployment is **Cloudflare Workers with Static Assets**, matching the `workers.dev` URL supplied for the live portfolio.

## Deploy to the existing Cloudflare Worker

1. Back up the current repository before changing files.
2. Extract this ZIP and copy the CONTENTS of `azam-ansari-portfolio-main/` into the root of the GitHub repository (do not add an extra nested folder).
3. The Worker entrypoint is `worker.js`; the static website is in `public/`. `wrangler.jsonc` configures static assets and the Workers AI binding.
4. In Cloudflare Dashboard, open **Workers & Pages → your Worker → Settings → Bindings**. Add **Workers AI** with the variable name exactly `AI`.
5. Deploy using the repository's existing CI/CD workflow, or from a local terminal with Wrangler: `npx wrangler deploy`.
6. Open the `workers.dev` site and test the floating **Ask Azam AI** button. The API endpoint is same-origin: `POST /api/chat`.

If deploying with Wrangler from a local terminal, authenticate first with `npx wrangler login`. Confirm the Worker name and deployment target before running `npx wrangler deploy`.

## Project layout

- `worker.js`: API handler and static asset fallback.
- `public/`: static portfolio files served by Cloudflare Workers Static Assets.
- `functions/api/chat.js`: equivalent Cloudflare Pages Function handler if you choose to deploy this project as Pages instead.
- `chatbot.js` and chatbot styles: browser chat widget.

## If the project is actually Cloudflare Pages

The original uploaded README described Cloudflare Pages. For Pages, set the build output directory to `public`, keep `functions/api/chat.js` in the project root, add the Workers AI binding named `AI` under **Settings → Bindings**, and redeploy. Use the Pages deployment flow rather than `wrangler deploy` for the Worker entrypoint.

## Safeguards

- The backend uses `@cf/google/gemma-4-26b-a4b-it` through the chat-messages API. The previously used Llama 3.1 8B model ID was deprecated by Cloudflare on May 30, 2026; do not restore it.
- The browser calls only the same-origin `/api/chat` endpoint.
- The Workers AI binding is server-side; no API key is embedded in browser JavaScript.
- Input length and conversation history are bounded. Cross-origin requests are rejected when an Origin header is present.
- The assistant is grounded in the supplied portfolio and instructed not to invent experience.
- Chat transcripts are not persisted.
- Configure Cloudflare rate limiting/WAF rules for `/api/chat` and monitor Workers AI usage before public launch.

Workers AI inference runs on Cloudflare and may incur usage charges. Check your Cloudflare account's current Workers AI pricing and limits before enabling it publicly.


## Visual theme refresh

The portfolio now uses a premium charcoal, emerald and warm-white palette. The same stylesheet is included in both the project root and `public/` so the static asset deployment receives the updated theme. The existing content, layout, navigation, animations, and chatbot behavior are retained.


## Portfolio showcase update

- Added three recruiter-facing engineering case studies covering GCP platform operations, Wiz CNAPP remediation and Terraform/GitLab delivery.
- Case-study outcomes use existing portfolio facts. The reported up-to-50% vulnerability reduction is explicitly described as a team outcome.
- Added a direct LinkedIn profile link in the hero and Open Graph / social sharing metadata.
- Renumbered sections and clarified that the interactive platform delivery model is a reference architecture, not a claim that every named service is connected in one deployed pipeline.
- Added responsive case-study styling using the existing shared light/dark theme tokens.
