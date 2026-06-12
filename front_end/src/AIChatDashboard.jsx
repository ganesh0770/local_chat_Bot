import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'

import { useRef, useEffect } from "react";
import {
    MessageSquare, Sparkles, Send, Bot, User,
    ChevronLeft, ChevronRight, Plus, Compass,
    Code, Image, HelpCircle, ArrowUpRight
} from "lucide-react";

function AIChatDashboard() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const chatEndRef = useRef(null);

    // Suggested Prompts
    const suggestions = [
        { text: "Write an optimized React hook for local storage", icon: Code, color: "text-blue-400" },
        { text: "Design a color palette for a sleek dark mode dashboard", icon: Image, color: "text-purple-400" },
        { text: "Explain quantum computing like I'm a five-year-old", icon: Compass, color: "text-emerald-400" },
        { text: "How do I optimize database indexing for large datasets?", icon: HelpCircle, color: "text-amber-400" },
    ];

    // Auto-scroll to bottom
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    const handleSend = async (textToSend) => {
        const prompt = textToSend || input;
        if (!prompt.trim()) return;

        // Generate a completely pure, unique ID using the browser's built-in Crypto API
        const uniqueId = crypto.randomUUID();

        const userMsg = { id: uniqueId, role: "user", text: prompt };
        setMessages((prev) => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);
        
        // const updatedMessages = [...messages, userMsg];
        console.log("messagesdfs",messages)
        console.log("true messages",userMsg)
        // console.log("both text",updatedMessages)



        //   // Simulated low-latency response stream
        //   setTimeout(() => {
        //     setIsTyping(false);
        //     const aiMsg = {
        //       id: crypto.randomUUID(), // Pure and unique for the assistant message too
        //       role: "assistant",
        //       text: `Here is the professional resolution for your query regarding "${prompt}".`,
        //     };
        //     setMessages((prev) => [...prev, aiMsg]);
        //   }, 1200);
        console.log("messages_frontend",userMsg)
        try {
            // 2. Make the HTTP POST request to your backend endpoint
            const response = await fetch("http://localhost:8000/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    // If your backend requires authentication:
                    // "Authorization": `Bearer ${yourToken}`
                },
                body: JSON.stringify({
                    // model: selectedModel,       // e.g., "GPT-4o"
                    messages: [userMsg],
                //    both_message:updatedMessages,  // Sending full history so the LLM has context
                }),
            });

            if (!response.ok) {
                throw new Error(`Server returned status: ${response.status}`);
            }

            // 3. Parse the backend's response
            const data = await response.json();

            // 4. Append the AI's reply to the message log
            const aiMsg = {
                id: crypto.randomUUID(),
                role: "assistant",
                text: data.reply, // Adjust 'reply' based on your backend's JSON key
            };
            setMessages((prev) => [...prev, aiMsg]);

        } catch (error) {
            console.error("Failed to connect to backend:", error);

            // Inject an error message into the chat UI so the user knows what went wrong
            setMessages((prev) => [
                ...prev,
                {
                    id: crypto.randomUUID(),
                    role: "assistant",
                    text: "⚠️ Connection error. Please verify your backend server is running and try again.",
                },
            ]);
        } finally {
            // Turn off the loading/typing indicator regardless of success or failure
            setIsTyping(false);
        }
    };

    return (
        <div className="flex h-screen w-screen bg-[#09090b] text-zinc-100 antialiased font-sans overflow-hidden">

            {/* SIDEBAR */}
            <aside
                className={`relative flex flex-col bg-[#121214] border-r border-zinc-800/60 transition-all duration-300 ease-in-out z-10
          ${sidebarOpen ? "w-64" : "w-0 -translate-x-full md:w-16 md:translate-x-0"}`}
            >
                {/* Sidebar Header */}
                <div className="flex items-center justify-between p-4 border-b border-zinc-800/40 h-16">
                    {sidebarOpen && (
                        <div className="flex items-center gap-2 font-semibold tracking-wide bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                            <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
                            <span>Chat bot</span>
                        </div>
                    )}
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 ml-auto hidden md:block"
                    >
                        {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
                    </button>
                </div>

                {/* New Chat Button */}
                <div className="p-3">
                    <button
                        onClick={() => setMessages([])}
                        className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700/50 hover:border-zinc-600 rounded-xl font-medium transition text-sm text-zinc-200"
                    >
                        <Plus size={16} />
                        {sidebarOpen && <span>New Chat</span>}
                    </button>
                </div>

                {/* Chat History List */}
                <div className="flex-1 overflow-y-auto px-2 space-y-1 scrollbar-thin">
                    {sidebarOpen && (
                        <>
                            <p className="text-xs font-semibold text-zinc-500 px-3 uppercase tracking-wider mb-2 mt-4">Recent Chats</p>
                            {messages.filter(m => m.role === 'user').map((msg) => (
                                <button
                                    key={msg.id}
                                    className="flex items-center gap-3 w-full px-3 py-2 text-left text-sm text-zinc-400 hover:text-zinc-200 rounded-lg hover:bg-zinc-800/60 transition truncate group"
                                >
                                    <MessageSquare size={14} className="shrink-0 text-zinc-500 group-hover:text-zinc-400" />
                                    <span className="truncate">{msg.text}</span>
                                </button>
                            ))}
                        </>
                    )}
                </div>
            </aside>

            {/* MAIN CHAT AREA */}
            <main className="flex-1 flex flex-col h-full bg-[#09090b] relative">

                {/* Floating Mobile Menu Trigger */}
                <div className="md:hidden absolute top-4 left-4 z-20">
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-2 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400"
                    >
                        <MessageSquare size={20} />
                    </button>
                </div>

                {/* Main Header */}
                <header className="h-16 flex items-center justify-between px-6 border-b border-zinc-900/80 bg-[#09090b]/80 backdrop-blur-md">
                    <div className="flex items-center gap-2 ml-12 md:ml-0">
                        <span className="text-xs bg-zinc-800/80 text-zinc-400 px-2.5 py-1 rounded-full font-medium border border-zinc-700/30">
                            Model: ollama
                        </span>
                    </div>
                </header>

                {/* Messaging Pane Container */}
                <div className="flex-1 overflow-y-auto px-4 md:px-0 py-6 scrollbar-none">
                    <div className="max-w-3xl mx-auto h-full flex flex-col">

                        {messages.length === 0 ? (
                            /* EMPTY STATE: DASHBOARD GRID */
                            <div className="flex-1 flex flex-col justify-center items-center text-center my-auto px-4 animate-fade-in">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/10 mb-6">
                                    <Sparkles className="w-8 h-8 text-white" />
                                </div>
                                <h1 className="text-3xl font-bold tracking-tight text-zinc-100 mb-2">
                                    What can I help you build today?
                                </h1>
                                <p className="text-zinc-400 max-w-md text-sm mb-12">
                                    Ask questions, format code, analyze workflows, or generate sleek user experiences instantly.
                                </p>

                                {/* Suggestions Grid */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl">
                                    {suggestions.map((item, idx) => {
                                        const Icon = item.icon;
                                        return (
                                            <button
                                                key={idx}
                                                onClick={() => handleSend(item.text)}
                                                className="p-4 text-left rounded-xl bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-800/80 hover:border-zinc-700/60 transition group flex flex-col justify-between h-28 relative overflow-hidden"
                                            >
                                                <div className="flex justify-between items-start w-full">
                                                    <Icon className={`w-5 h-5 ${item.color}`} />
                                                    <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                                </div>
                                                <p className="text-sm font-medium text-zinc-300 group-hover:text-zinc-100 line-clamp-2 pr-2">
                                                    {item.text}
                                                </p>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        ) : (
                            /* CHAT LOGS */
                            <div className="space-y-6 pb-12">
                                {messages.map((msg) => (
                                    <div
                                        key={msg.id}
                                        className={`flex gap-4 p-4 rounded-2xl transition animate-[slideUp_0.25s_ease-out]
                      ${msg.role === "user" ? "bg-zinc-900/30 border border-zinc-800/30" : "bg-transparent"}`}
                                    >
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm
                      ${msg.role === "user" ? "bg-zinc-800 text-zinc-300" : "bg-gradient-to-tr from-indigo-600 to-purple-600 text-white"}`}
                                        >
                                            {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
                                        </div>
                                        <div className="flex-1 space-y-1">
                                            <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                                                {msg.role === "user" ? "You" : "Assistant"}
                                            </p>
                                            <div className="text-zinc-200 text-sm md:text-[15px] leading-relaxed whitespace-pre-wrap selection:bg-indigo-500/30">
                                                {msg.text}
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {/* ANIMATED TYPING INDICATOR */}
                                {isTyping && (
                                    <div className="flex gap-4 p-4 rounded-2xl">
                                        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center shrink-0">
                                            <Bot size={16} />
                                        </div>
                                        <div className="flex flex-col gap-1 justify-center">
                                            <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Thinking</p>
                                            <div className="flex items-center gap-1.5 py-1 px-2 bg-zinc-900/60 rounded-lg border border-zinc-800/50 w-max">
                                                <div className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:-0.3s]"></div>
                                                <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce [animation-delay:-0.15s]"></div>
                                                <div className="w-2 h-2 rounded-full bg-pink-400 animate-bounce"></div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div ref={chatEndRef} />
                            </div>
                        )}
                    </div>
                </div>

                {/* INPUT FORM BLOCK */}
                <div className="p-4 bg-[#09090b]">
                    <div className="max-w-3xl mx-auto relative group">
                        {/* Ambient Multi-glow effect behind input focus */}
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-15 group-focus-within:opacity-30 transition duration-500" />

                        <form
                            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                            className="relative flex items-center bg-[#141416] border border-zinc-800/80 group-focus-within:border-zinc-700/80 rounded-2xl p-2 pl-4 transition-all duration-300"
                        >
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask here ..."
                                className="flex-1 bg-transparent border-0 outline-none focus:ring-0 text-sm text-zinc-100 placeholder-zinc-500 py-3 pr-4"
                            />
                            <button
                                type="submit"
                                disabled={!input.trim()}
                                className={`p-2.5 rounded-xl transition-all duration-200 shrink-0
                  ${input.trim()
                                        ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md shadow-indigo-500/20 scale-100"
                                        : "bg-zinc-800/60 text-zinc-600 scale-95 cursor-not-allowed"}`}
                            >
                                <Send size={16} />
                            </button>
                        </form>
                    </div>
                    <p className="text-center text-[11px] text-zinc-600 mt-2 tracking-wide">
                        chatbot can make mistakes.
                    </p>
                </div>
            </main>
        </div>
    );
}

export default AIChatDashboard;
