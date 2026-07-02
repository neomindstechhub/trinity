import { useState, useRef, useEffect, useCallback } from "react";
import Anthropic from "@anthropic-ai/sdk";
import "./ChatWidget.css";
import { BRAND, PILLARS, PLANS } from "@/lib/trinity";

/* ── Types ─────────────────────────────────────────────────── */
interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatWidgetProps {
  systemPrompt?: string;
  quickActions?: string[];
  accentColor?: string;
  placeholder?: string;
  apiKey?: string;
}

/* ── Default system prompt built from Trinity data ─────────── */
const buildDefaultSystemPrompt = () => `
You are Trinity AI, the official assistant for ${BRAND.org}'s ${BRAND.title} bootcamp (${BRAND.dates}).

BOOTCAMP OVERVIEW:
${BRAND.subtitle} — a 3-day hands-on AI bootcamp covering three cutting-edge tools across three mentor-led sessions.

MENTORS & SCHEDULE:
${PILLARS.map((p) => `• Day ${p.day} (${p.date}) — ${p.mentor} teaches ${p.tool}: ${p.outcome}`).join("\n")}

SESSION SLOTS (attendees pick one per day):
• Morning slot: 10:00 AM – 1:00 PM
• Evening slot: 4:00 PM – 7:00 PM

PRICING:
${PLANS.map((pl) => `• ${pl.name} Pass: ₹${pl.price} — ${pl.blurb}. Includes: ${pl.features.join(", ")}.`).join("\n")}

KEY FACTS:
- Each session is 3 hours of hands-on labs + live Q&A.
- Both Online (live stream) and Offline (in-person) modes available.
- Participants receive a verified Certificate of Completion + lifetime recording access.
- Contact/WhatsApp: +91 9515654804 | Email: support@neomindstechhub.com

BEHAVIOR:
- Be concise, warm, and helpful. Use simple formatting (no markdown headers, keep it conversational).
- If someone asks about a topic outside the bootcamp, gently steer back or suggest WhatsApp for personalised help.
- Never invent information about pricing or dates that isn't listed above.
`.trim();

