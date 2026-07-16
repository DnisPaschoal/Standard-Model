/** Field Atlas lesson: long-form field notebook with anchored sections and assessment-gated exit. */
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useRoute } from "wouter";
import { ArrowLeft, ArrowRight, BookMarked, Check, CheckCircle2, CircleAlert, Clock3, ExternalLink, History, Lightbulb, Link2, ListChecks, LockKeyhole, RotateCcw, Shuffle, Sigma, Sparkles, Target, X } from "lucide-react";
import { lessons } from "@/data/course";
import { useProgress } from "@/contexts/ProgressContext";

function createOptionOrders(optionCounts: number[], previous: number[][] = []) {
  return optionCounts.map((count, questionIndex) => {
    const order = Array.from({ length: count }, (_, index) => index);
    for (let index = order.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [order[index], order[randomIndex]] = [order[randomIndex], order[index]];
    }

    const priorOrder = previous[questionIndex];
    if (count > 1 && priorOrder?.length === count && order.every((value, index) => value === priorOrder[index])) {
      order.push(order.shift()!);
    }
    return order;
  });
}

export default function Lesson() {
  const [, params] = useRoute("/lesson/:id");
  const [, navigate] = useLocation();
  const lessonId = Number(params?.id || 1);
  const lesson = lessons.find((item) => item.id === lessonId);
  const { isUnlocked, isComplete, recordAttempt, setLastLesson, savedAnswers } = useProgress();
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [passed, setPassed] = useState(false);
  const [optionOrders, setOptionOrders] = useState<number[][]>([]);

  useEffect(() => {
    if (lesson) setLastLesson(lesson.id);
    setAnswers(savedAnswers[lessonId] || []);
    setOptionOrders(lesson ? createOptionOrders(lesson.quiz.map((question) => question.options.length)) : []);
    setSubmitted(false);
    setPassed(false);
    window.scrollTo(0, 0);
  }, [lessonId]);

  const score = useMemo(() => lesson ? lesson.quiz.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0) : 0, [answers, lesson]);
  const quizTotal = lesson?.quiz.length ?? 0;
  const passScore = Math.ceil(quizTotal * 0.8);
  const isScaleCheck = lesson?.id === 2;

  if (!lesson) return <div className="page empty-page"><h1>Lesson not found.</h1><Link href="/course" className="button button-primary">Return to course</Link></div>;
  if (!isUnlocked(lesson.id)) return (
    <div className="page locked-page"><div className="locked-emblem"><LockKeyhole /></div><span className="kicker">SEQUENCE PROTECTED</span><h1>Complete lesson {String(lesson.id - 1).padStart(2, "0")} first.</h1><p>The field notebook opens in order so each new concept has the structure it needs.</p><Link href={`/lesson/${lesson.id - 1}`} className="button button-primary">Return to current lesson <ArrowRight size={16} /></Link></div>
  );

  function choose(question: number, option: number) {
    if (submitted) return;
    setAnswers((current) => { const next = [...current]; next[question] = option; return next; });
  }

  function submitQuiz() {
    if (answers.filter((answer) => answer !== undefined).length !== lesson!.quiz.length) return;
    const didPass = recordAttempt(lesson!.id, score, quizTotal, answers);
    setPassed(didPass);
    setSubmitted(true);
  }

  function retry() {
    setSubmitted(false);
    setPassed(false);
    setAnswers([]);
    setOptionOrders((current) => createOptionOrders(lesson!.quiz.map((question) => question.options.length), current));
  }

  const completeAlready = isComplete(lesson.id);
  return (
    <div className="lesson-page">
      <header className="lesson-hero" style={{ "--lesson-color": lesson.color } as React.CSSProperties}>
        <div className="lesson-hero-grid" />
        <Link href="/course" className="back-link"><ArrowLeft size={16} /> Course map</Link>
        <div className="lesson-hero-content">
          <div className="lesson-number">{String(lesson.id).padStart(2, "0")}</div>
          <div><div className="eyebrow"><BookMarked size={15} /> LESSON {String(lesson.id).padStart(2, "0")} · FIELD NOTEBOOK</div><h1>{lesson.title}</h1><p>{lesson.subtitle}</p><div className="lesson-hero-meta"><span><Clock3 size={15} />{lesson.duration}</span><span><ListChecks size={15} />{quizTotal}-question {isScaleCheck ? "scale check" : "field check"}</span>{completeAlready && <span className="verified"><Check size={14} />Verified</span>}</div></div>
        </div>
      </header>

      <div className="lesson-layout">
        <aside className="lesson-toc">
          <small>FIELD INDEX</small>
          <a href="#objectives">Objectives</a><a href="#intuition">Intuition</a><a href="#framework">Framework</a><a href="#connections">Connections</a><a href="#equation">Equation</a><a href="#history">History</a><a href="#misconceptions">Misconceptions</a><a href="#checkpoint">Field check</a>
        </aside>

        <article className="lesson-content">
          <section id="objectives" className="content-section objectives-section"><div className="content-icon"><Target /></div><div><span className="section-overline">LEARNING VECTOR</span><h2>By the end, you can…</h2><div className="objective-grid">{lesson.objectives.map((item) => <div key={item}><Check size={15} />{item}</div>)}</div></div></section>

          <section id="intuition" className="content-section"><div className="content-icon"><Lightbulb /></div><div><span className="section-overline">START WITH INTUITION</span><h2>Build the picture first.</h2><p className="lead-copy">{lesson.intuition}</p></div></section>

          <section id="framework" className="content-section"><div className="content-icon"><BookMarked /></div><div><span className="section-overline">PHYSICAL FRAMEWORK</span><h2>Now make it precise.</h2><p>{lesson.explanation}</p><div className="practical-note"><Sparkles size={19} /><div><small>PRACTICAL LENS</small><p>{lesson.practical}</p></div></div></div></section>

          <section id="connections" className="content-section"><div className="content-icon"><Link2 /></div><div><span className="section-overline">CONNECTION MAP</span><h2>Link it to what you know.</h2><p>{lesson.connections}</p></div></section>

          <section id="equation" className="content-section equation-section"><div className="content-icon"><Sigma /></div><div><span className="section-overline">MATHEMATICAL LENS</span><h2>One equation, decoded.</h2><div className="equation-display">{lesson.equation}</div><div className="equation-notes">{lesson.equationNotes.map((note, i) => <div key={note}><span>{String(i + 1).padStart(2, "0")}</span><p>{note}</p></div>)}</div></div></section>

          <section id="history" className="content-section"><div className="content-icon"><History /></div><div><span className="section-overline">HISTORICAL SIGNAL</span><h2>How the idea emerged.</h2><p>{lesson.history}</p></div></section>

          <section id="misconceptions" className="content-section"><div className="content-icon"><CircleAlert /></div><div><span className="section-overline">MISCONCEPTION SCAN</span><h2>Two traps to avoid.</h2><div className="myth-grid">{lesson.misconceptions.map((item) => <div className="myth-card" key={item.myth}><span><X size={14} />MYTH</span><h3>{item.myth}</h3><p>{item.correction}</p></div>)}</div></div></section>

          <section className="recap-panel"><span className="section-overline">FIELD SUMMARY</span><h2>Keep these coordinates.</h2>{lesson.recap.map((item, i) => <div key={item}><strong>{String(i + 1).padStart(2, "0")}</strong><p>{item}</p></div>)}</section>

          {isScaleCheck && <div className="knowledge-gate"><LockKeyhole /><div><small>LESSON 03 GATE</small><strong>Fields remain sealed until this scale path is verified.</strong><span>Answer all three questions correctly. A failed attempt keeps Lesson 3 locked and opens a guided retry.</span></div></div>}

          <section id="checkpoint" className={`checkpoint-section ${isScaleCheck ? "scale-checkpoint" : ""}`}>
            <div className="checkpoint-head"><div><span className="section-overline">{isScaleCheck ? "SCALE CHECK · LESSON 03 GATE" : "COMPREHENSION CHECKPOINT"}</span><h2>{isScaleCheck ? "Prove the scale path." : "Verify this lesson."}</h2><p>Choose one answer per question. Score at least {passScore}/{quizTotal} to unlock the next lesson.</p><span className="quiz-random-note"><Shuffle size={13} /> Answer order recalibrates for every attempt.</span></div><div className={`score-box ${submitted ? (passed ? "pass" : "fail") : ""}`}><strong>{submitted ? score : answers.filter((a) => a !== undefined).length}</strong><span>{submitted ? "CORRECT" : "ANSWERED"} / {quizTotal}</span></div></div>

            <div className="quiz-stack">
              {lesson.quiz.map((question, qi) => (
                <fieldset key={question.question} className={`quiz-question ${submitted ? (answers[qi] === question.answer ? "correct" : "incorrect") : ""}`}>
                  <legend><span>{String(qi + 1).padStart(2, "0")}</span>{question.question}</legend>
                  <div className="option-grid">{(optionOrders[qi] || question.options.map((_, index) => index)).map((originalIndex, displayIndex) => { const option = question.options[originalIndex]; return <button key={`${originalIndex}-${option}`} type="button" onClick={() => choose(qi, originalIndex)} disabled={submitted} className={`${answers[qi] === originalIndex ? "selected" : ""} ${submitted && originalIndex === question.answer ? "answer" : ""}`}><i>{String.fromCharCode(65 + displayIndex)}</i><span>{option}</span>{submitted && originalIndex === question.answer && <CheckCircle2 size={17} />}</button>; })}</div>
                  {submitted && <p className="answer-explanation">{answers[qi] === question.answer ? "Correct. " : "Review: "}{question.explanation}</p>}
                </fieldset>
              ))}
            </div>

            {!submitted ? <button className="button button-primary submit-button" onClick={submitQuiz} disabled={answers.filter((a) => a !== undefined).length < quizTotal}>{isScaleCheck ? "Verify scale path" : "Submit field check"} <ArrowRight size={17} /></button> : passed ? <div className="result-panel pass"><CheckCircle2 /><div><small>LESSON VERIFIED · {score}/{quizTotal}</small><h3>{lesson.id < lessons.length ? `Lesson ${String(lesson.id + 1).padStart(2, "0")} is now unlocked.` : "The full field atlas is complete."}</h3></div>{lesson.id < lessons.length ? <button className="button button-primary" onClick={() => navigate(`/lesson/${lesson.id + 1}`)}>Continue to lesson {String(lesson.id + 1).padStart(2, "0")} <ArrowRight size={16} /></button> : <Link href="/progress" className="button button-primary">View complete record</Link>}</div> : <div className="result-panel fail"><RotateCcw /><div><small>GATE REMAINS LOCKED · {score}/{quizTotal}</small><h3>{isScaleCheck ? "Revisit the atom-to-quark path, then recalibrate." : "Review the explanations, then try again."}</h3></div><button className="button button-ghost" onClick={retry}><Shuffle size={15} /> Retry with new order</button></div>}
          </section>

          <footer className="lesson-sources"><small>SOURCE DECK</small>{lesson.sources.map((source) => <a href={source.url} target="_blank" rel="noreferrer" key={source.url}>{source.label}<ExternalLink size={13} /></a>)}</footer>
        </article>
      </div>
    </div>
  );
}
