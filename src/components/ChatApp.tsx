"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import BrandMark from "@/components/BrandMark";
import SiteBackdrop from "@/components/SiteBackdrop";
import type { ChatMessage, ChatSession, Order } from "@/lib/types";

function StatusPill({ status }: { status?: string }) {
  if (!status) return null;
  const label = status.replace(/_/g, " ");
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-ink-700/70">
      <span className="h-1.5 w-1.5 rounded-full bg-signal-dim animate-pulse-dot" />
      {label}
    </span>
  );
}

function MessageBubble({
  message,
  onMockPaid,
  streaming,
}: {
  message: ChatMessage;
  onMockPaid?: (orderId: string) => void;
  streaming?: boolean;
}) {
  const mine = message.role === "buyer";
  const isPayment = message.meta?.kind === "payment_link";
  const isQuote = message.meta?.kind === "quote";

  return (
    <div
      className={`flex animate-fade-up ${mine ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[min(100%,34rem)] px-4 py-3.5 text-[15px] leading-relaxed ${
          mine
            ? "rounded-2xl rounded-br-md bg-ink-950 text-mist-50 shadow-lift"
            : "rounded-2xl rounded-bl-md bg-white/85 text-ink-900 shadow-lift ring-1 ring-ink-900/8"
        }`}
      >
        {!mine && (
          <div className="mb-1.5 font-display text-[11px] font-semibold tracking-[0.18em] text-signal-dim uppercase">
            BuyingAccounts
          </div>
        )}
        <div className="whitespace-pre-wrap">
          {message.content}
          {streaming && (
            <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-[2px] animate-pulse bg-signal-dim" />
          )}
        </div>

        {isQuote && message.meta?.priceUsd != null && !streaming && (
          <div className="mt-3 border-t border-ink-900/10 pt-3">
            <div className="font-display text-3xl tracking-tight text-ink-950">
              ${message.meta.priceUsd}
              <span className="ml-1.5 text-sm font-sans font-medium tracking-wide text-ink-700/50">
                USD fixed
              </span>
            </div>
          </div>
        )}

        {isPayment && message.meta?.paymentUrl && !streaming && (
          <div className="mt-3 space-y-2 border-t border-ink-900/10 pt-3">
            <a
              href={message.meta.paymentUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-signal px-4 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-signal-glow"
            >
              Open crypto checkout
            </a>
            {message.meta.orderId && onMockPaid && (
              <button
                type="button"
                onClick={() => onMockPaid(message.meta!.orderId!)}
                className="ml-2 inline-flex items-center rounded-xl px-3 py-2 text-xs text-ink-700/70 ring-1 ring-ink-900/15 transition hover:bg-ink-900/5"
              >
                Mock: mark paid
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ChatApp() {
  const [chat, setChat] = useState<ChatSession | null>(null);
  const [order, setOrder] = useState<Order | null>(null);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [booting, setBooting] = useState(true);
  const [engine, setEngine] = useState<"llm" | "rules" | "llm_error" | null>(
    null
  );
  const [hasKey, setHasKey] = useState(false);
  const [allowMockComplete, setAllowMockComplete] = useState(false);
  const [streamDraft, setStreamDraft] = useState<string | null>(null);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function applyMode(data: {
    engine?: unknown;
    mode?: unknown;
    hasKey?: unknown;
    allowMockComplete?: unknown;
  }) {
    if (typeof data.hasKey === "boolean") setHasKey(data.hasKey);
    if (typeof data.allowMockComplete === "boolean") {
      setAllowMockComplete(data.allowMockComplete);
    }
    const eng = data.engine ?? data.mode;
    if (eng === "llm" || eng === "rules" || eng === "llm_error") {
      setEngine(eng);
    }
  }

  useEffect(() => {
    const existing =
      typeof window !== "undefined"
        ? localStorage.getItem("ba_chat_id")
        : null;
    const q = existing ? `?chatId=${existing}` : "";
    Promise.all([
      fetch("/api/chat/status").then(async (r) => {
        const data = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(data.error || `status ${r.status}`);
        return data;
      }),
      fetch(`/api/chat${q}`).then(async (r) => {
        const data = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(data.error || `chat ${r.status}`);
        return data;
      }),
    ])
      .then(async ([status, data]) => {
        if (!data?.chat?.id) {
          throw new Error(data?.error || "Chat failed to open");
        }
        applyMode({
          mode: status.mode,
          hasKey: status.hasKey,
          engine: status.mode,
          allowMockComplete: status.allowMockComplete,
        });
        setChat(data.chat);
        setError("");
        applyMode(data);
        localStorage.setItem("ba_chat_id", data.chat.id);
        if (data.chat.orderId) {
          const o = await fetch(`/api/orders?id=${data.chat.orderId}`).then(
            (r) => r.json()
          );
          if (o.order) setOrder(o.order);
        }
      })
      .catch((e) => {
        setError(e instanceof Error ? e.message : "Could not open chat");
        setChat(null);
      })
      .finally(() => setBooting(false));
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat?.messages.length, sending, streamDraft]);

  async function refreshOrder(orderId: string) {
    const o = await fetch(`/api/orders?id=${orderId}`).then((r) => r.json());
    if (o.order) setOrder(o.order);
  }

  async function send(text: string) {
    if (!text.trim() || sending || !chat) return;
    setSending(true);
    setError("");
    setInput("");
    setStreamDraft("");

    // Optimistic buyer bubble
    const optimistic: ChatSession = {
      ...chat,
      messages: [
        ...chat.messages,
        {
          id: `local-${Date.now()}`,
          role: "buyer",
          content: text.trim(),
          createdAt: new Date().toISOString(),
        },
      ],
    };
    setChat(optimistic);

    let finished = false;
    try {
      const res = await fetch("/api/chat/stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chatId: chat.id, message: text }),
      });

      if (!res.ok || !res.body) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(
          (errBody as { error?: string }).error || `Stream failed (${res.status})`
        );
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let draft = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const chunks = buffer.split("\n\n");
        buffer = chunks.pop() || "";

        for (const chunk of chunks) {
          const lines = chunk.split("\n");
          let event = "message";
          let dataLine = "";
          for (const line of lines) {
            if (line.startsWith("event:")) event = line.slice(6).trim();
            if (line.startsWith("data:")) dataLine += line.slice(5).trim();
          }
          if (!dataLine) continue;
          const data = JSON.parse(dataLine) as Record<string, unknown>;

          if (event === "meta") {
            applyMode(data);
          } else if (event === "token") {
            draft += String(data.token || "");
            setStreamDraft(draft);
          } else if (event === "done") {
            finished = true;
            const doneChat = data.chat as ChatSession;
            setStreamDraft(null);
            setChat(doneChat);
            localStorage.setItem("ba_chat_id", doneChat.id);
            if (data.order) setOrder(data.order as Order);
            applyMode(data);
          } else if (event === "error") {
            throw new Error(String(data.error || "error"));
          }
        }
      }

      if (!finished) throw new Error("Stream ended early");
    } catch (streamErr) {
      if (!finished) {
        try {
          // Fallback non-stream only if the turn never completed
          const res = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chatId: chat.id, message: text }),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.chat) {
            throw new Error(
              data.error ||
                (streamErr instanceof Error
                  ? streamErr.message
                  : "Send failed")
            );
          }
          setChat(data.chat);
          localStorage.setItem("ba_chat_id", data.chat.id);
          if (data.order) setOrder(data.order);
          applyMode(data);
          setError("");
        } catch (e) {
          setError(e instanceof Error ? e.message : "Send failed");
          setChat(chat);
        }
      }
      setStreamDraft(null);
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    await send(input);
  }

  async function mockPaid(orderId: string) {
    const ord = order?.id === orderId ? order : null;
    const paymentId = ord?.paymentId || `mock_manual_${orderId.slice(0, 6)}`;
    await fetch("/api/payments/mock-complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentId, orderId }),
    });
    const refreshed = await fetch(
      `/api/chat?chatId=${localStorage.getItem("ba_chat_id")}`
    ).then((r) => r.json());
    setChat(refreshed.chat);
    await refreshOrder(orderId);
  }

  async function newChat() {
    localStorage.removeItem("ba_chat_id");
    setOrder(null);
    setStreamDraft(null);
    setBooting(true);
    const [status, data] = await Promise.all([
      fetch("/api/chat/status").then((r) => r.json()),
      fetch("/api/chat").then((r) => r.json()),
    ]);
    setChat(data.chat);
    applyMode({ mode: status.mode, hasKey: status.hasKey, engine: status.mode });
    applyMode(data);
    localStorage.setItem("ba_chat_id", data.chat.id);
    setBooting(false);
  }

  return (
    <div className="relative flex min-h-[100dvh] flex-col">
      <SiteBackdrop />

      <header className="relative z-10 mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-5 pb-2 pt-6 sm:pt-10">
        <BrandMark href="/" size="lg" />
        <div className="flex flex-wrap items-center justify-end gap-x-3 gap-y-2">
          {engine && (
            <span
              className={`hidden rounded-lg px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ring-1 sm:inline ${
                engine === "llm_error"
                  ? "text-ember ring-ember/30"
                  : engine === "llm"
                    ? "text-signal-dim ring-signal/25"
                    : "text-ink-700/45 ring-ink-900/10"
              }`}
              title={
                engine === "llm"
                  ? "OpenAI seller brain (quotes from live market research)"
                  : engine === "llm_error"
                    ? "OPENAI_API_KEY is set but the last OpenAI call failed — see chat"
                    : hasKey
                      ? "Key detected but turn used rules — unexpected"
                      : "Enhanced rules (set OPENAI_API_KEY in .env.local for Live LLM)"
              }
            >
              {engine === "llm"
                ? "Live LLM"
                : engine === "llm_error"
                  ? "LLM error"
                  : "Rules"}
            </span>
          )}
          <StatusPill status={order?.status || chat?.phase} />
          <a
            href="/guides"
            className="text-xs font-medium text-ink-700/50 transition hover:text-ink-950"
          >
            Guides
          </a>
          <a
            href="/admin"
            className="hidden text-xs font-medium text-ink-700/45 transition hover:text-ink-950 sm:inline"
          >
            Operator
          </a>
          <button
            type="button"
            onClick={newChat}
            className="rounded-xl bg-ink-950 px-3 py-1.5 text-xs font-medium text-mist-50 transition hover:bg-ink-800"
          >
            New chat
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 pb-6 sm:px-5">
        <section className="animate-fade-up pb-5 pt-5 sm:pb-8 sm:pt-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-signal-dim">
            Chat marketplace
          </p>
          <h1 className="mt-2 max-w-xl font-display text-[2.05rem] font-semibold leading-[1.05] tracking-[-0.03em] text-ink-950 sm:text-[3rem]">
            Name the account.
            <span className="mt-1 block bg-gradient-to-r from-signal-dim via-signal to-ember bg-clip-text text-transparent">
              Get a fixed price.
            </span>
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-700/70 sm:text-base">
            No catalog. Describe what you need — we quote live, you pay crypto,
            delivery hits your email.
          </p>
        </section>

        <div className="ba-panel flex min-h-0 flex-1 flex-col overflow-hidden rounded-[1.75rem] ring-1 ring-ink-900/10">
          <div className="ba-scroll flex-1 space-y-3.5 overflow-y-auto px-4 py-5 sm:px-6">
            {booting && (
              <div className="text-sm text-ink-700/50">Opening chat…</div>
            )}
            {error && (
              <div className="rounded-xl bg-ember/10 px-3 py-2 text-sm text-ember ring-1 ring-ember/25">
                {error}
              </div>
            )}
            {chat?.messages.map((m) => (
              <MessageBubble
                key={m.id}
                message={m}
                onMockPaid={allowMockComplete ? mockPaid : undefined}
              />
            ))}
            {streamDraft !== null && (
              <MessageBubble
                message={{
                  id: "streaming",
                  role: "bot",
                  content: streamDraft || "…",
                  createdAt: new Date().toISOString(),
                }}
                streaming
              />
            )}
            {sending && streamDraft === null && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md bg-white/90 px-4 py-3 ring-1 ring-ink-900/8">
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-ink-700/50" />
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-ink-700/50" />
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-ink-700/50" />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={onSubmit}
            className="border-t border-ink-900/8 bg-white/50 p-3 sm:p-4"
          >
            <div className="flex gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g. Twitter 2009, or Fortnite with 200 CP level 2…"
                className="flex-1 rounded-2xl border-0 bg-white/90 px-4 py-3.5 text-[15px] text-ink-950 outline-none ring-1 ring-ink-900/10 placeholder:text-ink-700/35 transition focus:ring-2 focus:ring-signal/45"
                disabled={booting || sending}
                autoFocus
              />
              <button
                type="submit"
                disabled={booting || sending || !chat || !input.trim()}
                className="rounded-2xl bg-signal px-5 py-3.5 text-sm font-semibold text-ink-950 shadow-lift transition hover:bg-signal-glow disabled:cursor-not-allowed disabled:opacity-40"
              >
                Send
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2 px-1">
              {[
                "Twitter 2009 account",
                "Fortnite 200 CP level 2",
                "Instagram aged with 10k followers",
              ].map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={booting || sending || !chat}
                  onClick={() => send(s)}
                  className="rounded-lg bg-white/60 px-2.5 py-1 text-[11px] font-medium text-ink-700/60 ring-1 ring-ink-900/10 transition hover:bg-white hover:text-ink-950 disabled:opacity-40"
                >
                  {s}
                </button>
              ))}
            </div>
          </form>
        </div>
      </main>

      <footer className="relative z-10 mx-auto w-full max-w-3xl px-5 pb-6 pt-2 text-xs text-ink-700/40">
        <a href="/guides" className="font-medium transition hover:text-ink-900">
          Guides · Best sites to buy accounts
        </a>
      </footer>
    </div>
  );
}
