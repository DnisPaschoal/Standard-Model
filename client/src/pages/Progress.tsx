/** Field Atlas progress observatory: real learning telemetry, earned milestones, and chronological unlock evidence. */
import { useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  Award,
  Check,
  ChartNoAxesColumnIncreasing,
  Clock3,
  LockKeyhole,
  Medal,
  Orbit,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import { lessons, totalMinutes } from "@/data/course";
import { useProgress } from "@/contexts/ProgressContext";

const modules = [
  { name: "Foundations", ids: [1, 2, 3, 4], tone: "#FF846B", short: "MATTER" },
  { name: "Interactions", ids: [5, 6, 7, 8], tone: "#6DE7FF", short: "FORCES" },
  { name: "Quantum framework", ids: [9, 10, 11, 12], tone: "#B89BFF", short: "FIELDS" },
  { name: "Beyond the model", ids: [13, 14, 15, 16, 17, 18], tone: "#FFC85C", short: "FRONTIER" },
];

function formatEventDate(date?: string) {
  if (!date) return "Course origin";
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(date));
}

export default function Progress() {
  const { completed, attempts, percent, highestUnlocked, resetProgress } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);
  const allAttempts = Object.values(attempts).flat();
  const passedAttempts = allAttempts.filter((attempt) => attempt.passed);
  const totalAttempts = allAttempts.length;
  const average = passedAttempts.length
    ? Math.round(passedAttempts.reduce((sum, attempt) => sum + (attempt.score / (attempt.total ?? 5)) * 100, 0) / passedAttempts.length)
    : 0;
  const studiedMinutes = lessons
    .filter((lesson) => completed.includes(lesson.id))
    .reduce((sum, lesson) => sum + Number.parseInt(lesson.duration), 0);
  const current = lessons[Math.max(0, highestUnlocked - 1)];
  const perfectScore = allAttempts.some((attempt) => attempt.score === (attempt.total ?? 5));

  const badgeDefinitions = [
    { id: "signal", name: "First Signal", note: "Verify the first lesson", earned: completed.length >= 1, icon: Sparkles, tone: "#D9FF66" },
    { id: "foundations", name: "Matter Mapper", note: "Complete Foundations", earned: [1, 2, 3, 4].every((id) => completed.includes(id)), icon: Orbit, tone: "#FF846B" },
    { id: "forces", name: "Force Cartographer", note: "Complete Interactions", earned: [5, 6, 7, 8].every((id) => completed.includes(id)), icon: Target, tone: "#6DE7FF" },
    { id: "fields", name: "Field Operator", note: "Complete the quantum framework", earned: [9, 10, 11, 12].every((id) => completed.includes(id)), icon: Award, tone: "#B89BFF" },
    { id: "precision", name: "Perfect Calibration", note: "Score full marks on any field check", earned: perfectScore, icon: Medal, tone: "#FFC85C" },
    { id: "atlas", name: "Atlas Complete", note: "Verify all 18 lessons", earned: completed.length === lessons.length, icon: Trophy, tone: "#D9FF66" },
  ];
  const earnedBadges = badgeDefinitions.filter((badge) => badge.earned).length;

  const unlockEvents = [
    { lesson: lessons[0], date: undefined as string | undefined, source: "Initial coordinate" },
    ...completed.flatMap((lessonId) => {
      const nextLesson = lessons[lessonId];
      if (!nextLesson) return [];
      const firstPass = (attempts[lessonId] || []).find((attempt) => attempt.passed);
      return [{ lesson: nextLesson, date: firstPass?.date, source: `Lesson ${String(lessonId).padStart(2, "0")} verified` }];
    }),
  ];

  function doReset() {
    resetProgress();
    setConfirmReset(false);
  }

  return (
    <div className="page progress-page">
      <div className="route-brandline" aria-label="Standard Model Academy Field Atlas">
        <span className="brand-collision" aria-hidden="true"><i /><i /><i /></span>
        <span><strong>STANDARD MODEL</strong><small>ACADEMY · FIELD ATLAS</small></span>
      </div>
      <header className="page-header split-header">
        <div>
          <div className="eyebrow"><ChartNoAxesColumnIncreasing size={15} /> PERSONAL FIELD LOG</div>
          <h1>Read your<br /><em>learning signal.</em></h1>
        </div>
        <div className="header-note">
          <strong>{percent}%</strong>
          <span>course complete</span>
          <p>Your record is stored in this browser. No account or personal data is required.</p>
        </div>
      </header>

      <section className="progress-observatory trajectory-surface" aria-label="Course completion dashboard">
        <article className="course-orbit-card card-surface">
          <div className="section-label"><span>01</span> COURSE VECTOR</div>
          <div className="completion-orbit" style={{ "--course-percent": `${percent * 3.6}deg` } as React.CSSProperties}>
            <div className="orbit-crosshair" aria-hidden="true"><i /><i /></div>
            <div className="completion-core">
              <strong>{percent}%</strong>
              <span>COMPLETE</span>
            </div>
          </div>
          <div className="orbit-readout">
            <span><b>{completed.length}</b> verified</span>
            <span><b>{18 - completed.length}</b> remaining</span>
            <span><b>{earnedBadges}</b> badges</span>
          </div>
        </article>

        <article className="module-signal-card card-surface">
          <div className="section-label"><span>02</span> MODULE SIGNALS</div>
          <h2>Completion by region.</h2>
          <div className="module-dials">
            {modules.map((module) => {
              const done = module.ids.filter((id) => completed.includes(id)).length;
              const value = Math.round((done / module.ids.length) * 100);
              return (
                <div className="module-dial" key={module.name} style={{ "--dial-value": `${value * 3.6}deg`, "--dial-tone": module.tone } as React.CSSProperties}>
                  <div className="dial-graphic"><strong>{value}%</strong><span>{module.short}</span></div>
                  <h3>{module.name}</h3>
                  <small>{done} / {module.ids.length} verified</small>
                </div>
              );
            })}
          </div>
        </article>
      </section>

      <section className="progress-metrics" aria-label="Learning metrics">
        <article><ShieldCheck /><small>LESSONS VERIFIED</small><strong>{completed.length}<span>/18</span></strong></article>
        <article><Target /><small>MASTERY AVERAGE</small><strong>{average}<span>%</span></strong></article>
        <article><Clock3 /><small>EST. STUDY TIME</small><strong>{Math.floor(studiedMinutes / 60)}<span>h {studiedMinutes % 60}m</span></strong></article>
        <article><RotateCcw /><small>FIELD CHECKS</small><strong>{totalAttempts}<span>attempts</span></strong></article>
      </section>

      <section className="badge-section">
        <div className="section-heading">
          <div><span className="kicker">MILESTONE ARRAY</span><h2>Badges are earned by evidence.</h2></div>
          <p>{earnedBadges} of {badgeDefinitions.length} signals acquired. No streaks, points, or artificial urgency.</p>
        </div>
        <div className="badge-grid">
          {badgeDefinitions.map((badge) => {
            const Icon = badge.icon;
            return (
              <article key={badge.id} className={`achievement-badge ${badge.earned ? "earned" : "locked"}`} style={{ "--badge-tone": badge.tone } as React.CSSProperties}>
                <div className="badge-emblem">{badge.earned ? <Icon /> : <LockKeyhole />}</div>
                <small>{badge.earned ? "SIGNAL ACQUIRED" : "SIGNAL LOCKED"}</small>
                <h3>{badge.name}</h3>
                <p>{badge.note}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="timeline-section">
        <div className="section-heading">
          <div><span className="kicker">UNLOCK CHRONOLOGY</span><h2>Your expanding horizon.</h2></div>
          <p>Every node marks the moment a new lesson became available through a passed field check.</p>
        </div>
        <div className="unlock-timeline">
          <span className="timeline-beam" aria-hidden="true" />
          {unlockEvents.map((event, index) => (
            <article key={event.lesson.id} className="timeline-event">
              <div className="timeline-node"><Check size={14} /></div>
              <div className="timeline-coordinate"><span>{String(index + 1).padStart(2, "0")}</span><i>{formatEventDate(event.date)}</i></div>
              <div className="timeline-copy"><small>{event.source}</small><h3>Lesson {String(event.lesson.id).padStart(2, "0")} unlocked</h3><p>{event.lesson.shortTitle}</p></div>
              <Link href={`/lesson/${event.lesson.id}`} aria-label={`Open lesson ${event.lesson.id}`}><ArrowRight /></Link>
            </article>
          ))}
          {unlockEvents.length === 1 && <p className="timeline-empty">Pass Lesson 01 to create the next unlock event.</p>}
        </div>
      </section>

      <section className="progress-main-grid">
        <article className="mastery-chart card-surface">
          <div className="section-label"><span>03</span> MODULE MASTERY</div>
          <h2>Course signal by region.</h2>
          <div className="module-bars">
            {modules.map((module) => {
              const done = module.ids.filter((id) => completed.includes(id)).length;
              const value = Math.round((done / module.ids.length) * 100);
              return <div key={module.name} className="module-bar" style={{ "--module-tone": module.tone } as React.CSSProperties}><div><span>{module.name}</span><strong>{value}% · {done}/{module.ids.length}</strong></div><div className="bar-track"><i style={{ width: `${value}%` }} /></div></div>;
            })}
          </div>
        </article>

        <article className="next-card card-surface">
          <div className="section-label"><span>04</span> NEXT COORDINATE</div>
          <span className="next-number">{String(current.id).padStart(2, "0")}</span>
          <h2>{current.title}</h2>
          <p>{current.subtitle}</p>
          <Link href={`/lesson/${current.id}`} className="button button-primary">Enter next field note <ArrowRight size={16} /></Link>
        </article>
      </section>

      <section className="record-section">
        <div className="section-heading"><div><span className="kicker">VERIFICATION RECORD</span><h2>Every course coordinate.</h2></div><p>Passing requires at least 80%. Completed lessons remain available for review.</p></div>
        <div className="record-grid">
          {lessons.map((lesson) => {
            const done = completed.includes(lesson.id);
            const history = attempts[lesson.id] || [];
            const best = history.length ? Math.max(...history.map((attempt) => attempt.score)) : 0;
            return <div key={lesson.id} className={`record-item ${done ? "done" : ""}`}><span className="record-id">{done ? <Check size={15} /> : String(lesson.id).padStart(2, "0")}</span><div><small>{done ? "VERIFIED" : lesson.id <= highestUnlocked ? "AVAILABLE" : "LOCKED"}</small><strong>{lesson.shortTitle}</strong></div><span className="record-score">{history.length ? `${best}/${lesson.quiz.length}` : "—"}</span></div>;
          })}
        </div>
      </section>

      <section className="reset-zone">
        <div><small>LOCAL DATA CONTROL</small><h3>Reset this field log</h3><p>This clears all {completed.length} completions and {totalAttempts} assessment attempts from this browser.</p></div>
        {confirmReset ? <div className="reset-confirm"><span>Are you sure?</span><button className="button button-danger" onClick={doReset}>Erase progress</button><button className="button button-ghost" onClick={() => setConfirmReset(false)}>Cancel</button></div> : <button className="button button-ghost" onClick={() => setConfirmReset(true)}>Reset progress</button>}
      </section>

      <p className="total-time-note">Full guided course estimate: {Math.floor(totalMinutes / 60)} h {totalMinutes % 60} min, excluding optional explorations.</p>
    </div>
  );
}