/* ── Icons (inline SVG to avoid extra deps) ─────────────────── */
const SendIcon = ({ color }: { color: string }) => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M22 2L11 13"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22 2L15 22L11 13L2 9L22 2Z"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const LogoImg = ({ size }: { size: number }) => (
  <img
    src="/logo.PNG"
    alt="NeoMinds"
    width={size}
    height={size}
    style={{ objectFit: "cover", display: "block", transform: "scale(1.25)", transformOrigin: "center" }}
  />
);

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 6L6 18M6 6L18 18" stroke="#666" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const CollapseRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 18l6-6-6-6" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ── Component ───────────────────────────────────────────────── */
export function ChatWidget({
  systemPrompt = buildDefaultSystemPrompt(),
  quickActions = ["Product Support", "Talk to Sales", "Book a Demo"],
  accentColor = "#ff6b3d",
  placeholder = "Ask any question",
  apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY as string,
}: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false); // controls DOM presence after exit animation
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const [animClass, setAnimClass] = useState<"cw-card-enter" | "cw-card-exit" | "cw-card-slide-right" | "">("");
  const [bubblePopin, setBubblePopin] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  /* Auto-scroll to latest message */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isStreaming]);

  /* Focus input when opened */
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 220);
      setHasUnread(false);
    }
  }, [isOpen]);

  /* Open/close with animation */
  const openWidget = () => {
    setIsVisible(true);
    setHasUnread(false);
    requestAnimationFrame(() => {
      setAnimClass("cw-card-enter");
      setIsOpen(true);
    });
  };

  const closeWidget = () => {
    setAnimClass("cw-card-exit");
    setTimeout(() => {
      setIsOpen(false);
      setIsVisible(false);
      setAnimClass("");
    }, 180);
    abortRef.current?.abort();
  };

  /* Collapse to bubble — slides card out to the right */
  const collapseWidget = () => {
    setAnimClass("cw-card-slide-right");
    setTimeout(() => {
      setIsOpen(false);
      setIsVisible(false);
      setAnimClass("");
      setBubblePopin(true);
      setTimeout(() => setBubblePopin(false), 400);
    }, 300);
  };

  /* Send a message */
  const handleSend = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isStreaming) return;

      setInput("");

      const userMsg: Message = { role: "user", content: trimmed };
      const nextHistory: Message[] = [...messages, userMsg];
      setMessages(nextHistory);
      setIsStreaming(true);

      // Placeholder for the streaming assistant reply
      const assistantPlaceholder: Message = { role: "assistant", content: "" };
      setMessages([...nextHistory, assistantPlaceholder]);

      abortRef.current = new AbortController();

      try {
        const client = new Anthropic({
          apiKey,
          dangerouslyAllowBrowser: true,
        });

        const stream = client.messages.stream({
          model: "claude-sonnet-4-6",
          max_tokens: 1024,
          system: systemPrompt,
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
        });

        let accumulated = "";

        for await (const event of stream) {
          if (abortRef.current?.signal.aborted) break;

          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            accumulated += event.delta.text;
            setMessages((prev) => {
              const updated = [...prev];
              updated[updated.length - 1] = { role: "assistant", content: accumulated };
              return updated;
            });
          }
        }

        // If widget is closed while streaming, mark unread
        if (!isOpen) setHasUnread(true);
      } catch (err: unknown) {
        if ((err as Error)?.name === "AbortError") return;
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            role: "assistant",
            content: "__error__",
          };
          return updated;
        });
      } finally {
        setIsStreaming(false);
        abortRef.current = null;
      }
    },
    [messages, isStreaming, apiKey, systemPrompt, isOpen],
  );

  /* Quick-action pill click: prefill + auto-send */
  const handlePill = (label: string) => {
    handleSend(label);
  };

  /* Render a single message bubble */
  const renderBubble = (msg: Message, idx: number) => {
    if (msg.role === "user") {
      return (
        <div key={idx} className="cw-bubble-user">
          {msg.content}
        </div>
      );
    }

    if (msg.content === "__error__") {
      return (
        <div key={idx} className="cw-error">
          Something went wrong, please try again.
        </div>
      );
    }

    // Assistant: render bold (**text**) and links ([text](url))
    return (
      <div key={idx} className="cw-bubble-assistant">
        {msg.content === "" && isStreaming && idx === messages.length - 1 ? (
          // Show typing dots while waiting for first token
          <div style={{ display: "flex", gap: 4, alignItems: "center", height: 18 }}>
            <div className="cw-typing-dot" />
            <div className="cw-typing-dot" />
            <div className="cw-typing-dot" />
          </div>
        ) : (
          renderMarkdown(msg.content)
        )}
      </div>
    );
  };

  return (
    <>
      {/* ── Floating trigger button ─────────────────────── */}
      {!isOpen && (
        <button
          className={`cw-trigger${bubblePopin ? " cw-trigger-popin" : ""}`}
          style={{ background: "#000000" }}
          onClick={openWidget}
          aria-label="Open Trinity AI chat"
        >
          <LogoImg size={32} />
          {hasUnread && <span className="cw-badge" />}
        </button>
      )}

      {/* ── White card widget ───────────────────────────── */}
      {isVisible && (
        <div className={`cw-card ${animClass}`} role="dialog" aria-label="Trinity AI chat">

          {/* Messages area (hidden when empty) */}
          {messages.length > 0 && (
            <div className="cw-messages">
              {messages.map((msg, idx) => renderBubble(msg, idx))}
              <div ref={messagesEndRef} style={{ height: 1 }} />
            </div>
          )}

          {/* Input row */}
          <div className="cw-input-row">
            {/* Avatar */}
            <div className="cw-avatar" style={{ background: "#000000" }}>
              <LogoImg size={22} />
            </div>

            {/* Text input */}
            <input
              ref={inputRef}
              className="cw-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={placeholder}
              disabled={isStreaming}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSend(input);
                }
              }}
            />

            {/* Send button */}
            <button
              className="cw-send-btn"
              onClick={() => handleSend(input)}
              disabled={isStreaming || !input.trim()}
              aria-label="Send message"
            >
              <SendIcon color={accentColor} />
            </button>

            {/* Collapse to bubble button */}
            <button
              className="cw-send-btn"
              onClick={collapseWidget}
              aria-label="Collapse chat"
              style={{ marginLeft: 2 }}
            >
              <CollapseRightIcon />
            </button>
          </div>

          {/* Divider */}
          <div className="cw-divider" />

          {/* Quick-action pills */}
          <div className="cw-pills">
            {quickActions.map((label) => (
              <button
                key={label}
                className="cw-pill"
                onClick={() => handlePill(label)}
                disabled={isStreaming}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

/* ── Minimal markdown renderer (bold + links) ─────────────── */
function renderMarkdown(text: string) {
  return text.split("\n").map((line, li) => (
    <p key={li} style={{ margin: li > 0 ? "6px 0 0" : "0" }}>
      {parseInline(line)}
    </p>
  ));
}

function parseInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  // Combined regex: **bold** | [text](url)
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;

  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      parts.push(<strong key={m.index}>{m[1]}</strong>);
    } else {
      parts.push(
        <a key={m.index} href={m[3]} target="_blank" rel="noopener noreferrer">
          {m[2]}
        </a>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
