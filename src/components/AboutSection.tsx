import { Zap, Code2, Brain, Rocket } from "lucide-react";

const AboutSection = () => (
  <section id="about" className="section-padding relative">
    <div className="max-w-7xl mx-auto">
      <div className="reveal mb-16">
        <p className="text-xs font-mono text-primary tracking-[0.2em] uppercase mb-4">// About</p>
        <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl max-w-2xl leading-tight">
          Turning complex problems into{" "}
          <span className="text-gradient">elegant solutions</span>
        </h2>
      </div>

      {/* Bento grid */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Big card */}
        <div className="reveal reveal-delay-1 md:col-span-2 glow-card p-8 md:p-10">
          <p className="text-muted-foreground leading-relaxed text-lg mb-6">
            I'm a Computer Science student with deep interests in systems design, AI, and web engineering.
            My competitive programming journey on Codeforces shaped my problem-solving instincts, while
            building full-stack MERN apps taught me to think in architectures.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            I believe in writing code that's not just functional, but thoughtfully constructed — systems
            that scale, interfaces that delight, and solutions that last.
          </p>
        </div>

        {/* Side cards */}
        <div className="reveal reveal-delay-2 space-y-4">
          {[
            { icon: Zap, label: "Fast Learner", desc: "Picking up new stacks rapidly" },
            { icon: Brain, label: "AI & ML", desc: "NLP, prompt engineering, LLMs" },
            { icon: Code2, label: "Full Stack", desc: "Frontend to database design" },
            { icon: Rocket, label: "Open Source", desc: "Building in public" },
          ].map((item) => (
            <div key={item.label} className="glow-card p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <item.icon size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
