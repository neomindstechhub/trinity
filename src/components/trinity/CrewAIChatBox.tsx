/**
 * Trinity AI Chatbot — fully responsive (mobile-first).
 *
 * Phase: drawer  → centered bottom bar (full-width on mobile, 440px on desktop)
 * Phase: bubble  → floating FAB bottom-right
 * Phase: open    → bottom-sheet on mobile / corner panel on desktop
 */

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND, PILLARS, PLANS } from "@/lib/trinity";
import { chatFn } from "@/lib/chat.server";

/* ─── Brand tokens ───────────────────────────────────────── */
const C = {
  red:   "#FF4D4D",
  amber: "#D97757",
  blue:  "#4285F4",
  mist:  "#AAB4C3",
  white: "#F5F7FA",
};

/* ─── Types ──────────────────────────────────────────────── */
interface Msg { role: "user" | "assistant"; content: string; error?: boolean; }
type Phase = "drawer" | "bubble" | "open";

/* ─── System prompt ──────────────────────────────────────── */
const SYSTEM_PROMPT = `
You are Trinity AI, the official AI assistant for ${BRAND.org}'s ${BRAND.title} bootcamp (${BRAND.dates}).

ABOUT: ${BRAND.subtitle} — a 3-day hands-on AI bootcamp.

SCHEDULE (each day has 2 slots — attendees pick one):
• Morning slot: 10:00 AM – 1:00 PM
• Evening slot: 4:00 PM – 7:00 PM
${PILLARS.map(p => `• Day ${p.day} (${p.date}): "${p.tool}" by ${p.mentor}. ${p.outcome}`).join("\n")}

MODE: Hybrid — online via Google Meet or offline in-person at Moguls Court, Basheerbagh, Hyderabad. Both options available for every session.

PRICING:
${PLANS.map(pl => `• ${pl.name}: ₹${pl.price}. ${pl.blurb} Includes: ${pl.features.join(", ")}.`).join("\n")}

KEY FACTS:
- Online (live stream) and Offline (in-person) modes available.
- Verified Certificate of Completion after labs. Lifetime recording access included.
- Registration: scroll to the "Register" section on this page.
- WhatsApp: +91 9515654804  |  Email: support@neomindstechhub.com

PERSONA: Warm, concise, professional. No markdown headers. For off-topic questions, direct to WhatsApp. Never invent details.
`.trim();

/* ─── Glass surface ──────────────────────────────────────── */
const glass: React.CSSProperties = {
  background: "linear-gradient(180deg,rgba(12,12,16,0.96) 0%,rgba(8,8,12,0.98) 100%)",
  backdropFilter: "blur(24px) saturate(160%)",
  WebkitBackdropFilter: "blur(24px) saturate(160%)",
  border: "1px solid rgba(255,255,255,.10)",
};

/* ─── Injected global CSS ────────────────────────────────── */
const STYLES = `
.tbot-display { font-family:"Space Grotesk",ui-sans-serif,system-ui,sans-serif; }
.tbot-body    { font-family:"Inter",ui-sans-serif,system-ui,sans-serif; }

@keyframes tbot-dot {
  0%,60%,100% { transform:translateY(0);   opacity:.35; }
  30%          { transform:translateY(-5px);opacity:1;   }
}
@keyframes tbot-msg { from{opacity:0;transform:translateY(5px)} to{opacity:1;transform:translateY(0)} }
.tbot-msg { animation:tbot-msg .18s ease forwards; }

.tbot-hairline { height:2px; background:linear-gradient(90deg,#FF4D4D,#D97757 50%,#4285F4); }

.tbot-msgs::-webkit-scrollbar       { width:3px; }
.tbot-msgs::-webkit-scrollbar-track { background:transparent; }
.tbot-msgs::-webkit-scrollbar-thumb { background:rgba(255,255,255,0.18);border-radius:4px; }

.tbot-send:hover:not(:disabled)  { background:rgba(255,255,255,1)!important; }
.tbot-send:disabled               { opacity:.38; cursor:not-allowed; }
.tbot-pill:hover:not(:disabled)   { background:rgba(255,255,255,0.11)!important; border-color:rgba(255,255,255,.24)!important; color:#F5F7FA!important; }
.tbot-icon-btn:hover              { background:rgba(255,255,255,.14)!important; }
`;


const SendArrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="M22 2L11 13" stroke="#D97757" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="#D97757" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const XClose = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
    <path d="M18 6L6 18M6 6L18 18" stroke={C.mist} strokeWidth="2.3" strokeLinecap="round"/>
  </svg>
);
const ChevronUp = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
    <path d="M18 15L12 9L6 15" stroke={C.mist} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const ChevronDown = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
    <path d="M6 9L12 15L18 9" stroke={C.mist} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/* ─── Shared atoms ───────────────────────────────────────── */
const BotAvatar = ({ size = 30 }: { size?: number }) => (
  <div style={{
    width: size, height: size, borderRadius: "50%", flexShrink: 0,
    background: "#000", border: "1px solid rgba(255,255,255,.15)",
    display: "flex", alignItems: "center", justifyContent: "center",
    overflow: "hidden",
  }}>
    <img src="/logo.PNG" alt="Trinity AI"
      style={{ width: size * 0.78, height: size * 0.78, objectFit: "contain", transform: "scale(1.15)" }} />
  </div>
);

const LogoAvatar = ({ size = 34 }: { size?: number }) => (
  <div style={{
    width: size, height: size, borderRadius: "50%", flexShrink: 0,
    background: "#000", border: "1.5px solid rgba(255,255,255,.18)",
    display: "flex", alignItems: "center", justifyContent: "center",
    overflow: "hidden",
  }}>
    <img src="/logo.PNG" alt="Trinity"
      style={{ width: size * 0.82, height: size * 0.82, objectFit: "contain", transform: "scale(1.15)" }}/>
  </div>
);

const IconBtn = ({ onClick, label, children }: {
  onClick: (e: React.MouseEvent) => void; label: string; children: React.ReactNode;
}) => (
  <button onClick={onClick} aria-label={label} className="tbot-icon-btn"
    style={{
      width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
      background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.11)",
      cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
      transition: "background .13s",
    }}>{children}</button>
);

const HR = () => <div style={{ height: 1, background: "rgba(255,255,255,.07)", flexShrink: 0 }} />;

const LiveDot = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 5, flexShrink: 0 }}>
    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e", display: "inline-block" }}/>
    <span className="tbot-body" style={{ fontSize: 10, color: "#22c55e", fontWeight: 500 }}>Live</span>
  </div>
);

const TypingDots = () => (
  <div className="tbot-msg" style={{
    display: "flex", alignItems: "center", gap: 5, alignSelf: "flex-start",
    background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.09)",
    borderRadius: "14px 14px 14px 3px", padding: "10px 14px",
  }}>
    {[0, .16, .32].map((d, i) => (
      <span key={i} style={{
        width: 6, height: 6, borderRadius: "50%", background: C.mist,
        display: "inline-block", animation: `tbot-dot 1.2s ${d}s infinite`,
      }}/>
    ))}
  </div>
);

