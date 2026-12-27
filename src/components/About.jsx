import React from "react";
import { FiBookOpen, FiCode, FiCpu, FiDownload, FiShare2 } from "react-icons/fi";
import * as SiIcons from "react-icons/si";
import ArtGallery from "./ArtGallery";

/** Safe resolver for SiIcons; returns FiCode fallback if the requested icon isn't available. */
function getSiIcon(iconName, size = 24, className = "") {
  const Icon = SiIcons[iconName];
  if (Icon) return <Icon size={size} className={className} />;
  return <FiCode size={size} className={className} />;
}

export default function About() {
  const Aboutdata = [
    {
      icon: <FiCode size={20} />,
      title: "Enterprise Engineering",
      desc: "6 years building cloud-native applications and distributed platforms across IBM and AT&T",
    },
    {
      icon: <FiCpu size={20} />,
      title: "Generative & Agentic AI",
      desc: "3.5+ years of hands-on GenAI since February 2023, including RAG, LLM integrations, and multi-agent workflows",
    },
    {
      icon: <FiShare2 size={20} />,
      title: "Technical Leadership",
      desc: "Led engineering initiatives, contributed to architecture decisions, and mentored engineers",
    },
    {
      icon: <FiBookOpen size={20} />,
      title: "Education & Certifications",
      desc: "B.Tech in Computer Science & Engineering; Microsoft Azure Fundamentals (AZ-900) and SAFe 5 Practitioner",
    },
  ];

  const Tools = [
    { icon: <FiCpu size={24} />, title: "Agentic AI" },
    { icon: getSiIcon("SiLangchain", 24), title: "LangChain" },
    { icon: getSiIcon("SiLanggraph", 24), title: "LangGraph" },
    { icon: getSiIcon("SiJava", 24), title: "Java" },
    { icon: getSiIcon("SiPython", 24), title: "Python" },
    { icon: getSiIcon("SiSpring", 24), title: "Spring Boot" },
    { icon: getSiIcon("SiApachekafka", 24), title: "Apache Kafka" },
    { icon: getSiIcon("SiDatabricks", 24), title: "Databricks" },
    { icon: getSiIcon("SiMicrosoftazure", 24), title: "Microsoft Azure" },
    { icon: getSiIcon("SiKubernetes", 24), title: "Kubernetes" },
    { icon: getSiIcon("SiRedis", 24), title: "Redis" },
    { icon: getSiIcon("SiDocker", 24), title: "Docker" },
    { icon: getSiIcon("SiOpenTelemetry", 24), title: "OpenTelemetry" },
    { icon: <FiShare2 size={24} />, title: "Distributed Systems" },
  ];

  return (
    <div
      id="about"
      className="relative w-full scroll-mt-24 bg-[#020202] overflow-hidden flex items-center justify-end font-sans tracking-wide px-6 py-8 md:px-12 md:py-10"
    >
      {/* --- BG EFFECTS --- */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />
      <div
        className="absolute inset-0 z-[15] pointer-events-none"
        style={{ background: "radial-gradient(circle at 30% 50%, transparent 20%, rgba(0,0,0,0.9) 100%)" }}
      />

      {/* --- STATIC FRAME IMAGE (LEFT 45%) --- */}
      <div
        className="absolute inset-y-0 left-0 w-[45%] z-10 pointer-events-none overflow-hidden hidden lg:block"
        style={{
          WebkitMaskImage: "linear-gradient(to right, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)",
          maskImage: "linear-gradient(to right, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)",
        }}
      >
        <img
          src={`${import.meta.env.BASE_URL}/images/ezgif-frame-240.jpg`}
          alt="About Profile"
          className="w-full h-full object-cover opacity-50 grayscale"
        />
      </div>

      {/* --- CONTENT (RIGHT 55%) --- */}
      <div className="relative z-[50] w-full lg:w-[80%] flex flex-col md:flex-row items-center justify-end">
        {/* Visual Gap for the face mask area */}
        <div className="hidden lg:block w-[35%] h-full" />

        {/* Main Content Pane */}
        <div className="w-full lg:w-[65%] flex flex-col space-y-7 pointer-events-auto bg-black/40 backdrop-blur-sm p-6 sm:p-8 md:p-10 border border-white/5 rounded-2xl">
          {/* Header */}
          <div className="space-y-2">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-white tracking-tighter uppercase">
              About Me<span className="text-blue-500">.</span>
            </h2>
          </div>

          {/* Bio Paragraph */}
          <div className="robotic-section">
            <p className="text-gray-400 text-sm md:text-md lg:text-xl font-light leading-relaxed max-w-2xl">
              <span className="text-white font-medium">Senior Software Engineer</span> with 6 years of experience
              building enterprise platforms across IBM and AT&T. Since February 2023, I have applied{" "}
              <span className="text-white font-medium">Generative AI and agentic patterns</span> to production-oriented
              workflows, including LangGraph orchestration, schema-grounded RAG and NL-to-SQL, MCP integrations, and
              human-reviewed tool execution. I bring that work together with deep experience in{" "}
              <span className="text-white font-medium">Java, Python, distributed systems, Kafka, Databricks, and Azure</span>{" "}
              to modernize complex platforms with security, reliability, and measurable outcomes in mind.
            </p>
            <p className="mt-4 text-gray-400 text-sm md:text-md lg:text-xl font-light leading-relaxed max-w-2xl">
              I am also a <span className="text-white font-medium">tech blogger</span>, writing about AI and software on
              Medium. Away from the keyboard, I <span className="text-white font-medium">paint and sketch</span>.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {Aboutdata.map((item) => (
              <div
                key={item.title}
                className="group p-6 bg-white/5 border border-white/10 hover:border-blue-500/40 transition-all duration-300 rounded-xl"
              >
                <div className="text-blue-500 mb-4 opacity-70 group-hover:opacity-100 transition-opacity">{item.icon}</div>
                <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-1">{item.title}</h4>
                <p className="text-gray-500 text-[11px] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Tech Dock */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-mono text-gray-500 tracking-[0.3em] uppercase">Engineering & AI Toolkit</h4>
            <div className="flex flex-wrap gap-5">
              {Tools.map((tool) => (
                <div
                  key={tool.title}
                  className="group relative p-4 bg-black/50 border border-white/5 hover:border-blue-500/50 transition-all rounded-xl flex items-center justify-center cursor-help"
                >
                  <div className="text-gray-500 group-hover:text-blue-400 transition-colors">{tool.icon}</div>
                  <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[9px] font-mono py-1.5 px-3 rounded-md opacity-0 group-hover:opacity-100 transition-all pointer-events-none z-[70] whitespace-nowrap shadow-xl">
                    {tool.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <ArtGallery />

          {/* CTA */}
          <div className="pt-2">
            <a
              href={encodeURI(`${import.meta.env.BASE_URL}/Kona Venkata Sai Lakshmi Resume.pdf`)}
              aria-label="Download resume"
              className="inline-flex items-center space-x-6 px-12 py-4 bg-blue-600 text-white font-bold text-xs uppercase tracking-widest hover:bg-blue-700 transition-all duration-300 rounded-full shadow-lg shadow-blue-900/20"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Download Resume</span>
              <FiDownload size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}