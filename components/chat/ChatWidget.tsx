"use client";

import { useEffect, useRef, useState } from "react";
import { BotAvatar } from "@/components/chat/BotAvatar";
import { getCopy, ui } from "@/content/copy-i18n";
import type { Locale } from "@/content/locale";
import { channels } from "@/content/site";
import { trackAttrs } from "@/lib/analytics/attrs";
import { track } from "@/lib/analytics/gtag";
import { cn } from "@/lib/cn";
import { whatsappWith } from "@/lib/paths";
import { useHydrated } from "@/lib/useHydrated";

const whatsapp = channels.find((c) => c.id === "whatsapp")!;

/** The backend refuses longer messages (scripts/chat-server.mjs). */
const MAX_CHARS = 2000;

/** Sent to analytics as `error_message`, and the key of the line shown. */
type ErrorKind = "generic" | "busy" | "too_long" | "refusal";

type Turn = {
  id: number;
  role: "user" | "assistant";
  content: string;
  /** The WhatsApp message the assistant wrote for the visitor. */
  handoff?: string;
  error?: ErrorKind;
  /** A failed exchange: shown, but left out of what the model is sent. */
  skip?: boolean;
};

function errorKind(code: unknown): ErrorKind {
  if (code === "busy" || code === "rate_limited") return "busy";
  if (code === "too_long") return "too_long";
  if (code === "refusal") return "refusal";
  return "generic";
}

/** Only the destination receives the message. Analytics gets the placement. */
const whatsappClick = {
  channel_id: whatsapp.id,
  channel_label: whatsapp.label,
  channel_placement: "chat",
} as const;

/**
 * The site assistant: a chat with an AI model that answers from the site's
 * own content, learns what the visitor needs and hands them to WhatsApp with
 * that written down.
 *
 * Nothing typed here goes to analytics, and the conversation lives only in
 * this component's state. It renders after hydration, so the served HTML has
 * no button that does nothing without JavaScript. It takes no saffron: the
 * accent belongs to the page behind it.
 */
