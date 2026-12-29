import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FiExternalLink, FiGithub, FiX } from "react-icons/fi";
import { motion as Motion, AnimatePresence } from "framer-motion";

const projectData = [
  {
    image: `${import.meta.env.BASE_URL}starr-claims-copilot.webp`,
    title: "Starr Health Claims Copilot",
    featured: true,
    demoUrl: "https://starr-claims-copilot-gray.vercel.app/",
    codeUrl: "https://github.com/KonaVenkataSaiLakshmi/starr-claims-copilot",
    description:
      "Built solo for the final round of the Healthcare FDE hackathon. It reads scanned health claims, works out what the policy pays, and helps officers decide. A rules engine calculates every amount and names the clause, with a language model as the second reader. It matched all 20 labelled sample claims to the rupee.",
    tags: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Azure Document Intelligence",
      "Groq",
      "PostgreSQL",
      "SOAP",
      "Docker",
      "Vercel",
    ],
  },
  {
    image: `${import.meta.env.BASE_URL}/agentic-ai-platform.svg`,
    title: "Enterprise Schema-Grounded Agentic AI Platform",
    featured: true,
    description:
      "Designed a LangGraph multi-agent platform with supervisor routing, Neo4j schema grounding for NL-to-SQL, MCP integrations, RBAC, human approvals, and agent tracing.",
    tags: [
      "LangGraph",
      "Multi-Agent Orchestration",
      "Neo4j Schema Graph",
      "NL-to-SQL",
      "MCP",
      "RBAC",
      "Human-in-the-Loop",
      "Arize Phoenix",
      "OpenTelemetry",
      "LiteLLM",
    ],
  },
  {
    image: `${import.meta.env.BASE_URL}/multi-agent-workflow.svg`,
    title: "Registry-Driven Multi-Agent Workflow Framework",
    description:
      "Built a framework that composes registered agent capabilities, fans out parallel specialist work, and coordinates approvals, clarification, bounded memory, retries, and tracing.",
    tags: [
      "LangGraph",
      "StateGraph",
      "Parallel Agent Execution",
      "Human Approval",
      "Workflow Guardrails",
      "PII Redaction",
      "OpenInference",
      "LangSmith",
    ],
  },
  {
    image: `${import.meta.env.BASE_URL}/Reddis+kafka.gif`,
    title: "ContactHub GCDB - Low-Latency Async Backend Services",
    description:
      "Developed Spring Boot services for asynchronous Oracle lookups. Redis caching and request coalescing improved a specific contact-retrieval workflow from 24 hours to under 100 milliseconds.",
    tags: [
      "Java",
      "Spring Boot",
      "Oracle",
      "Redis / Redisson",
      "Asynchronous Processing",
      "Request Coalescing",
      "Kubernetes",
      "Callbacks",
    ],
  },
  {
    image: `${import.meta.env.BASE_URL}/EDF.gif`,
    title: "Contacts Bronze - Databricks DLT Ingestion Framework",
    description:
      "Designed registry-driven Auto Loader and DLT ingestion across 60+ tables and 8 schemas using 12 serverless pipelines, with data-quality checks, schema evolution, and exception routing.",
    tags: [
      "Databricks",
      "PySpark",
      "Delta Lake",
      "Delta Live Tables",
      "Auto Loader",
      "CDC",
      "SCD Type 1 / 2",
      "Medallion Architecture",
      "Unity Catalog",
    ],
  },
  {
    image: `${import.meta.env.BASE_URL}/Event-Driven.gif`,
    title: "Enterprise Messaging Modernization - DMAAP to Kafka",
    description:
      "Led a 6-member engineering initiative and modernized 20 DMAAP NRT modules to Kafka / Confluent Cloud, adding dead-letter queues, replay, monitoring, CI/CD, and AKS deployment patterns.",
    tags: [
      "Apache Kafka",
      "Confluent Cloud",
      "Dead-Letter Queues",
      "Replay",
      "Docker",
      "Managed Identity",
      "AKS",
      "CI/CD",
    ],
  },
  {
    image: `${import.meta.env.BASE_URL}/DSM.gif`,
    title: "CORBA-to-REST - Enterprise Transaction Modernization",
    description:
      "Led modernization of 30 DSM transaction types from CORBA to REST, integrating enterprise messaging, databases, and downstream systems; developed 15+ workflow services.",
    tags: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "CORBA",
      "RabbitMQ / IBM MQ",
      "Oracle",
      "Sybase",
      "ActiveVOS",
      "BPEL",
    ],
  },
  {
    image: `${import.meta.env.BASE_URL}/security.gif`,
    title: "Enterprise Identity & Application Security Modernization",
    description:
      "Contributed to Microsoft Entra ID migration across 15 applications and Spring Boot modernization of 10 Struts applications; remediated 30+ high-priority security findings in 30 days.",
    tags: [
      "Microsoft Entra ID",
      "OAuth2 / OIDC",
      "JWT / JWKS",
      "Spring Boot",
      "Secure Coding",
      "SQL Injection",
      "XSS",
      "CSRF",
    ],
  },
];

