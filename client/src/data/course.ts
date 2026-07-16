export type QuizQuestion = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export type Lesson = {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  duration: string;
  color: string;
  objectives: string[];
  intuition: string;
  explanation: string;
  connections: string;
  equation: string;
  equationNotes: string[];
  practical: string;
  history: string;
  misconceptions: { myth: string; correction: string }[];
  recap: string[];
  quiz: QuizQuestion[];
  sources: { label: string; url: string }[];
};

const cernSM = { label: "CERN · The Standard Model", url: "https://home.cern/science/physics/standard-model/" };
const openStaxSM = { label: "OpenStax · The Standard Model", url: "https://openstax.org/books/university-physics-volume-3/pages/11-5-the-standard-model" };
const openStaxForces = { label: "OpenStax · Four Fundamental Forces", url: "https://openstax.org/books/physics/pages/23-1-the-four-fundamental-forces" };
const cernHiggs = { label: "CERN · The Higgs Boson", url: "https://home.cern/science/physics/higgs-boson/" };
const nasaDM = { label: "NASA · Dark Matter", url: "https://science.nasa.gov/dark-matter/" };
const nasaDE = { label: "NASA · Dark Energy", url: "https://science.nasa.gov/dark-energy/" };

export const lessons: Lesson[] = [
  {
    id: 1,
    slug: "what-physics-describes",
    title: "What Physics Is Trying to Describe",
    shortTitle: "The physical picture",
    subtitle: "From observation to testable models—and the place of the Standard Model.",
    duration: "28 min",
    color: "#D9FF66",
    objectives: ["Distinguish observations, models, and theories", "Recognize fundamental and emergent descriptions", "Place the Standard Model within the larger map of physics"],
    intuition: "Physics searches for compact patterns that connect many observations. A good theory does more than name what happened: it specifies what exists, how it can change, what remains conserved, and what a new experiment should observe.",
    explanation: "Measurements become data; models organize patterns in those data; theories connect many models through a coherent framework. Different frameworks have domains. Newtonian mechanics is excellent for ordinary motion, quantum theory is needed at atomic scales, and relativity becomes essential at high speed or in strong gravity. The Standard Model is the quantum framework for known elementary particles and three interactions: electromagnetic, weak, and strong.",
    connections: "The upward support force on a resting book is a useful example of layers. At the everyday level it is a contact force. Microscopically it emerges mainly from electromagnetic interactions and quantum restrictions among electrons. A macroscopic description can be valid without being fundamental.",
    equation: "v_avg = Δx / Δt",
    equationNotes: ["v_avg is average velocity", "Δx is displacement: final position minus initial position", "Δt is elapsed time", "The structure ‘change per time’ will recur in acceleration, current, and decay rates"],
    practical: "If a train changes position by 120 m in 10 s, its average velocity is 12 m/s. The equation sharpens the intuitive idea of ‘how quickly position changes’ into a testable quantity.",
    history: "Newton connected falling objects with planetary motion. Maxwell connected electricity, magnetism, and light. Twentieth-century quantum theory and relativity then revealed where classical descriptions cease to be sufficient.",
    misconceptions: [
      { myth: "A scientific theory is only a guess.", correction: "A theory is a structured, testable explanatory framework supported and constrained by evidence." },
      { myth: "A successful theory must explain everything.", correction: "A theory can be exceptionally reliable within a domain while remaining incomplete outside it." }
    ],
    recap: ["Physics builds quantitative, testable connections among observations.", "Descriptions can be fundamental or emergent.", "The Standard Model covers particles and three interactions, but not gravity."],
    quiz: [
      { question: "Which sequence best represents the working cycle of physics?", options: ["Believe → calculate → defend", "Observe → model → predict → test", "Name → memorize → repeat", "Measure → stop"], answer: 1, explanation: "Physics turns observations into models whose predictions can be tested." },
      { question: "Why is a table’s support force not a fifth fundamental force?", options: ["It is imaginary", "It emerges from deeper electromagnetic and quantum behavior", "It is gravity", "It only acts indoors"], answer: 1, explanation: "Support is an effective macroscopic description of microscopic interactions." },
      { question: "Which interaction is omitted from the Standard Model?", options: ["Electromagnetism", "Strong", "Weak", "Gravity"], answer: 3, explanation: "Gravity is described by general relativity, not by the Standard Model." },
      { question: "In v_avg = Δx/Δt, what does Δ mean?", options: ["Maximum", "Change in", "Uncertainty only", "Multiply"], answer: 1, explanation: "Delta here denotes the difference between final and initial values." },
      { question: "What makes a model scientifically useful?", options: ["It cannot be questioned", "It predicts testable outcomes", "It has no mathematics", "It explains every scale"], answer: 1, explanation: "Testable consequences allow evidence to support, restrict, or reject a model." }
    ],
    sources: [cernSM, openStaxSM]
  },
  {
    id: 2,
    slug: "atoms-to-quarks",
    title: "Matter: From Atoms to Quarks",
    shortTitle: "Atoms to quarks",
    subtitle: "Open ordinary matter layer by layer and identify what is fundamental.",
    duration: "34 min",
    color: "#FF846B",
    objectives: ["Describe atomic and nuclear structure", "State the quark content of protons and neutrons", "Distinguish composite particles from elementary particles"],
    intuition: "A material can look continuous at human scale while being structured at smaller scales. Zooming inward reveals atoms, then nuclei and electrons, then protons and neutrons, and finally quarks inside the nucleons.",
    explanation: "Atoms contain a tiny nucleus surrounded by an electron quantum state. The nucleus contains protons and neutrons, together called nucleons. A proton is made of two up quarks and one down quark (uud); a neutron contains one up and two down quarks (udd). Electrons are leptons and, as far as experiments show, are elementary. Quarks are never observed as isolated free particles under ordinary conditions because of color confinement.",
    connections: "The periodic table is organized by proton number, but chemistry is governed mainly by electron structure. Nuclear identity and chemical behavior therefore arise from different layers of the same atom.",
    equation: "Q_proton = 2(+2/3)e + (−1/3)e = +e",
    equationNotes: ["Q_proton is proton electric charge", "Up quarks carry +2/3 of the elementary charge e", "Down quarks carry −1/3 e", "Fractional quark charges combine to integer charges in ordinary hadrons"],
    practical: "Changing the number of protons changes the element. Changing the number of neutrons creates an isotope. Rearranging electrons changes chemical states or creates ions without changing the nucleus.",
    history: "Dalton’s atoms were followed by Thomson’s electron, Rutherford’s nucleus, Chadwick’s neutron, and deep-inelastic scattering evidence that nucleons contain point-like constituents identified with quarks.",
    misconceptions: [
      { myth: "Electrons orbit nuclei like tiny planets.", correction: "Atomic electrons occupy quantum states described by probability amplitudes, not classical circular paths." },
      { myth: "Protons and neutrons are elementary.", correction: "Both are composite hadrons made of quarks and gluon fields." }
    ],
    recap: ["Atoms contain electrons and nuclei.", "Nuclei contain protons and neutrons.", "Protons are uud; neutrons are udd; electrons are elementary leptons."],
    quiz: [
      { question: "Which sequence correctly zooms from ordinary matter toward a fundamental constituent?", options: ["Atom → nucleus → proton → quark", "Atom → proton → nucleus → electron", "Nucleus → atom → quark → proton", "Quark → proton → atom → nucleus"], answer: 0, explanation: "An atom contains a nucleus; the nucleus contains protons and neutrons; protons and neutrons contain quarks." },
      { question: "What is the valence-quark content of a proton?", options: ["udd", "uud", "uuu", "ddd"], answer: 1, explanation: "A proton contains two up valence quarks and one down valence quark. Their fractional charges combine to +e." },
      { question: "Why do we not normally observe a single isolated quark?", options: ["Quarks carry no energy", "Color confinement", "Gravity hides them", "Quarks are only mathematical symbols"], answer: 1, explanation: "The strong interaction confines color-charged quarks into color-neutral composite particles." }
    ],
    sources: [cernSM, openStaxForces]
  },
  {
    id: 3,
    slug: "what-is-a-field",
    title: "What Is a Field?",
    shortTitle: "Fields",
    subtitle: "Replace action at a distance with physical quantities defined throughout spacetime.",
    duration: "31 min",
    color: "#6DE7FF",
    objectives: ["Define scalar and vector fields", "Relate fields to forces", "Prepare for the quantum-field picture"],
    intuition: "A field is a rule assigning a physical quantity to every point in a region. A weather map assigns temperature or wind to locations. In physics, gravitational and electric fields describe what influence a test object would experience at each position.",
    explanation: "A scalar field assigns one number, such as temperature. A vector field assigns magnitude and direction, such as the electric field. Fields can carry energy and momentum and evolve in time. In classical electromagnetism, electric and magnetic fields are physical dynamical entities; in quantum field theory, every fundamental particle type is associated with a quantum field.",
    connections: "Newtonian gravity and electrostatics both use fields that point radially around point sources. Their similar geometry produces inverse-square behavior, but the source properties and modern theories differ.",
    equation: "F = qE",
    equationNotes: ["F is the electric force on a test particle", "q is the particle’s electric charge", "E is the electric field at the particle’s location", "The field exists as part of the description even before a chosen test charge is placed there"],
    practical: "A charged particle released in a known electric field accelerates according to its charge-to-mass ratio. Reversing the sign of charge reverses the force direction while leaving the field unchanged.",
    history: "Faraday emphasized lines of force; Maxwell turned the field picture into equations that unified electricity, magnetism, and light. Einstein later described gravity geometrically using spacetime rather than a Newtonian force field.",
    misconceptions: [
      { myth: "A field is only a drawing of arrows.", correction: "Arrows visualize a field; the field is the physical quantity represented by the mathematical assignment." },
      { myth: "Fields require material fluid filling space.", correction: "A field is not an ordinary substance, though it can carry energy and have measurable effects." }
    ],
    recap: ["Fields assign quantities throughout space and time.", "Scalar fields give numbers; vector fields give magnitude and direction.", "Particles will later be understood as quantum-field excitations."],
    quiz: [
      { question: "Which is a scalar field?", options: ["Temperature at each point", "Wind velocity", "Electric field", "Momentum direction"], answer: 0, explanation: "Temperature assigns one number to each location." },
      { question: "In F = qE, reversing q does what?", options: ["Removes E", "Reverses F", "Doubles space", "Changes field source automatically"], answer: 1, explanation: "The force direction reverses for opposite electric charge." },
      { question: "A vector field assigns…", options: ["Only color", "Magnitude and direction", "Only time", "A particle name"], answer: 1, explanation: "Vectors contain both magnitude and direction." },
      { question: "Who developed the field picture into a unified theory of light and electromagnetism?", options: ["Dalton", "Maxwell", "Chadwick", "Hubble"], answer: 1, explanation: "Maxwell’s equations unified electric and magnetic phenomena with light." },
      { question: "In quantum field theory, a particle is best introduced as…", options: ["A miniature planet", "A quantized field excitation", "An empty point with no field", "A classical wave only"], answer: 1, explanation: "Particle states are quantized excitations of underlying fields." }
    ],
    sources: [openStaxSM, openStaxForces]
  },
  {
    id: 4,
    slug: "four-fundamental-forces",
    title: "The Four Fundamental Forces",
    shortTitle: "Four forces",
    subtitle: "Compare source, strength, range, carrier, and physical role.",
    duration: "36 min",
    color: "#FFC85C",
    objectives: ["Compare all four interactions", "Identify established carrier particles", "Explain why everyday forces reduce mainly to gravity and electromagnetism"],
    intuition: "Nature displays countless named forces, but current physics traces them to four fundamental interactions: gravity, electromagnetism, strong, and weak. They differ not only in strength but in what they act on, their range, and their mathematical structure.",
    explanation: "Gravity acts on energy-momentum and dominates astronomical structure. Electromagnetism acts on electric charge and governs light, chemistry, and most contact forces. The strong interaction acts on color charge, binding quarks and underpinning nuclear binding. The weak interaction changes particle flavor and enables processes such as beta decay. The Standard Model includes the latter three; gravity is described separately by general relativity.",
    connections: "Gravity and electromagnetism are long range, yet electromagnetism often cancels in bulk matter because positive and negative charge can balance. Gravity has one effective sign for ordinary matter, so its tiny effects accumulate across planets and stars.",
    equation: "F ∝ 1 / r²",
    equationNotes: ["F is force magnitude", "r is source separation", "The relation applies to ideal point sources in Newtonian gravity and electrostatics", "The inverse square reflects flux spreading over spherical area 4πr²"],
    practical: "A small magnet can lift a paper clip against the gravity of the entire Earth, showing gravity’s weakness at particle scale. Yet planets are nearly electrically neutral, allowing cumulative gravity to dominate their motion.",
    history: "Newton formulated universal gravitation; Maxwell unified electromagnetism; twentieth-century nuclear and particle experiments revealed the strong and weak interactions.",
    misconceptions: [
      { myth: "The weak force is weaker than gravity.", correction: "At particle scale gravity is far weaker; ‘weak’ primarily contrasts it with strong and electromagnetic interactions." },
      { myth: "The graviton is a discovered carrier.", correction: "A graviton is hypothetical; no quantum carrier of gravity has been observed." }
    ],
    recap: ["Four interactions underlie known forces.", "The Standard Model contains strong, weak, and electromagnetic interactions.", "Range, source, and structure matter as much as relative strength."],
    quiz: [
      { question: "Which interaction governs chemistry?", options: ["Strong", "Electromagnetic", "Weak", "Gravity alone"], answer: 1, explanation: "Chemical bonds arise from electromagnetic and quantum behavior of electrons and nuclei." },
      { question: "Which carrier is hypothetical?", options: ["Photon", "Gluon", "W boson", "Graviton"], answer: 3, explanation: "The graviton has not been observed." },
      { question: "Why does gravity dominate planetary motion?", options: ["It is strongest microscopically", "Mass effects accumulate while charge often cancels", "Photons stop", "Planets have color charge"], answer: 1, explanation: "Neutrality suppresses bulk electromagnetism, while gravity adds over all energy-mass." },
      { question: "Which interaction can change particle flavor?", options: ["Weak", "Gravity", "Classical magnetism", "Strong only"], answer: 0, explanation: "Weak charged-current interactions transform quark and lepton flavors." },
      { question: "Which three interactions are in the Standard Model?", options: ["Gravity, EM, strong", "EM, strong, weak", "Gravity, weak, strong", "All four"], answer: 1, explanation: "Gravity remains outside the Standard Model." }
    ],
    sources: [cernSM, openStaxForces]
  },
  {
    id: 5,
    slug: "electromagnetism",
    title: "Electromagnetism in Depth",
    shortTitle: "Electromagnetism",
    subtitle: "Charge, fields, photons, and the first great unification.",
    duration: "39 min",
    color: "#6DE7FF",
    objectives: ["Relate electric and magnetic fields", "Use Coulomb’s law conceptually", "Connect classical fields to photons"],
    intuition: "Electricity, magnetism, and light appear different in daily life but are different behaviors of one electromagnetic field. Changing electric fields produce magnetic fields, changing magnetic fields produce electric fields, and together they can propagate as light.",
    explanation: "Electric charge comes in positive and negative forms. Like charges repel and opposite charges attract. Maxwell’s equations join electric and magnetic fields and predict waves traveling at the speed of light. Quantum electrodynamics describes electromagnetic interactions through the photon field; photons are real detectable quanta of light, while internal exchange lines in calculations represent interaction contributions rather than tiny visible projectiles.",
    connections: "Coulomb’s law mirrors Newtonian gravity mathematically through 1/r². The common form reflects three-dimensional geometry, while opposite charge signs, gauge symmetry, and quantum carriers reveal deeper physical differences.",
    equation: "F_E = k |q₁q₂| / r²",
    equationNotes: ["F_E is electric-force magnitude", "q₁ and q₂ are charges", "r is their separation", "k is Coulomb’s constant", "The sign combination determines attraction or repulsion; the displayed equation gives magnitude"],
    practical: "Static cling, lightning, magnets, chemical bonding, friction, touch, radio, microwaves, visible light, and X-rays are all electromagnetic phenomena at different scales or frequencies.",
    history: "Ørsted linked current to magnetism; Faraday developed induction and field lines; Maxwell unified the laws and identified light as an electromagnetic wave; QED later supplied the quantum description.",
    misconceptions: [
      { myth: "Photons carry only visible light.", correction: "All electromagnetic radiation—from radio waves to gamma rays—is quantized into photons." },
      { myth: "Magnetism is unrelated to electricity.", correction: "They are aspects of one electromagnetic field and transform into one another between reference frames." }
    ],
    recap: ["Electricity, magnetism, and light are unified.", "Charge can attract or repel.", "The photon is the electromagnetic gauge boson."],
    quiz: [
      { question: "What did Maxwell’s theory identify light as?", options: ["A sound wave", "An electromagnetic wave", "A gravity wave", "A fluid"], answer: 1, explanation: "Coupled electric and magnetic fields propagate as electromagnetic waves." },
      { question: "Like electric charges…", options: ["Always attract", "Repel", "Have no field", "Become neutrons"], answer: 1, explanation: "Charges with the same sign repel." },
      { question: "Which particle is the electromagnetic gauge boson?", options: ["Gluon", "Photon", "Electron", "Higgs"], answer: 1, explanation: "The photon is the quantum of the electromagnetic field." },
      { question: "Why is Coulomb’s force inverse-square?", options: ["Because charge disappears", "Flux spreads over spherical area", "Because time is squared", "Because photons have mass"], answer: 1, explanation: "A sphere’s area grows as r², diluting radial flux." },
      { question: "Which is not electromagnetic radiation?", options: ["Radio", "Visible light", "X-rays", "Sound in air"], answer: 3, explanation: "Sound is a mechanical disturbance in matter." }
    ],
    sources: [openStaxForces, openStaxSM]
  },
  {
    id: 6,
    slug: "gravity-difference",
    title: "Gravity and Why It Is Different",
    shortTitle: "Gravity",
    subtitle: "From Newton’s force to Einstein’s curved spacetime—and the quantum gap.",
    duration: "41 min",
    color: "#A7B0C8",
    objectives: ["Compare Newtonian and relativistic gravity", "Explain the equivalence principle", "State why gravity lies outside the Standard Model"],
    intuition: "An astronaut in free fall feels weightless not because gravity vanished, but because astronaut and spacecraft follow the same natural path through spacetime. Einstein turned that observation into a geometric theory.",
    explanation: "Newton models gravity as an attractive force between masses. General relativity describes energy and momentum shaping spacetime geometry, while objects follow the straightest available paths in that curved geometry. This theory excels for planets, black holes, gravitational waves, and cosmology. The Standard Model is a quantum field theory on spacetime; straightforwardly quantizing Einstein’s dynamical spacetime produces severe high-energy difficulties, and no complete experimentally confirmed quantum gravity theory exists.",
    connections: "The Newtonian equation reappears as a low-speed, weak-field limit of general relativity. New theories often contain old successful theories as approximations rather than erasing them.",
    equation: "F_G = G m₁m₂ / r²",
    equationNotes: ["F_G is Newtonian gravitational-force magnitude", "m₁ and m₂ are masses", "r is separation", "G is the gravitational constant", "Use this approximation for weak fields and speeds far below light"],
    practical: "GPS timing requires relativistic corrections. Near Earth’s surface Newtonian equations are usually sufficient; around compact objects or for precision clocks, spacetime curvature matters.",
    history: "Newton unified terrestrial and celestial mechanics. Einstein’s equivalence principle led to general relativity in 1915. Gravitational waves were directly detected a century later.",
    misconceptions: [
      { myth: "Gravity is absent from particle physics because it is unimportant.", correction: "It is negligible in many collider processes but central to cosmology and the unresolved quantum-gravity problem." },
      { myth: "Curved-spacetime pictures mean space bends into an external dimension.", correction: "Curvature is intrinsic and is defined through measurements within spacetime." }
    ],
    recap: ["Newtonian gravity is an approximation to general relativity.", "General relativity makes spacetime dynamical.", "No confirmed quantum theory unifies gravity with the Standard Model."],
    quiz: [
      { question: "Why does an astronaut feel weightless in orbit?", options: ["There is no gravity", "Astronaut and spacecraft are in free fall", "Mass becomes zero", "The weak force cancels gravity"], answer: 1, explanation: "Both follow nearby free-fall trajectories." },
      { question: "General relativity describes gravity primarily as…", options: ["Photon exchange", "Spacetime geometry", "Air pressure", "Color charge"], answer: 1, explanation: "Energy-momentum and spacetime geometry are dynamically related." },
      { question: "When is Newtonian gravity usually adequate?", options: ["Weak fields and low speeds", "Inside every black hole", "At the Planck scale", "Only for atoms"], answer: 0, explanation: "It is the weak-field, low-speed approximation." },
      { question: "Why is gravity outside the Standard Model?", options: ["It has no effects", "A confirmed compatible quantum formulation is missing", "It is electromagnetic", "It acts only on stars"], answer: 1, explanation: "General relativity and the Standard Model have not been completed into one tested quantum framework." },
      { question: "Which technology needs relativistic timing corrections?", options: ["GPS", "A wooden ruler", "A balance scale only", "A paper clip"], answer: 0, explanation: "Satellite and ground clocks experience different relativistic effects." }
    ],
    sources: [cernSM, openStaxForces]
  },
  {
    id: 7,
    slug: "strong-qcd",
    title: "Strong Interaction and Quantum Chromodynamics",
    shortTitle: "Strong & QCD",
    subtitle: "Color charge, gluons, confinement, and the hidden energy inside matter.",
    duration: "44 min",
    color: "#FFC85C",
    objectives: ["Define color charge", "Explain confinement and asymptotic freedom", "Distinguish fundamental and residual strong interactions"],
    intuition: "Pulling quarks apart does not weaken their connection like stretching two magnets apart. The gluon field stores increasing energy until creating new quark–antiquark pairs becomes favorable, producing new color-neutral particles rather than an isolated quark.",
    explanation: "Quantum chromodynamics (QCD) is the gauge theory of color charge. Quarks carry color; gluons carry combinations of color and anticolor and therefore interact with one another. At very short distances or high energies, the effective coupling becomes weaker—an effect called asymptotic freedom. At larger distances, confinement dominates. Protons and neutrons are color-neutral hadrons, and the force binding nuclei is a residual effect of QCD.",
    connections: "Unlike photons, gluons carry the charge of their own interaction. This self-interaction helps produce QCD’s confinement behavior and makes the theory qualitatively different from electromagnetism.",
    equation: "E_proton ≈ E_quark motion + E_gluon fields + small quark masses",
    equationNotes: ["This is a conceptual energy budget, not a precision calculation", "Most proton mass comes from QCD energy", "The Higgs field gives quarks their rest masses, but those masses are a small part of the proton total"],
    practical: "High-energy collisions produce jets: narrow sprays of hadrons that preserve information about an initiating quark or gluon even though isolated colored particles never reach the detector.",
    history: "The quark model organized hadrons in the 1960s. Deep-inelastic scattering revealed point-like constituents. QCD and asymptotic freedom supplied the dynamical theory in the 1970s.",
    misconceptions: [
      { myth: "Color charge is literal visible color.", correction: "It is a three-valued quantum property named by analogy; it has no visual color." },
      { myth: "The Higgs field supplies almost all proton mass.", correction: "Most proton mass is QCD energy from quark and gluon dynamics." }
    ],
    recap: ["QCD describes color charge and gluons.", "Gluons self-interact.", "Asymptotic freedom at short distance and confinement at long distance are defining features."],
    quiz: [
      { question: "What charge does QCD describe?", options: ["Electric", "Color", "Mass", "Temperature"], answer: 1, explanation: "Color charge is the source property of the strong interaction." },
      { question: "Why do gluons interact with each other?", options: ["They carry color charge", "They have electric charge", "They are atoms", "Gravity forces them"], answer: 0, explanation: "Gluons themselves carry the QCD charge." },
      { question: "What is asymptotic freedom?", options: ["Quarks leave hadrons", "QCD coupling weakens at very short distances", "All forces vanish", "Nuclei lose protons"], answer: 1, explanation: "At high energies/short distances, quarks behave more nearly free." },
      { question: "What do quarks and gluons produce in detectors?", options: ["Isolated colored dots", "Hadron jets", "Only photons", "No signal"], answer: 1, explanation: "Hadronization turns colored partons into jets of color-neutral hadrons." },
      { question: "Most proton mass arises from…", options: ["Electron mass", "QCD energy", "Dark energy", "Gravity"], answer: 1, explanation: "Quark motion and gluon-field energy dominate the proton mass budget." }
    ],
    sources: [cernSM, openStaxSM]
  },
  {
    id: 8,
    slug: "weak-radioactivity",
    title: "Weak Interaction and Radioactive Decay",
    shortTitle: "Weak interaction",
    subtitle: "How particles change identity and stars turn protons into new nuclei.",
    duration: "42 min",
    color: "#B89BFF",
    objectives: ["Describe beta decay at quark level", "Identify W and Z bosons", "Connect weak interactions to stellar processes and neutrinos"],
    intuition: "The weak interaction is less about holding structures together and more about enabling transformations. It can change one quark flavor into another, allowing a neutron to become a proton.",
    explanation: "In beta-minus decay, a down quark changes into an up quark while emitting a W⁻ boson; the W⁻ produces an electron and an electron antineutrino. At the hadron level, a neutron becomes a proton. W and Z bosons are massive, helping make the weak interaction very short-ranged. Charged-current W interactions change flavor; neutral-current Z interactions can transfer momentum without changing electric charge.",
    connections: "Weak processes help initiate the proton–proton chain in the Sun and create neutrinos. Their short range connects to the large masses of W and Z bosons, which in turn connects to the Higgs mechanism.",
    equation: "n → p + e⁻ + ν̄ₑ",
    equationNotes: ["n is a neutron", "p is a proton", "e⁻ is an electron", "ν̄ₑ is an electron antineutrino", "Electric charge, energy, momentum, and lepton number are conserved in the complete process"],
    practical: "Beta decay is used in radiometric dating, medical tracers, and nuclear science. Neutrinos from the Sun can cross enormous amounts of matter because they interact only weakly.",
    history: "Fermi developed an early theory of beta decay. Pauli proposed the neutrino to preserve conservation laws. W and Z bosons were discovered at CERN in 1983.",
    misconceptions: [
      { myth: "A neutron is an electron trapped inside a proton.", correction: "A neutron is a udd quark system; beta decay creates an electron through a weak interaction." },
      { myth: "Radioactivity means matter is violating conservation of energy.", correction: "The complete set of decay products conserves energy and momentum." }
    ],
    recap: ["The weak interaction changes flavor.", "W and Z bosons mediate weak processes.", "Beta decay connects quark transformation to observable radioactivity."],
    quiz: [
      { question: "At quark level in beta-minus decay, what happens?", options: ["u → d", "d → u", "e → proton", "gluon → atom"], answer: 1, explanation: "A down quark becomes an up quark via a W⁻ interaction." },
      { question: "Which products accompany the proton?", options: ["Electron and electron antineutrino", "Two photons only", "Muon and gluon", "Higgs and positron"], answer: 0, explanation: "The full decay is n → p + e⁻ + ν̄ₑ." },
      { question: "Why is the weak interaction short-ranged?", options: ["W and Z bosons are massive", "It has no field", "Electrons block it", "Space is too small"], answer: 0, explanation: "Massive mediators produce a short characteristic range." },
      { question: "Which weak boson is electrically neutral?", options: ["W⁺", "W⁻", "Z⁰", "Photon"], answer: 2, explanation: "The Z boson has zero electric charge." },
      { question: "Why was the neutrino proposed?", options: ["To remove charge", "To preserve conservation laws in beta decay", "To explain color", "To create gravity"], answer: 1, explanation: "Missing energy, momentum, and angular momentum motivated the neutrino." }
    ],
    sources: [openStaxSM, cernSM]
  },
  {
    id: 9,
    slug: "quantum-fields",
    title: "Quantum Fields",
    shortTitle: "Quantum fields",
    subtitle: "A universe made of fields whose excitations appear as particles.",
    duration: "46 min",
    color: "#69E1C2",
    objectives: ["Explain particles as field excitations", "Relate quantization to discrete outcomes", "Use virtual-particle language cautiously"],
    intuition: "A quantum field is not a collection of beads. It is a physical system extending through space, with allowed excitations that arrive in discrete quanta. An electron is a quantum of the electron field; a photon is a quantum of the electromagnetic field.",
    explanation: "Quantum field theory combines quantum principles with special relativity and allows particles to be created and destroyed while conserved quantities remain balanced. Fields have a lowest-energy vacuum state, but the vacuum is not identical to classical nothingness. Interactions are encoded in the theory’s terms and can be visualized with Feynman diagrams. Internal ‘virtual particle’ lines are calculation elements and should not be imagined as directly observable temporary objects with arbitrary behavior.",
    connections: "The classical electric field emerges from suitable quantum states of the photon field. Quantum theory does not erase classical fields; it explains when and why classical behavior is an effective approximation.",
    equation: "E = h f",
    equationNotes: ["E is the energy of one photon", "h is Planck’s constant", "f is frequency", "Energy exchange occurs in quanta whose size grows with frequency"],
    practical: "A red photon carries less energy than a blue photon because it has lower frequency. Increasing light intensity usually increases photon number; changing color changes energy per photon.",
    history: "Planck introduced energy quanta; Einstein applied them to light; Dirac and others developed relativistic quantum fields; modern QFT became the language of particle physics.",
    misconceptions: [
      { myth: "Quantum fields are ordinary material fluids.", correction: "They are fundamental quantum systems with no requirement to behave like a classical substance." },
      { myth: "Virtual particles can be directly detected popping from empty space.", correction: "Internal diagram lines are not asymptotic detectable particles and depend on the calculation’s representation." }
    ],
    recap: ["Fields are primary in the Standard Model description.", "Particles are quantized excitations.", "QFT permits creation and annihilation while preserving conservation laws."],
    quiz: [
      { question: "A photon is a quantum of which field?", options: ["Electron", "Electromagnetic", "Higgs only", "Gravity"], answer: 1, explanation: "Photons are excitations of the electromagnetic field." },
      { question: "What does E = hf imply?", options: ["Higher frequency photons have more energy", "All photons have equal energy", "Frequency removes energy", "Only matter has quanta"], answer: 0, explanation: "Photon energy is proportional to frequency." },
      { question: "Why is QFT needed for particle physics?", options: ["It forbids particle creation", "It combines quantum theory with special relativity and variable particle number", "It replaces experiments", "It describes only fluids"], answer: 1, explanation: "Relativistic reactions can create and annihilate particles." },
      { question: "A virtual particle in a Feynman diagram is…", options: ["A directly photographed object", "An internal element of a perturbative calculation", "A hidden atom", "Always faster than light"], answer: 1, explanation: "Internal lines encode contributions to an amplitude, not free detected particles." },
      { question: "Does the quantum field picture eliminate classical fields?", options: ["Yes, completely", "No, classical behavior can emerge as an approximation", "Only gravity remains", "Only at night"], answer: 1, explanation: "Classical fields arise in appropriate limits and states." }
    ],
    sources: [openStaxSM, cernSM]
  },
  {
    id: 10,
    slug: "gauge-bosons",
    title: "Gauge Bosons",
    shortTitle: "Gauge bosons",
    subtitle: "How local symmetry dictates interaction fields.",
    duration: "43 min",
    color: "#6DE7FF",
    objectives: ["Define a gauge symmetry conceptually", "Identify Standard Model gauge bosons", "Connect symmetry to interaction structure"],
    intuition: "Some mathematical descriptions contain local freedom in how we label a physical state. Requiring predictions to remain unchanged when that convention varies from point to point forces compensating fields into the theory. Those are gauge fields.",
    explanation: "The Standard Model’s interactions arise from gauge symmetries. The electromagnetic gauge field yields the photon; the weak gauge fields combine into W⁺, W⁻, and Z⁰ after electroweak symmetry breaking; QCD’s eight gauge fields yield eight gluons. Gauge bosons have spin one. The Higgs boson is a scalar with spin zero and is not a gauge boson.",
    connections: "Symmetry is not merely visual balance. In physics it means that a transformation changes the description without changing observable predictions. Noether’s theorem connects continuous global symmetries to conservation laws, while local gauge symmetry organizes interactions.",
    equation: "D_μ = ∂_μ + interaction term",
    equationNotes: ["∂_μ describes ordinary change through spacetime", "D_μ is a gauge-covariant derivative", "The extra connection term compensates for local changes of convention", "This schematic form reveals why gauge fields accompany local symmetry"],
    practical: "The photon’s masslessness supports electromagnetism’s long range. Massive W and Z bosons produce the weak interaction’s short range. Gluon self-interaction contributes to QCD confinement.",
    history: "Gauge ideas grew from electromagnetism and were generalized by Yang and Mills. Electroweak theory and QCD turned them into the organizing structure of the Standard Model.",
    misconceptions: [
      { myth: "Gauge means a measuring instrument only.", correction: "Here it refers to a freedom in mathematical description and the symmetry associated with it." },
      { myth: "Every boson carries a force.", correction: "Gauge bosons mediate gauge interactions; the Higgs boson is a scalar excitation with a different role." }
    ],
    recap: ["Local gauge symmetry requires gauge fields.", "Photons, W/Z bosons, and gluons are gauge bosons.", "Symmetry strongly restricts possible interaction laws."],
    quiz: [
      { question: "Which is not a gauge boson?", options: ["Photon", "Gluon", "W boson", "Higgs boson"], answer: 3, explanation: "The Higgs is a spin-0 scalar boson." },
      { question: "How many gluon field states are there?", options: ["1", "3", "8", "12"], answer: 2, explanation: "QCD’s SU(3) gauge structure produces eight gluons." },
      { question: "Gauge bosons have spin…", options: ["0", "1", "1/2", "Always 2"], answer: 1, explanation: "Standard Model gauge bosons are spin-1 particles." },
      { question: "A physical symmetry means…", options: ["A pretty picture", "Observable predictions remain unchanged under a transformation", "Nothing can move", "All particles are identical"], answer: 1, explanation: "Symmetries are invariances of physical predictions or laws." },
      { question: "Why introduce D_μ?", options: ["To preserve local gauge covariance", "To remove all fields", "To count atoms", "To measure temperature"], answer: 0, explanation: "The covariant derivative includes the compensating gauge connection." }
    ],
    sources: [openStaxSM, cernSM]
  },
  {
    id: 11,
    slug: "higgs-field",
    title: "The Higgs Field and Higgs Boson",
    shortTitle: "Higgs field",
    subtitle: "How electroweak symmetry breaking gives particles mass terms without breaking the theory.",
    duration: "45 min",
    color: "#D9FF66",
    objectives: ["Separate the Higgs field from the Higgs boson", "Explain electroweak symmetry breaking conceptually", "Correct the ‘source of all mass’ misconception"],
    intuition: "The Higgs field has a nonzero value even in the lowest-energy state. Particles coupling to that background behave as massive excitations. The Higgs boson is a ripple in the field, not the field itself.",
    explanation: "Electroweak gauge symmetry initially treats fields in a way that forbids simple mass terms for W and Z bosons. The Higgs field’s nonzero vacuum value breaks the manifest symmetry and reorganizes the degrees of freedom: W and Z become massive while the photon remains massless. Fermion masses arise through Yukawa couplings to the Higgs field. The coupling strengths are measured parameters rather than explained by the mechanism itself.",
    connections: "The W and Z masses explain the weak interaction’s short range. Yet most mass in ordinary matter is proton and neutron mass, which comes mainly from QCD energy—not directly from adding up Higgs-generated quark masses.",
    equation: "m_f = y_f v / √2",
    equationNotes: ["m_f is a fermion mass", "y_f is that fermion’s Yukawa coupling", "v is the Higgs field’s vacuum expectation value", "Different unexplained y_f values produce the wide mass spectrum"],
    practical: "The Higgs boson decays almost immediately, so experiments reconstruct it statistically from decay products. Its 2012 observation confirmed a crucial excitation predicted by the mechanism.",
    history: "Several physicists developed the symmetry-breaking mechanism in 1964. ATLAS and CMS announced a new Higgs-like boson in 2012, and later measurements established compatibility with the Standard Model Higgs.",
    misconceptions: [
      { myth: "The Higgs boson gives particles mass by bumping into them.", correction: "Mass terms arise through coupling to the Higgs field’s vacuum value; the boson is an excitation of that field." },
      { myth: "The Higgs explains all mass in the universe.", correction: "Most ordinary mass is QCD binding and motion energy inside nucleons." }
    ],
    recap: ["The Higgs field has a nonzero vacuum value.", "W/Z and fermion mass terms arise through coupling to it.", "The Higgs boson is the field’s detectable excitation."],
    quiz: [
      { question: "What is the Higgs boson?", options: ["The entire field", "An excitation of the Higgs field", "A force of gravity", "A composite proton"], answer: 1, explanation: "The boson is a quantum excitation of the field." },
      { question: "Which gauge boson remains massless after electroweak symmetry breaking?", options: ["W⁺", "W⁻", "Z⁰", "Photon"], answer: 3, explanation: "The electromagnetic U(1) symmetry remains unbroken, leaving a massless photon." },
      { question: "What determines a fermion’s Higgs-generated mass?", options: ["Its Yukawa coupling", "Its color name", "Only gravity", "Its temperature"], answer: 0, explanation: "Fermion masses scale with their Yukawa coupling to the Higgs field." },
      { question: "Most proton mass comes from…", options: ["Higgs bosons trapped inside", "QCD energy", "Electron mass", "Dark energy"], answer: 1, explanation: "Strong-field dynamics dominate nucleon mass." },
      { question: "When was the Higgs-like boson announced?", options: ["1915", "1964", "1983", "2012"], answer: 3, explanation: "ATLAS and CMS announced the discovery in July 2012." }
    ],
    sources: [cernHiggs, cernSM]
  },
  {
    id: 12,
    slug: "complete-standard-model",
    title: "The Complete Standard Model",
    shortTitle: "Complete model",
    subtitle: "Assemble matter fields, gauge symmetries, interactions, and the Higgs sector.",
    duration: "48 min",
    color: "#D9FF66",
    objectives: ["Organize particles by spin and charge", "Recognize the three-generation pattern", "Read the Standard Model as a connected system"],
    intuition: "The familiar particle chart is like a cast list. The full theory also needs rules: symmetries determine interactions, the Higgs sector restructures the electroweak fields, and conservation laws decide which transformations can occur.",
    explanation: "Matter particles are spin-1/2 fermions: six quarks and six leptons in three generations, each with antiparticles. Gauge bosons are the photon, eight gluons, and W⁺, W⁻, Z⁰. The spin-0 Higgs completes the minimal field content. The gauge structure is SU(3)×SU(2)×U(1), corresponding to color and electroweak symmetries. A compact Lagrangian encodes field motion, interactions, and symmetry breaking.",
    connections: "The second and third generations resemble the first but are heavier and unstable. Recurring family structure is one of the model’s elegant patterns—and one of its unexplained facts.",
    equation: "𝓛_SM = gauge + matter + Higgs + Yukawa terms",
    equationNotes: ["𝓛_SM is the Standard Model Lagrangian density", "Gauge terms describe force fields and self-interactions", "Matter terms describe quarks and leptons", "Higgs and Yukawa terms generate electroweak symmetry breaking and fermion mass terms"],
    practical: "Given an interaction, physicists check charge, energy-momentum, angular momentum, and relevant quantum-number conservation before calculating its probability. Forbidden processes are often ruled out by symmetry before any arithmetic.",
    history: "The model emerged through electroweak unification, the quark model, QCD, discoveries of predicted particles, and decades of precision testing. It is a cumulative achievement rather than one person’s equation.",
    misconceptions: [
      { myth: "The particle chart is the whole Standard Model.", correction: "The theory is a quantum-field Lagrangian plus its symmetries and parameters." },
      { myth: "Heavier generations form ordinary stable matter.", correction: "Stable everyday matter relies overwhelmingly on first-generation particles." }
    ],
    recap: ["Fermions form three generations.", "Gauge bosons mediate three interactions.", "The Higgs sector and symmetries connect the particle content into one predictive framework."],
    quiz: [
      { question: "How many matter generations are there?", options: ["1", "2", "3", "8"], answer: 2, explanation: "Quarks and leptons repeat across three generations." },
      { question: "Which particles are fermions?", options: ["Quarks and leptons", "Only photons", "Higgs and gluons", "All bosons"], answer: 0, explanation: "Matter fields are spin-1/2 fermions." },
      { question: "What is the Standard Model gauge structure?", options: ["SU(3)×SU(2)×U(1)", "E=mc²", "SO(2) only", "No symmetry"], answer: 0, explanation: "Color and electroweak interactions are encoded in this product group." },
      { question: "What does the Lagrangian encode?", options: ["Only particle names", "Dynamics and interactions", "A photograph", "Only gravity"], answer: 1, explanation: "Its terms generate equations of motion and interaction rules." },
      { question: "Ordinary stable matter mainly uses which generation?", options: ["First", "Second", "Third", "All equally"], answer: 0, explanation: "Up/down quarks and electrons dominate stable matter." }
    ],
    sources: [cernSM, openStaxSM]
  },
  {
    id: 13,
    slug: "model-limitations",
    title: "What the Standard Model Cannot Explain",
    shortTitle: "Model limits",
    subtitle: "Use the theory’s successes to state its boundaries precisely.",
    duration: "38 min",
    color: "#FF846B",
    objectives: ["List major empirical and conceptual limitations", "Separate unexplained parameters from failed predictions", "Understand effective-theory thinking"],
    intuition: "A map can be exact within its borders and still leave blank regions. The Standard Model’s limitations are not a reason to dismiss it; they are clues showing where a deeper description may be required.",
    explanation: "The model omits quantum gravity, has no established dark-matter particle, does not explain dark energy, and in its minimal historical form has massless neutrinos despite observed neutrino oscillations. It contains many measured parameters—masses, mixing angles, and coupling strengths—without deriving their values. It does not explain the cosmic matter–antimatter imbalance or why three generations exist.",
    connections: "Some gaps are direct observational mismatches, such as neutrino mass in the minimal model. Others are missing explanations, such as why Yukawa couplings have their values. These are logically different kinds of incompleteness.",
    equation: "Observed theory = Standard Model + measured parameters",
    equationNotes: ["This schematic statement emphasizes that predictive laws still require empirical inputs", "A deeper theory might relate or derive some parameters", "Adding neutrino masses extends the minimal model without discarding its successes"],
    practical: "Precision experiments search both for new particles and for tiny deviations in known processes. A discrepancy that survives independent checks can indicate a missing field, symmetry, or interaction.",
    history: "Neutrino oscillations established physics beyond the minimal massless-neutrino formulation. Cosmological evidence independently revealed dark sectors that are not identified within the Standard Model.",
    misconceptions: [
      { myth: "Incomplete means wrong.", correction: "The model’s tested predictions remain valid in their domain even when a more comprehensive theory is needed." },
      { myth: "Any experimental anomaly is new physics.", correction: "Systematic errors, statistical fluctuations, and theoretical uncertainties must be excluded first." }
    ],
    recap: ["Gravity and dark sectors lie outside the model.", "Neutrino mass requires an extension.", "Many parameters are measured rather than explained."],
    quiz: [
      { question: "Which observation requires extending the minimal Standard Model?", options: ["Neutrino oscillations", "Static electricity", "Falling apples", "Visible light"], answer: 0, explanation: "Oscillation implies nonzero neutrino mass differences and mixing." },
      { question: "Does the Standard Model identify dark matter?", options: ["Yes, as electrons", "No established Standard Model particle explains it", "Yes, as photons", "Yes, as gravity"], answer: 1, explanation: "Dark matter remains unidentified." },
      { question: "What is an unexplained parameter?", options: ["A value measured but not derived", "A rejected observation", "A unit error", "A force carrier"], answer: 0, explanation: "The model uses measured masses and couplings as inputs." },
      { question: "Why are anomalies treated cautiously?", options: ["New physics is impossible", "Fluctuations and systematic effects can mimic discrepancies", "Experiments never work", "Parameters cannot change"], answer: 1, explanation: "Independent evidence and careful uncertainty analysis are essential." },
      { question: "What is the correct conclusion?", options: ["The Standard Model has no value", "It is highly successful but incomplete", "It explains all cosmology", "Gravity is included"], answer: 1, explanation: "Success and incompleteness coexist." }
    ],
    sources: [cernSM, nasaDM]
  },
  {
    id: 14,
    slug: "dark-matter",
    title: "Dark Matter",
    shortTitle: "Dark matter",
    subtitle: "Infer unseen mass from motion, lensing, structure, and the early universe.",
    duration: "40 min",
    color: "#69E1C2",
    objectives: ["Describe major evidence for dark matter", "Distinguish observation from candidate explanation", "Explain why ‘dark’ refers to electromagnetic invisibility"],
    intuition: "We cannot see wind directly, but we infer it from moving leaves. Dark matter is inferred from consistent gravitational effects on visible matter and light, not from a direct photograph of a dark substance.",
    explanation: "Galaxy rotation, galaxy-cluster dynamics, gravitational lensing, the cosmic microwave background, and large-scale structure all support additional gravitating matter beyond luminous atoms. Dark matter appears not to emit, absorb, or reflect significant light. Candidate explanations include new particles and, in some contexts, modified gravity proposals, but no specific dark-matter particle has been confirmed.",
    connections: "Dark matter is not simply ‘matter painted black.’ It is called dark because it does not participate significantly in electromagnetism. Its evidence therefore connects gravity, cosmology, and particle searches.",
    equation: "v² / r ≈ G M(r) / r²",
    equationNotes: ["v is orbital speed in a galaxy", "r is distance from the galactic center", "M(r) is mass enclosed within radius r", "Observed speeds can imply more enclosed mass than visible matter supplies"],
    practical: "Gravitational lensing maps total mass because both visible and invisible mass curve spacetime. Comparing lensing maps with luminous matter reveals mass distributions that light alone cannot explain.",
    history: "Zwicky inferred missing mass in galaxy clusters; Rubin and collaborators measured galaxy rotation patterns; modern cosmology combines many independent lines of evidence.",
    misconceptions: [
      { myth: "Dark matter is dark energy.", correction: "Dark matter clusters gravitationally like matter; dark energy is associated with accelerated cosmic expansion." },
      { myth: "Dark matter has been directly identified as one particle.", correction: "Its gravitational effects are well supported, but its microscopic identity is unknown." }
    ],
    recap: ["Dark matter is inferred gravitationally.", "It is electromagnetically faint or invisible.", "Its particle identity remains an open question."],
    quiz: [
      { question: "Which is evidence for dark matter?", options: ["Galaxy rotation and lensing", "Only color vision", "Sound waves in air", "Chemical taste"], answer: 0, explanation: "Multiple gravitational observations imply unseen mass." },
      { question: "Why is it called dark?", options: ["It is black paint", "It does not significantly emit, absorb, or reflect light", "It exists only at night", "It destroys photons"], answer: 1, explanation: "‘Dark’ refers to weak electromagnetic interaction." },
      { question: "Has a dark-matter particle been confirmed?", options: ["Yes", "No", "Only inside atoms", "It is the photon"], answer: 1, explanation: "No microscopic identity has been established." },
      { question: "What does lensing measure?", options: ["Only luminous mass", "Total gravitating mass along the line of sight", "Temperature only", "Electric charge"], answer: 1, explanation: "Spacetime curvature responds to all gravitating mass-energy." },
      { question: "Dark matter and dark energy are…", options: ["The same", "Distinct unknown components with different observed behavior", "Both photons", "Both ordinary dust"], answer: 1, explanation: "Dark matter clusters; dark energy is associated with accelerating expansion." }
    ],
    sources: [nasaDM, cernSM]
  },
  {
    id: 15,
    slug: "dark-energy",
    title: "Dark Energy",
    shortTitle: "Dark energy",
    subtitle: "The name for whatever is driving accelerated cosmic expansion.",
    duration: "36 min",
    color: "#B89BFF",
    objectives: ["Explain what accelerated expansion means", "Distinguish leading hypotheses from facts", "Separate dark energy from an ordinary force"],
    intuition: "Imagine marking many points on an expanding coordinate grid. The issue is not that galaxies fly through static space from a central explosion; the large-scale distances between unbound galaxies grow as space expands.",
    explanation: "Observations of distant Type Ia supernovae and other cosmological probes indicate that expansion has accelerated. Dark energy is the name for the unknown cause or effective component associated with that acceleration. A cosmological constant is the simplest current model; dynamic fields or modified gravity are alternatives. Its microscopic nature is unknown.",
    connections: "Dark matter strengthens gravitational clustering, while dark energy dominates the large-scale expansion behavior in the current universe. Both are inferred through effects, but their effects are opposite in this broad sense.",
    equation: "ä > 0",
    equationNotes: ["a is the cosmological scale factor", "ä is its second derivative with respect to time", "ä > 0 means the expansion rate is accelerating", "This compact condition does not identify the physical cause"],
    practical: "Astronomers use supernova distances, baryon acoustic oscillations, the cosmic microwave background, and structure surveys to constrain expansion history and candidate models.",
    history: "Accelerated expansion was reported in 1998 by two supernova teams. The result revived Einstein’s cosmological constant as a central possibility, though the associated vacuum-energy scale remains theoretically puzzling.",
    misconceptions: [
      { myth: "Dark energy pushes objects apart inside atoms or galaxies.", correction: "Its effect is relevant to large-scale cosmic expansion and is negligible in bound local systems." },
      { myth: "Dark energy is a known substance.", correction: "The term labels an observed cosmological effect and its unknown cause." }
    ],
    recap: ["Cosmic expansion is accelerating.", "Dark energy names the unknown cause or effective component.", "A cosmological constant fits current data but raises deep questions."],
    quiz: [
      { question: "What observation motivated dark energy?", options: ["Accelerated cosmic expansion", "Electron charge", "Nuclear binding", "Sound speed"], answer: 0, explanation: "Distance and redshift measurements revealed accelerating expansion." },
      { question: "What does ä > 0 indicate?", options: ["Expansion acceleration", "No expansion", "An atom decays", "Gravity vanishes"], answer: 0, explanation: "The scale factor’s growth rate is increasing." },
      { question: "Is dark energy known to be an ordinary force?", options: ["Yes", "No", "It is electromagnetism", "It is the strong force"], answer: 1, explanation: "Its physical nature is unknown." },
      { question: "Where is its effect most relevant?", options: ["Inside a proton", "Large-scale cosmology", "Chemical bonding", "A battery"], answer: 1, explanation: "Bound local systems overwhelm the tiny cosmological effect." },
      { question: "What is the simplest model?", options: ["Color confinement", "Cosmological constant", "Beta decay", "Photon mass"], answer: 1, explanation: "Λ provides a constant energy-density component in cosmology." }
    ],
    sources: [nasaDE, nasaDM]
  },
  {
    id: 16,
    slug: "grand-unification",
    title: "Grand Unified Theories",
    shortTitle: "Grand unification",
    subtitle: "Ask whether strong and electroweak interactions are facets of one deeper symmetry.",
    duration: "39 min",
    color: "#FFC85C",
    objectives: ["Define grand unification", "Explain running couplings conceptually", "Identify proton decay as a key test"],
    intuition: "Electricity and magnetism looked separate until a deeper theory revealed one electromagnetic field. Electromagnetism and the weak force were later unified. Grand unification asks whether the strong interaction joins them at far higher energy.",
    explanation: "In quantum field theory, effective interaction strengths change with energy. Extrapolated Standard Model couplings approach one another but do not meet exactly in the minimal model. Grand Unified Theories embed SU(3)×SU(2)×U(1) into a larger gauge symmetry, often relating quarks and leptons and predicting new heavy gauge bosons. These ideas are elegant but unconfirmed.",
    connections: "Unification is meaningful only if it produces testable relations or new phenomena. Shared mathematical embedding may explain charge quantization, but beauty alone is not evidence.",
    equation: "g₁(E), g₂(E), g₃(E) → common g_GUT ?",
    equationNotes: ["g₁, g₂, g₃ are effective gauge couplings", "E is energy scale", "Quantum corrections make couplings run with E", "The question mark emphasizes that exact unification is model-dependent and unconfirmed"],
    practical: "Many GUTs predict proton decay. Experiments place extremely long lower bounds on proton lifetimes, eliminating simple models and constraining survivors.",
    history: "Georgi–Glashow SU(5) and related proposals launched modern GUT model building. No proton decay has been confirmed, so grand unification remains speculative.",
    misconceptions: [
      { myth: "A Grand Unified Theory includes gravity.", correction: "GUT usually means unifying strong and electroweak gauge interactions; gravity remains separate." },
      { myth: "Coupling lines nearly meeting proves unification.", correction: "It is suggestive structure, not experimental confirmation." }
    ],
    recap: ["GUTs seek a larger symmetry for three Standard Model interactions.", "Couplings run with energy.", "Proton decay is a major experimental test."],
    quiz: [
      { question: "What do GUTs normally unify?", options: ["Strong and electroweak interactions", "Only gravity", "Thermodynamics and chemistry", "Dark matter and sound"], answer: 0, explanation: "Grand unification targets the Standard Model gauge interactions." },
      { question: "Do GUTs automatically include gravity?", options: ["Yes", "No", "Only Newtonian gravity", "Only on Earth"], answer: 1, explanation: "Quantum gravity is a separate further goal." },
      { question: "What runs with energy?", options: ["Effective coupling strengths", "Particle names", "Units", "Conservation laws"], answer: 0, explanation: "Quantum corrections make measured effective couplings scale-dependent." },
      { question: "What key process do many GUTs predict?", options: ["Proton decay", "Photon decay in vacuum", "Electron color", "No interactions"], answer: 0, explanation: "New quark–lepton connections can make protons unstable." },
      { question: "Current status of grand unification?", options: ["Confirmed", "Elegant but unconfirmed", "Disproved in every form", "Part of Newton’s laws"], answer: 1, explanation: "No decisive GUT signal has been observed." }
    ],
    sources: [openStaxSM, cernSM]
  },
  {
    id: 17,
    slug: "quantum-gravity",
    title: "Quantum Gravity",
    shortTitle: "Quantum gravity",
    subtitle: "Where spacetime geometry and quantum principles must meet.",
    duration: "43 min",
    color: "#A7B0C8",
    objectives: ["Identify regimes requiring quantum gravity", "Explain the Planck-scale challenge", "Compare leading research programs without treating them as established"],
    intuition: "Quantum theory becomes unavoidable for very small systems, while gravity becomes extreme when mass-energy is concentrated. Black-hole interiors and the earliest universe demand both descriptions at once.",
    explanation: "General relativity is classical and dynamical; the Standard Model is quantum. Treating small gravitational fluctuations like an ordinary quantum field works as a low-energy effective theory, but the straightforward high-energy expansion is nonrenormalizable. Candidate frameworks include string theory, loop quantum gravity, asymptotic safety, causal approaches, and emergent-spacetime ideas. None has decisive experimental confirmation.",
    connections: "The same effective-theory perspective used elsewhere remains useful: quantum gravity may be unnecessary for a falling ball yet essential near singularities or at the Planck scale.",
    equation: "ℓ_P = √(ℏG / c³)",
    equationNotes: ["ℓ_P is the Planck length", "ℏ is reduced Planck’s constant", "G is the gravitational constant", "c is the speed of light", "The value marks a scale where quantum and gravitational constants combine, not a proven smallest length"],
    practical: "Potential clues include black-hole thermodynamics, primordial cosmology, precision tests of gravity, and consistency relations. Direct Planck-scale experiments are extraordinarily difficult because the energy scale is enormous.",
    history: "Attempts began soon after quantum mechanics and general relativity. Hawking’s black-hole radiation connected quantum fields, horizons, and thermodynamics, sharpening the information puzzle.",
    misconceptions: [
      { myth: "The Planck length is proven to be the smallest possible length.", correction: "It is a natural scale; whether it is a strict minimum depends on the theory." },
      { myth: "String theory or loop quantum gravity is experimentally established.", correction: "Both are research programs without decisive confirmation." }
    ],
    recap: ["Extreme regimes need quantum and gravitational ideas together.", "Low-energy quantum gravity can be treated effectively.", "The fundamental high-energy theory remains unknown."],
    quiz: [
      { question: "Where is quantum gravity expected to matter most?", options: ["A slow bicycle", "Black-hole interiors and the early universe", "A chemistry beaker", "A sound wave"], answer: 1, explanation: "Both quantum effects and strong spacetime curvature become essential." },
      { question: "What constants define the Planck length?", options: ["ℏ, G, c", "Only k", "Charge and temperature", "Mass alone"], answer: 0, explanation: "It combines quantum, gravitational, and relativistic constants." },
      { question: "Is the Planck length proven to be a minimum?", options: ["Yes", "No", "Only for photons", "Only in QCD"], answer: 1, explanation: "That interpretation is theory-dependent." },
      { question: "What is the status of candidate quantum-gravity theories?", options: ["One is confirmed", "No decisive experimental confirmation", "All are Standard Model terms", "They are classical only"], answer: 1, explanation: "The field remains open." },
      { question: "What connects horizons, quantum fields, and thermodynamics?", options: ["Hawking radiation", "Coulomb force", "Color charge", "Beta decay"], answer: 0, explanation: "Black-hole radiation exposes a deep three-way connection." }
    ],
    sources: [cernSM, openStaxSM]
  },
  {
    id: 18,
    slug: "open-problems",
    title: "Current Open Problems in Physics",
    shortTitle: "Open problems",
    subtitle: "Finish with a connected frontier map—and the questions that could reorganize it.",
    duration: "50 min",
    color: "#D9FF66",
    objectives: ["Organize major frontier questions", "Distinguish experimental anomalies from established discoveries", "Build a coherent post-course mental model"],
    intuition: "The frontier is not a pile of disconnected mysteries. Many problems meet at shared boundaries: neutrinos connect particle physics to cosmology; black holes connect gravity to information; dark matter connects galaxies to new fields; flavor connects observed families to hidden structure.",
    explanation: "Major open problems include the identity of dark matter, the nature of dark energy, quantum gravity, the origin of neutrino masses, the matter–antimatter asymmetry, the hierarchy and naturalness puzzles, the strong-CP problem, the pattern of fermion masses and mixing, confinement from first principles across scales, and the physics of the earliest universe. Experiments combine colliders, underground detectors, telescopes, gravitational-wave observatories, atomic precision, and neutrino facilities.",
    connections: "Symmetry and symmetry breaking recur throughout: gauge symmetry organizes interactions, the Higgs field hides electroweak symmetry, CP violation is necessary for matter–antimatter asymmetry, and conservation laws reflect invariances. The course’s separate topics now form one network.",
    equation: "Known physics + precise anomaly + independent confirmation → possible new framework",
    equationNotes: ["This is a reasoning pipeline, not an algebraic law", "Precision requires theory and experiment to control uncertainties", "Independent confirmation protects against fluctuations and systematic errors", "New frameworks must reproduce established successes"],
    practical: "A future discovery may be a new particle, a forbidden decay, a tiny shift in a known magnetic moment, a cosmological signature, or a new consistency principle. Progress often comes from precision rather than only higher energy.",
    history: "Past revolutions grew from tensions inside successful theories: Mercury’s orbit, blackbody radiation, atomic spectra, and beta-decay energy all exposed missing concepts. Today’s anomalies deserve curiosity disciplined by statistics.",
    misconceptions: [
      { myth: "Physics is almost finished because the particle chart is complete.", correction: "The model’s particle content leaves profound empirical and conceptual questions." },
      { myth: "New physics must replace everything already known.", correction: "A viable deeper theory must recover the Standard Model and relativity where they have been tested." }
    ],
    recap: ["The Standard Model is a connected quantum-field theory of three interactions.", "Gravity and the dark universe remain outside its complete explanation.", "The next theory must preserve current successes while explaining new evidence."],
    quiz: [
      { question: "Which problem connects neutrinos to cosmology?", options: ["Their masses and cosmic role", "Their electric color", "Their chemical bonds", "Their sound"], answer: 0, explanation: "Neutrino mass, abundance, and mixing affect both particle experiments and cosmic evolution." },
      { question: "What is required before calling an anomaly a discovery?", options: ["A dramatic headline", "Controlled uncertainty and independent confirmation", "One data point", "A beautiful equation"], answer: 1, explanation: "Robust evidence must survive statistics, systematics, and replication." },
      { question: "What must a deeper theory reproduce?", options: ["Only new effects", "Established successful limits", "No Standard Model results", "Only gravity"], answer: 1, explanation: "Correspondence with tested physics is nonnegotiable." },
      { question: "Which experimental strategy can reveal new physics?", options: ["Only higher energy", "Higher energy and greater precision", "No measurement", "Only astronomy"], answer: 1, explanation: "Rare processes and tiny deviations can expose very high scales." },
      { question: "What is the strongest final mental model?", options: ["A list of particles", "Fields, symmetries, particles, interactions, limits, and evidence as one network", "Four unrelated forces", "Only equations"], answer: 1, explanation: "The course’s goal is an interconnected physical picture." }
    ],
    sources: [cernSM, nasaDM, nasaDE, openStaxSM]
  }
];

export const totalLessons = lessons.length;
export const totalMinutes = lessons.reduce((sum, lesson) => sum + Number.parseInt(lesson.duration), 0);
