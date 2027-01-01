export type FormulaItem = {
  name: string;
  formula: string;
  /** What each symbol means, with units. */
  where: string;
  example: string;
};

/** Formulas, general equations and ratios for each chapter pack. */
const FORMULAS: Record<string, FormulaItem[]> = {
  "c9-04": [
    { name: "Average speed", formula: "average speed = total distance ÷ total time", where: "Distance in m, time in s, speed in m/s.", example: "A cyclist covers 600 m in 120 s. Speed = 600 ÷ 120 = 5 m/s." },
    { name: "First equation of motion", formula: "v = u + at", where: "u: initial velocity, v: final velocity (m/s), a: acceleration (m/s²), t: time (s).", example: "u = 5 m/s, a = 2 m/s², t = 3 s. v = 5 + 2 × 3 = 11 m/s." },
    { name: "Second equation of motion", formula: "s = ut + ½at²", where: "s: displacement in m.", example: "u = 0, a = 4 m/s², t = 5 s. s = ½ × 4 × 25 = 50 m." },
    { name: "Third equation of motion", formula: "v² = u² + 2as", where: "Use it when time is not given.", example: "u = 0, a = 2 m/s², s = 9 m. v² = 36, so v = 6 m/s." },
  ],
  "c9-05": [
    { name: "Mass by mass percentage", formula: "mass % = (mass of solute ÷ mass of solution) × 100", where: "Both masses in g. Solution = solute + solvent.", example: "20 g salt in 180 g water. Mass % = 20 ÷ 200 × 100 = 10%." },
  ],
  "c9-06": [
    { name: "Momentum", formula: "p = mv", where: "m: mass (kg), v: velocity (m/s), p in kg m/s.", example: "A 2 kg ball at 3 m/s has p = 6 kg m/s." },
    { name: "Second law of motion", formula: "F = ma", where: "F in newton (N), m in kg, a in m/s².", example: "m = 5 kg, a = 2 m/s². F = 10 N." },
    { name: "Weight", formula: "W = mg", where: "g = 9.8 m/s² near the Earth, W in N.", example: "A 10 kg bag weighs 10 × 9.8 = 98 N." },
  ],
  "c9-07": [
    { name: "Work", formula: "W = F × s", where: "F: force along the motion (N), s: displacement (m), W in joule (J).", example: "A 20 N push over 3 m does 60 J of work." },
    { name: "Kinetic energy", formula: "KE = ½mv²", where: "m in kg, v in m/s, energy in J.", example: "m = 4 kg, v = 5 m/s. KE = ½ × 4 × 25 = 50 J." },
    { name: "Potential energy", formula: "PE = mgh", where: "g = 9.8 m/s², h: height (m).", example: "m = 2 kg, h = 5 m. PE = 2 × 9.8 × 5 = 98 J." },
    { name: "Power", formula: "P = W ÷ t", where: "W in J, t in s, P in watt (W).", example: "600 J in 30 s is 20 W." },
  ],
  "c9-08": [
    { name: "Mass number", formula: "A = Z + N", where: "Z: number of protons, N: number of neutrons.", example: "Sodium has 11 protons and 12 neutrons, so A = 23." },
    { name: "Electrons in a shell", formula: "maximum electrons = 2n²", where: "n: shell number, counted from the nucleus.", example: "The second shell holds 2 × 2² = 8 electrons." },
  ],
  "c9-09": [
    { name: "Molecular mass", formula: "molecular mass = sum of the atomic masses", where: "Atomic masses in unified mass units (u).", example: "H₂O = 2 × 1 + 16 = 18 u." },
  ],
  "c9-10": [
    { name: "Wave speed", formula: "v = fλ", where: "f: frequency (Hz), λ: wavelength (m), v in m/s.", example: "f = 170 Hz, λ = 2 m. v = 340 m/s." },
    { name: "Time period", formula: "T = 1 ÷ f", where: "T in s, f in Hz.", example: "f = 50 Hz. T = 0.02 s." },
    { name: "Distance from an echo", formula: "d = (v × t) ÷ 2", where: "t: time for the sound to go and come back.", example: "v = 340 m/s, t = 2 s. d = 340 m." },
  ],
  "c10-01": [
    { name: "Combination", formula: "A + B → AB", where: "Two or more reactants give one product.", example: "CaO + H₂O → Ca(OH)₂" },
    { name: "Decomposition", formula: "AB → A + B", where: "One reactant breaks up. It needs heat, light or electricity.", example: "2FeSO₄ → Fe₂O₃ + SO₂ + SO₃" },
    { name: "Displacement", formula: "A + BC → AC + B", where: "A must be more reactive than B.", example: "Zn + CuSO₄ → ZnSO₄ + Cu" },
    { name: "Double displacement", formula: "AB + CD → AD + CB", where: "The ions swap partners.", example: "Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl" },
  ],
  "c10-02": [
    { name: "Neutralisation", formula: "acid + base → salt + water", where: "H⁺ from the acid joins OH⁻ from the base.", example: "HCl + NaOH → NaCl + H₂O" },
    { name: "Acid and metal", formula: "acid + metal → salt + hydrogen", where: "The metal must be above hydrogen in the reactivity series.", example: "Zn + 2HCl → ZnCl₂ + H₂" },
    { name: "Acid and carbonate", formula: "acid + carbonate → salt + water + carbon dioxide", where: "The gas turns lime water milky.", example: "Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂" },
  ],
  "c10-04": [
    { name: "Alkanes", formula: "CₙH₂ₙ₊₂", where: "Only single bonds between carbon atoms.", example: "n = 2 gives ethane, C₂H₆." },
    { name: "Alkenes", formula: "CₙH₂ₙ", where: "One double bond between carbon atoms.", example: "n = 2 gives ethene, C₂H₄." },
    { name: "Alkynes", formula: "CₙH₂ₙ₋₂", where: "One triple bond between carbon atoms.", example: "n = 2 gives ethyne, C₂H₂." },
  ],
  "c10-05": [
    { name: "Photosynthesis", formula: "6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O", where: "Needs sunlight and chlorophyll.", example: "Six molecules of carbon dioxide build one molecule of glucose." },
    { name: "Aerobic respiration", formula: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy", where: "Happens in cells. The energy is stored in ATP.", example: "One glucose molecule uses six oxygen molecules." },
  ],
  "c10-08": [
    { name: "Monohybrid cross, F2 appearance", formula: "3 : 1", where: "Dominant trait : recessive trait.", example: "Tt × Tt gives 3 tall plants for every 1 short plant." },
    { name: "Monohybrid cross, F2 genes", formula: "1 : 2 : 1", where: "TT : Tt : tt.", example: "Out of 4 plants, 2 are expected to be Tt." },
    { name: "Dihybrid cross, F2 appearance", formula: "9 : 3 : 3 : 1", where: "For two traits that are inherited independently.", example: "Round yellow, round green, wrinkled yellow, wrinkled green." },
  ],
  "c10-09": [
    { name: "Focal length and radius", formula: "f = R ÷ 2", where: "R: radius of curvature, in the same unit as f.", example: "R = 30 cm, so f = 15 cm." },
    { name: "Mirror formula", formula: "1/v + 1/u = 1/f", where: "u: object distance, v: image distance. Distances against the incoming light are negative.", example: "f = −10 cm, u = −30 cm. 1/v = −1/10 + 1/30 = −1/15, so v = −15 cm." },
    { name: "Magnification by a mirror", formula: "m = h′/h = −v/u", where: "h′: image height, h: object height.", example: "v = −15 cm, u = −30 cm. m = −0.5: real, inverted, half the size." },
    { name: "Snell’s law", formula: "sin i ÷ sin r = n₂₁", where: "n₂₁: refractive index of medium 2 with respect to medium 1.", example: "i = 45°, r = 30°. n₂₁ = 0.707 ÷ 0.5 = 1.41." },
    { name: "Refractive index", formula: "n = c ÷ v", where: "c = 3 × 10⁸ m/s, v: speed of light in the medium.", example: "v = 2 × 10⁸ m/s, so n = 1.5." },
    { name: "Lens formula", formula: "1/v − 1/u = 1/f", where: "f is positive for a convex lens and negative for a concave lens.", example: "f = 10 cm, u = −15 cm. 1/v = 1/10 − 1/15 = 1/30, so v = 30 cm." },
    { name: "Power of a lens", formula: "P = 1 ÷ f", where: "f in metres, P in dioptre (D).", example: "f = 0.5 m, so P = +2 D." },
  ],
  "c10m-08": [
    { name: "Sine", formula: "sin A = opposite ÷ hypotenuse", where: "Name the sides from angle A. cosec A = 1 ÷ sin A.", example: "Opposite 40, hypotenuse 41. sin A = 40/41." },
    { name: "Cosine", formula: "cos A = adjacent ÷ hypotenuse", where: "sec A = 1 ÷ cos A.", example: "Adjacent 9, hypotenuse 41. cos A = 9/41." },
    { name: "Tangent", formula: "tan A = opposite ÷ adjacent = sin A ÷ cos A", where: "cot A = 1 ÷ tan A. tan 90° is not defined.", example: "Opposite 40, adjacent 9. tan A = 40/9." },
    { name: "Values of sin", formula: "0, 1/2, 1/√2, √3/2, 1", where: "At 0°, 30°, 45°, 60° and 90°. cos has the same values in reverse order.", example: "sin 30° = cos 60° = 1/2." },
    { name: "First identity", formula: "sin²A + cos²A = 1", where: "True for every angle A.", example: "sin A = 0.6, so cos²A = 1 − 0.36 = 0.64 and cos A = 0.8." },
    { name: "Second identity", formula: "1 + tan²A = sec²A", where: "For A from 0° up to, but not including, 90°.", example: "tan 45° = 1, so sec²45° = 2." },
    { name: "Third identity", formula: "1 + cot²A = cosec²A", where: "For A above 0°, up to 90°.", example: "cot 30° = √3, so cosec²30° = 4." },
  ],
  "c10-11": [
    { name: "Current", formula: "I = Q ÷ t", where: "Q: charge (C), t: time (s), I in ampere (A).", example: "10 C in 5 s is 2 A." },
    { name: "Potential difference", formula: "V = W ÷ Q", where: "W: work done (J), Q: charge (C), V in volt.", example: "24 J to move 2 C means V = 12 V." },
    { name: "Ohm’s law", formula: "V = IR", where: "R: resistance in ohm (Ω), at constant temperature.", example: "I = 2 A, R = 6 Ω. V = 12 V." },
    { name: "Resistance of a wire", formula: "R = ρl ÷ A", where: "ρ: resistivity (Ω m), l: length (m), A: area (m²).", example: "Double the length and the resistance doubles." },
    { name: "Resistors in series", formula: "Rₛ = R₁ + R₂ + R₃", where: "The same current passes through each one.", example: "2 Ω, 3 Ω and 5 Ω give 10 Ω." },
    { name: "Resistors in parallel", formula: "1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃", where: "The same potential difference is across each one.", example: "6 Ω and 3 Ω: 1/Rₚ = 1/6 + 1/3 = 1/2, so Rₚ = 2 Ω." },
    { name: "Joule’s law of heating", formula: "H = I²Rt", where: "H in joule, t in s.", example: "I = 2 A, R = 5 Ω, t = 10 s. H = 200 J." },
    { name: "Electric power", formula: "P = VI = I²R = V²/R", where: "P in watt (W).", example: "220 V and 0.5 A is 110 W." },
  ],
  "c10-13": [
    { name: "Ten per cent law", formula: "energy passed on = 10% of energy received", where: "For each step up a food chain.", example: "Plants with 10,000 J pass about 1,000 J to herbivores." },
  ],
  "c11-phy": [
    { name: "Second law", formula: "F = dp/dt = ma", where: "The second form holds for constant mass.", example: "m = 3 kg, a = 4 m/s². F = 12 N." },
    { name: "Impulse", formula: "J = FΔt = Δp", where: "J in N s.", example: "50 N for 0.2 s changes momentum by 10 kg m/s." },
    { name: "Limiting friction", formula: "fₛ(max) = μₛN", where: "μₛ: coefficient of static friction, N: normal force.", example: "μₛ = 0.4, N = 50 N. Limiting friction is 20 N." },
    { name: "Forces on an incline", formula: "along: mg sin θ,  normal: mg cos θ", where: "θ: angle of the incline.", example: "m = 2 kg, θ = 30°, g = 9.8 m/s². Along the slope: 9.8 N." },
  ],
  "c11-chem": [
    { name: "Wave relation", formula: "c = νλ", where: "c = 3 × 10⁸ m/s, ν in Hz, λ in m.", example: "λ = 600 nm gives ν = 5 × 10¹⁴ Hz." },
    { name: "Energy of a photon", formula: "E = hν", where: "h = 6.626 × 10⁻³⁴ J s.", example: "ν = 5 × 10¹⁴ Hz gives E ≈ 3.31 × 10⁻¹⁹ J." },
    { name: "Energy of a hydrogen-like level", formula: "Eₙ = −2.18 × 10⁻¹⁸ (Z²/n²) J", where: "Z: atomic number, n: level.", example: "Hydrogen, n = 2: −5.45 × 10⁻¹⁹ J." },
    { name: "de Broglie wavelength", formula: "λ = h ÷ mv", where: "m in kg, v in m/s.", example: "More momentum means a shorter wavelength." },
  ],
  "c12-phy": [
    { name: "Current and drift velocity", formula: "I = neAv_d", where: "n: electrons per m³, e: 1.6 × 10⁻¹⁹ C, A: area.", example: "Double the area at the same drift velocity and the current doubles." },
    { name: "Resistivity", formula: "R = ρl ÷ A", where: "ρ in Ω m.", example: "ρ = 2 × 10⁻⁸ Ω m, l = 1 m, A = 10⁻⁶ m². R = 0.02 Ω." },
    { name: "Terminal voltage", formula: "V = ε − Ir", where: "ε: emf, r: internal resistance.", example: "ε = 12 V, I = 2 A, r = 0.5 Ω. V = 11 V." },
    { name: "Balanced Wheatstone bridge", formula: "R₁/R₂ = R₃/R₄", where: "No current flows through the galvanometer.", example: "R₁ = 10 Ω, R₂ = 20 Ω, R₃ = 15 Ω. R₄ = 30 Ω." },
  ],
  "c12-chem": [
    { name: "Molarity", formula: "M = moles of solute ÷ volume of solution (L)", where: "Unit: mol/L.", example: "0.5 mol in 250 mL is 2 M." },
    { name: "Molality", formula: "m = moles of solute ÷ mass of solvent (kg)", where: "Unit: mol/kg.", example: "0.2 mol in 400 g of water is 0.5 m." },
    { name: "Raoult’s law", formula: "p₁ = x₁ p₁°", where: "x₁: mole fraction, p₁°: vapour pressure of the pure liquid.", example: "x₁ = 0.9, p₁° = 100 mm Hg. p₁ = 90 mm Hg." },
    { name: "Elevation of boiling point", formula: "ΔT_b = K_b m", where: "K_b: ebullioscopic constant, m: molality.", example: "Water, K_b = 0.52 K kg/mol, m = 0.5. ΔT_b = 0.26 K." },
    { name: "Osmotic pressure", formula: "Π = CRT", where: "C in mol/L, R = 0.083 L bar/(mol K), T in K.", example: "C = 0.1 mol/L, T = 300 K. Π = 2.49 bar." },
  ],
};

export function formulasFor(packId: string): FormulaItem[] {
  return FORMULAS[packId] ?? [];
}