/* ─── Markdown ───────────────────────────────────────────── */
function renderText(text: string): React.ReactNode[] {
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  const out: React.ReactNode[] = [];
  let last = 0, m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={m.index} style={{ color: C.white }}>{m[1]}</strong>);
    else out.push(<a key={m.index} href={m[3]} target="_blank" rel="noopener noreferrer" style={{ color: C.amber, textDecoration: "underline" }}>{m[2]}</a>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
function renderMd(text: string) {
  return text.split("\n").map((line, i) => (
    <p key={i} style={{ margin: i > 0 ? "5px 0 0" : 0, lineHeight: 1.55 }}>{renderText(line)}</p>
  ));
}

/* ─── Message bubble ─────────────────────────────────────── */
function MsgBubble({ msg }: { msg: Msg }) {
  const isUser = msg.role === "user";
  return (
    <div className="tbot-msg" style={{ display: "flex", alignItems: "flex-end", gap: 7, flexDirection: isUser ? "row-reverse" : "row" }}>
      {!isUser && <BotAvatar size={24} />}
      <div style={{
        background: msg.error ? "rgba(255,77,77,.15)" : isUser ? "rgba(255,255,255,0.93)" : "rgba(255,255,255,.07)",
        border: !isUser ? "1px solid rgba(255,255,255,.09)" : "none",
        color: msg.error ? C.red : isUser ? "#111" : C.white,
        borderRadius: isUser ? "16px 16px 3px 16px" : "16px 16px 16px 3px",
        padding: "9px 12px", maxWidth: "78%", fontSize: 13.5,
        fontFamily: "Inter,system-ui,sans-serif", wordBreak: "break-word",
      }}>
        {renderMd(msg.content)}
      </div>
    </div>
  );
}

/* ─── Input row ──────────────────────────────────────────── */
function InputRow({ iRef, value, onChange, onSend, disabled }: {
  iRef: React.RefObject<HTMLInputElement>;
  value: string; onChange: (v: string) => void;
  onSend: () => void; disabled: boolean;
}) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
      <BotAvatar size={32} />
      <input
        ref={iRef} type="text" value={value}
        placeholder="Ask about Trinity Bootcamp…"
        disabled={disabled}
        onChange={e => onChange(e.target.value)}
        onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); onSend(); } }}
        className="tbot-body"
        style={{
          flex: 1, border: "none", outline: "none",
          background: "transparent", fontSize: 14,
          color: C.white, padding: 0, minWidth: 0,
        }}
      />
      <button className="tbot-send" onClick={onSend}
        disabled={disabled || !value.trim()} aria-label="Send"
        style={{
          flexShrink: 0, width: 34, height: 34, borderRadius: "50%",
          background: "rgba(255,255,255,0.92)", border: "none",
          cursor: disabled || !value.trim() ? "not-allowed" : "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "filter .15s",
        }}>
        <SendArrow />
      </button>
    </div>
  );
}

/* ─── Pills ──────────────────────────────────────────────── */
const QUICK = ["Schedule", "Pricing", "Mentors"];
function Pills({ onSend, disabled }: { onSend: (t: string) => void; disabled: boolean }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 7, justifyContent: "center" }}>
      {QUICK.map(l => (
        <button key={l} className="tbot-pill tbot-body" disabled={disabled} onClick={() => onSend(l)}
          style={{
            borderRadius: 50, border: "1px solid rgba(255,255,255,.13)",
            background: "rgba(255,255,255,.05)", padding: "7px 14px",
            fontSize: 12.5, color: C.mist, cursor: disabled ? "not-allowed" : "pointer",
            transition: "background .14s, border-color .14s, color .14s",
            opacity: disabled ? .4 : 1, whiteSpace: "nowrap",
          }}>{l}</button>
      ))}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   MAIN COMPONENT
