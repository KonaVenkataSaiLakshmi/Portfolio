import React from "react";
import {
  FiActivity,
  FiBarChart2,
  FiBookOpen,
  FiCode,
  FiCpu,
  FiDownload,
  FiMessageSquare,
  FiSearch,
  FiShare2,
} from "react-icons/fi";
import {
  SiApachekafka,
  SiDatabricks,
  SiDocker,
  SiKubernetes,
  SiLangchain,
  SiLanggraph,
  SiOpentelemetry,
  SiPython,
  SiRedis,
  SiSpring,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { VscAzure } from "react-icons/vsc";
import ArtGallery from "./ArtGallery";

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
    { icon: <FiCpu size={20} />, title: "Agentic AI" },
    { icon: <FiMessageSquare size={20} />, title: "LLMs" },
    { icon: <SiLangchain size={20} />, title: "LangChain" },
    { icon: <SiLanggraph size={20} />, title: "LangGraph" },
    { icon: <FiSearch size={20} />, title: "LangSmith" },
    { icon: <FiActivity size={20} />, title: "Arize Phoenix" },
    { icon: <FiBarChart2 size={20} />, title: "Statistical Modeling" },
    { icon: <FaJava size={20} />, title: "Java" },
    { icon: <SiPython size={20} />, title: "Python" },
    { icon: <SiSpring size={20} />, title: "Spring Boot" },
    { icon: <SiApachekafka size={20} />, title: "Apache Kafka" },
    { icon: <SiDatabricks size={20} />, title: "Databricks" },
    { icon: <VscAzure size={20} />, title: "Microsoft Azure" },
    { icon: <SiKubernetes size={20} />, title: "Kubernetes" },
    { icon: <SiRedis size={20} />, title: "Redis" },
    { icon: <SiDocker size={20} />, title: "Docker" },
    { icon: <SiOpentelemetry size={20} />, title: "OpenTelemetry" },
    { icon: <FiShare2 size={20} />, title: "Distributed Systems" },
  ];

  return (
    <div
      id="about"
      className="relative w-full scroll-mt-24 bg-[#020202] overflow-hidden flex items-center justify-end font-sans px-6 py-16 md:px-12 md:py-24"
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
            <p className="max-w-[65ch] text-base leading-relaxed text-gray-300 lg:text-lg">
              <span className="text-white font-medium">Senior Software Engineer</span> with 6 years of experience
              building enterprise platforms across IBM and AT&T. Since February 2023, I have applied{" "}
              <span className="text-white font-medium">Generative AI and agentic patterns</span> to production-oriented
              workflows, including LangGraph orchestration, schema-grounded RAG and NL-to-SQL, MCP integrations, and
              human-reviewed tool execution. I bring that work together with deep experience in{" "}
              <span className="text-white font-medium">Java, Python, distributed systems, Kafka, Databricks, and Azure</span>{" "}
              to modernize complex platforms with security, reliability, and measurable outcomes in mind.
            </p>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-gray-300 lg:text-lg">
              I am also a <span className="text-white font-medium">tech blogger</span>, writing about AI and software on
              Medium. Away from the keyboard, I <span className="text-white font-medium">paint and sketch</span>.
            </p>
          </div>

          {/* CTA */}
          <div>
            <a
              href={encodeURI(`${import.meta.env.BASE_URL}/Kona Venkata Sai Lakshmi Resume.pdf`)}
              aria-label="Download resume"
              className="inline-flex items-center gap-3 px-8 py-4 bg-blue-600 text-white font-bold text-xs uppercase tracking-widest hover:bg-blue-700 transition-all duration-300 rounded-full shadow-lg shadow-blue-900/20"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Download Resume</span>
              <FiDownload size={16} />
            </a>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {Aboutdata.map((item) => (
              <div
                key={item.title}
                className="group p-6 bg-white/5 border border-white/10 hover:border-blue-500/40 transition-all duration-300 rounded-xl"
              >
                <div className="mb-4 text-blue-400">{item.icon}</div>
                <h4 className="mb-1 text-base font-bold text-white">{item.title}</h4>
                <p className="text-sm leading-relaxed text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Tech Dock */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white">Engineering & AI Toolkit</h4>
            <ul className="flex flex-wrap gap-2.5">
              {Tools.map((tool) => (
                <li
                  key={tool.title}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-gray-200"
                >
                  <span className="text-blue-400" aria-hidden="true">{tool.icon}</span>
                  {tool.title}
                </li>
              ))}
            </ul>
          </div>

          <ArtGallery />
        </div>
      </div>
    </div>
  );
}