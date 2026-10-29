import { ContactIcons } from "@/components/ContactIcons";

export function Footer() {
  return (
    // `relative` so body's grain texture (globals.css) shows through behind this footer.
    <footer className="relative border-t border-rule px-6 py-8">
      {/* Same centered column as SiteNav, so the footer lines up with the nav and page content. */}
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-6">
        <p className="font-mono text-[11px] uppercase tracking-wide text-ink-muted">© 2026 Uijin Cho</p>
        <ContactIcons />
      </div>
    </footer>
  );
}
