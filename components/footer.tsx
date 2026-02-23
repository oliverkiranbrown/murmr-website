export default function Footer() {
  return (
    <footer className="bg-background text-foreground border-t border-border p-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center md:flex-row md:justify-between md:items-center gap-6">
        {/* Logo / Site Name */}
        <div className="text-xl font-bold">Murmr</div>

        {/* Links */}
        <div className="flex flex-row md:flex-row gap-6 md:space-x-6 space-y-2 md:space-y-0 text-sm">
          <a href="/about" className="hover:text-primary transition-colors">About</a>
          <a href="/privacy" className="hover:text-primary transition-colors">Privacy</a>
          <a href="/terms" className="hover:text-primary transition-colors">Terms</a>
        </div>

        {/* Copyright */}
        <div className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Murmr. All rights reserved.
        </div>
      </div>
    </footer>
  );
}