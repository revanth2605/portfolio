import { Globe, Cpu } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    desc: "Full-stack MERN apps with responsive design, scalable backends, and polished interfaces.",
  },
  {
    icon: Cpu,
    title: "AI Solutions",
    desc: "NLP systems, prompt engineering, and intelligent assistants powered by modern LLMs.",
  },
];

const ServicesSection = () => (
  <section id="services" className="section-padding">
    <div className="max-w-7xl mx-auto">
      <div className="reveal mb-14">
        <p className="text-xs font-mono text-primary tracking-[0.2em] uppercase mb-4">// Services</p>
        <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl">
          What I <span className="text-gradient">offer</span>
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 max-w-3xl">
        {services.map((s, i) => (
          <div key={s.title} className={`reveal reveal-delay-${i + 1} glow-card p-8 group`}>
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center text-primary mb-6 group-hover:shadow-[0_0_20px_-4px_hsl(var(--primary)/0.3)] transition-shadow">
              <s.icon size={24} />
            </div>
            <h3 className="font-bold text-lg mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
