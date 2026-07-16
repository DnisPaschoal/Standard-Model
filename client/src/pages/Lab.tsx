/** Field Atlas lab: tactile scale transitions, inspectable particle stats, and opt-in calibrated sound. */
import { useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  Atom,
  ChevronRight,
  FlaskConical,
  Gauge,
  Info,
  MousePointer2,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

type Station = "scale" | "forces" | "collision";

const scales = [
  { name: "Atom", size: "≈10⁻¹⁰ m", factor: "1× reference", tone: "#6DE7FF", instruction: "Select the probability cloud to reveal the nucleus.", description: "The atom is mostly spatial extent, but its electron is not a tiny planet. The luminous cloud represents where an electron measurement is likely to occur." },
  { name: "Nucleus", size: "≈10⁻¹⁵ m", factor: "100,000× closer", tone: "#FF7A66", instruction: "Select a coral proton to inspect its interior.", description: "Protons and neutrons are packed into a region about one hundred thousand times smaller than the atom. The residual strong interaction binds them." },
  { name: "Proton", size: "≈0.84 × 10⁻¹⁵ m", factor: "Scale resolved", tone: "#FFC85C", instruction: "Select the proton to resolve its valence quarks.", description: "A proton is a dynamic QCD system—not a rigid shell. Three valence quarks sit inside a sea of gluons and short-lived quark–antiquark contributions." },
  { name: "Quark–gluon interior", size: "<10⁻¹⁸ m probed", factor: ">1,000× deeper", tone: "#B89BFF", instruction: "Field limit reached. Inspect each quark and its moving color connections.", description: "The proton’s valence content is up, up, down. Gluon fields continually exchange color, and their energy contributes most of the proton’s mass." },
];

const forces = [
  { name: "Gravity", range: "Infinite", strength: 0.8, acts: "Energy-momentum", color: "#A7B0C8", carrier: "Graviton? (hypothetical)" },
  { name: "Electromagnetic", range: "Infinite", strength: 67, acts: "Electric charge", color: "#6DE7FF", carrier: "Photon" },
  { name: "Weak", range: "≈10⁻¹⁸ m", strength: 22, acts: "Quarks & leptons", color: "#B89BFF", carrier: "W± and Z⁰" },
  { name: "Strong", range: "Confined / nuclear residual", strength: 100, acts: "Color charge", color: "#FFC85C", carrier: "Gluons" },
];

type StatTooltipProps = {
  children: ReactNode;
  name: string;
  symbol: string;
  rows: Array<[string, string]>;
};

function StatTooltip({ children, name, symbol, rows }: StatTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent sideOffset={10} className="particle-stat-tooltip">
        <div className="stat-tooltip-head"><span>{symbol}</span><div><small>PARTICLE SPECIMEN</small><strong>{name}</strong></div></div>
        <dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </TooltipContent>
    </Tooltip>
  );
}

