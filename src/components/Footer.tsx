const Footer = () => (
  <footer className="border-t border-border/40 py-8 px-6">
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      <span className="font-bold text-sm">
        <span className="text-gradient">KR</span>
        <span className="text-muted-foreground">.</span>
      </span>
      <p className="text-xs text-muted-foreground font-mono">
        © {new Date().getFullYear()} Kothamasu Revanth — Built with React & Tailwind
      </p>
    </div>
  </footer>
);

export default Footer;
