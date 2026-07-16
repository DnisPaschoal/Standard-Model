/** Field Atlas course map: a vertical expedition chart, explicit locks, no content dead ends. */
import { Link } from "wouter";
import { ArrowRight, Check, Clock3, LockKeyhole, Radio } from "lucide-react";
import { lessons } from "@/data/course";
import { useProgress } from "@/contexts/ProgressContext";

const modules = [
  { name: "Foundations", range: [1, 4], note: "Build the physical picture", tone: "matter" },
  { name: "The interactions", range: [5, 8], note: "Follow the four forces", tone: "electromagnetic" },
  { name: "The quantum framework", range: [9, 12], note: "Fields, symmetry, and mass", tone: "weak" },
  { name: "Beyond the model", range: [13, 18], note: "Map the unknown", tone: "strong" },
];

export default function Course() {
  const { isComplete, isUnlocked, completed } = useProgress();
  return (
    <div className="page course-page">
      <header className="page-header split-header">
        <div><div className="eyebrow"><Radio size={15} /> COURSE VECTOR · 18 LESSONS</div><h1>Follow the logic.<br /><em>Earn</em> every horizon.</h1><div className="trajectory-cluster" aria-hidden="true"><i /><i /><i /><b /></div></div>
        <div className="header-note"><strong>{completed.length} / 18</strong><span>lessons verified</span><p>Each assessment requires four correct answers out of five. Locked lessons reveal their topic, but not their contents.</p></div>
      </header>

      <div className="module-stack">
        {modules.map((module, moduleIndex) => {
          const moduleLessons = lessons.filter((l) => l.id >= module.range[0] && l.id <= module.range[1]);
          return <section key={module.name} className={`course-module tone-${module.tone}`}>
            <div className="module-marker"><span>MODULE {String(moduleIndex + 1).padStart(2, "0")}</span><h2>{module.name}</h2><p>{module.note}</p></div>
            <div className="lesson-stack">
              {moduleLessons.map((lesson) => {
                const complete = isComplete(lesson.id);
                const unlocked = isUnlocked(lesson.id);
                return unlocked ? (
                  <Link key={lesson.id} href={`/lesson/${lesson.id}`} className={`lesson-row ${complete ? "complete" : "current"}`}>
                    <div className="lesson-status" style={{ "--lesson-color": lesson.color } as React.CSSProperties}>{complete ? <Check /> : String(lesson.id).padStart(2, "0")}</div>
                    <div className="lesson-row-copy"><small>{complete ? "VERIFIED" : "AVAILABLE"} · LESSON {String(lesson.id).padStart(2, "0")}</small><h3>{lesson.title}</h3><p>{lesson.subtitle}</p></div>
                    <div className="lesson-meta"><span><Clock3 size={14} />{lesson.duration}</span><ArrowRight /></div>
                  </Link>
                ) : (
                  <div key={lesson.id} className="lesson-row locked" aria-label={`Lesson ${lesson.id}, ${lesson.title}, locked`}>
                    <div className="lesson-status"><LockKeyhole /></div>
                    <div className="lesson-row-copy"><small>LOCKED · COMPLETE LESSON {String(lesson.id - 1).padStart(2, "0")} FIRST</small><h3>{lesson.title}</h3><p>{lesson.subtitle}</p></div>
                    <div className="lesson-meta"><span><Clock3 size={14} />{lesson.duration}</span></div>
                  </div>
                );
              })}
            </div>
          </section>;
        })}
      </div>
    </div>
  );
}
