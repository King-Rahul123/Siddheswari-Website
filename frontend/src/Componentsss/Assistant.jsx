import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../CSS/Assistant.css";

// Custom Assistant Logo
function AssistantLogo({ className = "h-12 w-12" }) {
    return (
        <svg
            viewBox="0 0 100 100"
            className={className}
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            {/* Background */}
            <circle cx="50" cy="50" r="48" fill="#ccfbf1" />

            <g className="assistant-robot">

                {/* Antenna */}
                <path
                    d="M50 15 V28"
                    stroke="#0f766e"
                    strokeWidth="5"
                    strokeLinecap="round"
                />

                <circle
                    cx="50"
                    cy="13"
                    r="6"
                    fill="#fbbf24"
                    className="assistant-antenna"
                />

                {/* Robot Head */}
                <rect
                    x="19"
                    y="28"
                    width="62"
                    height="47"
                    rx="19"
                    fill="#ffffff"
                    stroke="#0f766e"
                    strokeWidth="3"
                />

                {/* Face */}
                <rect
                    x="27"
                    y="36"
                    width="46"
                    height="30"
                    rx="12"
                    fill="#134e4a"
                />

                {/* Animated Eyes */}
                <g className="assistant-eyes">
                    <circle cx="39" cy="48" r="5" fill="#5eead4" />
                    <circle cx="61" cy="48" r="5" fill="#5eead4" />
                </g>

                {/* Smile */}
                <path
                    d="M42 57 Q50 64 58 57"
                    stroke="#ffffff"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                />

                {/* Headphones */}
                <rect
                    x="12"
                    y="42"
                    width="9"
                    height="19"
                    rx="4"
                    fill="#0f766e"
                />

                <rect
                    x="79"
                    y="42"
                    width="9"
                    height="19"
                    rx="4"
                    fill="#0f766e"
                />

                {/* Microphone */}
                <path
                    d="M83 59 Q83 80 60 80"
                    stroke="#0f766e"
                    strokeWidth="4"
                    fill="none"
                />

                <rect
                    x="49"
                    y="76"
                    width="15"
                    height="8"
                    rx="4"
                    fill="#fbbf24"
                />
            </g>
        </svg>
    );
}

