/* Reusable UI mockup blocks for each feature section */

/* ── Sourcing Mockup ─────────────────────────────────────────── */
export function SourcingMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-zinc-100 p-4 w-full max-w-xs mx-auto">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full bg-red-400" />
        <div className="w-2 h-2 rounded-full bg-amber-400" />
        <div className="w-2 h-2 rounded-full bg-emerald-400" />
      </div>
      <div className="space-y-2">
        <div className="h-7 bg-zinc-50 rounded-lg border border-zinc-100 px-3 flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-zinc-200 flex-shrink-0" />
          <div className="h-2 bg-zinc-200 rounded-full flex-1" />
        </div>
        {[92, 88, 85, 79].map((score, i) => (
          <div
            key={i}
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-zinc-50 transition-colors"
          >
            <div
              className={`w-6 h-6 rounded-full flex-shrink-0 ${["bg-violet-100", "bg-sky-100", "bg-emerald-100", "bg-amber-100"][i]}`}
            />
            <div className="flex-1">
              <div className="h-2 bg-zinc-200 rounded-full mb-1 w-24" />
              <div className="h-1.5 bg-zinc-100 rounded-full w-16" />
            </div>
            <span className="text-xs font-bold text-pine-700">{score}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Matching Mockup ─────────────────────────────────────────── */
export function MatchingMockup() {
  const skills = ["React", "TypeScript", "AWS", "Node.js", "Python", "GraphQL"];
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-zinc-100 p-4 w-full max-w-xs mx-auto">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-200 to-sky-200" />
        <div>
          <div className="h-2.5 bg-zinc-200 rounded-full w-24 mb-1.5" />
          <div className="h-2 bg-zinc-100 rounded-full w-16" />
        </div>
        <div className="ml-auto text-xs font-bold text-pine-700 bg-pine-50 px-2 py-1 rounded-lg">
          96%
        </div>
      </div>
      <p className="text-xs text-zinc-500 mb-3 font-medium">Matching Skills</p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {skills.map((s) => (
          <span
            key={s}
            className="text-xs bg-pine-50 text-pine-700 px-2 py-0.5 rounded-full border border-pine-100"
          >
            {s}
          </span>
        ))}
      </div>
      <div className="space-y-2">
        {["Culture Fit", "Experience", "Availability"].map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <span className="text-xs text-zinc-500 w-20">{label}</span>
            <div className="flex-1 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-pine-500 rounded-full"
                style={{ width: `${[88, 94, 76][i]}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Outreach Mockup ─────────────────────────────────────────── */
export function OutreachMockup() {
  const messages = [
    {
      from: "Pin AI",
      text: "Hi Sarah! I came across your profile...",
      time: "9:02 AM",
      sent: false,
    },
    {
      from: "Sarah",
      text: "Thanks! I'd love to learn more.",
      time: "9:45 AM",
      sent: true,
    },
    {
      from: "Pin AI",
      text: "Great! Here's what we're looking for...",
      time: "9:46 AM",
      sent: false,
    },
  ];
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-zinc-100 p-4 w-full max-w-xs mx-auto">
      <div className="flex items-center gap-2 pb-3 border-b border-zinc-100 mb-3">
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sky-200 to-indigo-200" />
        <div>
          <p className="text-xs font-semibold text-zinc-900">Sarah Chen</p>
          <p className="text-xs text-emerald-500">● Active now</p>
        </div>
      </div>
      <div className="space-y-2 mb-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex ${m.sent ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`text-xs px-2.5 py-1.5 rounded-xl max-w-[80%] ${
                m.sent ? "bg-pine-800 text-white" : "bg-zinc-100 text-zinc-700"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <div className="flex-1 h-7 bg-zinc-50 rounded-xl border border-zinc-100" />
        <button className="w-7 h-7 bg-pine-800 rounded-xl flex items-center justify-center">
          <svg
            width="12"
            height="12"
            fill="none"
            viewBox="0 0 24 24"
            stroke="white"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M5 12h14M12 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

/* ── Inbox Mockup ────────────────────────────────────────────── */
export function InboxMockup() {
  const threads = [
    {
      name: "Alex Turner",
      preview: "Sounds great, I can do Tuesday at 3pm",
      unread: true,
      time: "2m",
    },
    {
      name: "Priya Nair",
      preview: "I've reviewed the JD and I'm interested",
      unread: true,
      time: "1h",
    },
    {
      name: "Marcus Reid",
      preview: "Thanks for reaching out!",
      unread: false,
      time: "3h",
    },
    {
      name: "Diana Fox",
      preview: "What does the role involve day to day?",
      unread: false,
      time: "5h",
    },
  ];
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-zinc-100 overflow-hidden w-full max-w-xs mx-auto">
      <div className="px-4 py-3 border-b border-zinc-100 flex items-center justify-between">
        <span className="text-sm font-semibold text-zinc-900">Inbox</span>
        <span className="text-xs bg-pine-800 text-white px-2 py-0.5 rounded-full">
          2 new
        </span>
      </div>
      <div className="divide-y divide-zinc-50">
        {threads.map((t) => (
          <div
            key={t.name}
            className={`px-4 py-3 flex gap-3 hover:bg-zinc-50 transition-colors cursor-pointer ${t.unread ? "bg-pine-50/30" : ""}`}
          >
            <div className="w-8 h-8 rounded-full bg-zinc-200 flex-shrink-0 relative">
              {t.unread && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-pine-600 border border-white" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between mb-0.5">
                <span
                  className={`text-xs ${t.unread ? "font-semibold text-zinc-900" : "text-zinc-600"}`}
                >
                  {t.name}
                </span>
                <span className="text-xs text-zinc-400">{t.time}</span>
              </div>
              <p className="text-xs text-zinc-500 truncate">{t.preview}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Scheduling Mockup ───────────────────────────────────────── */
export function SchedulingMockup() {
  const slots = ["Mon 9am", "Mon 2pm", "Tue 10am", "Tue 3pm", "Wed 11am"];
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-zinc-100 p-4 w-full max-w-xs mx-auto">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-semibold text-zinc-900">
          Interview Scheduler
        </span>
        <span className="text-xs text-pine-700 font-medium">Auto</span>
      </div>
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-200 to-sky-200" />
          <div>
            <p className="text-xs font-semibold text-zinc-900">Sarah Chen</p>
            <p className="text-xs text-zinc-500">Sr. Software Engineer</p>
          </div>
        </div>
      </div>
      <p className="text-xs text-zinc-500 mb-2 font-medium">Available slots</p>
      <div className="grid grid-cols-2 gap-1.5 mb-4">
        {slots.map((s, i) => (
          <button
            key={s}
            className={`text-xs py-1.5 px-2 rounded-lg border transition-colors ${
              i === 2
                ? "bg-pine-800 text-white border-pine-800"
                : "border-zinc-100 text-zinc-600 hover:border-pine-300"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="bg-pine-50 rounded-xl p-2.5 flex items-center gap-2">
        <svg
          width="14"
          height="14"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          className="text-pine-600"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
        <span className="text-xs text-pine-700 font-medium">
          Interview booked · Tue 10am
        </span>
      </div>
    </div>
  );
}
