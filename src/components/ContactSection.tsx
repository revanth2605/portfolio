import { useState, useRef } from "react";
import { Mail, Phone, Github, Linkedin, Copy, Check, Send, Loader2 } from "lucide-react";
import emailjs from "@emailjs/browser";

const ContactSection = () => {
  const [copied, setCopied] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const copyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current || sending) return;

    setSending(true);
    try {
      await emailjs.sendForm(
        "service_fvldjrs",
        "template_8qnp3f9",
        formRef.current,
        "L8qSAdCsb2W988dWZ"
      );
      setSent(true);
      formRef.current.reset();
      setTimeout(() => setSent(false), 4000);
    } catch (error) {
      console.error("EmailJS error:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="aurora" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="reveal text-center mb-16">
          <p className="text-xs font-mono text-primary tracking-[0.2em] uppercase mb-4">// Contact</p>
          <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl mb-4">
            Let's build something{" "}
            <span className="text-gradient">great</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Currently open to internships, freelance projects, and interesting collaborations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Contact info */}
          <div className="reveal reveal-delay-1 space-y-4">
            {[
              { icon: Mail, label: "revanthkothamasu@gmail.com", key: "email" },
              { icon: Phone, label: "+91 9876543210", key: "phone" },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => copyText(item.label, item.key)}
                className="w-full glow-card p-4 flex items-center gap-4 text-left group"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <item.icon size={16} />
                </div>
                <span className="flex-1 text-sm text-muted-foreground group-hover:text-foreground transition-colors truncate">
                  {item.label}
                </span>
                {copied === item.key ? (
                  <Check size={14} className="text-emerald-400 shrink-0" />
                ) : (
                  <Copy size={14} className="text-muted-foreground/30 group-hover:text-muted-foreground transition-colors shrink-0" />
                )}
              </button>
            ))}

            <div className="flex gap-3 pt-2">
              {[
                { icon: Github, href: "https://github.com", label: "GitHub" },
                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="glow-card w-12 h-12 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                  aria-label={s.label}
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <form ref={formRef} onSubmit={handleSubmit} className="reveal reveal-delay-2 glow-card p-6 space-y-4">
            <input
              type="text"
              name="from_name"
              placeholder="Name"
              required
              className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border/50 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/40 focus:shadow-[0_0_0_3px_hsl(var(--primary)/0.1)] transition-all"
            />
            <input
              type="email"
              name="from_email"
              placeholder="Email"
              required
              className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border/50 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/40 focus:shadow-[0_0_0_3px_hsl(var(--primary)/0.1)] transition-all"
            />
            <textarea
              rows={4}
              name="message"
              placeholder="Message"
              required
              className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border/50 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/40 focus:shadow-[0_0_0_3px_hsl(var(--primary)/0.1)] transition-all resize-none"
            />
            <button
              type="submit"
              disabled={sending}
              className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:shadow-[0_0_24px_-4px_hsl(var(--primary)/0.5)] active:scale-[0.98] transition-all duration-200 inline-flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {sending ? (
                <><Loader2 size={15} className="animate-spin" /> Sending...</>
              ) : sent ? (
                <><Check size={15} /> Message Sent!</>
              ) : (
                <><Send size={15} /> Send Message</>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;