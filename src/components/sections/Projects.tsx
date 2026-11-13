import { useState, useEffect, createElement, useRef } from "react";
import { createPortal } from "react-dom";
import { renderToStaticMarkup } from "react-dom/server";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Github,
  ExternalLink,
  PlayCircle,
  Target,
  Cpu,
  Settings,
  Wifi,
  RefreshCw,
  Monitor,
  Terminal,
  Zap,
  Star,
  Calendar,
  Video,
  MessageSquare,
  Users,
  Award,
  LayoutGrid,
  Globe,
  Bell,
  Map,
  User,
  Compass,
  Smartphone,
  Code,
  Shield,
  X,
  ArrowRight
} from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

// Map of icon names to their components
const iconComponents = {
  "play-circle": PlayCircle,
  target: Target,
  cpu: Cpu,
  settings: Settings,
  wifi: Wifi,
  "refresh-cw": RefreshCw,
  monitor: Monitor,
  terminal: Terminal,
  zap: Zap,
  star: Star,
  calendar: Calendar,
  video: Video,
  "message-square": MessageSquare,
  users: Users,
  award: Award,
  "layout-grid": LayoutGrid,
  globe: Globe,
  bell: Bell,
  map: Map,
  user: User,
  compass: Compass,
  smartphone: Smartphone,
  code: Code,
  shield: Shield,
  github: Github,
  "external-link": ExternalLink,
} as const;

// Project modal styles - updated strictly per .agent/rules/design.md
const getProjectModalStyles = () => `
  .project-modal {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #A1A1A1;
    line-height: 1.6;
    max-width: 806px;
    margin: 0 auto;
    padding: 1.25rem;
  }

  .project-header {
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 1px dotted #272727;
  }

  .project-title {
    font-family: 'Instrument Serif', Georgia, serif;
    font-size: 2rem;
    font-weight: 400;
    color: #FFFFFF;
    margin: 0 0 0.5rem 0;
    letter-spacing: -0.5px;
  }

  .project-tagline, .project-subtitle {
    font-family: 'Geist Mono', monospace;
    font-size: 0.85rem;
    color: #FB6B23;
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .project-description {
    font-size: 0.95rem;
    color: #A1A1A1;
    margin-bottom: 1.5rem;
    line-height: 1.65;
  }

  .project-section {
    margin-bottom: 1.8rem;
  }

  .project-section h4 {
    font-family: 'Instrument Serif', Georgia, serif;
    font-size: 1.35rem;
    color: #FFFFFF;
    margin: 0 0 0.75rem 0;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .project-section h4 .icon {
    width: 1rem;
    height: 1rem;
    color: #FB6B23;
  }

  .project-section p {
    color: #A1A1A1;
    font-size: 0.9rem;
  }

  .tech-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin: 0.5rem 0;
  }

  .tech-tags span {
    background-color: rgba(255, 255, 255, 0.02);
    border: 1px dotted #272727;
    color: #A1A1A1;
    padding: 0.2rem 0.5rem;
    border-radius: 0px;
    font-family: 'Geist Mono', monospace;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 1rem;
  }

  .feature-item {
    display: flex;
    gap: 0.75rem;
    align-items: flex-start;
    padding: 0.75rem;
    background-color: rgba(23, 23, 23, 0.42);
    border: 1px dotted #272727;
  }

  .feature-item .icon {
    width: 1rem;
    height: 1rem;
    color: #FB6B23;
    margin-top: 0.2rem;
    flex-shrink: 0;
  }

  .feature-item h5 {
    font-family: 'Inter', sans-serif;
    font-weight: 600;
    font-size: 0.875rem;
    margin: 0 0 0.25rem 0;
    color: #FFFFFF;
  }

  .feature-item p {
    margin: 0;
    font-size: 0.8rem;
    line-height: 1.5;
    color: #A1A1A1;
  }
`;

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  demo?: string;
  featured: boolean;
  details?: string;
}