export default function HelpAssistant() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [messages, setMessages] = useState([]);
    const chatRef = useRef(null);

    useEffect(() => {
        chatRef.current?.scrollTo({
            top: chatRef.current.scrollHeight,
            behavior: "smooth",
        });
    }, [messages, open]);

    const getResponse = (question) => {
        const text = question.toLowerCase();

        if (/\b(hi|hello|hey)\b/.test(text)) {
            return "Hello! How can I assist you today?";
        }

        if (/price|stock|order|availability/.test(text)) {
            return "For pricing, orders and stock availability, please call +91 8016327633.";
        }

        if (/product|medicine/.test(text)) {
            return "Please visit our Products page to explore our available products.";
        }

        if (/company|companies|partner|firm/.test(text)) {
            return "Visit our Partners section to explore our pharmaceutical companies.";
        }

        if (/contact|phone|call/.test(text)) {
            return "You can contact our team at +91 8016327633.";
        }

        if (/thank/.test(text)) {
            return "You're welcome! Have a wonderful day.";
        }

        return "For further assistance regarding your query, please contact our support team at +91 8016327633.";
    };

    const handleSend = (event) => {
        event?.preventDefault();

        const text = query.trim();
        if (!text) return;

        setMessages((previous) => [
            ...previous,
            { role: "user", text },
            { role: "assistant", text: getResponse(text) },
        ]);

        setQuery("");
    };

    const optionClass =
        "flex items-center gap-2 rounded-xl border border-teal-100 bg-white px-3 py-3 text-xs font-semibold text-teal-800 transition hover:bg-teal-50 hover:border-teal-400";

    return (
        <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">

            {open && (
                <div className="flex w-[370px] max-w-[calc(100vw-40px)] max-h-[calc(100dvh-110px)] flex-col overflow-hidden rounded-3xl border border-teal-200 bg-white shadow-2xl">

                    {/* Assistant Header */}
                    <div className="flex shrink-0 items-center gap-3 bg-gradient-to-br from-teal-950 via-teal-800 to-emerald-600 p-4 text-white">

                        <div className="rounded-full border-2 border-amber-300 bg-white p-0.5 shadow-lg">
                            <AssistantLogo className="h-14 w-14" />
                        </div>

                        <div className="flex-1">
                            <h3 className="text-base font-bold">
                                Siddheswari Assistant
                            </h3>

                            <p className="mt-1 text-xs text-teal-100">
                                Your Support, Anytime
                            </p>

                            <div className="mt-2 flex items-center gap-2 text-[11px]">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                                Automated Assistant
                            </div>
                        </div>

                        <button
                            onClick={() => setOpen(false)}
                            aria-label="Close assistant"
                            className="grid h-8 w-8 place-items-center rounded-full bg-white/10 hover:bg-white/20"
                        >
                            <i className="fas fa-times"></i>
                        </button>
                    </div>

                    {/* Chat Body */}
                    <div
                        ref={chatRef}
                        aria-live="polite"
                        className="min-h-0 flex-1 space-y-4 overflow-y-auto bg-gradient-to-b from-teal-50 to-white p-4"
                    >
                        {/* Welcome Message */}
                        <div className="flex items-start gap-2">
                            <AssistantLogo className="h-9 w-9 shrink-0" />

                            <div className="rounded-2xl rounded-tl-none border border-teal-100 bg-white p-3 text-sm leading-6 text-slate-700 shadow-sm">
                                <strong>Hello! 👋</strong>
                                <br />
                                Welcome to Siddheswari Distributors.
                                <br />
                                How can I help you today?
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="grid grid-cols-2 gap-2">

                            <Link
                                to="/products"
                                className={optionClass}
                                onClick={() => setOpen(false)}
                            >
                                <i className="fas fa-box-open"></i>
                                Browse Products
                            </Link>

                            <a
                                href="/#companies"
                                className={optionClass}
                                onClick={() => setOpen(false)}
                            >
                                <i className="fas fa-handshake"></i>
                                Our Partners
                            </a>

                            <button
                                className={optionClass}
                                onClick={() => setQuery("Price and availability")}
                            >
                                <i className="fas fa-tags"></i>
                                Price & Stock
                            </button>

                            <a
                                href="/#contact"
                                className={optionClass}
                                onClick={() => setOpen(false)}
                            >
                                <i className="fas fa-phone"></i>
                                Contact Us
                            </a>

                        </div>

                        {/* Chat Messages */}
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`flex items-start gap-2 ${
                                    message.role === "user"
                                        ? "justify-end"
                                        : "justify-start"
                                }`}
                            >
                                {message.role === "assistant" && (
                                    <AssistantLogo className="h-8 w-8 shrink-0" />
                                )}

                                <div
                                    className={`max-w-[82%] whitespace-pre-wrap break-words rounded-2xl px-3 py-2.5 text-sm leading-6 shadow-sm ${
                                        message.role === "user"
                                            ? "rounded-tr-none bg-teal-700 text-white"
                                            : "rounded-tl-none border border-teal-100 bg-white text-slate-700"
                                    }`}
                                >
                                    {message.text}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Query Text Area */}
                    <div className="shrink-0 border-t border-teal-100 bg-white p-3">

                        <form
                            onSubmit={handleSend}
                            className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 transition focus-within:border-teal-500"
                        >
                            <textarea
                                rows={2}
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Write your query here..."
                                aria-label="Write your query"
                                onKeyDown={(e) => {
                                    if (
                                        e.key === "Enter" &&
                                        !e.shiftKey &&
                                        !e.nativeEvent.isComposing
                                    ) {
                                        handleSend(e);
                                    }
                                }}
                                className="w-full resize-none bg-transparent px-2 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                            />

                            <button
                                type="submit"
                                disabled={!query.trim()}
                                aria-label="Send message"
                                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-teal-600 to-teal-800 text-white shadow-md transition hover:scale-105 disabled:opacity-40"
                            >
                                <i className="fas fa-paper-plane"></i>
                            </button>
                        </form>

                        <p className="mt-3 text-center text-[10px] text-slate-400">
                            Powered by Siddheswari Distributors
                        </p>
                    </div>
                </div>
            )}

            {/* Floating Assistant Button */}
            <div className="flex items-center gap-3">

                {!open && (
                    <button
                        onClick={() => setOpen(true)}
                        className="rounded-2xl border border-teal-100 bg-white px-4 py-2.5 text-sm font-bold text-teal-800 shadow-lg"
                    >
                        Need help? 👋
                    </button>
                )}

                <button
                    onClick={() => setOpen(!open)}
                    aria-label={open ? "Close assistant" : "Open assistant"}
                    aria-expanded={open}
                    className="relative grid h-[70px] w-[70px] place-items-center rounded-full border-[3px] border-amber-300 bg-gradient-to-br from-teal-600 to-teal-950 shadow-2xl transition duration-300 hover:scale-110"
                >
                    {open ? (
                        <i className="fas fa-times text-2xl text-white"></i>
                    ) : (
                        <AssistantLogo className="h-[58px] w-[58px]" />
                    )}

                    {!open && (
                        <span className="absolute right-0 top-0 h-4 w-4 rounded-full border-2 border-white bg-green-500" />
                    )}
                </button>
            </div>
        </div>
    );
}