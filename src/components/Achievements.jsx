import React, { useEffect, useRef, useState } from "react";
import {
  FiAward,
  FiActivity,
  FiDatabase,
  FiShield,
  FiZap,
} from "react-icons/fi";

const impact = [
  {
    icon: <FiDatabase size={20} />,
    value: "60+",
    label: "CDC tables",
    description: "Across 8 schemas using 12 serverless Databricks DLT pipelines.",
  },
  {
    icon: <FiActivity size={20} />,
    value: "20",
    label: "NRT modules",
    description: "Modernized to Kafka / Confluent Cloud with DLQ, replay, and monitoring.",
  },
  {
    icon: <FiZap size={20} />,
    value: "30",
    label: "DSM transactions",
    description: "Led CORBA-to-REST modernization across enterprise transaction types.",
  },
  {
    icon: <FiActivity size={20} />,
    value: "24h to <100ms",
    label: "Contact retrieval",
    description: "Improved a specific downstream workflow with caching and async processing.",
  },
  {
    icon: <FiShield size={20} />,
    value: "30+",
    label: "Security findings",
    description: "High-priority production findings remediated within 30 days.",
  },
];

const recognitionComments = [
  {
    organization: "AT&T",
    date: "June 2026",
    author: "Ankit Patiyat",
    attribution: "Award nominator",
    comment:
      "Sai Kona successfully delivered strategic initiatives, including a Databricks POC approved for implementation and multiple defect-free project releases across GCDB, HOM, Asset Broaden, and OSM. She demonstrated strong ownership and leadership by managing critical deliveries under tight timelines, leading execution during key stakeholder absence, and ensuring seamless team performance. Additionally, she drove innovation through AI-powered automation solutions and achieved recognition by securing 7th place in the CSO CTF Hackathon. I thank Sai for her contributions in first Half and wish her all the best for rest of the 2026.",
  },
  {
    organization: "IBM",
    date: "July 2023",
    author: "Dileep Shetty",
    comment:
      "Thanks Sai Lakshmi for your excellent contribution in Corba Server Migration! Your learning ability and helping team in delivery is highly appreciated. Keep up the good work!",
  },
  {
    organization: "IBM",
    date: "July 2024",
    author: "Sourav Bose",
    comment:
      "A special word of thanks to Sai for the On-Time Fixes that were provided for OSM Application along with guiding the team which helped with the Closure of these SXP OSM IDOR Vulnerabilities.",
  },
  {
    organization: "IBM",
    date: "August 2021",
    author: "Thamanna Rafiq",
    comment:
      "Thank you for the tremendous ongoing work on the ETE Billing effort. You make us proud! Way to go, Sai Lakshmi!",
  },
  {
    organization: "AT&T",
    date: "March 2026",
    author: "Ankit Patiyat",
    attribution: "Award nominator",
    comment:
      "We are very happy with the work she is performing and taking ownership of all the items she delivers.",
  },
  {
    organization: "IBM",
    date: "May 2023",
    author: "Praveen Boda",
    comment:
      "I would like to acknowledge the efforts you have been spending towards success of the project! Please keep up the good work!",
  },
  {
    organization: "IBM",
    date: "December 2023",
    author: "Darsankumar Reddy Thallapalli",
    comment:
      "Thank you Sai for your excellent work and skills. Please continue focused on what you're doing. Keep up learning new skills for your personal growth as well team growth.",
  },
  {
    organization: "IBM",
    date: "September 2023",
    author: "Abishek Mohan",
    comment:
      "Thanks for your dedicated work on the application project changes and OIDC remediation work. Keep up the great work. Encouraging you to continue the focus and work the OIDC project to closure.",
  },
  {
    organization: "IBM",
    date: "July 2024",
    author: "Srinivasa Bandaru",
    comment: "Great work done in resolving GMIS issue in no time :)",
  },
];

const recognitionCardThemes = [
  "border-blue-400/40 bg-blue-950/50",
  "border-violet-400/40 bg-violet-950/40",
  "border-cyan-400/40 bg-cyan-950/40",
  "border-emerald-400/40 bg-emerald-950/40",
  "border-amber-400/40 bg-amber-950/40",
  "border-rose-400/40 bg-rose-950/40",
  "border-sky-400/40 bg-sky-950/40",
  "border-fuchsia-400/40 bg-fuchsia-950/40",
];