const projectsData: Project[] = [
  {
    id: "fairhire-ai",
    title: "FairHire AI",
    description: "An AI/ML-driven candidate evaluation platform designed to remove bias, parse resumes, generate live interview questions via Ollama, and assist HR with an analytics dashboard.",
    image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800",
    tech: ["Python", "Flask", "Scikit-Learn", "Ollama (Llama3)", "HTML/CSS/JS"],
    github: "https://github.com/Akshaypatil021/Ai_Recruitment_Agent",
    featured: true,
    details: `
      <div class="project-modal">
        <div class="project-header">
          <h3 class="project-title">FairHire AI – Bias-Free AI Recruitment</h3>
          <div class="project-subtitle">Ethical AI Hiring Solutions</div>
        </div>
        
        <p class="project-description">FairHire AI is a comprehensive talent evaluation system engineered to remove human bias from the hiring pipeline. By masking personal identifiers before screening, it uses Machine Learning to classify resumes, extract skills mapped to domain requirements, and generate dynamic interview questions in real-time using Ollama (Llama3).</p>
        
        <div class="project-section">
          <h4><i data-lucide="target" class="icon"></i> The Problem Solved</h4>
          <p>Traditional hiring suffers from human bias, heavy manual screening loads, and a lack of personalized feedback for candidates. FairHire creates a merit-first approach through AI + Ethics.</p>
        </div>

        <div class="project-section">
          <h4><i data-lucide="star" class="icon"></i> Key Features</h4>
          <div class="features-grid">
            <div class="feature-item">
              <i data-lucide="shield" class="icon"></i>
              <div>
                <h5>Bias Removal</h5>
                <p>Anonymizes PII (Name, Email, Contact) before ML screening.</p>
              </div>
            </div>
            <div class="feature-item">
              <i data-lucide="cpu" class="icon"></i>
              <div>
                <h5>Resume Classification</h5>
                <p>ML-powered selection/rejection via Logistic Regression.</p>
              </div>
            </div>
            <div class="feature-item">
              <i data-lucide="message-square" class="icon"></i>
              <div>
                <h5>Live AI Interview</h5>
                <p>Dynamic context-aware questions utilizing Ollama Llama3.</p>
              </div>
            </div>
            <div class="feature-item">
              <i data-lucide="users" class="icon"></i>
              <div>
                <h5>HR Dashboard</h5>
                <p>Analytics, domain metrics, and bar graphs for recruiters.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="project-section">
          <h4><i data-lucide="settings" class="icon"></i> Tech Stack & ML Model</h4>
          <div class="tech-tags">
            <span>Python (Flask)</span>
            <span>Scikit-Learn</span>
            <span>Sentence Transformers</span>
            <span>Ollama AI (Llama3)</span>
            <span>PyPDF2 / python-docx</span>
            <span>Matplotlib</span>
          </div>
        </div>
      </div>
    `
  },
  {
    id: "syllabushub",
    title: "SyllabusHub",
    description: "A centralized academic content platform offering syllabus, notes, previous-year papers, timetables, and college notices built with PHP MVC and MySQL.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800",
    tech: ["PHP (MVC)", "MySQL", "HTML/CSS/JS"],
    github: "https://github.com/Akshaypatil021/Syllabus_Hub-Project",
    featured: true,
    details: `
      <div class="project-modal">
        <div class="project-header">
          <h3 class="project-title">SyllabusHub: Study Material Management Platform</h3>
          <div class="project-subtitle">Academic Content Platform</div>
        </div>
        
        <p class="project-description">SyllabusHub is a comprehensive and centralized academic ecosystem designed to streamline access to educational resources. It systematically categorizes syllabus materials, study notes, previous-year question papers, timetables, and official college notices in one secure and fast platform.</p>
        
        <div class="project-section">
          <h4><i data-lucide="users" class="icon"></i> Key Highlights</h4>
          <div class="features-grid">
            <div class="feature-item">
              <i data-lucide="layout-grid" class="icon"></i>
              <div>
                <h5>Centralized Architecture</h5>
                <p>Architected a platform serving comprehensive academic content in a highly organized structure.</p>
              </div>
            </div>
            <div class="feature-item">
              <i data-lucide="database" class="icon"></i>
              <div>
                <h5>Hierarchical Workflows</h5>
                <p>Structured complex backend workflows managing course–semester–subject–material hierarchies.</p>
              </div>
            </div>
            <div class="feature-item">
              <i data-lucide="shield" class="icon"></i>
              <div>
                <h5>Role-Based Security</h5>
                <p>Configured secure authentication ensuring strict admin/student permission boundaries.</p>
              </div>
            </div>
            <div class="feature-item">
              <i data-lucide="settings" class="icon"></i>
              <div>
                <h5>Admin Management</h5>
                <p>Built robust admin modules to add, modify, and remove document assets with robust error handling.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="project-section">
          <h4><i data-lucide="code" class="icon"></i> Technology Stack</h4>
          <div class="tech-tags">
            <span>PHP</span>
            <span>MVC Architecture</span>
            <span>MySQL</span>
            <span>HTML/CSS</span>
            <span>JavaScript</span>
          </div>
        </div>
      </div>
    `
  },
  {
    id: "civiclens",
    title: "CivicLens (CitiZen AI)",
    description: "An AI-powered smart public complaint & urgency detection system with text NLP classification, PyTorch vision override, active learning loop, and GIS heatmap visualization.",
    image: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?auto=format&fit=crop&q=80&w=800",
    tech: ["Python", "Flask", "PyTorch", "Scikit-Learn", "SQLite", "Leaflet.js"],
    github: "https://github.com/Akshaypatil021/CivicLens.git",
    featured: true,
    details: `
      <div class="project-modal">
        <div class="project-header">
          <h3 class="project-title">CivicLens (CitiZen AI)</h3>
          <div class="project-subtitle">AI-Powered Smart Public Complaint & Urgency Detection System</div>
        </div>
        
        <p class="project-description">CivicLens is a smart city platform that automates civic issue triaging by classifying user complaints, prioritizing safety-critical tasks, deduplicating visual reports, and routing them to municipal department workflows using text NLP and PyTorch vision models.</p>
        
        <div class="project-section">
          <h4><i data-lucide="target" class="icon"></i> The Problem Solved</h4>
          <p>Traditional civic reporting relies on tedious forms, leading to backlog clutter. Critical emergencies (like exposed wires or gas leaks) are handled chronologically alongside minor requests. Duplicate reports for the same issue waste city resources, while vague location descriptions stall dispatch times.</p>
        </div>

        <div class="project-section">
          <h4><i data-lucide="star" class="icon"></i> Key Features</h4>
          <div class="features-grid">
            <div class="feature-item">
              <i data-lucide="zap" class="icon"></i>
              <div>
                <h5>Dual AI Classifier</h5>
                <p>Combines a Scikit-Learn TF-IDF text engine and PyTorch MobileNetV3 image classifier for multimodal category & urgency triaging.</p>
              </div>
            </div>
            <div class="feature-item">
              <i data-lucide="refresh-cw" class="icon"></i>
              <div>
                <h5>Self-Improving Loop</h5>
                <p>Locks corrections from agents and auto-retrains the model in the background after 15 corrections to continuously boost accuracy.</p>
              </div>
            </div>
            <div class="feature-item">
              <i data-lucide="map" class="icon"></i>
              <div>
                <h5>GPS & Duplicate Shield</h5>
                <p>Reads image EXIF coordinates, falls back to Nominatim API geocoding, and matches MD5 hashes to block duplicate report clutter.</p>
              </div>
            </div>
            <div class="feature-item">
              <i data-lucide="users" class="icon"></i>
              <div>
                <h5>Role-Based Portals</h5>
                <p>Empowers Citizens (reports/tickets/feedback), Workers (proof of work upload), Supervisors, and Admins via dedicated views.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="project-section">
          <h4><i data-lucide="settings" class="icon"></i> Technology Stack</h4>
          <div class="tech-tags">
            <span>Python (Flask)</span>
            <span>PyTorch (MobileNetV3)</span>
            <span>Scikit-Learn</span>
            <span>SQLite (WAL mode)</span>
            <span>Leaflet.js</span>
            <span>HTML5 / CSS3 / Jinja2</span>
          </div>
        </div>
      </div>
    `
  }
];

