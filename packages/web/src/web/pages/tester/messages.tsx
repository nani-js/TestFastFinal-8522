import { useState, useEffect, useRef } from "react";
import { Sidebar } from "../../components/sidebar";
import { api } from "../../lib/api";
import { useAuth } from "../../lib/auth";
import { formatDate } from "../../lib/utils";
import { getInitials } from "../../lib/utils";
import { MessageSquare, Send } from "lucide-react";

interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: string;
  read: boolean;
}

interface Conversation {
  partnerId: string;
  partnerName: string;
  partnerEmail: string;
  lastMessage: string;
  lastAt: string;
  unread: number;
  messages: Message[];
  isDemo?: boolean;
}

const now = Date.now();
const DEMO_CONVERSATIONS: Conversation[] = [
  {
    partnerId: "demo-partner-1",
    partnerName: "Raj Patel",
    partnerEmail: "raj@devstudio.io",
    lastMessage: "Let me know if the bug persists after the latest build!",
    lastAt: new Date(now - 1000 * 60 * 18).toISOString(),
    unread: 1,
    isDemo: true,
    messages: [
      { id: "dm1-1", senderId: "demo-partner-1", receiverId: "me", content: "Hey! Thanks for applying to test FitTrack Pro. You've been accepted 🎉", createdAt: new Date(now - 1000 * 60 * 60 * 2).toISOString(), read: true },
      { id: "dm1-2", senderId: "me", receiverId: "demo-partner-1", content: "Awesome, thanks! I'll start testing the workout logging flow first.", createdAt: new Date(now - 1000 * 60 * 55).toISOString(), read: true },
      { id: "dm1-3", senderId: "demo-partner-1", receiverId: "me", content: "Perfect. Focus on the step counter — we've had some issues there on OnePlus devices.", createdAt: new Date(now - 1000 * 60 * 40).toISOString(), read: true },
      { id: "dm1-4", senderId: "demo-partner-1", receiverId: "me", content: "Let me know if the bug persists after the latest build!", createdAt: new Date(now - 1000 * 60 * 18).toISOString(), read: false },
    ],
  },
  {
    partnerId: "demo-partner-2",
    partnerName: "Ananya Singh",
    partnerEmail: "ananya@byteworks.dev",
    lastMessage: "Can you test the share sheet on iOS 17?",
    lastAt: new Date(now - 1000 * 60 * 60 * 3).toISOString(),
    unread: 0,
    isDemo: true,
    messages: [
      { id: "dm2-1", senderId: "demo-partner-2", receiverId: "me", content: "Hi! Welcome to the ByteNotes beta. We'd love detailed feedback on note syncing.", createdAt: new Date(now - 1000 * 60 * 60 * 5).toISOString(), read: true },
      { id: "dm2-2", senderId: "me", receiverId: "demo-partner-2", content: "Got it! I noticed notes sometimes take 2-3 seconds to sync when offline mode is toggled.", createdAt: new Date(now - 1000 * 60 * 60 * 4).toISOString(), read: true },
      { id: "dm2-3", senderId: "demo-partner-2", receiverId: "me", content: "Great catch! That's a known issue we're fixing. Can you test the share sheet on iOS 17?", createdAt: new Date(now - 1000 * 60 * 60 * 3).toISOString(), read: true },
    ],
  },
  {
    partnerId: "demo-partner-3",
    partnerName: "Kiran Dev Studio",
    partnerEmail: "kiran@mindpulse.app",
    lastMessage: "Your feedback report was super helpful, thank you!",
    lastAt: new Date(now - 1000 * 60 * 60 * 24).toISOString(),
    unread: 0,
    isDemo: true,
    messages: [
      { id: "dm3-1", senderId: "demo-partner-3", receiverId: "me", content: "Your MindPulse testing session is complete. Hope you enjoyed the app!", createdAt: new Date(now - 1000 * 60 * 60 * 26).toISOString(), read: true },
      { id: "dm3-2", senderId: "me", receiverId: "demo-partner-3", content: "Loved it! The mood check-in animation is really soothing. Filed 3 minor bugs in the journal screen.", createdAt: new Date(now - 1000 * 60 * 60 * 25).toISOString(), read: true },
      { id: "dm3-3", senderId: "demo-partner-3", receiverId: "me", content: "Your feedback report was super helpful, thank you!", createdAt: new Date(now - 1000 * 60 * 60 * 24).toISOString(), read: true },
    ],
  },
];

