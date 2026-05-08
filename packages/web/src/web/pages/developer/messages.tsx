import { useState, useEffect, useRef } from "react";
import { Sidebar } from "../../components/sidebar";
import { Navbar } from "../../components/navbar";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { api } from "../../lib/api";
import { useAuth } from "../../lib/auth";
import { formatDate } from "../../lib/utils";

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

      // Build conversations grouped by partner
      const map = new Map<string, Conversation>();
      msgs.forEach((m) => {
        const partnerId = m.senderId === user.id ? m.receiverId : m.senderId;
        const partnerName = (data.users?.[partnerId]?.name) || "Unknown";
        const partnerEmail = (data.users?.[partnerId]?.email) || "";
        if (!map.has(partnerId)) {
          map.set(partnerId, {
            partnerId,
            partnerName,
            partnerEmail,
            lastMessage: m.content,
            lastAt: m.createdAt,
            unread: 0,
            messages: [],
          });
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
      setConversations(convList);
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
      await api.post("/messages", {
        receiverId: selected.partnerId,
        content: text.trim(),
      });
      setText("");
      await fetchMessages();
    } catch (e) {
      console.error(e);
    } finally {
      setSending(false);
    }
  };

  const navLinks = [
    { label: "Dashboard", href: "/developer" },
    { label: "My Apps", href: "/developer/apps" },
    { label: "Testers", href: "/developer/testers" },
    { label: "Messages", href: "/developer/messages" },
    { label: "Settings", href: "/developer/settings" },
  ];

  return (
    <div className="flex h-screen bg-gray-950 overflow-hidden">
      <Sidebar links={navLinks} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="Messages" />
        <div className="flex flex-1 overflow-hidden">
          {/* Conversation list */}
          <div className="w-80 border-r border-gray-800 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-gray-800">
              <p className="text-sm text-gray-400">Conversations</p>
            </div>
            <div className="flex-1 overflow-y-auto">
              {loading ? (
                <div className="p-4 text-gray-500 text-sm">Loading...</div>
              ) : conversations.length === 0 ? (
                <div className="p-4 text-gray-500 text-sm">No messages yet.</div>
              ) : (
                conversations.map((c) => (
                  <button
                    key={c.partnerId}
                    onClick={() => setSelected(c)}
                    className={`w-full text-left p-4 border-b border-gray-800 hover:bg-gray-800 transition-colors ${
                      selected?.partnerId === c.partnerId ? "bg-gray-800" : ""
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-sm font-medium text-white">{c.partnerName}</span>
                      {c.unread > 0 && (
                        <span className="text-xs bg-emerald-500 text-black px-1.5 py-0.5 rounded-full font-bold">
                          {c.unread}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 truncate">{c.lastMessage}</p>
                    <p className="text-xs text-gray-600 mt-1">{formatDate(c.lastAt)}</p>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Message thread */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {!selected ? (
              <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
                Select a conversation
              </div>
            ) : (
              <>
                <div className="p-4 border-b border-gray-800">
                  <p className="font-medium text-white">{selected.partnerName}</p>
                  <p className="text-xs text-gray-500">{selected.partnerEmail}</p>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {selected.messages
                    .slice()
                    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
                    .map((m) => {
                      const isMe = m.senderId === user?.id;
                      return (
                        <div key={m.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                          <div
                            className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${
                              isMe
                                ? "bg-emerald-500 text-black"
                                : "bg-gray-800 text-white"
                            }`}
                          >
                            <p>{m.content}</p>
                            <p className={`text-xs mt-1 ${isMe ? "text-emerald-900" : "text-gray-500"}`}>
                              {formatDate(m.createdAt)}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  <div ref={bottomRef} />
                </div>
                <div className="p-4 border-t border-gray-800 flex gap-2">
                  <Input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type a message..."
                    onKeyDown={(e) => e.key === "Enter" && send()}
                    className="flex-1"
                  />
                  <Button onClick={send} loading={sending} disabled={!text.trim()}>
                    Send
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