export default function Achievements() {
  const commentsRailRef = useRef(null);
  const commentsResumeTimeoutRef = useRef(null);
  const [commentsAutoScroll, setCommentsAutoScroll] = useState(true);
  const [commentsInView, setCommentsInView] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const pauseCommentsAutoScroll = () => {
    setCommentsAutoScroll(false);
    window.clearTimeout(commentsResumeTimeoutRef.current);
    commentsResumeTimeoutRef.current = window.setTimeout(() => {
      setCommentsAutoScroll(true);
    }, 8000);
  };

  useEffect(
    () => () => window.clearTimeout(commentsResumeTimeoutRef.current),
    [],
  );

  useEffect(() => {
    const rail = commentsRailRef.current;
    if (!rail) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setCommentsInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(rail);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = (event) => setPrefersReducedMotion(event.matches);
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const rail = commentsRailRef.current;
    if (!commentsAutoScroll || !commentsInView || prefersReducedMotion || !rail) return undefined;

    const intervalId = window.setInterval(() => {
      const firstCard = rail.querySelector('[role="listitem"]');
      if (!firstCard) return;

      const cardGap = Number.parseFloat(window.getComputedStyle(rail.firstElementChild).gap) || 0;
      const nextPosition = rail.scrollLeft + firstCard.getBoundingClientRect().width + cardGap;
      const endPosition = rail.scrollWidth - rail.clientWidth;

      rail.scrollTo({
        left: nextPosition >= endPosition - 8 ? 0 : nextPosition,
        behavior: "smooth",
      });
    }, 7000);

    return () => window.clearInterval(intervalId);
  }, [commentsAutoScroll, commentsInView, prefersReducedMotion]);

  return (
    <section
      id="achievements"
      className="relative scroll-mt-24 overflow-hidden bg-[#050505] px-6 py-8 text-white md:px-12 md:py-10 lg:px-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.4em] text-blue-500">
            Outcomes & Recognition
          </p>
          <h2 className="mb-4 text-4xl font-black uppercase tracking-tighter md:text-6xl">
            Engineering Impact<span className="text-blue-500">.</span>
          </h2>
          <p className="mx-auto max-w-3xl text-sm leading-relaxed text-gray-400 md:text-base">
            Selected outcomes across enterprise AI, data engineering, platform modernization, and production security.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {impact.map((item) => (
            <article
              key={item.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-blue-500/40"
            >
              <div className="mb-5 text-blue-400">{item.icon}</div>
              <p className="mb-2 text-3xl font-black tracking-tight text-white md:text-4xl">{item.value}</p>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-blue-200">{item.label}</h3>
              <p className="text-sm leading-relaxed text-gray-400">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-4 rounded-2xl border border-blue-500/20 bg-blue-500/[0.05] p-5 md:grid-cols-[auto_1fr] md:items-center md:p-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-blue-300">
            <FiAward size={28} />
          </div>
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-blue-400">AT&T Recognition</p>
            <h3 className="mb-2 text-xl font-bold text-white md:text-2xl">
              2 Connection Awards + 1 Transformer Award
            </h3>
            <p className="max-w-3xl text-sm leading-relaxed text-gray-300">
              Earned within the first year at AT&T in recognition of engineering contribution and organizational impact.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <div className="mb-6 text-center">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-blue-400">
              Manager &amp; Team Recognition
            </p>
            <h3 className="text-2xl font-bold text-white md:text-3xl">
              Recognition, in their words
            </h3>
          </div>

          <div
            ref={commentsRailRef}
            className="recognition-comments-rail overflow-x-auto rounded-2xl pb-4"
            tabIndex={0}
            role="region"
            aria-label="Scrollable manager and team recognition comments"
            onPointerDown={pauseCommentsAutoScroll}
            onWheel={pauseCommentsAutoScroll}
            onTouchStart={pauseCommentsAutoScroll}
            onKeyDown={pauseCommentsAutoScroll}
          >
            <div className="flex w-max gap-4" role="list" aria-label="Selected recognition comments">
              {recognitionComments.map((item, index) => (
                <article
                  key={`${item.organization}-${item.date}-${item.author}`}
                  className={`w-[85vw] max-w-md flex-none rounded-2xl border p-5 transition-colors md:p-6 ${recognitionCardThemes[index % recognitionCardThemes.length]}`}
                  role="listitem"
                >
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-blue-400">
                    {item.organization} · {item.date}
                  </p>
                  <blockquote className="min-h-28 text-sm leading-relaxed text-gray-200 md:text-base">
                    “{item.comment}”
                  </blockquote>
                  <p className="mt-5 border-t border-white/10 pt-4 text-xs text-gray-400">
                    {item.attribution ? `${item.attribution}: ` : "From "}
                    <span className="font-medium text-gray-300">{item.author}</span>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
