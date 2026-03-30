import { ArrowUpRight, Github } from "lucide-react";

const projects = [
  {
    title: "AI Feedback Analysis",
    desc: "NLP-based emotion classification with Flask REST API deployment for real-time sentiment analysis.",
    tech: ["Python", "NLP", "Flask"],
    featured: true,
  },
  {
    title: "Price Prediction ML",
    desc: "Decision tree model with data preprocessing and feature engineering for mobile price classification.",
    tech: ["Python", "Scikit-learn", "ML"],
    featured: false,
  },
  {
    title: "Leave Management",
    desc: "Role-based system with HR workflows, approval chains, and employee dashboards.",
    tech: ["MERN", "JWT", "MongoDB"],
    featured: false,
  },
  {
    title: "CodePlay™",
    desc: "Real-time game creation platform with Judge API integration for live code execution.",
    tech: ["React", "Node.js", "Socket.IO"],
    featured: true,
  },
  {
    title: "Inventory Dashboard",
    desc: "CRUD operations with live inventory updates and sales analytics visualizations.",
    tech: ["React", "Express", "Chart.js"],
    featured: false,
  },
];

const ProjectsSection = () => (
  <section id="projects" className="section-padding relative">
    <div className="aurora" />

    <div className="max-w-7xl mx-auto relative z-10">
      <div className="reveal mb-14">
        <p className="text-xs font-mono text-primary tracking-[0.2em] uppercase mb-4">// Projects</p>
        <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl">
          Selected <span className="text-gradient">work</span>
        </h2>
      </div>

      <div className="grid gap-4">
        {/* Featured — large */}
        <div className="grid md:grid-cols-2 gap-4">
          {projects.filter(p => p.featured).map((p, i) => (
            <div key={p.title} className={`reveal reveal-delay-${i + 1} glow-card p-8 group`}>
              <div className="flex items-center gap-2 mb-6">
                <span className="text-[10px] font-mono text-primary uppercase tracking-widest px-2 py-1 rounded-md bg-primary/10">Featured</span>
              </div>
              <h3 className="font-bold text-xl md:text-2xl mb-3 group-hover:text-primary transition-colors">{p.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {p.tech.map(t => (
                  <span key={t} className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-secondary text-muted-foreground">{t}</span>
                ))}
              </div>
              <div className="flex gap-3">
                <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5">
                  <Github size={14} /> Code
                </a>
                <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5">
                  <ArrowUpRight size={14} /> Live
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Other projects */}
        <div className="grid sm:grid-cols-3 gap-4">
          {projects.filter(p => !p.featured).map((p, i) => (
            <div key={p.title} className={`reveal reveal-delay-${i + 3} glow-card p-6 group`}>
              <h3 className="font-semibold text-base mb-2 group-hover:text-primary transition-colors">{p.title}</h3>
              <p className="text-muted-foreground text-xs leading-relaxed mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.tech.map(t => (
                  <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary text-muted-foreground">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ProjectsSection;
