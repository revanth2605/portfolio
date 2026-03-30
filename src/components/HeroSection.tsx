import { ArrowDown, Download, ArrowUpRight } from "lucide-react";
import profileImg from "@/assets/profile.png";

const HeroSection = () => {
  const handleDownload = async (filePath: string, fileName: string) => {
    const response = await fetch(filePath, { cache: "no-store" });
    if (!response.ok) return;

    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(blobUrl);
  };

  return (
    <section className="min-h-screen flex items-center relative overflow-hidden px-6 md:px-12 lg:px-20">
      {/* Aurora */}
      <div className="aurora" />

      {/* Grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{
        backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
        backgroundSize: "80px 80px",
      }} />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col justify-center min-h-[calc(100vh-4rem)] py-24">
        <div className="grid md:grid-cols-[1fr_auto] gap-8 lg:gap-12 items-center">
          <div>
            {/* Status badge */}
            <div className="animate-fade-in-up inline-flex items-center gap-3 px-4 py-2 rounded-full border border-border/60 bg-secondary/50 backdrop-blur-sm mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inset-0 rounded-full bg-primary opacity-75" />
                <span className="relative rounded-full h-2.5 w-2.5 bg-primary" />
              </span>
              <span className="text-xs font-mono text-muted-foreground tracking-wide uppercase">Available for opportunities</span>
            </div>

            {/* Main heading */}
            <h1 className="font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] tracking-tight mb-5 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
              <span className="block text-foreground">I build</span>
              <span className="block text-gradient">digital</span>
              <span className="block text-foreground">experiences<span className="text-gradient">.</span></span>
            </h1>

            <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-xl leading-relaxed mb-8 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
              <span className="text-foreground font-medium">Kothamasu Revanth</span> — CS student, full-stack developer &amp; AI enthusiast crafting scalable apps with C++, MERN &amp; machine learning.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
              <a
                href="#projects"
                className="group px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm inline-flex items-center gap-2 hover:shadow-[0_0_30px_-4px_hsl(var(--primary)/0.5)] active:scale-[0.97] transition-all duration-200"
              >
                View Projects
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <button
                type="button"
                onClick={() => handleDownload("/resume.pdf", "Kothamasu-Revanth-Resume.pdf")}
                className="px-6 py-3 rounded-xl border border-border/60 bg-secondary/30 text-foreground font-semibold text-sm inline-flex items-center gap-2 hover:bg-secondary/60 hover:border-border active:scale-[0.97] transition-all duration-200"
              >
                <Download size={16} /> Resume
              </button>
              <button
                type="button"
                onClick={() => handleDownload("/cv.pdf", "Kothamasu-Revanth-CV.pdf")}
                className="px-6 py-3 rounded-xl border border-border/60 bg-secondary/30 text-foreground font-semibold text-sm inline-flex items-center gap-2 hover:bg-secondary/60 hover:border-border active:scale-[0.97] transition-all duration-200"
              >
                <Download size={16} /> CV
              </button>
            </div>
          </div>

          {/* Profile image */}
          <div className="animate-fade-in-up hidden md:flex items-center justify-center" style={{ animationDelay: "250ms" }}>
            <div className="relative">
              <div className="w-48 h-48 lg:w-64 lg:h-64 xl:w-72 xl:h-72 rounded-2xl overflow-hidden border-2 border-border/40 shadow-[0_0_60px_-12px_hsl(var(--primary)/0.3)]">
                <img
                  src={profileImg}
                  alt="Kothamasu Revanth"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary/20 via-transparent to-primary/10 -z-10 blur-sm" />
            </div>
          </div>
        </div>

        {/* Bento stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-10 lg:mt-14 animate-fade-in-up" style={{ animationDelay: "450ms" }}>
          {[
            { value: "5+", label: "Projects Shipped", mono: false },
            { value: "15+", label: "Technologies", mono: false },
            { value: "4", label: "Certifications", mono: false },
            { value: "7.93", label: "CGPA / 10", mono: true },
          ].map((s) => (
            <div key={s.label} className="glow-card p-4 lg:p-5 rounded-xl">
              <p className={`font-bold text-xl md:text-2xl lg:text-3xl mb-1 ${s.mono ? "font-mono" : ""} text-foreground`}>
                {s.value}
              </p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll */}
      <a href="#about" className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors z-10">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em]">Scroll</span>
        <ArrowDown size={14} className="animate-bounce" />
      </a>
    </section>
  );
};

export default HeroSection;