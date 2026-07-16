/** Field Atlas particle atlas: specimen cabinet rather than periodic-table imitation. */
import { useMemo, useState } from "react";
import { Atom, CircleDot, ExternalLink, Filter, Orbit, Sparkles, Zap } from "lucide-react";

const atlasImage = "/manus-storage/particle-families_87a8470b.png";

type Particle = { symbol: string; name: string; group: "quark" | "lepton" | "boson"; family: string; charge: string; spin: string; mass: string; forces: string[]; color: string; note: string };
const particles: Particle[] = [
  { symbol: "u", name: "Up quark", group: "quark", family: "Generation I", charge: "+⅔e", spin: "½", mass: "≈2.2 MeV/c²", forces: ["Strong", "EM", "Weak"], color: "#FF846B", note: "Two up quarks and one down quark form a proton’s valence content." },
  { symbol: "d", name: "Down quark", group: "quark", family: "Generation I", charge: "−⅓e", spin: "½", mass: "≈4.7 MeV/c²", forces: ["Strong", "EM", "Weak"], color: "#FFC85C", note: "One up quark and two down quarks form a neutron’s valence content." },
  { symbol: "c", name: "Charm quark", group: "quark", family: "Generation II", charge: "+⅔e", spin: "½", mass: "≈1.27 GeV/c²", forces: ["Strong", "EM", "Weak"], color: "#FF846B", note: "A heavier up-type quark found in short-lived hadrons." },
  { symbol: "s", name: "Strange quark", group: "quark", family: "Generation II", charge: "−⅓e", spin: "½", mass: "≈93 MeV/c²", forces: ["Strong", "EM", "Weak"], color: "#FFC85C", note: "Its unexpectedly long-lived hadrons inspired the name ‘strangeness’." },
  { symbol: "t", name: "Top quark", group: "quark", family: "Generation III", charge: "+⅔e", spin: "½", mass: "≈172.7 GeV/c²", forces: ["Strong", "EM", "Weak"], color: "#FF846B", note: "The heaviest known elementary particle; it decays before forming hadrons." },
  { symbol: "b", name: "Bottom quark", group: "quark", family: "Generation III", charge: "−⅓e", spin: "½", mass: "≈4.18 GeV/c²", forces: ["Strong", "EM", "Weak"], color: "#FFC85C", note: "Its decays are precision probes of flavor physics and CP violation." },
  { symbol: "e", name: "Electron", group: "lepton", family: "Generation I", charge: "−e", spin: "½", mass: "0.511 MeV/c²", forces: ["EM", "Weak"], color: "#6DE7FF", note: "A stable lepton that controls atomic chemistry and electric current." },
  { symbol: "νe", name: "Electron neutrino", group: "lepton", family: "Generation I", charge: "0", spin: "½", mass: "Very small", forces: ["Weak"], color: "#69E1C2", note: "Produced in beta processes and solar fusion; it changes flavor while traveling." },
  { symbol: "μ", name: "Muon", group: "lepton", family: "Generation II", charge: "−e", spin: "½", mass: "105.7 MeV/c²", forces: ["EM", "Weak"], color: "#6DE7FF", note: "A heavier electron-like particle abundant in cosmic-ray showers." },
  { symbol: "νμ", name: "Muon neutrino", group: "lepton", family: "Generation II", charge: "0", spin: "½", mass: "Very small", forces: ["Weak"], color: "#69E1C2", note: "Detected in accelerator beams and atmospheric-neutrino experiments." },
  { symbol: "τ", name: "Tau", group: "lepton", family: "Generation III", charge: "−e", spin: "½", mass: "1.777 GeV/c²", forces: ["EM", "Weak"], color: "#6DE7FF", note: "The heaviest charged lepton, with many possible decay channels." },
  { symbol: "ντ", name: "Tau neutrino", group: "lepton", family: "Generation III", charge: "0", spin: "½", mass: "Very small", forces: ["Weak"], color: "#69E1C2", note: "The last Standard Model fermion to be directly detected." },
  { symbol: "γ", name: "Photon", group: "boson", family: "Gauge boson", charge: "0", spin: "1", mass: "0", forces: ["EM carrier"], color: "#6DE7FF", note: "The massless quantum of the electromagnetic field." },
  { symbol: "g", name: "Gluon", group: "boson", family: "Gauge boson", charge: "0 electric", spin: "1", mass: "0", forces: ["Strong carrier"], color: "#FFC85C", note: "Eight gluon states carry color and bind quarks through QCD." },
  { symbol: "W±", name: "W bosons", group: "boson", family: "Gauge boson", charge: "±e", spin: "1", mass: "≈80.4 GeV/c²", forces: ["Weak carrier"], color: "#B89BFF", note: "Charged weak bosons change quark or lepton flavor." },
  { symbol: "Z", name: "Z boson", group: "boson", family: "Gauge boson", charge: "0", spin: "1", mass: "≈91.2 GeV/c²", forces: ["Weak carrier"], color: "#B89BFF", note: "The neutral weak gauge boson mediates neutral-current interactions." },
  { symbol: "H", name: "Higgs boson", group: "boson", family: "Scalar boson", charge: "0", spin: "0", mass: "≈125.3 GeV/c²", forces: ["Higgs coupling"], color: "#D9FF66", note: "A quantum excitation of the Higgs field, observed in 2012." },
];

