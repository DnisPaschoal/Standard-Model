/** Field Atlas home: asymmetric mission control, collision imagery, editorial learning telemetry. */
import { Link } from "wouter";
import { ArrowRight, Atom, BookOpen, Check, FlaskConical, LockKeyhole, Play, Sparkles } from "lucide-react";
import { lessons, totalMinutes } from "@/data/course";
import { useProgress } from "@/contexts/ProgressContext";

const heroUrl = "/manus-storage/field-atlas-hero_8e529ef0.png";

export default function Home() {
  const { completed, highestUnlocked, percent, isComplete, isUnlocked } = useProgress();
  const current = lessons[Math.max(0, highestUnlocked - 1)];
  const hours = Math.floor(totalMinutes / 60);

  return (
    <div className="page home-page">
      <section className="hero-panel" style={{ backgroundImage: `linear-gradient(90deg, rgba(4,8,20,.98) 0%, rgba(4,8,20,.86) 42%, rgba(4,8,20,.12) 78%), url(${heroUrl})` }}>
        <div className="hero-grid-overlay" aria-hidden="true" />
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={15} /> FIELD ATLAS · COHORT 01</div>
          <h1>See the universe<br /><em>beneath</em> matter.</h1>
          <p>An interactive, evidence-led journey from everyday forces to quantum fields—and the open questions physics has not solved.</p>
          <div className="hero-actions">
            <Link href={`/lesson/${current.id}`} className="button button-primary">{completed.length ? "Trace the next horizon" : "Enter the first field note"}<ArrowRight size={17} /></Link>
            <Link href="/course" className="button button-ghost">Trace the course vector</Link>
          </div>
        </div>
        <div className="hero-coordinate" aria-hidden="true"><span>COLLISION EVENT</span><strong>13.6 TeV</strong><small>SIMULATED FIELD VIEW</small></div>
      </section>

      <section className="telemetry-strip" aria-label="Course statistics">
        <div><small>COURSE VECTOR</small><strong>18</strong><span>connected lessons</span></div>
        <div><small>FIELD TIME</small><strong>{hours}h</strong><span>{totalMinutes % 60} min guided study</span></div>
        <div><small>ASSESSMENTS</small><strong>90</strong><span>concept checks</span></div>
        <div><small>YOUR SIGNAL</small><strong>{percent}%</strong><span>{completed.length} lessons verified</span></div>
      </section>

      <section className="dashboard-grid">
        <article className="current-mission card-surface">
          <div className="section-label"><span>01</span> CURRENT MISSION</div>
          <div className="mission-head">
            <div><small>LESSON {String(current.id).padStart(2, "0")} · {current.duration}</small><h2>{current.title}</h2></div>
            <div className="lesson-index">{String(current.id).padStart(2, "0")}</div>
          </div>
          <p>{current.subtitle}</p>
          <div className="objective-list">
            {current.objectives.map((objective) => <span key={objective}><i><Check size={12} /></i>{objective}</span>)}
          </div>
          <Link href={`/lesson/${current.id}`} className="text-link">Open field note 01 <ArrowRight size={16} /></Link>
        </article>

        <article className="signal-card card-surface">
          <div className="section-label"><span>02</span> COURSE SIGNAL</div>
          <div className="signal-visual"><div className="signal-ring" style={{ "--progress": `${percent * 3.6}deg` } as React.CSSProperties}><strong>{percent}%</strong><small>COMPLETE</small></div></div>
          <div className="signal-stats"><span><b>{completed.length}</b> verified</span><span><b>{lessons.length - completed.length}</b> remaining</span></div>
          <Link href="/progress" className="text-link">View progress log <ArrowRight size={16} /></Link>
        </article>
      </section>

      <section className="path-section">
        <div className="section-heading">
          <div><span className="kicker">SEQUENTIAL EXPEDITION</span><h2>One idea unlocks the next.</h2></div>
          <p>Pass each five-question field check with 80% or more. Earlier lessons remain available for revision.</p>
        </div>
        <div className="course-rail-preview">
          {lessons.slice(0, 7).map((lesson) => {
            const complete = isComplete(lesson.id);
            const unlocked = isUnlocked(lesson.id);
            return <Link key={lesson.id} href={unlocked ? `/lesson/${lesson.id}` : "/course"} className={`rail-node ${complete ? "complete" : ""} ${!unlocked ? "locked" : ""}`}>
              <span className="node-dot">{complete ? <Check size={14} /> : !unlocked ? <LockKeyhole size={13} /> : String(lesson.id).padStart(2, "0")}</span>
              <small>{lesson.shortTitle}</small>
            </Link>;
          })}
          <Link href="/course" className="rail-more">+11 <ArrowRight size={15} /></Link>
        </div>
      </section>

      <section className="explore-grid">
        <Link href="/atlas" className="explore-card atlas-card"><div className="explore-icon"><Atom /></div><small>INTERACTIVE REFERENCE</small><h3>Particle atlas</h3><p>Compare every fermion and boson by charge, spin, family, and role.</p><span>Inspect the particle families <ArrowRight size={15} /></span></Link>
        <Link href="/lab" className="explore-card lab-card"><div className="explore-icon"><FlaskConical /></div><small>HANDS-ON VISUALS</small><h3>Scale explorer</h3><p>Open an atom, inspect its nucleus, then enter a proton to meet its quarks.</p><span>Enter the atom <ArrowRight size={15} /></span></Link>
        <Link href="/videos" className="explore-card video-card"><div className="explore-icon"><Play /></div><small>MOTION LESSONS</small><h3>Watch interactions</h3><p>Run captioned simulations of photon exchange, beta decay, and confinement.</p><span>Run the decay sequence <ArrowRight size={15} /></span></Link>
      </section>
    </div>
  );
}