export default function Lab() {
  const [station, setStation] = useState<Station>("scale");
  const [scale, setScale] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [forceIndex, setForceIndex] = useState(1);
  const [event, setEvent] = useState(1);
  const audioContext = useRef<AudioContext | null>(null);
  const currentScale = scales[scale];
  const force = forces[forceIndex];
  const tracks = useMemo(() => Array.from({ length: 16 }, (_, i) => ({ angle: (i * 137.5 + event * 23) % 360, length: 20 + ((i * 17 + event * 11) % 42), curve: (i % 2 ? 1 : -1) * (8 + (i % 5) * 5), color: ["#D9FF66", "#6DE7FF", "#FF846B", "#FFC85C", "#B89BFF"][i % 5] })), [event]);

  function playScaleCue(nextScale: number) {
    if (!soundEnabled || typeof window === "undefined") return;
    const context = audioContext.current ?? new AudioContext();
    audioContext.current = context;
    if (context.state === "suspended") void context.resume();
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime([220, 330, 470, 660][nextScale], now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.17);
  }

  function changeScale(nextScale: number) {
    if (nextScale === scale) return;
    playScaleCue(nextScale);
    setScale(nextScale);
  }

  return (
    <div className="page lab-page">
      <div className="route-brandline" aria-label="Standard Model Academy Field Atlas">
        <span className="brand-collision" aria-hidden="true"><i /><i /><i /></span>
        <span><strong>STANDARD MODEL</strong><small>ACADEMY · FIELD ATLAS</small></span>
      </div>
      <header className="page-header lab-header">
        <div><div className="eyebrow"><FlaskConical size={15} /> VISUAL LABORATORY</div><h1>Touch the scale.<br /><em>Change</em> the question.</h1><p>Three native experiments turn abstract structures into controlled, captioned interactions.</p></div>
        <div className="calibrated-scale-scan" role="img" aria-label="Calibrated scale scan from atom to quark-gluon interior">
          <div className="scan-readout"><span>SPECIMEN SCAN · 04 ORDERS</span><strong>10⁻¹⁰ → &lt;10⁻¹⁸ m</strong></div>
          <div className="scan-axis" aria-hidden="true"><i /><i /><i /><i /></div>
          <div className="scan-nodes" aria-hidden="true">
            {scales.map((item, index) => <span key={item.name} style={{ "--node-tone": item.tone } as CSSProperties}><b>{String(index + 1).padStart(2, "0")}</b><i /><small>{item.name}</small></span>)}
          </div>
          <div className="scan-caption">CALIBRATED SIMULATION · NOT TO SCALE</div>
        </div>
      </header>

      <div className="station-tabs" role="tablist" aria-label="Laboratory stations">
        <button className={station === "scale" ? "active" : ""} onClick={() => setStation("scale")}><Atom />Scale explorer<small>Atom → quarks</small></button>
        <button className={station === "forces" ? "active" : ""} onClick={() => setStation("forces")}><Gauge />Force scanner<small>Compare interactions</small></button>
        <button className={station === "collision" ? "active" : ""} onClick={() => setStation("collision")}><Sparkles />Collision event<small>Read detector tracks</small></button>
      </div>

      {station === "scale" && <section className="lab-station scale-station" style={{ "--scale-tone": scales[scale].tone } as CSSProperties}>
        <div className="scale-visual-panel">
          <div className="scale-toolbar">
            <div className="scale-breadcrumb">{scales.map((item, i) => <button key={item.name} disabled={i > scale} onClick={() => changeScale(i)} className={i === scale ? "active" : ""}>{item.name}{i < scales.length - 1 && <ChevronRight />}</button>)}</div>
            <button className={`sound-toggle ${soundEnabled ? "active" : ""}`} aria-pressed={soundEnabled} onClick={() => setSoundEnabled((value) => !value)} title="Toggle scale transition sound cues">
              {soundEnabled ? <Volume2 /> : <VolumeX />}<span>SOUND CUES</span><small>{soundEnabled ? "ON" : "OFF"}</small>
            </button>
          </div>

          <div key={scale} className={`matter-visual scale-${scale}`} aria-live="polite">
            <div className="zoom-readout" aria-hidden="true"><span>MAGNIFICATION</span><strong>{currentScale.factor}</strong></div>
            <div className="focus-rings" aria-hidden="true"><i /><i /><i /></div>

            {scale === 0 && <StatTooltip name="Hydrogen-like atom" symbol="H" rows={[["Scale", "≈10⁻¹⁰ m"], ["Net charge", "neutral"], ["Structure", "nucleus + electron field"]]}>
              <button className="atom-object zoom-target" onClick={() => changeScale(1)} aria-label="Open atom to see nucleus">
                <span className="electron-cloud cloud-a" /><span className="electron-cloud cloud-b" /><span className="electron-cloud cloud-c" />
                <StatTooltip name="Electron" symbol="e⁻" rows={[["Charge", "−1 e"], ["Mass", "0.511 MeV/c²"], ["Spin", "½"]]}><span tabIndex={0} className="electron electron-a" aria-label="Electron statistics" /></StatTooltip>
                <StatTooltip name="Electron" symbol="e⁻" rows={[["Charge", "−1 e"], ["Mass", "0.511 MeV/c²"], ["Spin", "½"]]}><span tabIndex={0} className="electron electron-b" aria-label="Electron statistics" /></StatTooltip>
                <b className="atom-nucleus" /><em>ENTER NUCLEUS</em>
              </button>
            </StatTooltip>}

            {scale === 1 && <div className="nucleus-object zoom-target" aria-label="Atomic nucleus containing protons and neutrons">{Array.from({ length: 14 }, (_, i) => {
              const isProton = i % 2 === 0;
              return <StatTooltip key={i} name={isProton ? "Proton" : "Neutron"} symbol={isProton ? "p" : "n"} rows={isProton ? [["Charge", "+1 e"], ["Mass", "938.27 MeV/c²"], ["Valence", "u u d"]] : [["Charge", "0"], ["Mass", "939.57 MeV/c²"], ["Valence", "u d d"]]}>
                <button onClick={() => isProton && changeScale(2)} className={isProton ? "proton nucleon" : "neutron nucleon"} aria-label={isProton ? "Open proton" : "Inspect neutron"} style={{ "--i": i } as React.CSSProperties}>{isProton ? "p" : "n"}</button>
              </StatTooltip>;
            })}</div>}

            {scale === 2 && <StatTooltip name="Proton" symbol="p" rows={[["Charge", "+1 e"], ["Mass", "938.27 MeV/c²"], ["Valence", "u u d"], ["Spin", "½"]]}>
              <button className="proton-object zoom-target" onClick={() => changeScale(3)} aria-label="Open proton to see quarks"><span className="proton-field" /><b>p</b><em>RESOLVE QUARKS</em></button>
            </StatTooltip>}

            {scale === 3 && <div className="quark-object zoom-target">
              <span className="gluon-string string-a" /><span className="gluon-string string-b" /><span className="gluon-string string-c" />
              <StatTooltip name="Up quark" symbol="u" rows={[["Charge", "+⅔ e"], ["Current mass", "≈2.2 MeV/c²"], ["Spin", "½"], ["Role", "valence quark"]]}><button className="quark up q-a" aria-label="Up quark statistics">u<small>+⅔</small></button></StatTooltip>
              <StatTooltip name="Up quark" symbol="u" rows={[["Charge", "+⅔ e"], ["Current mass", "≈2.2 MeV/c²"], ["Spin", "½"], ["Role", "valence quark"]]}><button className="quark up q-b" aria-label="Up quark statistics">u<small>+⅔</small></button></StatTooltip>
              <StatTooltip name="Down quark" symbol="d" rows={[["Charge", "−⅓ e"], ["Current mass", "≈4.7 MeV/c²"], ["Spin", "½"], ["Role", "valence quark"]]}><button className="quark down q-c" aria-label="Down quark statistics">d<small>−⅓</small></button></StatTooltip>
              <span className="sea-label">GLUON FIELD · DYNAMIC COLOR EXCHANGE</span>
            </div>}
          </div>
        </div>
        <aside className="station-notes"><span className="station-count">0{scale + 1} / 04</span><small>CURRENT SCALE</small><h2>{currentScale.name}</h2><strong>{currentScale.size}</strong><p>{currentScale.description}</p><div className="stat-hint"><Info />Hover or focus a particle to inspect its statistics.</div><div className="interaction-prompt"><MousePointer2 />{currentScale.instruction}</div>{scale > 0 && <button className="button button-ghost" onClick={() => changeScale(0)}><RotateCcw size={15} />Return to atom</button>}</aside>
      </section>}

      {station === "forces" && <section className="lab-station force-station">
        <div className="force-selector">{forces.map((item, i) => <button key={item.name} onClick={() => setForceIndex(i)} className={i === forceIndex ? "active" : ""} style={{ "--force-color": item.color } as React.CSSProperties}><span>{item.name}</span><i><b style={{ width: `${Math.max(item.strength, 3)}%` }} /></i><small>display scale {item.strength}</small></button>)}</div>
        <div className="force-display" style={{ "--force-color": force.color } as React.CSSProperties}><div className={`force-animation force-${forceIndex}`}><span className="source source-a">A</span><span className="exchange"><i /><i /><i /></span><span className="source source-b">B</span></div><div className="force-data"><small>SELECTED INTERACTION</small><h2>{force.name}</h2><dl><div><dt>RANGE</dt><dd>{force.range}</dd></div><div><dt>ACTS ON</dt><dd>{force.acts}</dd></div><div><dt>CARRIER</dt><dd>{force.carrier}</dd></div></dl><p>Bars are an illustrative display scale, not linear absolute strengths. Gravity would be effectively invisible next to the strong interaction on a true linear scale.</p></div></div>
      </section>}

      {station === "collision" && <section className="lab-station collision-station">
        <div className="event-display"><div className="detector-ring ring-one" /><div className="detector-ring ring-two" /><div className="detector-ring ring-three" /><div className="collision-core" />{tracks.map((track, i) => <span key={`${event}-${i}`} className="particle-track" style={{ "--angle": `${track.angle}deg`, "--length": `${track.length}%`, "--curve": `${track.curve}px`, "--track-color": track.color } as React.CSSProperties} />)}<div className="beam-line" /><span className="event-label">pp EVENT · {String(event).padStart(4, "0")}</span></div>
        <aside className="station-notes"><small>SIMULATED COLLIDER EVENT</small><h2>Read tracks, not particles.</h2><p>Detectors record energy deposits and curved charged-particle paths. Reconstruction software infers the short-lived particles that produced them.</p><div className="detector-key"><span><i className="key-cyan" />Charged track</span><span><i className="key-lime" />High-momentum candidate</span><span><i className="key-coral" />Energy deposit</span></div><button className="button button-primary" onClick={() => setEvent((value) => value + 1)}><Zap size={15} />Generate new event</button></aside>
      </section>}
    </div>
  );
}
