/**
 * Where the site assistant's backend answers, or "" when there is none.
 *
 * This one value switches the assistant on: DocumentShell renders the chat
 * window only when it is set, and the privacy page adds the assistant's
 * section under the same condition. It is unset in CI, so the live site has no
 * assistant until a backend is hosted and this is pointed at it. Locally it
 * goes in `.env.development.local`, which only `next dev` reads, so a local
 * `npm run build` never ships a widget aimed at localhost.
 */
export const chatEndpoint = process.env.NEXT_PUBLIC_CHAT_ENDPOINT ?? "";
