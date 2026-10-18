
"use client";

import { useState } from "react";
import {
  Mail,
  FolderKanban,
  Layers,
  Palette,
  Globe,
  Plus,
  Trash2,
} from "lucide-react";

const activities = [
  {
    text: "New message from Aarav Sharma",
    time: "2 hours ago",
    icon: Mail,
  },
  {
    text: "Updated project: GrowthForge",
    time: "5 hours ago",
    icon: FolderKanban,
  },
  {
    text: "Added new skill: Docker",
    time: "1 day ago",
    icon: Layers,
  },
  {
    text: "Theme updated to Dark",
    time: "2 days ago",
    icon: Palette,
  },
  {
    text: "Site published",
    time: "3 days ago",
    icon: Globe,
  },
];

const initialNotes = [
  { id: 1, text: "Finish DevOps roadmap Phase 1", done: false },
  { id: 2, text: "Update GrowthForge screenshots", done: true },
  { id: 3, text: "Write new blog post", done: false },
  { id: 4, text: "Plan next side project", done: false },
  { id: 5, text: "Design new cheatsheet (Docker)", done: false },
];

export default function ActivityAndNotes() {
  const [notes, setNotes] = useState(initialNotes);
  const [newNote, setNewNote] = useState("");

  function toggleNote(id) {
    setNotes((current) =>
      current.map((note) =>
        note.id === id
          ? { ...note, done: !note.done }
          : note
      )
    );
  }

  function addNote(event) {
    event.preventDefault();

    const text = newNote.trim();
    if (!text) return;

    setNotes((current) => [
      ...current,
      {
        id: Date.now(),
        text,
        done: false,
      },
    ]);

    setNewNote("");
  }

  function deleteNote(id) {
    setNotes((current) =>
      current.filter((note) => note.id !== id)
    );
  }

  return (
    <section className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
      {/* Activity timeline */}
      <div className="rounded-xl border border-[#1B2733] bg-[#0A1118] p-4 sm:p-5">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">
            Recent Activity
          </h2>

          <span className="text-xs text-slate-500">
            Latest events
          </span>
        </div>

        <div className="relative space-y-5">
          <div className="absolute bottom-4 left-[13px] top-4 w-px bg-[#293747]" />

          {activities.map((activity, index) => {
            const Icon = activity.icon;

            return (
              <div
                key={activity.text}
                className="relative flex items-start gap-3"
              >
                <div className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#2A3A4D] bg-[#142338] text-sky-300">
                  <Icon size={14} />
                </div>

                <div className="min-w-0 pt-0.5">
                  <p className="text-xs leading-5 text-slate-200">
                    {activity.text}
                  </p>

                  <p className="mt-0.5 text-[11px] text-slate-500">
                    {activity.time}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Notes checklist */}
      <div className="rounded-xl border border-[#1B2733] bg-[#0A1118] p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">
            Upcoming / Notes
          </h2>

          <span className="text-xs text-slate-500">
            {notes.filter((note) => !note.done).length} remaining
          </span>
        </div>

        <form onSubmit={addNote} className="mb-4 flex gap-2">
          <input
            value={newNote}
            onChange={(event) => setNewNote(event.target.value)}
            placeholder="Add a task..."
            aria-label="New task"
            className="min-w-0 flex-1 rounded-lg border border-[#263342] bg-[#0D151E] px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
          />

          <button
            type="submit"
            aria-label="Add task"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white transition hover:bg-blue-500"
          >
            <Plus size={19} />
          </button>
        </form>

        <div className="space-y-1">
          {notes.map((note) => (
            <div
              key={note.id}
              className="group flex items-center gap-3 rounded-lg px-1 py-2 transition hover:bg-white/[0.025]"
            >
              <input
                type="checkbox"
                checked={note.done}
                onChange={() => toggleNote(note.id)}
                aria-label={`Mark ${note.text} ${
                  note.done ? "incomplete" : "complete"
                }`}
                className="h-[17px] w-[17px] shrink-0 cursor-pointer accent-blue-500"
              />

              <span
                className={`flex-1 text-xs leading-5 ${
                  note.done
                    ? "text-slate-500 line-through"
                    : "text-slate-300"
                }`}
              >
                {note.text}
              </span>

              <button
                type="button"
                onClick={() => deleteNote(note.id)}
                aria-label={`Delete ${note.text}`}
                className="shrink-0 text-slate-600 opacity-100 transition hover:text-red-400 sm:opacity-0 sm:group-hover:opacity-100"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