const ProjectLinks = ({ project }) =>
  project.demoUrl && (
    <div className="mt-6 flex flex-wrap gap-3">
      <a
        href={project.demoUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-500"
      >
        Live demo
        <FiExternalLink aria-hidden="true" />
      </a>
      <a
        href={project.codeUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-white hover:bg-white/10"
      >
        <FiGithub aria-hidden="true" />
        Source code
      </a>
    </div>
  );

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="scroll-mt-24 bg-[#020202] px-6 py-16 md:py-24 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto text-center mb-10 md:mb-12">
        <p
          className="mb-3 text-sm font-semibold text-blue-400"
        >
          Selected Projects
        </p>
        <h2
          className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter"
        >
          AI, Platforms & Modernization<span className="text-blue-500">.</span>
        </h2>
        <p className="max-w-3xl mx-auto text-balance text-gray-400 text-base leading-relaxed">
          A selection of enterprise AI, data, backend, and modernization work, with each project focused on its architecture and measurable impact.
        </p>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projectData.map((project) => (
          <Motion.article
            key={project.title}
            whileHover={{ y: -4 }}
            className={`group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 transition-colors hover:border-blue-500/50 ${
              // Two featured projects span the grid, which leaves two full rows of three below them.
              project.featured ? "md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-[1.45fr_1fr] lg:items-center" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(project)}
              aria-label={`View project image for ${project.title}`}
              className="relative overflow-hidden aspect-video rounded-[1.5rem] m-2 bg-black w-[calc(100%-1rem)] block cursor-zoom-in"
            >
              <img
                src={project.image}
                alt=""
                className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="bg-black/70 text-sm font-medium text-white px-4 py-2 rounded-full border border-white/20">
                  View project
                </span>
              </div>
            </button>

            <div className={project.featured ? "p-7 lg:p-10" : "p-7"}>
              <h3 className={`mb-3 text-balance font-bold tracking-tight text-white ${
                  project.featured ? "text-2xl lg:text-3xl" : "text-xl"
                }`}
              >
                {project.title}
              </h3>
              <p className="mb-5 text-[15px] leading-relaxed text-gray-300">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-blue-400/10 px-3 py-1 text-xs text-blue-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <ProjectLinks project={project} />
            </div>
          </Motion.article>
        ))}
      </div>

      {createPortal(
        <AnimatePresence>
          {selectedProject && (
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-10 overflow-y-auto"
            >
              <Motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(event) => event.stopPropagation()}
                className="relative max-w-5xl w-full my-auto max-h-[90vh] overflow-y-auto bg-[#0a0a0a] border border-white/10 rounded-[1.5rem]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 z-10 p-3 bg-black/60 hover:bg-blue-600 text-white rounded-full border border-white/20 transition-colors"
                >
                  <FiX size={20} />
                </button>

                <div className="bg-black flex items-center justify-center max-h-[60vh] overflow-hidden">
                  <img
                    src={selectedProject.image}
                    alt=""
                    className="w-full h-full object-contain max-h-[60vh]"
                  />
                </div>

                <div className="p-6 md:p-8 border-t border-white/10">
                  <h3 className="text-xl md:text-2xl mb-3 font-bold tracking-tight text-white">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed mb-5">{selectedProject.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-blue-400/10 px-3 py-1 text-xs text-blue-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ProjectLinks project={selectedProject} />
                </div>
              </Motion.div>
            </Motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
};

export default Projects;