export default function Atlas() {
  const [filter, setFilter] = useState<"all" | Particle["group"]>("all");
  const [selected, setSelected] = useState<Particle>(particles[0]);
  const visible = useMemo(() => filter === "all" ? particles : particles.filter((p) => p.group === filter), [filter]);

  return (
    <div className="page atlas-page">
      <header className="atlas-hero">
        <img src={atlasImage} alt="Abstract luminous particle field specimens organized in three families" />
        <div className="atlas-hero-overlay"><div className="eyebrow"><Atom size={15} /> INTERACTIVE REFERENCE</div><h1>The particle<br /><em>field atlas.</em></h1><p>Select a specimen to compare its charge, spin, mass scale, family, and interactions.</p></div>
      </header>

      <section className="atlas-workbench">
        <div className="atlas-toolbar"><span><Filter size={15} /> FILTER FIELD</span>{(["all", "quark", "lepton", "boson"] as const).map((item) => <button key={item} onClick={() => setFilter(item)} className={filter === item ? "active" : ""}>{item === "all" ? "All particles" : `${item}s`}</button>)}</div>

        <div className="atlas-grid-layout">
          <div className="particle-grid" aria-label="Standard Model particles">
            {visible.map((particle) => <button key={particle.name} onClick={() => setSelected(particle)} className={`particle-tile ${selected.name === particle.name ? "selected" : ""}`} style={{ "--particle-color": particle.color } as React.CSSProperties}>
              <small>{particle.family}</small><strong>{particle.symbol}</strong><span>{particle.name}</span><i>{particle.charge}</i>
            </button>)}
          </div>

          <aside className="particle-inspector" style={{ "--particle-color": selected.color } as React.CSSProperties}>
            <div className="specimen-orbit"><span>{selected.symbol}</span><i /><i /></div>
            <small>SELECTED SPECIMEN · {selected.group.toUpperCase()}</small><h2>{selected.name}</h2><p>{selected.note}</p>
            <dl><div><dt><Zap size={15} />CHARGE</dt><dd>{selected.charge}</dd></div><div><dt><Orbit size={15} />SPIN</dt><dd>{selected.spin}</dd></div><div><dt><CircleDot size={15} />MASS</dt><dd>{selected.mass}</dd></div><div><dt><Sparkles size={15} />FAMILY</dt><dd>{selected.family}</dd></div></dl>
            <div className="force-tags">{selected.forces.map((force) => <span key={force}>{force}</span>)}</div>
          </aside>
        </div>
      </section>

      <footer className="atlas-source"><p>Mass values are rounded reference scales; quark masses depend on the renormalization convention. Neutrino absolute masses remain unknown.</p><a href="https://pdg.lbl.gov/" target="_blank" rel="noreferrer">Particle Data Group reference <ExternalLink size={13} /></a></footer>
    </div>
  );
}
