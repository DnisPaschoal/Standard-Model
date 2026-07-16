/** Field Atlas motion lessons: native captioned simulations first, authoritative external films second. */
import { useEffect, useMemo, useState } from "react";
import { Captions, ExternalLink, Pause, Play, PlaySquare, RotateCcw, Volume2 } from "lucide-react";

type Motion = { id: "decay" | "photon" | "confinement"; title: string; subtitle: string; duration: number; chapters: { at: number; label: string }[] };
const motions: Motion[] = [
  { id: "decay", title: "Neutron beta decay", subtitle: "Watch a down quark become an up quark through a W⁻ interaction.", duration: 24, chapters: [{ at: 0, label: "A neutron begins as udd" }, { at: 24, label: "A down quark changes flavor" }, { at: 46, label: "A short-lived W⁻ carries the change" }, { at: 67, label: "The W⁻ produces an electron and antineutrino" }, { at: 88, label: "Final state: proton + electron + antineutrino" }] },
  { id: "photon", title: "Photon exchange", subtitle: "See how a diagram encodes electromagnetic scattering—not a filmed trajectory.", duration: 18, chapters: [{ at: 0, label: "Two charged electrons approach" }, { at: 28, label: "The interaction amplitude includes photon exchange" }, { at: 62, label: "Momentum is transferred" }, { at: 84, label: "The electrons scatter apart" }] },
  { id: "confinement", title: "Color confinement", subtitle: "Pull a quark pair apart until the field creates a new pair.", duration: 22, chapters: [{ at: 0, label: "A color-neutral meson contains q and q̄" }, { at: 24, label: "Separation stores energy in the gluon field" }, { at: 58, label: "The flux tube does not fade away" }, { at: 76, label: "A new quark–antiquark pair forms" }, { at: 91, label: "Two color-neutral hadrons emerge" }] },
];
const official = [
  { title: "The Standard Model of Particle Physics", source: "CERN", id: "V0KjXsGRvoA" },
  { title: "Quantum Field Theory", source: "Fermilab", id: "FBeALt3rxEA" },
  { title: "The Basics of the Higgs Boson", source: "CERN educators", id: "IElHgJG5Fe4" },
];

function MotionScene({ id, progress }: { id: Motion["id"]; progress: number }) {
  const style = { "--playhead": progress } as React.CSSProperties;
  if (id === "decay") return <div className="motion-scene decay-scene" style={style}>
    <div className="decay-neutron"><span className="mini-quark up">u</span><span className="mini-quark down changing">d</span><span className="mini-quark down">d</span><small>neutron</small></div>
    <div className="w-path"><span>W⁻</span></div><div className="decay-products"><span className="product proton">p<small>uud</small></span><span className="product electron">e⁻</span><span className="product neutrino">ν̄ₑ</span></div><div className="time-axis">TIME <i /></div>
  </div>;
  if (id === "photon") return <div className="motion-scene photon-scene" style={style}>
    <span className="electron-line electron-one"><i>e⁻</i></span><span className="electron-line electron-two"><i>e⁻</i></span><span className="virtual-photon">γ<small>interaction line</small></span><div className="diagram-warning">FEYNMAN DIAGRAM · PROCESS REPRESENTATION</div>
  </div>;
  return <div className="motion-scene confinement-scene" style={style}>
    <span className="conf-quark q-left">q</span><span className="flux-tube"><i /><i /><i /></span><span className="conf-quark q-right">q̄</span><span className="pair-created pair-a">q̄</span><span className="pair-created pair-b">q</span><div className="energy-meter"><small>FIELD ENERGY</small><i /></div>
  </div>;
}

export default function Videos() {
  const [selected, setSelected] = useState<Motion>(motions[0]);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [officialVideo, setOfficialVideo] = useState(official[0]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setProgress((value) => {
      if (value >= 100) { setPlaying(false); return 100; }
      return Math.min(100, value + 0.5);
    }), selected.duration * 5);
    return () => window.clearInterval(timer);
  }, [playing, selected.duration]);

  useEffect(() => { setProgress(0); setPlaying(false); }, [selected.id]);
  const caption = useMemo(() => [...selected.chapters].reverse().find((chapter) => progress >= chapter.at)?.label || selected.chapters[0].label, [progress, selected]);

  return (
    <div className="page videos-page">
      <header className="page-header split-header">
        <div><div className="eyebrow"><PlaySquare size={15} /> MOTION LESSONS</div><h1>Let the process<br /><em>move.</em></h1></div>
        <div className="header-note"><strong>03</strong><span>native visual sequences</span><p>Every sequence is captioned, controllable, and designed to clarify a specific misconception.</p></div>
      </header>

      <section className="motion-theater">
        <div className="motion-programs">{motions.map((motion, i) => <button key={motion.id} className={selected.id === motion.id ? "active" : ""} onClick={() => setSelected(motion)}><span>{String(i + 1).padStart(2, "0")}</span><div><strong>{motion.title}</strong><small>{motion.duration}s visual sequence</small></div><Play size={16} /></button>)}</div>
        <div className="motion-player">
          <div className="player-screen"><MotionScene id={selected.id} progress={progress} /><div className="caption-bar"><Captions size={17} /><span>{caption}</span></div></div>
          <div className="player-controls">
            <button onClick={() => { if (progress >= 100) setProgress(0); setPlaying((value) => !value); }} aria-label={playing ? "Pause" : "Play"}>{playing ? <Pause /> : <Play />}</button>
            <button onClick={() => { setProgress(0); setPlaying(false); }} aria-label="Restart"><RotateCcw /></button>
            <span className="player-time">0:{String(Math.round(selected.duration * progress / 100)).padStart(2, "0")}</span>
            <input aria-label="Motion lesson progress" type="range" min="0" max="100" value={progress} onChange={(e) => { setProgress(Number(e.target.value)); setPlaying(false); }} />
            <span className="player-time">0:{selected.duration}</span><Volume2 size={17} className="muted-audio" />
          </div>
          <div className="player-description"><small>NOW SHOWING</small><h2>{selected.title}</h2><p>{selected.subtitle}</p><div className="chapter-ticks">{selected.chapters.map((chapter) => <button key={chapter.at} onClick={() => { setProgress(chapter.at); setPlaying(false); }}><i className={progress >= chapter.at ? "seen" : ""} /><span>{chapter.label}</span></button>)}</div></div>
        </div>
      </section>

      <section className="official-library">
        <div className="section-heading"><div><span className="kicker">OPTIONAL SOURCE FILMS</span><h2>Continue with the laboratories.</h2></div><p>These public films are optional extensions from CERN and Fermilab; course progress never depends on third-party playback.</p></div>
        <div className="official-video-grid">
          <div className="embed-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${officialVideo.id}`} title={officialVideo.title} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div>
          <div className="official-list">{official.map((video) => <button key={video.id} onClick={() => setOfficialVideo(video)} className={officialVideo.id === video.id ? "active" : ""}><span>{video.source}</span><strong>{video.title}</strong><small>Play official film <ExternalLink size={12} /></small></button>)}</div>
        </div>
      </section>
    </div>
  );
}