════════════════════════════════════════════════════════════ */
export function CrewAIChatBox() {
  const [phase,    setPhase]    = useState<Phase>("bubble");
  const [expanded, setExpanded] = useState(false);
  const [input,    setInput]    = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [loading,  setLoading]  = useState(false);
  const [unread,   setUnread]   = useState(0);

  /* viewport width — always start at 1024 (SSR-safe), then update after hydration */
  const [vw, setVw] = useState(1024);
  useEffect(() => {
    setVw(window.innerWidth);
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);
  const isMobile = vw < 640;

  /* Responsive sizes */
  const BUBBLE_SIZE  = isMobile ? 52 : 56;
  const BUBBLE_RIGHT = isMobile ? 20 : 24;  // matches WhatsApp right-5 (20px) on mobile, right-6 (24px) on desktop
  const BUBBLE_BOT   = isMobile ? 144 : 24; // 144px on mobile: above WhatsApp (80px bottom + 52px height + 12px gap)
  const DRAWER_W     = Math.max(280, Math.min(440, vw - 16));
  const DRAWER_LEFT  = (vw - DRAWER_W) / 2;
  const PANEL_W      = isMobile ? vw : Math.min(380, vw - 32);

  const drawerInput = useRef<HTMLInputElement>(null!);
  const panelInput  = useRef<HTMLInputElement>(null!);
  const bottomRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (expanded || phase === "open")
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, expanded, phase]);

  useEffect(() => {
    if (expanded) { setUnread(0); setTimeout(() => drawerInput.current?.focus(), 300); }
  }, [expanded]);
  useEffect(() => {
    if (phase === "open") { setUnread(0); setTimeout(() => panelInput.current?.focus(), 260); }
  }, [phase]);

  /* Lock body scroll when panel is open on mobile */
  useEffect(() => {
    if (isMobile && phase === "open") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isMobile, phase]);

  /* ── Groq call ─────────────────────────────────────────── */
  const callGroq = useCallback(async (history: Msg[], setter: React.Dispatch<React.SetStateAction<Msg[]>>) => {
    setLoading(true);
    try {
      const reply = await chatFn({ data: { messages: history.map(m => ({ role: m.role, content: m.content })) } });
      setter(prev => [...prev, { role: "assistant", content: reply ?? "" }]);
    } catch {
      setter(prev => [...prev, { role: "assistant", content: "Something went wrong. Please try again.", error: true }]);
    } finally {
      setLoading(false);
    }
  }, []);

  /* ── Drawer send → go to bubble ─────────────────────────── */
  const drawerSend = useCallback(async (text: string) => {
    const t = text.trim();
    if (!t || loading) return;
    setInput("");
    const history: Msg[] = [...messages, { role: "user", content: t }];
    setMessages(history);
    setExpanded(false);
    setTimeout(() => { setPhase("bubble"); setUnread(0); }, 200);
    await callGroq(history, setMessages);
    setUnread(n => n + 1);
  }, [messages, loading, callGroq]);

  /* ── Panel send ─────────────────────────────────────────── */
  const panelSend = useCallback(async (text: string) => {
    const t = text.trim();
    if (!t || loading) return;
    setInput("");
    const history: Msg[] = [...messages, { role: "user", content: t }];
    setMessages(history);
    await callGroq(history, setMessages);
  }, [messages, loading, callGroq]);

  /* ── Panel position ─────────────────────────────────────── */
  const panelStyle: React.CSSProperties = isMobile
    ? {
        // Mobile: full-width bottom sheet
        position: "fixed",
        bottom: 0, left: 0, right: 0,
        width: "100%",
        maxHeight: "88dvh",
        zIndex: 9998,
        borderRadius: "24px 24px 0 0",
        boxShadow: "0 -4px 40px rgba(0,0,0,.7)",
        display: "flex", flexDirection: "column",
        overflow: "hidden",
        ...glass,
      }
    : {
        // Desktop: corner widget
        position: "fixed",
        bottom: BUBBLE_BOT + BUBBLE_SIZE + 10,
        right: BUBBLE_RIGHT,
        width: PANEL_W,
        maxHeight: "70vh",
        zIndex: 9998,
        borderRadius: 20,
        boxShadow: "0 8px 48px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.08)",
        display: "flex", flexDirection: "column",
        overflow: "hidden",
        ...glass,
      };

  /* ════════════════════════════════════════════════════════
     RENDER
  ════════════════════════════════════════════════════════ */
  return (
    <>
      <style>{STYLES}</style>

      {/* ═══ PHASE: drawer ════════════════════════════════ */}
      {phase === "drawer" && (
        <div style={{
          position: "fixed", bottom: 0,
          left: DRAWER_LEFT, width: DRAWER_W,
          zIndex: 9999,
          borderRadius: "18px 18px 0 0",
          boxShadow: "0 -2px 40px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.07)",
          overflow: "hidden",
          ...glass,
        }}>
          {/* Tri-color top accent */}
          <div className="tbot-hairline" />

          {/* Header */}
          <div
            style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "11px 14px", cursor: "pointer", userSelect: "none",
            }}
            onClick={() => setExpanded(v => !v)}
          >
            <LogoAvatar size={32} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="tbot-display" style={{ fontSize: 13, fontWeight: 700, color: C.white, letterSpacing: .3 }}>
                TRINITY AI
              </div>
              <div className="tbot-body" style={{ fontSize: 11, color: C.mist, marginTop: 1 }}>
                Ask anything about the bootcamp
              </div>
            </div>
            <LiveDot />
            {!expanded && unread > 0 && (
              <span style={{
                minWidth: 20, height: 20, borderRadius: 10,
                background: C.red, color: "#fff",
                fontSize: 11, fontWeight: 700,
                display: "flex", alignItems: "center", justifyContent: "center",
                padding: "0 5px", flexShrink: 0,
              }}>{unread}</span>
            )}
            <IconBtn label={expanded ? "Collapse" : "Expand"}
              onClick={e => { e.stopPropagation(); setExpanded(v => !v); }}>
              {expanded ? <ChevronDown /> : <ChevronUp />}
            </IconBtn>
          </div>

          {/* Collapsible body */}
          <div style={{
            maxHeight: expanded ? (isMobile ? "60dvh" : 490) : 0,
            opacity: expanded ? 1 : 0,
            overflow: "hidden",
            transition: "max-height .38s cubic-bezier(.16,1,.3,1), opacity .26s ease",
            pointerEvents: expanded ? "auto" : "none",
            display: "flex", flexDirection: "column",
          }}>
            <HR />

            {(messages.length > 0 || loading) && (
              <div className="tbot-msgs" style={{
                flex: 1, overflowY: "auto",
                maxHeight: isMobile ? "40dvh" : 230,
                display: "flex", flexDirection: "column", gap: 8,
                padding: "12px 14px 4px",
              }}>
                {messages.map((m, i) => <MsgBubble key={i} msg={m} />)}
                {loading && <TypingDots />}
                <div ref={bottomRef} />
              </div>
            )}

            <div style={{ padding: "12px 14px 10px", flexShrink: 0 }}>
              <InputRow iRef={drawerInput} value={input}
                onChange={setInput} onSend={() => drawerSend(input)} disabled={loading} />
            </div>

            <HR />

            <div style={{ padding: "10px 14px 14px", flexShrink: 0 }}>
              <Pills onSend={drawerSend} disabled={loading} />
            </div>
          </div>
        </div>
      )}

      {/* ═══ PHASE: bubble + open panel ════════════════════ */}
      {(phase === "bubble" || phase === "open") && (
        <>
          {/* Floating bubble */}
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            onClick={() => setPhase(phase === "bubble" ? "open" : "bubble")}
            aria-label={phase === "bubble" ? "Open Trinity AI" : "Close Trinity AI"}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: .92 }}
            style={{
              position: "fixed",
              bottom: BUBBLE_BOT, right: BUBBLE_RIGHT,
              zIndex: 9999,
              width: BUBBLE_SIZE, height: BUBBLE_SIZE,
              borderRadius: "50%",
              border: "1.5px solid rgba(255,255,255,.18)",
              cursor: "pointer", overflow: "hidden",
              background: "#000",
              boxShadow: "0 4px 20px rgba(0,0,0,.55)",
              display: "flex", alignItems: "center", justifyContent: "center",
              padding: 0,
            }}
          >
            <img src="/logo.PNG" alt="Trinity AI"
              style={{ width: BUBBLE_SIZE * 0.76, height: BUBBLE_SIZE * 0.76, objectFit: "contain", transform: "scale(1.2)" }}/>
            {phase === "bubble" && unread > 0 && (
              <span style={{
                position: "absolute", top: 2, right: 2,
                minWidth: 17, height: 17, borderRadius: 9,
                background: C.red, color: "#fff",
                fontSize: 10, fontWeight: 800,
                display: "flex", alignItems: "center", justifyContent: "center",
                padding: "0 4px", border: "2px solid #000",
              }}>{unread}</span>
            )}
          </motion.button>

          {/* Mobile backdrop */}
          <AnimatePresence>
            {phase === "open" && isMobile && (
              <motion.div
                key="backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setPhase("bubble")}
                style={{
                  position: "fixed", inset: 0, zIndex: 9997,
                  background: "rgba(0,0,0,0.6)",
                  backdropFilter: "blur(4px)",
                }}
              />
            )}
          </AnimatePresence>

          {/* Chat panel */}
          <AnimatePresence>
            {phase === "open" && (
              <motion.div
                key="panel"
                initial={isMobile ? { y: "100%" } : { opacity: 0, y: 16, scale: .96 }}
                animate={isMobile ? { y: 0 }     : { opacity: 1, y: 0,  scale: 1   }}
                exit={isMobile    ? { y: "100%" } : { opacity: 0, y: 12, scale: .97 }}
                transition={isMobile
                  ? { type: "spring", stiffness: 320, damping: 36 }
                  : { duration: .25, ease: [.16, 1, .3, 1] }}
                style={panelStyle}
              >
                {/* Tri-color top accent */}
                <div className="tbot-hairline" style={{ flexShrink: 0 }} />

                {/* Panel header */}
                <div style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: isMobile ? "16px 20px" : "12px 14px",
                  flexShrink: 0,
                }}>
                  <LogoAvatar size={isMobile ? 36 : 32} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="tbot-display" style={{ fontSize: isMobile ? 14 : 13, fontWeight: 700, color: C.white, letterSpacing: .2 }}>
                      TRINITY AI
                    </div>
                    <div className="tbot-body" style={{ fontSize: 11, color: C.mist, marginTop: 1 }}>
                      NeoMinds Tech Hub
                    </div>
                  </div>
                  <LiveDot />
                  <IconBtn label="Close" onClick={e => { e.stopPropagation(); setPhase("bubble"); }}>
                    <XClose />
                  </IconBtn>
                </div>

                <HR />

                {/* Messages */}
                <div className="tbot-msgs" style={{
                  flex: 1, overflowY: "auto",
                  display: "flex", flexDirection: "column", gap: 8,
                  padding: isMobile ? "16px 20px 8px" : "12px 14px 4px",
                  minHeight: messages.length === 0 && !loading ? 0 : undefined,
                }}>
                  {messages.length === 0 && !loading && (
                    <div style={{
                      textAlign: "center", padding: "24px 16px",
                      color: C.mist, fontSize: 13,
                      fontFamily: "Inter,system-ui,sans-serif",
                    }}>
                      <div style={{ marginBottom: 12 }}>
                        <img src="/logo.PNG" alt="Trinity AI" style={{ width: 40, height: 40, objectFit: "contain", margin: "0 auto", display: "block" }} />
                      </div>
                      <div style={{ fontWeight: 600, color: C.white, marginBottom: 6 }}>Ask Trinity AI</div>
                      <div>Get instant answers about schedule, pricing, and mentors.</div>
                    </div>
                  )}
                  {messages.map((m, i) => <MsgBubble key={i} msg={m} />)}
                  {loading && <TypingDots />}
                  <div ref={bottomRef} />
                </div>

                <HR />

                <div style={{ padding: isMobile ? "12px 20px 10px" : "12px 14px 10px", flexShrink: 0 }}>
                  <InputRow iRef={panelInput} value={input}
                    onChange={setInput} onSend={() => panelSend(input)} disabled={loading} />
                </div>

                <HR />

                <div style={{
                  padding: isMobile ? "10px 20px 16px" : "10px 14px 14px",
                  paddingBottom: isMobile ? "calc(20px + env(safe-area-inset-bottom, 0px))" : "14px",
                  flexShrink: 0,
                }}>
                  <Pills onSend={panelSend} disabled={loading} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </>
  );
}
