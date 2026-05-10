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
}

const DEMO_USER_ID = "current-user-demo";

const DEMO_CONVERSATIONS: Conversation[] = [
  {
    partnerId: "demo-arjun",
    partnerName: "Arjun Sharma",
    partnerEmail: "arjun@demo.testfast",
    lastMessage: "Sure, I'll start testing tomorrow morning!",
    lastAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    unread: 1,
    messages: [
      { id: "dm-1", senderId: DEMO_USER_ID, receiverId: "demo-arjun", content: "Hi Arjun! I'd like you to test FitTrack Pro. Are you available this week?", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), read: true },
      { id: "dm-2", senderId: "demo-arjun", receiverId: DEMO_USER_ID, content: "Hey! Yes, I'm available. I've tested several fitness apps before. What's the focus area?", createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(), read: true },
      { id: "dm-3", senderId: DEMO_USER_ID, receiverId: "demo-arjun", content: "Focus on the workout tracking flow and syncing with Google Fit. APK link is in your dashboard.", createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(), read: true },
      { id: "dm-4", senderId: "demo-arjun", receiverId: DEMO_USER_ID, content: "Sure, I'll start testing tomorrow morning!", createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), read: false },
    ],
  },
  {
    partnerId: "demo-priya",
    partnerName: "Priya Kapoor",
    partnerEmail: "priya@demo.testfast",
    lastMessage: "Found 3 bugs in the onboarding flow. Sending report now.",
    lastAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    unread: 0,
    messages: [
      { id: "dp-1", senderId: DEMO_USER_ID, receiverId: "demo-priya", content: "Priya, your application was accepted! Please start with the onboarding screens.", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), read: true },
      { id: "dp-2", senderId: "demo-priya", receiverId: DEMO_USER_ID, content: "On it! Testing on iPhone 15 first, then Android.", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 23).toISOString(), read: true },
      { id: "dp-3", senderId: "demo-priya", receiverId: DEMO_USER_ID, content: "Found 3 bugs in the onboarding flow. Sending report now.", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), read: true },
    ],
  },
  {
    partnerId: "demo-rahul",
    partnerName: "Rahul Verma",
    partnerEmail: "rahul@demo.testfast",
    lastMessage: "Interested in testing FitTrack Pro. Is the slot still open?",
    lastAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    unread: 0,
    messages: [
      { id: "dr-1", senderId: "demo-rahul", receiverId: DEMO_USER_ID, content: "Interested in testing FitTrack Pro. Is the slot still open?", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(), read: true },
    ],
  },
];

export default function DeveloperMessages() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selected, setSelected] = useState<Conversation | null>(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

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

      const convList = Array.from(map.values()).sort(
        (a, b) => new Date(b.lastAt).getTime() - new Date(a.lastAt).getTime()
      );
      setConversations([...DEMO_CONVERSATIONS, ...convList]);
      if (selected) {
        const updated = convList.find((c) => c.partnerId === selected.partnerId);
        if (updated) setSelected(updated);
      }
    } catch (e) {
      console.error(e);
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
    if (!text.trim() || !selected || !user) return;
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
      <Sidebar role="developer" />
      <div className="md:pl-60 h-screen flex flex-col">
        {/* Page header */}
        <div className="px-6 py-5 border-b border-[#222]">
          <h1 className="text-xl font-bold text-white font-['Poppins']">Messages</h1>
          <p className="text-[#71717a] text-xs mt-0.5">Chat with your testers</p>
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
                          <span className="text-sm font-medium text-white truncate">{c.partnerName}</span>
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
          <div className="flex-1 flex flex-col overflow-hidden">
            {!selected ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                <MessageSquare className="w-12 h-12 text-[#222] mb-3" />
                <p className="text-[#71717a] text-sm">Select a conversation to start messaging</p>
              </div>
            ) : (
              <>
                <div className="px-5 py-3.5 border-b border-[#222] flex items-center gap-3">
                  <div className="w-8 h-8 bg-emerald-500/10 rounded-full flex items-center justify-center text-xs font-semibold text-emerald-400">
                    {getInitials(selected.partnerName)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-white">{selected.partnerName}</p>
                      {selected.partnerId.startsWith("demo-") && (
                        <span className="text-[10px] bg-[#1a1a1a] border border-[#333] text-[#71717a] px-1.5 py-0.5 rounded font-medium tracking-wide">DEMO</span>
                      )}
                    </div>
                    <p className="text-xs text-[#71717a]">{selected.partnerEmail}</p>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
                  {selected.messages
                    .slice()
                    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
                    .map((m) => {
                      const isMe = m.senderId === user?.id || m.senderId === DEMO_USER_ID;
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

                {selected.partnerId.startsWith("demo-") ? (
                  <div className="px-5 py-4 border-t border-[#222]">
                    <div className="bg-[#111] border border-[#222] rounded-lg px-4 py-3 flex items-center gap-2 text-xs text-[#52525b]">
                      <span>💬</span>
                      <span>This is a demo conversation — messaging is disabled</span>
                    </div>
                  </div>
                ) : (
                  <div className="px-5 py-4 border-t border-[#222] flex gap-2">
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
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