export function ChatWidget({ locale, endpoint }: { locale: Locale; endpoint: string }) {
  const { chatCopy } = getCopy(locale);
  const hydrated = useHydrated();
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);

  const nextId = useRef(1);
  const request = useRef<AbortController | null>(null);
  const restoreFocus = useRef(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) input.current?.focus();
    else if (restoreFocus.current) launcher.current?.focus();
  }, [open]);

  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns, open]);

  useEffect(() => () => request.current?.abort(), []);

  const sent = turns.filter((t) => t.role === "user").length;

  function close() {
    restoreFocus.current = true;
    setOpen(false);
  }

  async function send(text: string) {
    const content = text.trim().slice(0, MAX_CHARS);
    if (!content || busy) return;

    const history = turns.filter((t) => !t.skip).map(({ role, content }) => ({ role, content }));
    const askId = nextId.current++;
    const replyId = nextId.current++;
    const patch = (ids: number[], change: Partial<Turn>) =>
      setTurns((prev) => prev.map((t) => (ids.includes(t.id) ? { ...t, ...change } : t)));

    setTurns((prev) => [
      ...prev,
      { id: askId, role: "user", content },
      { id: replyId, role: "assistant", content: "" },
    ]);
    setDraft("");
    setBusy(true);

    const controller = new AbortController();
    request.current = controller;
    let reply = "";
    let handoff: string | undefined;
    let failure: ErrorKind | null = null;

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, messages: [...history, { role: "user", content }] }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        const body: { error?: string } | null = await res.json().catch(() => null);
        failure = errorKind(body?.error);
      } else {
        // One JSON object per line; a line can arrive split across chunks.
        const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
        let pending = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          pending += value;
          const lines = pending.split("\n");
          pending = lines.pop() ?? "";
          for (const line of lines) {
            if (!line) continue;
            const event: { t: string; v?: string } = JSON.parse(line);
            if (event.t === "text" && event.v) {
              reply += event.v;
              patch([replyId], { content: reply });
            } else if (event.t === "handoff" && event.v) {
              handoff = event.v;
            } else if (event.t === "error") {
              failure = errorKind(event.v);
            }
          }
        }
        if (!failure && !reply && !handoff) failure = "generic";
      }
    } catch {
      if (controller.signal.aborted) return;
      failure = "generic";
    }

    if (failure) {
      // Both halves stay on screen and out of the next request, which must
      // alternate visitor and assistant. The words go back in the box.
      patch([askId, replyId], { skip: true });
      patch([replyId], { error: failure });
      setDraft((current) => current || content);
      track("chat_error", { error_message: failure });
    } else if (handoff) {
      patch([replyId], { content: reply || chatCopy.handoffFallback, handoff });
      track("chat_handoff_offer", {});
    }
    setBusy(false);
  }

  if (!hydrated) return null;

  if (!open) {
    return (
      <button
        ref={launcher}
        type="button"
        onClick={() => setOpen(true)}
        className="fixed end-5 bottom-5 z-[45] inline-flex min-h-14 items-center gap-3 rounded-pill border border-line-strong bg-ink-700 ps-2 pe-5 text-[0.9375rem] font-medium text-bone elevation-card transition-colors duration-fast ease-fast hover:border-bone print:hidden"
        {...trackAttrs("chat_toggle", { toggle_action: "open", toggle_method: "launcher" })}
      >
        <BotAvatar online className="size-10" />
        {chatCopy.launcher}
      </button>
    );
  }

  return (
    <section
      role="dialog"
      aria-label={chatCopy.title}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        track("chat_toggle", { toggle_action: "close", toggle_method: "escape" });
        close();
      }}
      className="fixed inset-x-3 top-[calc(var(--header-height,69px)+0.75rem)] bottom-3 z-[45] flex flex-col overflow-hidden rounded-lg border border-line-strong bg-ink-700 elevation-overlay sm:inset-x-auto sm:top-auto sm:end-5 sm:bottom-5 sm:h-[min(600px,calc(100dvh-7.5rem))] sm:w-[380px] print:hidden"
    >
      <header className="flex items-center gap-1 border-b border-line bg-ink-800 py-2.5 ps-3 pe-1.5">
        <BotAvatar online className="me-2 size-10" />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-[0.9375rem] font-semibold text-bone">{chatCopy.title}</h2>
          <p className="truncate text-caption text-bone-52">{chatCopy.eyebrow}</p>
        </div>
        <a
          href={whatsappWith(whatsapp.url, chatCopy.directMessage)}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex min-h-11 shrink-0 items-center rounded-md px-2 text-caption font-medium text-bone underline decoration-line-strong underline-offset-4 transition-colors duration-fast ease-fast hover:decoration-bone"
          {...trackAttrs("contact_channel_click", whatsappClick)}
        >
          {chatCopy.directLabel}
          <span className="sr-only">{ui[locale].external}</span>
        </a>
        <button
          type="button"
          aria-label={chatCopy.close}
          onClick={close}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-bone-70 transition-colors duration-fast ease-fast hover:bg-bone-06 hover:text-bone"
          {...trackAttrs("chat_toggle", { toggle_action: "close", toggle_method: "close_button" })}
        >
          <svg aria-hidden width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="m4 4 10 10M14 4 4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      <div
        ref={log}
        role="log"
        aria-live="polite"
        aria-busy={busy}
        className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-4 py-4 text-[0.9375rem] leading-relaxed"
      >
        <Bubble role="assistant" label={chatCopy.assistant}>
          {chatCopy.greeting}
        </Bubble>

        {sent === 0 && (
          <ul className="ms-9 flex flex-col items-start gap-2">
            {chatCopy.suggestions.map((suggestion) => (
              <li key={suggestion}>
                <button
                  type="button"
                  onClick={() => send(suggestion)}
                  className="min-h-11 rounded-pill border border-line-strong px-4 text-start text-[0.875rem] text-bone transition-colors duration-fast ease-fast hover:border-bone hover:bg-bone-06"
                  {...trackAttrs("chat_message_send", { link_text: suggestion })}
                >
                  {suggestion}
                </button>
              </li>
            ))}
          </ul>
        )}

        {turns.map((turn) => (
          <div key={turn.id} className="flex flex-col gap-2">
            {(turn.content || !turn.error) && (
              <Bubble
                role={turn.role}
                label={turn.role === "user" ? chatCopy.you : chatCopy.assistant}
              >
                {turn.content || (
                  <>
                    <span className="sr-only">{chatCopy.writing}</span>
                    <span aria-hidden className="bot-typing">
                      <span />
                      <span />
                      <span />
                    </span>
                  </>
                )}
              </Bubble>
            )}

            {turn.handoff && (
              <div className="bot-pop ms-9 rounded-lg border border-line-strong p-4">
                <p className="eyebrow text-bone-52">{chatCopy.handoffTitle}</p>
                <p dir="auto" className="mt-2 break-words whitespace-pre-wrap text-bone">
                  {turn.handoff}
                </p>
                <a
                  href={whatsappWith(whatsapp.url, turn.handoff)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-4 flex min-h-11 items-center justify-center rounded-pill bg-bone px-4 text-[0.875rem] font-semibold text-ink-900 transition-colors duration-fast ease-fast hover:bg-bone-70"
                  {...trackAttrs("contact_channel_click", whatsappClick)}
                >
                  {chatCopy.handoffButton}
                  <span className="sr-only">{ui[locale].external}</span>
                </a>
                <p className="mt-2.5 text-caption text-bone-52">{chatCopy.handoffNote}</p>
              </div>
            )}

            {turn.error && (
              <p role="alert" className="ms-9 text-caption text-bone-70">
                {chatCopy.errors[turn.error === "too_long" ? "tooLong" : turn.error]}{" "}
                <a
                  href={whatsappWith(whatsapp.url, chatCopy.directMessage)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-medium text-bone underline decoration-line-strong underline-offset-4 hover:decoration-bone"
                  {...trackAttrs("contact_channel_click", whatsappClick)}
                >
                  {chatCopy.directLabel}
                  <span className="sr-only">{ui[locale].external}</span>
                </a>
              </p>
            )}
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(draft);
        }}
        className="border-t border-line p-3"
      >
        <div className="flex items-end gap-2">
          <textarea
            ref={input}
            dir="auto"
            rows={1}
            value={draft}
            maxLength={MAX_CHARS}
            aria-label={chatCopy.inputLabel}
            placeholder={chatCopy.placeholder}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              // Enter sends; Shift+Enter, and Enter while an input method is
              // composing Arabic or another script, do not.
              if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
              e.preventDefault();
              if (!draft.trim() || busy) return;
              track("chat_message_send", { link_text: chatCopy.send });
              send(draft);
            }}
            className="field-sizing-content max-h-32 min-h-11 flex-1 resize-none rounded-md border border-line bg-ink-600 px-3 py-2.5 text-base text-bone placeholder:text-bone-52 focus:border-line-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-bone-38"
          />
          <button
            type="submit"
            disabled={busy || !draft.trim()}
            className={cn(
              "inline-flex min-h-11 shrink-0 items-center rounded-md bg-bone px-4 text-[0.875rem] font-semibold text-ink-900 transition-colors duration-fast ease-fast hover:bg-bone-70",
              "disabled:cursor-not-allowed disabled:bg-bone-18 disabled:text-bone-52",
            )}
            {...trackAttrs("chat_message_send", { link_text: chatCopy.send })}
          >
            {chatCopy.send}
          </button>
        </div>
        <p className="mt-2.5 text-[0.75rem] leading-normal text-bone-52">
          {chatCopy.notice}{" "}
          <a
            href={chatCopy.privacyHref}
            className="text-bone-70 underline decoration-line-strong underline-offset-2 hover:text-bone"
            {...trackAttrs("nav_link_click", {
              link_target: "privacy",
              link_text: chatCopy.privacyLabel,
              nav_location: "chat",
            })}
          >
            {chatCopy.privacyLabel}
          </a>
        </p>
      </form>
    </section>
  );
}

function Bubble({
  role,
  label,
  children,
}: {
  role: Turn["role"];
  label: string;
  children: React.ReactNode;
}) {
  const bubble = (
    <p
      dir="auto"
      className={cn(
        "min-w-0 rounded-lg px-3.5 py-2.5 break-words whitespace-pre-wrap",
        role === "user"
          ? "bot-pop max-w-[85%] self-end rounded-ee-sm bg-bone text-ink-900"
          : "rounded-es-sm bg-ink-600 text-bone",
      )}
    >
      <span className="sr-only">{label}: </span>
      {children}
    </p>
  );
  if (role === "user") return bubble;
  return (
    <div className="bot-pop flex max-w-[92%] items-end gap-2 self-start">
      <BotAvatar className="size-7" />
      {bubble}
    </div>
  );
}
