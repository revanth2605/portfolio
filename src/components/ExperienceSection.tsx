import { Briefcase, GraduationCap, Award, ExternalLink } from "lucide-react";

const timeline = [
  {
    type: "experience",
    icon: Briefcase,
    title: "GenAI & Prompt Engineering Intern",
    org: "Edubot Software & Services",
    period: "Jun – Jul 2025",
    details: [
      "Built multi-domain AI assistant using Microsoft Phi-1.5",
      "Designed ethical prompts & implemented auth + monitoring",
    ],
    link: "",
  },
  {
    type: "education",
    icon: GraduationCap,
    title: "B.Tech Computer Science",
    org: "SRM University, Amaravathi",
    period: "2023 – 2027",
    details: ["CGPA: 7.93/10"],
    link: "",
  },
  {
    type: "cert",
    icon: Award,
    title: "Oracle Java SE 17 Developer",
    org: "Oracle Certified Professional",
    period: "2025",
    details: [
      "Industry-recognized certification validating expertise in Java SE 17, covering OOP, streams, concurrency, modules, and advanced language features.",
    ],
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=EE82EFF57DA1D072F82836924653A49E97EC03F06C537E940F3AA0129EE1FD92",
  },
  {
    type: "cert",
    icon: Award,
    title: "AI Essentials",
    org: "Google",
    period: "2025",
    details: [
      "Comprehensive specialization covering core AI concepts, responsible AI practices, and real-world applications of machine learning and neural networks.",
    ],
    link: "https://www.coursera.org/account/accomplishments/specialization/XTTBX7ON8USW",
  },
  {
    type: "cert",
    icon: Award,
    title: "Prompting Essentials",
    org: "Google",
    period: "2025",
    details: [
      "Specialization focused on crafting effective prompts for large language models, covering prompt design patterns, chain-of-thought reasoning, and iterative refinement techniques.",
    ],
    link: "https://www.coursera.org/account/accomplishments/specialization/83X4YS58Q5D2",
  },
  {
    type: "cert",
    icon: Award,
    title: "Generative AI with LLMs",
    org: "AWS",
    period: "2025",
    details: [
      "Deep dive into generative AI lifecycle — from transformer architecture and fine-tuning techniques (PEFT, LoRA) to RLHF alignment and real-world LLM deployment strategies.",
    ],
    link: "https://www.coursera.org/account/accomplishments/verify/QNPV0F6W19N3",
  },
];

const ExperienceSection = () => (
  <section id="experience" className="section-padding">
    <div className="max-w-7xl mx-auto">
      <div className="reveal mb-14">
        <p className="text-xs font-mono text-primary tracking-[0.2em] uppercase mb-4">// Journey</p>
        <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl">
          Experience & <span className="text-gradient">credentials</span>
        </h2>
      </div>

      <div className="max-w-3xl relative">
        <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-border to-transparent" />

        <div className="space-y-1">
          {timeline.map((item, i) => (
            <div key={item.title} className={`reveal reveal-delay-${Math.min(i + 1, 5)} relative pl-14 py-5`}>
              <div className="absolute left-[14px] top-7 w-3 h-3 rounded-full bg-background border-2 border-primary shadow-[0_0_8px_hsl(var(--primary)/0.4)]" />

              <div className="glow-card p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                  <div className="flex items-center gap-2">
                    <item.icon size={14} className="text-primary" />
                    <h3 className="font-semibold text-base">{item.title}</h3>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">{item.period}</span>
                </div>
                <p className="text-sm text-primary/80 font-medium mb-2">{item.org}</p>
                {item.details.length > 0 && (
                  <ul className="space-y-1 mb-3">
                    {item.details.map((d) => (
                      <li key={d} className="text-xs text-muted-foreground flex gap-2">
                        <span className="text-primary/60 mt-0.5">▸</span> {d}
                      </li>
                    ))}
                  </ul>
                )}
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
                  >
                    View Credential <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ExperienceSection;
