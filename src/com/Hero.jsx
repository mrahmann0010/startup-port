import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";

/* ── Simulated dashboard UI ─────────────────────────────────── */
function DashboardMockup() {
  const candidates = [
    {
      name: "Sarah Chen",
      role: "Sr. Software Engineer",
      match: 97,
      avatar: "SC",
      color: "bg-violet-100 text-violet-700",
    },
    {
      name: "Marcus Reid",
      role: "Full Stack Developer",
      match: 94,
      avatar: "MR",
      color: "bg-sky-100 text-sky-700",
    },
    {
      name: "Priya Nair",
      role: "Backend Engineer",
      match: 91,
      avatar: "PN",
      color: "bg-amber-100 text-amber-700",
    },
  ];

  return (
    <div className="relative w-full max-w-md ml-auto">
      {/* Main card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="bg-white rounded-2xl shadow-xl border border-zinc-100 p-4 overflow-hidden"
      >
        {/* Search bar */}
        <div className="flex items-center gap-2 bg-zinc-50 rounded-xl px-3 py-2 mb-4 border border-zinc-100">
          <svg
            width="14"
            height="14"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="text-zinc-400"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <span className="text-xs text-zinc-400">Search 850M+ profiles…</span>
        </div>

        {/* Candidate list */}
        <div className="space-y-2">
          {candidates.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-zinc-50 transition-colors cursor-pointer group"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 ${c.color}`}
              >
                {c.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-zinc-900 truncate">
                  {c.name}
                </p>
                <p className="text-xs text-zinc-500 truncate">{c.role}</p>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <div className="h-1.5 w-12 rounded-full bg-zinc-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-pine-600"
                    style={{ width: `${c.match}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-pine-700">
                  {c.match}%
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom action */}
        <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between">
          <span className="text-xs text-zinc-500">127 matches found</span>
          <button className="text-xs bg-pine-800 text-white px-3 py-1.5 rounded-lg font-medium">
            View All
          </button>
        </div>
      </motion.div>

      {/* Floating profile cards */}
      {[
        {
          top: "-16px",
          right: "20px",
          name: "Alex T.",
          role: "DevOps",
          color: "bg-emerald-50",
        },
        {
          bottom: "20px",
          left: "-24px",
          name: "Mia K.",
          role: "ML Eng.",
          color: "bg-rose-50",
        },
      ].map((f, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 + i * 0.2 }}
          style={{ top: f.top, right: f.right, bottom: f.bottom, left: f.left }}
          className={`absolute ${f.color} rounded-xl shadow-lg border border-white p-2.5 flex items-center gap-2 w-32`}
        >
          <div className="w-6 h-6 rounded-full bg-zinc-200 flex-shrink-0" />
          <div>
            <p className="text-xs font-semibold text-zinc-900 leading-tight">
              {f.name}
            </p>
            <p className="text-xs text-zinc-500">{f.role}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ── Main Hero ───────────────────────────────────────────────── */
export default function Hero() {
  return (
    <section className="pt-28 pb-16 md:pt-32 md:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-pine-700 bg-pine-50 border border-pine-100 rounded-full px-3 py-1 mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-pine-500 animate-pulse" />
              AI-Powered Recruiting Platform
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-zinc-950 leading-[1.12] tracking-tight mb-5"
            >
              The AI Recruiting Platform That{" "}
              <span className="font-display italic text-pine-700">
                Fills Your Pipeline
              </span>{" "}
              While You Sleep.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base md:text-lg text-zinc-500 leading-relaxed mb-8 max-w-lg"
            >
              AI recruiting tools that automate candidate sourcing, screening,
              and scheduling for any open position. Built for recruiters,
              agencies, and hiring teams.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3 mb-8"
            >
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                href="#demo"
                className="inline-flex items-center justify-center gap-2 bg-zinc-900 text-white text-sm font-medium px-5 py-3 rounded-xl hover:bg-zinc-800 transition-colors"
              >
                Book a Demo
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                href="#signup"
                className="inline-flex items-center justify-center gap-2 border border-zinc-200 text-zinc-700 text-sm font-medium px-5 py-3 rounded-xl hover:bg-zinc-50 transition-colors"
              >
                Start Free Trial
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-5"
            >
              {[
                { icon: Check, text: "Free Trial" },
                { icon: Check, text: "Human Support" },
              ].map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="flex items-center gap-1.5 text-xs text-zinc-500"
                >
                  <Icon size={13} className="text-pine-600" />
                  {text}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right: dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:block"
          >
            <DashboardMockup />
          </motion.div>
        </div>

        {/* Candidate avatars banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-16 md:mt-20 flex flex-col sm:flex-row items-center justify-center gap-4 py-4"
        >
          <div className="flex -space-x-2">
            {[
              "bg-violet-300",
              "bg-sky-300",
              "bg-amber-300",
              "bg-emerald-300",
              "bg-rose-300",
            ].map((c, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-full ${c} border-2 border-white`}
              />
            ))}
          </div>
          <p className="text-sm text-zinc-500">
            Pin filters through{" "}
            <span className="font-semibold text-zinc-900">
              850 million resumes
            </span>{" "}
            with one click
          </p>
        </motion.div>
      </div>
    </section>
  );
}
