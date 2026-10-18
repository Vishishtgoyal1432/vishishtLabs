
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const messages = [
  {
    name: "Aarav Sharma",
    email: "aarav@gmail.com",
    message: "Hey, loved your work! Wanted to collaborate on a project...",
    time: "2h ago",
  },
  {
    name: "Riya Mehta",
    email: "riya@gmail.com",
    message: "Great portfolio! Are you available for freelance work?",
    time: "5h ago",
  },
  {
    name: "Kunal Verma",
    email: "kunal@gmail.com",
    message: "Really inspired by your projects. Do you take interns?",
    time: "1d ago",
  },
  {
    name: "Sneha Jain",
    email: "sneha@gmail.com",
    message: "Can we discuss a project idea?",
    time: "2d ago",
  },
];

function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export default function LatestMessages() {
  return (
    <section className="min-w-0 rounded-xl border border-[#1B2733] bg-[#0A1118] p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-white">
          Latest Messages
        </h2>

        <Link
          href="/dashboard/messages"
          className="flex items-center gap-1 text-sm text-sky-400 hover:text-sky-300"
        >
          View All
          <ArrowRight size={15} />
        </Link>
      </div>

      <div>
        {messages.map((message, index) => (
          <article
            key={message.email}
            className={`flex items-start gap-3 py-3 ${
              index !== messages.length - 1
                ? "border-b border-[#1B2733]/80"
                : ""
            }`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-600 bg-slate-800 text-xs font-semibold text-slate-200">
              {getInitials(message.name)}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <p className="text-xs font-medium text-white">
                  {message.name}
                </p>

                <span className="text-[10px] text-slate-500">
                  {message.time}
                </span>
              </div>

              <p className="mt-1 truncate text-[11px] text-slate-400">
                {message.email}
              </p>

              <p className="mt-1 text-xs leading-5 text-slate-300">
                {message.message}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}


// export default function LatestMessages() {
//   return (
//     <section className="rounded-xl border border-slate-800 p-5">
//       <h2 className="text-white">Latest Messages</h2>
//     </section>
//   );
// }