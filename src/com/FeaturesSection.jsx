import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, Zap, Clock, Users, Mail, Inbox, Calendar } from "lucide-react";
import FeatureCard from "./FeatureCard";
import {
  SourcingMockup,
  MatchingMockup,
  OutreachMockup,
  InboxMockup,
  SchedulingMockup,
} from "./Mockups";

/* ── Section fade-in wrapper ─────────────────────────────────── */
function FadeSection({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/* ── Feature block ───────────────────────────────────────────── */
function FeatureBlock({ label, headline, features, mockup, reverse = false }) {
  return (
    <FadeSection>
      <div
        className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center py-16 md:py-20 ${reverse ? "lg:flex lg:flex-row-reverse" : ""}`}
      >
        {/* Copy */}
        <div className={reverse ? "lg:pl-8" : ""}>
          <span className="inline-block text-xs font-semibold text-pine-600 uppercase tracking-widest mb-3">
            {label}
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-zinc-950 leading-tight mb-6 tracking-tight">
            {headline}
          </h2>
          <div className="space-y-5">
            {features.map((f) => (
              <FeatureCard
                key={f.title}
                icon={f.icon}
                title={f.title}
                description={f.description}
              />
            ))}
          </div>
        </div>

        {/* Mockup */}
        <div className={`${reverse ? "lg:pr-8" : ""} flex justify-center`}>
          <motion.div
            whileHover={{ scale: 1.02, rotate: 0.5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-full max-w-sm"
          >
            {mockup}
          </motion.div>
        </div>
      </div>
    </FadeSection>
  );
}

/* ── Main export ─────────────────────────────────────────────── */
export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="px-4 sm:px-6 lg:px-8 border-t border-zinc-100 bg-zinc-50/50"
    >
      <div className="max-w-7xl mx-auto divide-y divide-zinc-100">
        <FeatureBlock
          label="AI Sourcing"
          headline="AI Candidate Sourcing That Finds Talent Fast."
          features={[
            {
              icon: Search,
              title: "Smart Search",
              description:
                "Find top candidates through a natural-language search. No more scrolling LinkedIn.",
            },
            {
              icon: Zap,
              title: "Deep Analysis",
              description:
                "Candidates are ranked and sorted by fit, skills, and keywords.",
            },
            {
              icon: Clock,
              title: "Real-Time Refinement",
              description:
                "Adjust your search criteria, update system and search instantly.",
            },
          ]}
          mockup={<SourcingMockup />}
        />

        <FeatureBlock
          label="AI Matching"
          headline="AI Candidate Matching Beyond the Resume."
          features={[
            {
              icon: Users,
              title: "Candidate Insights",
              description:
                "Pin candidates surface skills and potential that actually matter to your team.",
            },
            {
              icon: Zap,
              title: "Unbiased Evaluation",
              description:
                "Skills-based evaluation across hundreds of candidates daily on your behalf.",
            },
            {
              icon: Search,
              title: "Automated Reach",
              description:
                "Automatically reach our top qualified candidates daily on your behalf.",
            },
          ]}
          mockup={<MatchingMockup />}
          reverse
        />

        <FeatureBlock
          label="Outreach"
          headline="Automated Candidate Outreach on Autopilot."
          features={[
            {
              icon: Mail,
              title: "Multi-Channel Engagement",
              description:
                "Automated candidate outreach that gets replies, not ignored.",
            },
            {
              icon: Clock,
              title: "Set It & Forget It",
              description:
                "Launch and forget – your requirements and skills to stay on track with your CRM.",
            },
          ]}
          mockup={<OutreachMockup />}
        />

        <FeatureBlock
          label="Inbox"
          headline="Never drop the ball in inbox chaos."
          features={[
            {
              icon: Zap,
              title: "AI Drafting",
              description:
                "One unified Inbox for your entire hiring team. AI drafts all messages, saves time.",
            },
            {
              icon: Search,
              title: "Total Visibility",
              description:
                "Full history on every candidate thread in one place.",
            },
            {
              icon: Users,
              title: "Collaborative Hiring",
              description:
                "Give other team members access to quickly build better team decisions.",
            },
          ]}
          mockup={<InboxMockup />}
          reverse
        />

        <FeatureBlock
          label="Scheduling"
          headline="AI Interview Scheduling, Zero Back-and-Forth."
          features={[
            {
              icon: Calendar,
              title: "Zero-Touch Scheduling",
              description:
                "Pin schedules interviews, sends reminders and books location automatically.",
            },
          ]}
          mockup={<SchedulingMockup />}
        />
      </div>
    </section>
  );
}
