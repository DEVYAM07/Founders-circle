"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase/supabase";

export default function ChatPage() {
  const searchParams = useSearchParams();
  const username = searchParams.get("name") || "Anonymous";   

  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  // Fetch initial messages
  useEffect(() => {
    const fetchMessages = async () => {
      const { data } = await supabase
        .from("messages")
        .select("*")
        .order("created_at", { ascending: true });
      if (data) setMessages(data);
    };

    fetchMessages();
  }, []);

  // Subscribe to new messages
  useEffect(() => {
    const channel = supabase
      .channel("room1")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    await supabase.from("messages").insert({
      username,
      content: trimmed,
    });

    setInput("");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-60 bg-gray-900 text-white flex flex-col p-4">
        <h2 className="text-xl font-bold mb-6">💬 ChatVerse</h2>
        <nav className="space-y-4">
          <a href="#" className="hover:text-gray-300"># general</a>
          <a href="#" className="hover:text-gray-300"># tech</a>
          <a href="#" className="hover:text-gray-300"># random</a>
        </nav>
      </aside>

      {/* Main Chat */}
      <div className="flex-1 flex flex-col">
        <header className="border-b px-6 py-4 bg-white shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800"># general</h2>
          <p className="text-sm text-gray-500">Realtime chat using Supabase</p>
        </header>

        <main className="flex-1 overflow-y-auto px-6 py-4 space-y-2">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full text-gray-400">
              <div className="text-center">
                <div className="text-5xl mb-2">#</div>
                <p>No messages yet. Start the conversation!</p>
              </div>
            </div>
          ) : (
            messages.map((msg, i) => (
              <p key={msg.id || i} className="text-sm">
                <span className={`font-semibold ${msg.username === username ? "text-blue-600" : "text-gray-700"}`}>
                  {msg.username}:
                </span>{" "}
                <span className="text-gray-800">{msg.content}</span>
              </p>
            ))
          )}
          <div ref={bottomRef} />
        </main>

        <footer className="border-t p-4 flex bg-white">
          <input
            className="flex-1 rounded border border-gray-400 px-4 py-2 text-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={`Message #general as ${username}`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            onClick={sendMessage}
            className="ml-2 px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700"
          >
            Send
          </button>
        </footer>
      </div>
    </div>
  );
}
