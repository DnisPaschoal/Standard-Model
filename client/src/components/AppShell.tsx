/** Field Atlas: persistent observatory navigation, asymmetric rails, Muon Lime wayfinding. */
import { Link, useLocation } from "wouter";
import { Atom, BookOpen, ChartNoAxesColumnIncreasing, FlaskConical, Gauge, LibraryBig, Menu, PlaySquare, X } from "lucide-react";
import { useState } from "react";
import { useProgress } from "@/contexts/ProgressContext";
import { lessons } from "@/data/course";

const logoUrl = "/manus-storage/standard-model-mark_d0048fce.png";
const nav = [
  { href: "/", label: "Mission control", icon: Gauge },
  { href: "/course", label: "Course map", icon: BookOpen },
  { href: "/atlas", label: "Particle atlas", icon: Atom },
  { href: "/lab", label: "Visual lab", icon: FlaskConical },
  { href: "/videos", label: "Motion lessons", icon: PlaySquare },
  { href: "/progress", label: "Progress", icon: ChartNoAxesColumnIncreasing },
];

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  const [location] = useLocation();
  return (
    <nav className="nav-stack" aria-label="Primary navigation">
      {nav.map(({ href, label, icon: Icon }) => {
        const active = href === "/" ? location === "/" : location.startsWith(href);
        return (
          <Link key={href} href={href} onClick={onNavigate} className={`nav-item ${active ? "is-active" : ""}`}>
            <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
            <span>{label}</span>
            {active && <span className="nav-signal" aria-hidden="true" />}
          </Link>
        );
      })}
    </nav>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { completed, highestUnlocked, percent } = useProgress();
  const current = lessons[Math.max(0, highestUnlocked - 1)];

  return (
    <div className="app-frame">
      <aside className="side-rail">
        <Link href="/" className="brand-lockup" aria-label="Standard Model Academy home">
          <img src={logoUrl} alt="" className="brand-mark" />
          <span><strong>STANDARD</strong><small>MODEL ACADEMY</small></span>
        </Link>
        <NavItems />
        <div className="rail-progress">
          <div className="progress-orbit" style={{ "--progress": `${percent * 3.6}deg` } as React.CSSProperties}>
            <span>{percent}%</span>
          </div>
          <div>
            <small>FIELD LOG</small>
            <strong>{completed.length} / {lessons.length}</strong>
            <span>lessons verified</span>
          </div>
        </div>
        <Link href={`/lesson/${current.id}`} className="continue-chip">
          <LibraryBig size={17} />
          <span><small>NEXT UNLOCKED</small>{String(current.id).padStart(2, "0")} · {current.shortTitle}</span>
        </Link>
      </aside>

      <header className="mobile-header">
        <Link href="/" className="brand-lockup"><img src={logoUrl} alt="" className="brand-mark" /><span><strong>STANDARD</strong><small>MODEL ACADEMY</small></span></Link>
        <button className="icon-button" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu /></button>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div className="mobile-drawer-head"><span>Navigate the field</span><button className="icon-button" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X /></button></div>
          <NavItems onNavigate={() => setMobileOpen(false)} />
        </div>
      )}

      <main className="main-stage">{children}</main>
    </div>
  );
}
