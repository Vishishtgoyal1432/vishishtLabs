
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Mail,
  Clock3,
  RefreshCw,
  Inbox,
  ArrowLeft,
  UserRound,
  CalendarDays,
  MessageSquareText,
  AlertCircle,
} from "lucide-react";

function formatDate(value) {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Invalid date";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export default function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchMessages() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/contact", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch messages.");
      }

     const sortedMessages = [...(data.contacts_messages || [])].sort(
  (a, b) =>
    new Date(b.createdAt || b.date).getTime() -
    new Date(a.createdAt || a.date).getTime()
);

      setMessages(sortedMessages);

      setSelectedMessage((current) => {
        if (!current) return null;

        return (
          sortedMessages.find(
            (message) => message._id === current._id
          ) || null
        );
      });
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMessages();
  }, []);

  const filteredMessages = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return messages;

    return messages.filter((message) =>
      [
        message.name,
        message.email,
        message.about,
        message.message,
      ].some((value) =>
        String(value || "").toLowerCase().includes(query)
      )
    );
  }, [messages, search]);

  function openMessage(message) {
    setSelectedMessage(message);
  }

  return (
    <main className="min-h-screen space-y-6 bg-[#0A0A0A] p-4 text-white sm:p-6 lg:p-8">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm text-sky-400">
            VishishtLabs / Dashboard
          </p>

          <h1 className="text-3xl font-semibold tracking-tight">
            Messages
          </h1>

          <p className="mt-2 text-sm text-zinc-400">
            Manage enquiries received through your portfolio.
          </p>
        </div>

        <button
          onClick={fetchMessages}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#242424] bg-[#111111] px-4 py-3 text-sm transition hover:border-sky-500/50 hover:bg-[#1A1A1A] disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </section>

      {/* Summary */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#242424] bg-[#111111] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-zinc-400">Total messages</p>
            <Inbox size={20} className="text-sky-400" />
          </div>

          <p className="mt-4 text-3xl font-semibold">
            {messages.length}
          </p>

          <p className="mt-1 text-xs text-zinc-500">
            Contact form submissions
          </p>
        </div>

        <div className="rounded-2xl border border-[#242424] bg-[#111111] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-zinc-400">Latest submission</p>
            <Clock3 size={20} className="text-sky-400" />
          </div>

          <p className="mt-4 text-lg font-medium">
            {messages.length
              ? formatDate(
                  messages[0].createdAt || messages[0].date
                )
              : "No messages yet"}
          </p>

          <p className="mt-1 text-xs text-zinc-500">
            Based on the newest submission
          </p>
        </div>
      </section>

      {/* Error */}
      {error && (
        <div className="flex flex-col gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4 sm:flex-row sm:items-center">
          <AlertCircle className="shrink-0 text-red-400" size={20} />

          <p className="flex-1 text-sm text-red-300">{error}</p>

          <button
            onClick={fetchMessages}
            className="self-start text-sm text-red-300 underline sm:self-auto"
          >
            Try again
          </button>
        </div>
      )}

      {/* Inbox */}
      <section className="overflow-hidden rounded-2xl border border-[#242424] bg-[#111111]">
        <div className="border-b border-[#242424] p-4 sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-medium">Your inbox</h2>
              <p className="mt-1 text-xs text-zinc-500">
                {filteredMessages.length}{" "}
                {filteredMessages.length === 1 ? "message" : "messages"}
              </p>
            </div>

            <div className="relative w-full sm:max-w-sm">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search messages..."
                className="w-full rounded-xl border border-[#242424] bg-[#0A0A0A] py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-zinc-600 focus:border-sky-500/60"
              />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-6">
            <RefreshCw
              size={24}
              className="animate-spin text-sky-400"
            />
            <p className="text-sm text-zinc-400">
              Loading your messages...
            </p>
          </div>
        ) : error && messages.length === 0 ? (
          <div className="p-10 text-center text-sm text-zinc-500">
            Unable to load your inbox.
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center p-6 text-center">
            <div className="mb-4 rounded-2xl border border-[#242424] bg-[#0A0A0A] p-4">
              <Mail size={28} className="text-zinc-500" />
            </div>

            <h3 className="font-medium">
              {search ? "No matching messages" : "Your inbox is empty"}
            </h3>

            <p className="mt-2 max-w-sm text-sm text-zinc-500">
              {search
                ? "Try another name, email, subject, or keyword."
                : "Messages submitted through your contact form will appear here."}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#242424]">
            {filteredMessages.map((message) => (
              <button
                key={message._id}
                onClick={() => openMessage(message)}
                className={`block w-full p-4 text-left transition hover:bg-[#1A1A1A] sm:p-5 ${
                  selectedMessage?._id === message._id
                    ? "bg-sky-500/[0.06]"
                    : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#242424] bg-[#1A1A1A] text-sm font-semibold text-sky-400">
                    {(message.name || "?").charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <p className="truncate text-sm font-medium">
                        {message.name || "Unknown sender"}
                      </p>

                      <span className="shrink-0 text-xs text-zinc-500">
                        {formatDate(
                          message.createdAt || message.date
                        )}
                      </span>
                    </div>

                    <p className="mt-1 truncate text-xs text-zinc-400">
                      {message.email}
                    </p>

                    <p className="mt-3 truncate text-sm font-medium text-zinc-200">
                      {message.about}
                    </p>

                    <p className="mt-1 line-clamp-2 break-words text-sm leading-6 text-zinc-500">
                      {message.message}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Selected message details */}
      {selectedMessage && (
        <section className="scroll-mt-6 rounded-2xl border border-[#242424] bg-[#111111] p-5 sm:p-7">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-sky-400">MESSAGE DETAILS</p>
              <h2 className="mt-2 text-xl font-semibold">
                {selectedMessage.about}
              </h2>
            </div>

            <button
              onClick={() => setSelectedMessage(null)}
              aria-label="Close message details"
              className="rounded-lg border border-[#242424] p-2 text-zinc-400 transition hover:bg-[#1A1A1A] hover:text-white"
            >
              <ArrowLeft size={18} />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#242424] bg-[#0A0A0A] p-4">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <UserRound size={15} />
                Sender
              </div>

              <p className="mt-2 font-medium">
                {selectedMessage.name}
              </p>
            </div>

            <div className="rounded-xl border border-[#242424] bg-[#0A0A0A] p-4">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Mail size={15} />
                Email address
              </div>

              <a
                href={`mailto:${selectedMessage.email}`}
                className="mt-2 block break-all text-sm text-sky-400 hover:underline"
              >
                {selectedMessage.email}
              </a>
            </div>

            <div className="rounded-xl border border-[#242424] bg-[#0A0A0A] p-4 sm:col-span-2">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <CalendarDays size={15} />
                Received
              </div>

              <p className="mt-2 text-sm">
                {formatDate(
                  selectedMessage.createdAt || selectedMessage.date
                )}
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-[#242424] bg-[#0A0A0A] p-4 sm:p-5">
            <div className="mb-4 flex items-center gap-2 text-sm font-medium">
              <MessageSquareText size={17} className="text-sky-400" />
              Message content
            </div>

            <p className="whitespace-pre-wrap break-words text-sm leading-7 text-zinc-300">
              {selectedMessage.message}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                `Re: ${selectedMessage.about || "Portfolio enquiry"}`
              )}`}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-3 text-sm font-medium text-black transition hover:bg-sky-400"
            >
              <Mail size={16} />
              Reply by email
            </a>

            <button
              onClick={() => setSelectedMessage(null)}
              className="rounded-xl border border-[#242424] px-4 py-3 text-sm text-zinc-300 transition hover:bg-[#1A1A1A]"
            >
              Close details
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