const Projects = () => {
  const styleRef = useRef<HTMLStyleElement | null>(null);
  const iconElementsRef = useRef<Element[]>([]);
  const [openModal, setOpenModal] = useState<string | null>(null);

  useEffect(() => {
    const styleElement = document.createElement("style");
    styleElement.textContent = getProjectModalStyles();
    document.head.appendChild(styleElement);
    styleRef.current = styleElement;

    const timer = setTimeout(() => {
      iconElementsRef.current = Array.from(
        document.querySelectorAll("[data-lucide]"),
      );

      iconElementsRef.current.forEach((element) => {
        const iconName = element.getAttribute("data-lucide");
        if (iconName && iconName in iconComponents) {
          const Icon = iconComponents[iconName as keyof typeof iconComponents];
          if (Icon) {
            const wrapper = document.createElement("div");
            const iconElement = createElement(Icon);
            const iconMarkup = renderToStaticMarkup(iconElement);
            wrapper.innerHTML = iconMarkup;

            const originalElement = element;
            const parent = originalElement.parentNode;

            if (parent) {
              parent.replaceChild(wrapper.firstChild as Node, originalElement);
            }
          }
        }
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      if (styleRef.current) {
        document.head.removeChild(styleRef.current);
      }
    };
  }, [openModal]);

  useEffect(() => {
    if (openModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [openModal]);

  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section id="projects" className="py-8 sm:py-9 border-b border-dotted border-hairline w-full">
      <SectionTitle subtitle="Selected engineering projects and production systems">
        Featured Projects
      </SectionTitle>

      {/* Projects Responsive Grid: 2 cols on tablet/desktop */}
      <motion.div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1
            }
          }
        }}
      >
        {projectsData.map((project) => (
          <motion.div
            key={project.id}
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
            }}
            className="surface-card p-5 group transition-colors hover:border-[#737373] flex flex-col justify-between cursor-pointer"
            onClick={() => setOpenModal(project.id)}
          >
            <div>
              {/* Top Row: Title & GitHub Link */}
              <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-dotted border-hairline mb-3">
                <h3 className="font-sans text-[16px] sm:text-[17px] font-bold text-white group-hover:text-orangeHover transition-colors leading-snug">
                  {project.title}
                </h3>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1 text-muted hover:text-white transition-colors shrink-0"
                    title="View GitHub Repository"
                  >
                    <Github size={15} />
                  </a>
                )}
              </div>

              {/* Description */}
              <p className="font-sans text-[13px] text-body leading-[1.6] mb-4 line-clamp-3">
                {project.description}
              </p>
            </div>

            {/* Bottom: Tech Badges in Geist Mono & Action Links */}
            <div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[9px] tracking-code-loose uppercase text-body bg-white/[0.02] border border-dotted border-hairline px-2 py-0.5 rounded-none"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Links */}
              <div className="flex items-center gap-2 pt-3 border-t border-dotted border-hairline" onClick={(e) => e.stopPropagation()}>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono tracking-code-loose uppercase text-body border border-dotted border-hairline hover:text-white transition-colors bg-white/[0.02]"
                  >
                    <Github size={12} />
                    <span>CODE</span>
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono tracking-code-loose uppercase text-canvas bg-white font-semibold hover:bg-neutral-1 transition-colors"
                  >
                    <ExternalLink size={12} />
                    <span>DEMO</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setOpenModal(project.id)}
                  className="ml-auto inline-flex items-center gap-1 text-[11px] font-mono tracking-code-loose uppercase text-muted hover:text-orangeHover transition-colors"
                >
                  <span>DETAILS</span>
                  <ArrowRight size={11} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Modal for detailed project breakdown - styled per design.md */}
      {openModal && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          onClick={() => setOpenModal(null)}
        >
          <div
            className="bg-canvas border border-dotted border-hairline text-white shadow-2xl max-w-2xl w-full p-6 sm:p-8 relative overflow-y-auto max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-muted hover:text-white p-1.5 border border-dotted border-hairline hover:border-[#737373] transition-colors"
              onClick={() => setOpenModal(null)}
              aria-label="Close Modal"
            >
              <X size={16} />
            </button>

            {(() => {
              const project = projectsData.find((p) => p.id === openModal);
              if (!project) return null;
              return (
                <div>
                  {project.details ? (
                    <div
                      className="prose prose-invert max-w-none text-body"
                      dangerouslySetInnerHTML={{ __html: project.details }}
                    />
                  ) : (
                    <div>
                      <h2 className="font-display text-2xl font-normal mb-2 text-white">
                        {project.title}
                      </h2>
                      <p className="font-sans text-sm text-body mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tech.map((tech) => (
                          <span key={tech} className="font-mono text-[10px] text-body uppercase border border-dotted border-hairline px-2 py-0.5">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>,
        document.body
      )}
    </section>
  );
};

export default Projects;
