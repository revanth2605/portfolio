import { useState } from "react";
import { Code2, Layout, Cpu, Wrench } from "lucide-react";

const categories = [
  {
    key: "languages",
    label: "Languages",
    icon: Code2,
    skills: [
      { name: "C", level: 85 },
      { name: "C++", level: 90 },
      { name: "Python", level: 88 },
      { name: "JavaScript", level: 85 },
      { name: "HTML", level: 92 },
      { name: "CSS", level: 88 },
      { name: "SQL", level: 80 },
    ],
  },
  {
    key: "frameworks",
    label: "Frameworks",
    icon: Layout,
    skills: [
      { name: "React.js", level: 88 },
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 82 },
      { name: "Flask", level: 75 },
      { name: "REST APIs", level: 90 },
      { name: "Socket.IO", level: 70 },
    ],
  },
  {
    key: "core",
    label: "Core CS",
    icon: Cpu,
    skills: [
      { name: "DSA", level: 92 },
      { name: "OOP", level: 90 },
      { name: "OS", level: 78 },
      { name: "Computer Networks", level: 76 },
      { name: "Machine Learning", level: 72 },
    ],
  },
  {
    key: "tools",
    label: "Tools & More",
    icon: Wrench,
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 90 },
      { name: "MongoDB", level: 82 },
      { name: "MySQL", level: 80 },
      { name: "JWT Auth", level: 78 },
      { name: "Multithreading", level: 72 },
      { name: "API Integration", level: 85 },
      { name: "Tkinter", level: 68 },
    ],
  },
];

const SkillsSection = () => {
  const [active, setActive] = useState("languages");
  const current = categories.find((c) => c.key === active)!;

  return (
    <section id="skills" className="section-padding overflow-hidden relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="reveal mb-12">
          <p className="text-xs font-mono text-primary tracking-[0.2em] uppercase mb-4">
            // Skills
          </p>
          <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl">
            My <span className="text-gradient">tech stack</span>
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="reveal reveal-delay-1 flex flex-wrap gap-3 mb-10">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = active === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActive(cat.key)}
                className={`group relative flex items-center gap-2.5 px-5 py-3 rounded-xl font-medium text-sm transition-all duration-300 active:scale-[0.97] ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground border border-border/50 hover:border-border"
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.label}
                <span
                  className={`ml-1 text-xs px-1.5 py-0.5 rounded-md ${
                    isActive
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {cat.skills.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div
          key={active}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in-up"
        >
          {current.skills.map((skill, i) => (
            <div
              key={skill.name}
              className="glow-card group p-5 flex flex-col gap-3"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span className="font-medium text-foreground text-sm">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