export default function TesterMessages() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selected, setSelected] = useState<Conversation | null>(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const isDemo = (c: Conversation | null) => !!c?.isDemo;

  const fetchMessages = async () => {
    try {
      const data = await api.get("/messages");
      const msgs: Message[] = data.messages || [];

      const map = new Map<string, Conversation>();
      msgs.forEach((m) => {
        const partnerId = m.senderId === user.id ? m.receiverId : m.senderId;
        const partnerName = data.users?.[partnerId]?.name || "Unknown";
        const partnerEmail = data.users?.[partnerId]?.email || "";
        if (!map.has(partnerId)) {
          map.set(partnerId, { partnerId, partnerName, partnerEmail, lastMessage: m.content, lastAt: m.createdAt, unread: 0, messages: [] });
        }
        const conv = map.get(partnerId)!;
        conv.messages.push(m);
        if (new Date(m.createdAt) > new Date(conv.lastAt)) {
          conv.lastMessage = m.content;
          conv.lastAt = m.createdAt;
        }
        if (!m.read && m.senderId !== user.id) conv.unread++;
      });

      const real = Array.from(map.values()).sort(
        (a, b) => new Date(b.lastAt).getTime() - new Date(a.lastAt).getTime()
      );
      setConversations([...DEMO_CONVERSATIONS, ...real]);

      if (selected && !isDemo(selected)) {
        const updated = real.find((c) => c.partnerId === selected.partnerId);
        if (updated) setSelected(updated);
      }
    } catch (e) {
      console.error(e);
      setConversations([...DEMO_CONVERSATIONS]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, [user]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selected?.messages.length]);

  const send = async () => {
    if (!text.trim() || !selected || !user || isDemo(selected)) return;
    setSending(true);
    try {
      await api.post("/messages", { receiverId: selected.partnerId, content: text.trim() });
      setText("");
      await fetchMessages();
    } catch (e) {
      console.error(e);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar role="tester" />
      <div className="md:pl-60 h-screen flex flex-col">
        {/* Page header */}
        <div className="px-6 py-5 border-b border-[#222]">
          <h1 className="text-xl font-bold text-white font-['Poppins']">Messages</h1>
          <p className="text-[#71717a] text-xs mt-0.5">Chat with developers</p>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Conversation list */}
          <div className="w-72 border-r border-[#222] flex flex-col overflow-hidden flex-shrink-0">
            <div className="px-4 py-3 border-b border-[#222]">
              <p className="text-xs font-semibold text-[#71717a] uppercase tracking-wider">Conversations</p>
            </div>
            <div className="flex-1 overflow-y-auto">
              {loading ? (
                <div className="p-4 text-[#71717a] text-sm">Loading...</div>
              ) : conversations.length === 0 ? (
                <div className="p-8 text-center">
                  <MessageSquare className="w-8 h-8 text-[#333] mx-auto mb-2" />
                  <p className="text-[#71717a] text-sm">No messages yet</p>
                </div>
              ) : (
                conversations.map((c) => (
                  <button
                    key={c.partnerId}
                    onClick={() => setSelected(c)}
                    className={`w-full text-left px-4 py-3.5 border-b border-[#1a1a1a] transition-colors ${
                      selected?.partnerId === c.partnerId
                        ? "bg-emerald-500/5 border-l-2 border-l-emerald-500"
                        : "hover:bg-[#111]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#1a1a1a] rounded-full flex items-center justify-center text-xs font-semibold text-emerald-400 flex-shrink-0">
                        {getInitials(c.partnerName)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center mb-0.5">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="text-sm font-medium text-white truncate">{c.partnerName}</span>
                            {c.isDemo && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#1a1a1a] border border-[#2a2a2a] text-[#52525b] font-medium flex-shrink-0">
                                DEMO
                              </span>
                            )}
                          </div>
                          {c.unread > 0 && (
                            <span className="text-xs bg-emerald-500 text-black px-1.5 py-0.5 rounded-full font-bold ml-1 flex-shrink-0">
                              {c.unread}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#71717a] truncate">{c.lastMessage}</p>
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Message thread */}
          <div className="flex-1 flex flex-col overflow-hidden bg-[#0a0a0a]">
            {!selected ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                <MessageSquare className="w-12 h-12 text-[#222] mb-3" />
                <p className="text-[#71717a] text-sm">Select a conversation to start messaging</p>
              </div>
            ) : (
              <>
                {/* Thread header */}
                <div className="px-5 py-3.5 border-b border-[#222] flex items-center gap-3">
                  <div className="w-8 h-8 bg-emerald-500/10 rounded-full flex items-center justify-center text-xs font-semibold text-emerald-400">
                    {getInitials(selected.partnerName)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-white">{selected.partnerName}</p>
                      {selected.isDemo && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#1a1a1a] border border-[#2a2a2a] text-[#52525b] font-medium">
                          DEMO
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#71717a]">{selected.partnerEmail}</p>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
                  {selected.messages
                    .slice()
                    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
                    .map((m) => {
                      const isMe = selected.isDemo ? m.senderId === "me" : m.senderId === user?.id;
                      return (
                        <div key={m.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                          <div className={`max-w-sm px-4 py-2.5 rounded-2xl text-sm ${
                            isMe ? "bg-emerald-500 text-black" : "bg-[#111] border border-[#222] text-white"
                          }`}>
                            <p>{m.content}</p>
                            <p className={`text-xs mt-1 ${isMe ? "text-emerald-800" : "text-[#71717a]"}`}>
                              {formatDate(m.createdAt)}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  <div ref={bottomRef} />
                </div>

                {/* Input */}
                <div className="px-5 py-4 border-t border-[#222] flex gap-2">
                  {selected.isDemo ? (
                    <div className="flex-1 bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg px-4 py-2.5 text-sm text-[#52525b] select-none">
                      Demo conversation — read only
                    </div>
                  ) : (
                    <>
                      <input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && send()}
                        placeholder="Type a message..."
                        className="flex-1 bg-[#111] border border-[#222] rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#71717a] focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                      <button
                        onClick={send}
                        disabled={!text.trim() || sending}
                        className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 disabled:cursor-not-allowed text-black rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
