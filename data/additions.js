/* Exam Practice upgrade additions.
   New end-of-semester topics plus expansion questions for existing topics,
   appended after every other bank file so existing question order (and the
   lecture-figure index map in data/images.js) is untouched. */

/* ---------- KSP 201 — Physical Chemistry ---------- */
(function () {
  const subject = (window.SUBJECTS || []).find((entry) => entry.id === "ksp201");
  if (!subject) return;
  subject.questions.push(
    /* ----- Acids, bases & pH — expansion (10 questions) ----- */
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "calc",
      q: "What is the pH of a 0.001 M solution of HCl, a strong acid?",
      o: ["1", "2", "3", "4"],
      a: 2,
      e: "Step 1: HCl is strong, so it ionises completely and [H⁺] = 0.001 = 10⁻³ M. Step 2: pH = −log(10⁻³) = 3."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "calc",
      q: "A solution has pH 4.5. Its hydrogen ion concentration is:",
      o: ["3.16 × 10⁻⁵ M", "4.5 × 10⁻¹ M", "1.0 × 10⁻⁴ M", "3.16 × 10⁻⁴ M"],
      a: 0,
      e: "Step 1: [H⁺] = 10^(−pH) = 10^(−4.5). Step 2: 10^(−4.5) = 3.16 × 10⁻⁵ M."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "calc",
      q: "An acid has Ka = 6.3 × 10⁻⁵. Its pKa is:",
      o: ["3.20", "4.20", "5.20", "6.30"],
      a: 1,
      e: "Step 1: pKa = −log Ka = −log(6.3 × 10⁻⁵). Step 2: = 5 − log 6.3 = 5 − 0.80 = 4.20."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "calc",
      q: "Calculate the pH of a 0.10 M solution of a weak acid with Ka = 1.0 × 10⁻⁵.",
      o: ["2.0", "3.0", "4.0", "5.0"],
      a: 1,
      e: "Step 1: for a weak acid, [H⁺] = √(Ka × C) = √(1.0 × 10⁻⁵ × 0.10) = √(1.0 × 10⁻⁶). Step 2: [H⁺] = 1.0 × 10⁻³ M. Step 3: pH = −log(10⁻³) = 3.0."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "calc",
      q: "Calculate the pH of a 0.10 M ammonia solution, Kb = 1.8 × 10⁻⁵.",
      o: ["8.87", "10.13", "11.13", "12.87"],
      a: 2,
      e: "Step 1: [OH⁻] = √(Kb × C) = √(1.8 × 10⁻⁵ × 0.10) = √(1.8 × 10⁻⁶) = 1.34 × 10⁻³ M. Step 2: pOH = −log(1.34 × 10⁻³) = 2.87. Step 3: pH = 14 − 2.87 = 11.13."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "core",
      q: "Acid X has pKa 3.2 and acid Y has pKa 5.1. Which statement is correct?",
      o: ["Y is the stronger acid", "X is the stronger acid", "Both acids are equally strong", "Neither acid can donate a proton"],
      a: 1,
      e: "The smaller the pKa, the stronger the acid, so X (pKa 3.2) donates its proton more readily than Y."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "core",
      q: "The conjugate base of HCO₃⁻ is:",
      o: ["H₂CO₃", "CO₃²⁻", "OH⁻", "H₃O⁺"],
      a: 1,
      e: "A conjugate base is what remains after the acid donates one proton: HCO₃⁻ loses H⁺ to give CO₃²⁻."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "core",
      q: "Hydrochloric acid is reacted with ammonia, HCl + NH₃ → NH₄Cl + H₂O. The resulting solution is:",
      o: ["Neutral", "Slightly acidic", "Slightly basic", "Strongly basic"],
      a: 1,
      e: "The lectures teach that a strong acid with a weak base gives a slightly acidic solution, because the weak base cannot completely neutralise the strong acid."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "core",
      q: "In the definition used in the lecture, a Lewis acid is a substance that:",
      o: ["Donates a proton", "Accepts an electron pair", "Donates an electron pair", "Accepts a proton"],
      a: 1,
      e: "The lecture defines acids as substances that donate protons (H⁺) or accept electron pairs; accepting an electron pair is the Lewis definition."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "core",
      q: "If the Ka of an acid is greater than 1, the ionisation equilibrium:",
      o: ["Lies far to the left, so the acid is weak", "Lies far to the right, so the acid is strong", "Does not exist", "Produces no H⁺ ions"],
      a: 1,
      e: "The lectures state that the stronger the acid, the further the equilibrium lies to the right and the larger the Ka; Ka > 1 means the reaction lies to the far right."
    },
    /* ----- Buffers & Henderson–Hasselbalch — expansion (10 questions) ----- */
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "calc",
      q: "An acetate buffer has pKa 4.76 and [A⁻]/[HA] = 0.5. The pH of the buffer is:",
      o: ["4.46", "4.76", "5.06", "5.76"],
      a: 0,
      e: "Step 1: pH = pKa + log([A⁻]/[HA]) = 4.76 + log 0.5. Step 2: log 0.5 = −0.30. Step 3: pH = 4.76 − 0.30 = 4.46."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "calc",
      q: "A lactic acid buffer contains [HA] = 0.20 M and [A⁻] = 0.05 M. Given pKa = 3.86, the pH is:",
      o: ["2.86", "3.26", "3.86", "4.46"],
      a: 1,
      e: "Step 1: ratio [A⁻]/[HA] = 0.05/0.20 = 0.25. Step 2: log 0.25 = −0.60. Step 3: pH = 3.86 + (−0.60) = 3.26."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "calc",
      q: "A buffer has pH 7.0 and the acid has pKa 7.2. The ratio [A⁻]/[HA] is:",
      o: ["0.16", "0.63", "1.58", "6.30"],
      a: 1,
      e: "Step 1: log([A⁻]/[HA]) = pH − pKa = 7.0 − 7.2 = −0.2. Step 2: ratio = 10^(−0.2) = 0.63."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "calc",
      q: "A buffer has pH 6.0 when [A⁻]/[HA] = 2. The pKa of the acid is:",
      o: ["5.40", "5.70", "6.00", "6.30"],
      a: 1,
      e: "Step 1: rearrange Henderson-Hasselbalch: pKa = pH − log([A⁻]/[HA]). Step 2: pKa = 6.0 − log 2 = 6.0 − 0.30 = 5.70."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "calc",
      q: "What is the pH of a mixture of 0.042 M NaH₂PO₄ and 0.058 M Na₂HPO₄? (pKa = 7.2; this is the closing trial question of the lecture, worked here in full.)",
      o: ["7.06", "7.20", "7.34", "7.48"],
      a: 2,
      e: "Step 1: Na₂HPO₄ gives the base form A⁻ (0.058 M) and NaH₂PO₄ gives the acid form HA (0.042 M). Step 2: ratio = 0.058/0.042 = 1.38, and log 1.38 = 0.14. Step 3: pH = 7.2 + 0.14 = 7.34."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "core",
      q: "Which pair of substances makes a working buffer system?",
      o: ["HCl and NaCl", "CH₃COOH and CH₃COONa", "NaOH and NaCl", "HNO₃ and KNO₃"],
      a: 1,
      e: "A buffer must consist of a weak acid (the proton donor) and its conjugate base (the proton acceptor), here acetic acid and acetate. Strong acid pairs cannot buffer."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "core",
      q: "A buffer has its maximum buffering capacity when:",
      o: ["All the acid has been neutralised", "[HA] = [A⁻], at the midpoint of the titration curve, where pH = pKa", "The pH is 7", "Twice as much base as acid is present"],
      a: 1,
      e: "The lecture shows that at the midpoint half of the HA has been converted to A⁻, so [HA] = [A⁻], pH = pKa, and buffering capacity is at its maximum."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "core",
      q: "A small amount of OH⁻ is added to an acetic acid–acetate buffer. What happens?",
      o: ["The pH rises sharply", "The OH⁻ is removed by CH₃COOH, forming CH₃COO⁻ and water, so the pH barely changes", "The buffer is destroyed at once", "The CH₃COO⁻ turns into CH₃COOH and the pH falls sharply"],
      a: 1,
      e: "Buffers resist pH change because the weak acid donates protons to neutralise added OH⁻: CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "core",
      q: "A buffer resists pH change best in the region:",
      o: ["Far below its pKa", "Around its pKa, roughly pKa ± 1", "Only at pH 7", "Above pH 12"],
      a: 1,
      e: "The buffer region occurs around the midpoint of the titration curve, where pH is close to the pKa (4.76 for the acetate system in the lecture)."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "core",
      q: "According to the lecture's application section, the first line of defence of an organism against changes in internal pH is:",
      o: ["The kidneys", "Breathing", "Buffer systems in the intracellular and extracellular fluids", "Sweating"],
      a: 2,
      e: "The lecture states that the organism's first line of defence against changes in internal pH is provided by buffer systems, and weak acids and bases buffer cells and tissues against pH changes."
    },
    /* ----- Conductance & EMF — expansion (10 questions) ----- */
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "calc",
      q: "Calculate the electrode potential of the half cell Zn²⁺ + 2e⁻ → Zn when [Zn²⁺] = 0.01 M, given E° = −0.76 V.",
      o: ["−0.64 V", "−0.70 V", "−0.82 V", "−0.88 V"],
      a: 2,
      e: "Step 1: E = E° + (0.0591/n) log[Zn²⁺], with n = 2, so 0.0591/2 = 0.0296. Step 2: log(0.01) = −2. Step 3: E = −0.76 + 0.0296 × (−2) = −0.76 − 0.059 = −0.82 V. Diluting the ion makes the potential more negative."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "calc",
      q: "For the half cell Ag⁺ + e⁻ → Ag with [Ag⁺] = 0.10 M and E° = +0.80 V, the electrode potential is:",
      o: ["0.74 V", "0.80 V", "0.86 V", "0.92 V"],
      a: 0,
      e: "Step 1: n = 1, so E = E° + 0.0591 log[Ag⁺]. Step 2: log(0.10) = −1. Step 3: E = 0.80 + 0.0591 × (−1) = 0.80 − 0.059 = 0.74 V."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "calc",
      q: "A Daniell cell runs as Zn | Zn²⁺ (1.0 M) || Cu²⁺ (0.1 M) | Cu with E°cell = 1.10 V at 25 °C. The EMF of the cell is:",
      o: ["1.04 V", "1.07 V", "1.10 V", "1.13 V"],
      a: 1,
      e: "Step 1: Q = [Zn²⁺]/[Cu²⁺] = 1.0/0.1 = 10, and log Q = 1. Step 2: E = E° − (0.0591/2) log Q = 1.10 − 0.0296 × 1. Step 3: E = 1.07 V. The cell is weaker than standard because the product ion is concentrated and the reactant ion is dilute."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "calc",
      q: "A conductivity cell has electrodes 2.0 cm apart, each of area 4.0 cm². The resistance of a solution in the cell is 25 Ω. The specific conductance κ of the solution is:",
      o: ["0.002 S cm⁻¹", "0.020 S cm⁻¹", "0.20 S cm⁻¹", "2.0 S cm⁻¹"],
      a: 1,
      e: "Step 1: cell constant K = l/A = 2.0/4.0 = 0.5 cm⁻¹. Step 2: κ = cell constant ÷ resistance = 0.5/25 = 0.020 S cm⁻¹."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "calc",
      q: "A 0.01 M electrolyte solution has specific conductance κ = 1.41 × 10⁻³ S cm⁻¹. Its molar conductance Λm is:",
      o: ["1.41 S cm² mol⁻¹", "14.1 S cm² mol⁻¹", "141 S cm² mol⁻¹", "1410 S cm² mol⁻¹"],
      a: 2,
      e: "Step 1: Λm = κ × 1000/C. Step 2: Λm = (1.41 × 10⁻³ × 1000)/0.01 = 1.41/0.01 = 141 S cm² mol⁻¹."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "calc",
      q: "A solution has κ = 2.0 × 10⁻³ S cm⁻¹ and normality N = 0.05 eq L⁻¹. Its equivalent conductance Λeq is:",
      o: ["4 S cm² eq⁻¹", "40 S cm² eq⁻¹", "100 S cm² eq⁻¹", "400 S cm² eq⁻¹"],
      a: 1,
      e: "Step 1: Λeq = κ × 1000/N. Step 2: Λeq = (2.0 × 10⁻³ × 1000)/0.05 = 2.0/0.05 = 40 S cm² eq⁻¹."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "calc",
      q: "An electrolyte solution has a resistance of 20 Ω in a conductivity cell. Its conductance is:",
      o: ["0.05 S", "0.5 S", "5 S", "20 S"],
      a: 0,
      e: "Conductance is the reciprocal of resistance: G = 1/R = 1/20 = 0.05 S (siemens, formerly called mho)."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "core",
      q: "A rechargeable battery that is being charged is acting as:",
      o: ["A galvanic cell", "An electrolytic cell", "A standard hydrogen electrode", "A polarimeter cell"],
      a: 1,
      e: "The lecture notes that rechargeable batteries act as galvanic cells when discharging, but as electrolytic cells when being recharged, because an external source drives a nonspontaneous reaction."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "core",
      q: "An electrode with a positive standard electrode potential E° has a stronger tendency to:",
      o: ["Lose electrons (be oxidised)", "Gain electrons (be reduced)", "Produce hydrogen gas", "Resist all reaction"],
      a: 1,
      e: "The lecture states that a positive E° means a stronger tendency to gain electrons (reduction), as with Cu²⁺/Cu at E° = +0.34 V."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "core",
      q: "When a solution of a weak electrolyte such as CH₃COOH is diluted, its molar conductance increases mainly because:",
      o: ["The electrodes move closer together", "More of the electrolyte dissociates into ions, increasing the number of active ions", "The temperature of the solution rises", "The viscosity of water increases"],
      a: 1,
      e: "The lecture explains that on dilution more of the weak electrolyte dissociates, so the number of active ions rises and more conductivity is imparted; weak electrolytes have low Λm when concentrated because they are only partly ionised."
    },
    /* ----- Bioinorganic chemistry — expansion (10 questions) ----- */
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "calc",
      q: "The total iron in a 70 kg human body is about 4.3 g, and about 70% of it is in haemoglobin. The mass of iron in haemoglobin is:",
      o: ["0.43 g", "1.29 g", "3.01 g", "4.30 g"],
      a: 2,
      e: "Step 1: mass = 70% of 4.3 g. Step 2: 0.70 × 4.3 = 3.01 g."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "calc",
      q: "Using the same body iron total of 4.3 g, the iron in myoglobin, which holds about 3% of body iron, is about:",
      o: ["0.013 g", "0.13 g", "1.29 g", "3.01 g"],
      a: 1,
      e: "Step 1: mass = 3% of 4.3 g. Step 2: 0.03 × 4.3 = 0.129 g, about 0.13 g."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "calc",
      q: "After haemoglobin (70%) and myoglobin (3%), most of the remaining body iron is stored as ferritin. That stored share is about:",
      o: ["3%, about 0.13 g", "10%, about 0.43 g", "27%, about 1.16 g", "50%, about 2.15 g"],
      a: 2,
      e: "Step 1: remaining share = 100 − 70 − 3 = 27%. Step 2: 0.27 × 4.3 = 1.16 g. The lecture adds that ferritin, the major iron storage protein, is found mainly in the spleen, liver and bone marrow."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "calc",
      q: "Element X is present in the tissues of many organisms at comparable concentrations. When X is withdrawn from the diet a physiological abnormality appears, and adding X back prevents or cures it. A specific biochemical function is known for X. Element X should be classified as:",
      o: ["A toxic element", "A non-essential element", "An essential element", "A bulk element, whatever its amount"],
      a: 2,
      e: "Work through the lecture's criteria for essentiality one by one: present in tissues at comparable concentrations, deficiency on withdrawal, relief on re-addition, and a specific biochemical function. X meets them all, so it is essential."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "calc",
      q: "Aluminium and silicon are among the most abundant elements in the Earth's crust, yet neither is an essential element for life. The lecture's explanation is that they:",
      o: ["Are too light to be useful", "Form insoluble oxides at biological pH, so they cannot be taken up or form useful complexes", "Are gases at body temperature", "Have no electrons to share"],
      a: 1,
      e: "Abundance alone is not enough: Al, Si, Ti and Zr form insoluble oxides under physiological conditions, and that insolubility rules out their selection, even though they are abundant."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Bioinorganic chemistry is best defined as the field that studies:",
      o: ["Only the carbon compounds of living things", "The role of metals and non-metals in biological processes", "The manufacture of metal drugs", "Rocks and minerals in the soil"],
      a: 1,
      e: "That is the lecture's own definition; only about 30 to 40 elements are utilised in biological processes."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Zinc-finger proteins recognise and bind DNA using finger-like projections that fit into the grooves of the helix. If the zinc ion is removed, the lecture says:",
      o: ["Nothing changes", "The protein works twice as fast", "The structure collapses", "The protein turns into an enzyme"],
      a: 2,
      e: "This is the structural role of a metal ion: the diagram in the lecture shows the zinc-finger structure collapsing in the absence of the Zn ion."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Carbonic anhydrase, the enzyme vital for respiration because it speeds up the CO₂ + H₂O ⇌ H₂CO₃ reaction, contains which metal?",
      o: ["Iron", "Cobalt", "Zinc", "Molybdenum"],
      a: 2,
      e: "The lecture names carbonic anhydrase as a zinc-containing enzyme; zinc also behaves as a Lewis acid in biochemical systems and is second only to iron in importance."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Cobalt is an essential trace element because it is a constituent of:",
      o: ["Haemoglobin itself", "Vitamin B12, which is required for the formation of haemoglobin in vivo", "Ferritin", "Carbonic anhydrase"],
      a: 1,
      e: "The lecture states that cobalt activates a number of enzymes and is a constituent of vitamin B12, needed for haemoglobin formation."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Lead is dangerous in the body mainly because it:",
      o: ["Is a bulk element found in large amounts", "Has no known biological function, is a cumulative poison, and inhibits the synthesis of haemoglobin, causing anaemia", "Replaces zinc in carbonic anhydrase harmlessly", "Is needed for haemoglobin formation"],
      a: 1,
      e: "The lecture classifies lead as highly toxic with no known biological function; it inhibits haemoglobin synthesis, is very toxic to the central nervous system, and one symptom of lead poisoning is anaemia."
    },
    /* ----- Polarimetry — expansion (10 questions) ----- */
    {
      t: "Polarimetry", s: "Lecture 4", d: "calc",
      q: "A solution gives an observed rotation of +6.0° in a 10 cm polarimeter tube at a concentration of 0.05 g/mL. The specific rotation [α] is:",
      o: ["+12°", "+60°", "+120°", "+300°"],
      a: 2,
      e: "Step 1: convert the tube length: 10 cm = 1 dm. Step 2: [α] = α/(l × c) = 6.0/(1 × 0.05) = 120. Step 3: keep the sign of the observed rotation, so [α] = +120°."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "calc",
      q: "A compound has specific rotation −40°. A solution of concentration 0.02 g/mL is measured in a 2 dm tube. The observed rotation will be:",
      o: ["−0.8°", "−1.6°", "−8.0°", "−16.0°"],
      a: 1,
      e: "Step 1: rearrange Biot's law: α = [α] × l × c. Step 2: α = −40 × 2 × 0.02 = −1.6°. The negative sign means the rotation is to the left (levo)."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "calc",
      q: "A sample shows an observed rotation of +13.2° in a 1 dm tube. If the compound's specific rotation is +66°, the concentration of the solution is:",
      o: ["0.02 g/mL", "0.05 g/mL", "0.20 g/mL", "5.0 g/mL"],
      a: 2,
      e: "Step 1: rearrange: c = α/([α] × l). Step 2: c = 13.2/(66 × 1) = 0.20 g/mL. This is the quantitative use of polarimetry from the lecture: finding an unknown concentration."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "calc",
      q: "A solution reads an observed rotation of 4.5° in a 1 dm tube. The same solution, at the same concentration, is placed in a 2 dm tube. The new observed rotation is:",
      o: ["2.25°", "4.5°", "9.0°", "18.0°"],
      a: 2,
      e: "Biot's law says α is directly proportional to the path length l. Doubling l from 1 dm to 2 dm doubles the rotation: 4.5 × 2 = 9.0°."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "calc",
      q: "The specific rotation of a sugar solution is +50°. What observed rotation is expected for a solution of 15 g per 100 mL in a 2 dm tube?",
      o: ["1.5°", "7.5°", "15.0°", "150°"],
      a: 2,
      e: "Step 1: convert concentration: 15 g/100 mL = 0.15 g/mL. Step 2: α = [α] × l × c = 50 × 2 × 0.15 = 15.0°."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "core",
      q: "A dextrorotatory substance, designated d or (+), rotates the plane of polarised light:",
      o: ["To the left, anticlockwise", "To the right, clockwise", "Back on itself", "Not at all"],
      a: 1,
      e: "The lecture defines dextro as right, designated 'd' or (+), clockwise; levo is left, 'l' or (−), anticlockwise."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "core",
      q: "A chiral compound is a molecule that:",
      o: ["Contains no carbon", "Cannot be superimposed on its mirror image", "Is always a liquid", "Rotates light because it is coloured"],
      a: 1,
      e: "That is the lecture's definition of chirality; optically active molecules contain an asymmetric carbon atom."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "core",
      q: "The standard light source for polarimetry is:",
      o: ["A tungsten bulb, any wavelength", "The D-line of the sodium lamp at 589 nm", "Ultraviolet light at 254 nm", "A laser pointer"],
      a: 1,
      e: "The lecture gives three reasons for the sodium D-line (589 nm): it is very bright and stable, it lies in the visible range so it is easy to detect, and it gives consistent results."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "core",
      q: "Saccharimetry, an important practical application of polarimetry, is the measurement of:",
      o: ["Salt concentration in seawater", "Sugar concentration in substances", "Acid strength", "Metal ions in blood"],
      a: 1,
      e: "The lecture lists saccharimetry as the determination of high concentrations of sugars, done with visual saccharimeters called polaroscopes."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "core",
      q: "In a polarimeter, the angle of rotation is read from the:",
      o: ["Sodium lamp", "Sample tube", "Graduated circle", "Quartz prism"],
      a: 2,
      e: "The lecture lists the polarimeter parts: sodium vapour lamp as light source, polariser of quartz prism material, analyser (Nicol prism), sample tubes, and a graduated circle to measure the rotation angle."
    }

  );
})();

/* ---------- KSP 203 — Basic Pharmacognosy ---------- */
(function () {
  const subject = (window.SUBJECTS || []).find((entry) => entry.id === "ksp203");
  if (!subject) return;
  subject.questions.push(
    /* ----- NEW TOPIC: Plant cells & physiology (25 questions) ----- */
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "core",
      q: "A photosynthetic mesophyll cell is especially rich in:",
      o: ["Amyloplasts", "Chloroplasts", "Lysosomes", "Centrioles"],
      a: 1,
      e: "Mesophyll cells are rich in chloroplasts, the site of photosynthesis."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "core",
      q: "A xylem vessel is specialised for water transport and, at maturity, it is:",
      o: ["Packed with chloroplasts", "Dead", "Filled with volatile oil", "Without any cell wall"],
      a: 1,
      e: "The slides describe the xylem vessel as specialised for water transport and dead at maturity."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "core",
      q: "A glandular trichome may synthesise and store:",
      o: ["Starch", "Volatile oils", "Chlorophyll", "Lignin"],
      a: 1,
      e: "Glandular trichomes may synthesise and store volatile oils."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "core",
      q: "The primary cell wall is composed of:",
      o: ["Cellulose, hemicellulose and pectin", "Chitin and keratin", "Lignin only", "Suberin and wax only"],
      a: 0,
      e: "The primary wall contains cellulose, hemicellulose and pectin, and permits growth."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "core",
      q: "The additional thickening of the secondary cell wall often contains:",
      o: ["Chlorophyll", "Starch", "Lignin", "Anthocyanin"],
      a: 2,
      e: "Secondary walls are often lignified, supporting conducting and strengthening tissues."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "core",
      q: "In the plasma membrane, the phospholipid bilayer is arranged with:",
      o: ["Hydrophobic heads and hydrophilic tails", "Hydrophilic heads and hydrophobic tails", "Heads and tails both hydrophobic", "A single layer of protein"],
      a: 1,
      e: "The bilayer has hydrophilic heads and hydrophobic tails."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "core",
      q: "The nucleus controls enzyme production because its DNA contains:",
      o: ["Genes encoding metabolic enzymes", "Stored alkaloids", "Chlorophyll pigments", "Cellulose fibres"],
      a: 0,
      e: "DNA contains genes encoding metabolic enzymes; transcription and translation turn them into proteins."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "core",
      q: "The Golgi apparatus is responsible for:",
      o: ["Producing ATP by oxidative phosphorylation", "Modifying, sorting and packaging proteins and polysaccharides", "Fixing carbon dioxide", "Storing starch"],
      a: 1,
      e: "Golgi stacks modify, sort and package proteins and polysaccharides for delivery by vesicles."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "core",
      q: "The citric acid cycle and oxidative phosphorylation are located in the:",
      o: ["Chloroplast", "Vacuole", "Mitochondria", "Golgi apparatus"],
      a: 2,
      e: "Mitochondria contain the citric acid cycle and oxidative phosphorylation."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "core",
      q: "Chromoplasts are the plastids that:",
      o: ["Store starch", "Accumulate carotenoid pigments", "Conduct the citric acid cycle", "Produce proteins"],
      a: 1,
      e: "Chromoplasts accumulate carotenoid pigments; amyloplasts are the ones that store starch."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "core",
      q: "Many alkaloids, anthocyanins and phenolics accumulate in the:",
      o: ["Nucleus", "Cell wall", "Vacuole", "Ribosome"],
      a: 2,
      e: "The vacuole is the storage compartment for many alkaloids, anthocyanins and phenolics."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "core",
      q: "Root hairs increase the absorptive surface area for:",
      o: ["Carbon dioxide uptake", "Water uptake", "Pollen capture", "Light capture"],
      a: 1,
      e: "Root hairs increase the surface area for absorbing water from the soil."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "core",
      q: "Osmosis drives water movement:",
      o: ["Up a water potential gradient", "Only through stomata", "Down water potential gradients", "Against gravity in the phloem only"],
      a: 2,
      e: "Osmosis drives water movement down water potential gradients."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "core",
      q: "Stomatal aperture is regulated by:",
      o: ["Guard cell turgor", "Xylem lignification", "Root hair length", "Vacuolar pigment"],
      a: 0,
      e: "Guard cell turgor regulates how open each stoma is."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "core",
      q: "Magnesium is central to which plant molecule?",
      o: ["Cellulose", "Chlorophyll", "Lignin", "Suberin"],
      a: 1,
      e: "Magnesium is central to chlorophyll and also supports many enzymes."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "applied",
      q: "A student examining a powdered crude drug under the microscope sees strongly thickened, lignified cell walls. This observation is useful in pharmacognosy because wall chemistry:",
      o: ["Proves the drug is adulterated", "Assists microscopic authentication of the crude drug", "Shows the sample contains no active constituents", "Replaces the need for chemical assay"],
      a: 1,
      e: "The slides state that wall chemistry assists microscopic crude drug authentication."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "applied",
      q: "A student steam distils a leaf drug and collects a volatile oil. The leaf structures most likely to have synthesised and stored that oil are:",
      o: ["Xylem vessels", "Root hairs", "Glandular trichomes", "Guard cells"],
      a: 2,
      e: "Glandular trichomes may synthesise and store volatile oils."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "applied",
      q: "A potted medicinal plant wilts even though its cells are alive, and recovers after watering. The cell compartment whose turgor was lost and regained is the:",
      o: ["Vacuole", "Mitochondrion", "Nucleus", "Golgi apparatus"],
      a: 0,
      e: "Vacuoles maintain turgor; loss of vacuolar turgor is wilting."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "applied",
      q: "In a laboratory transport experiment, a solute keeps moving into cells against its concentration gradient, but the movement stops when the cells' energy supply is blocked. The transport process is:",
      o: ["Diffusion", "Active transport", "Osmosis", "Transpiration"],
      a: 1,
      e: "Active transport requires energy, unlike diffusion, which follows the gradient."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "applied",
      q: "A student sections an orange petal and finds plastids packed with orange pigment but no starch grains. These plastids are:",
      o: ["Amyloplasts", "Chloroplasts", "Chromoplasts", "Mitochondria"],
      a: 2,
      e: "Chromoplasts accumulate carotenoid pigments, which give such tissues their orange colour."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "applied",
      q: "Concerning the plant cell wall: I. The primary wall contains cellulose, hemicellulose and pectin II. The secondary wall is often lignified III. Cutin, waxes and suberin contribute to protective barriers IV. The cell wall is the site of ATP production",
      o: ["I and II only", "I, II and III only", "II and IV only", "I, II, III and IV"],
      a: 1,
      e: "ATP production belongs to the mitochondria and chloroplasts, not the wall, so IV is false."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "applied",
      q: "Concerning plastids: I. Chloroplasts conduct photosynthesis II. Chromoplasts accumulate carotenoid pigments III. Amyloplasts store starch IV. Plastids play no part in aromatic amino acid biosynthesis",
      o: ["I, II and III only", "I and IV only", "II and III only", "I, II, III and IV"],
      a: 0,
      e: "Plastids do participate in aromatic amino acid biosynthesis, so IV is false."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "applied",
      q: "Concerning the plasma membrane: I. It is a phospholipid bilayer II. Integral proteins transport solutes and receive signals III. Diffusion follows a concentration gradient IV. Active transport requires no energy",
      o: ["I and III only", "II and IV only", "I, II and III only", "I, II, III and IV"],
      a: 2,
      e: "Active transport requires energy, so IV is false."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "applied",
      q: "Concerning the vacuole: I. It is enclosed by the tonoplast II. It maintains turgor and ionic balance III. Many alkaloids and phenolics accumulate in it IV. It is the site of photosynthesis",
      o: ["I, II and III only", "I and IV only", "III and IV only", "I, II, III and IV"],
      a: 0,
      e: "Photosynthesis happens in chloroplasts, so IV is false."
    },
    {
      t: "Plant cells & physiology", s: "L5 · Physiology", d: "applied",
      q: "Concerning water and mineral relations: I. Root hairs increase absorptive surface area II. Xylem carries water and minerals towards aerial organs III. Magnesium is central to chlorophyll IV. Nitrogen supports amino acid and alkaloid biosynthesis",
      o: ["I and II only", "II and III only", "I, II and IV only", "I, II, III and IV"],
      a: 3,
      e: "All four statements are taken from the slides. ---"
    },
    /* ----- NEW TOPIC: Photosynthesis & respiration (25 questions) ----- */
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "core",
      q: "The simplified overall equation of photosynthesis produces:",
      o: ["Carbon dioxide and water", "Carbohydrate (glucose) and oxygen", "ATP and carbon dioxide only", "Pyruvate and NADH"],
      a: 1,
      e: "6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "core",
      q: "Photosynthesis occurs principally in the:",
      o: ["Root hairs", "Leaf chloroplasts", "Mitochondria of the stem", "Vacuoles of the fruit"],
      a: 1,
      e: "The slides place photosynthesis principally in leaf chloroplasts."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "core",
      q: "Grana are:",
      o: ["Stacks of thylakoids", "Pores in the leaf surface", "Enzymes of the stroma", "Vessels in the xylem"],
      a: 0,
      e: "Grana are stacks of thylakoids inside the chloroplast."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "core",
      q: "The enzymes of the Calvin–Benson cycle are located in the:",
      o: ["Thylakoid membrane", "Granum lumen", "Stroma", "Cell wall"],
      a: 2,
      e: "The stroma contains the enzymes for the Calvin–Benson cycle."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "core",
      q: "In the light reactions, Photosystem II extracts electrons from:",
      o: ["Carbon dioxide", "Water", "Glucose", "NADPH"],
      a: 1,
      e: "PSII absorbs light and extracts electrons from water."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "core",
      q: "ATP synthase forms ATP using:",
      o: ["A proton gradient across the thylakoid membrane", "Heat from respiration", "Rubisco activity", "Stomatal opening"],
      a: 0,
      e: "Electron transport builds the proton gradient that ATP synthase uses to form ATP."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "core",
      q: "Photosystem I enables the reduction of:",
      o: ["CO₂ to glucose", "O₂ to water", "NADP⁺ to NADPH", "RuBP to triose phosphate"],
      a: 2,
      e: "PSI enables reduction of NADP⁺ to NADPH."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "core",
      q: "Cyclic electron flow differs from linear flow because it:",
      o: ["Releases oxygen", "Produces NADPH directly", "Involves PSI only and increases ATP production", "Fixes carbon dioxide"],
      a: 2,
      e: "Cyclic flow involves PSI, raises ATP, and does not directly generate NADPH or O₂."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "core",
      q: "The products of linear electron flow are:",
      o: ["ATP only", "ATP, NADPH and O₂", "Glucose and ATP", "CO₂ and H₂O"],
      a: 1,
      e: "Linear flow uses PSII and PSI and yields ATP, NADPH and O₂."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "core",
      q: "In the Calvin–Benson cycle, Rubisco adds CO₂ to:",
      o: ["PEP", "Acetyl-CoA", "RuBP", "Pyruvate"],
      a: 2,
      e: "Carbon fixation is Rubisco adding CO₂ to RuBP."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "core",
      q: "The reduction stage of the Calvin–Benson cycle uses ATP and NADPH to produce:",
      o: ["Triose phosphate", "Oxygen", "Starch granules directly", "RuBP"],
      a: 0,
      e: "Reduction produces triose phosphate; RuBP is restored in the regeneration stage."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "core",
      q: "C₄ plants reduce photorespiration by:",
      o: ["Fixing CO₂ only at night", "Concentrating CO₂ spatially", "Closing their stomata permanently", "Using cyclic flow only"],
      a: 1,
      e: "C₄ plants concentrate CO₂ spatially; separation in time is the CAM strategy."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "core",
      q: "Glycolysis occurs in the:",
      o: ["Mitochondrial matrix", "Chloroplast stroma", "Cytosol", "Nucleus"],
      a: 2,
      e: "Glycolysis occurs in the cytosol and produces pyruvate."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "core",
      q: "In aerobic respiration, most ATP is produced by:",
      o: ["Glycolysis", "The electron transport chain driving ATP synthase", "Fermentation", "The Calvin cycle"],
      a: 1,
      e: "The electron transport chain drives most aerobic ATP production."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "core",
      q: "The citric acid cycle stage of respiration generates:",
      o: ["NADH and FADH₂", "Glucose", "NADPH and O₂", "Triose phosphate"],
      a: 0,
      e: "Acetyl-CoA passing through the citric acid cycle generates NADH and FADH₂."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "applied",
      q: "A student is shown a labelled chloroplast diagram and asked where the Calvin–Benson cycle enzymes sit. The correct label is:",
      o: ["Thylakoid membrane", "Stroma", "Granum", "Outer membrane"],
      a: 1,
      e: "The stroma contains the enzymes for the Calvin–Benson cycle."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "applied",
      q: "During a dry spell, a student's potted plant closes its stomata for most of the day. The expected effect on photosynthesis is:",
      o: ["It increases, because water is saved", "It is limited, because CO₂ uptake falls, and growth suffers", "It is unchanged, because stomata play no role in gas exchange", "It switches entirely to cyclic flow"],
      a: 1,
      e: "Drought induced stomatal closure can limit photosynthesis and growth by restricting CO₂ entry."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "applied",
      q: "A grower water stresses a medicinal crop and finds each gram of leaf tests stronger, but the harvest weighs far less. The slides' explanation is that:",
      o: ["Concentration and total yield are not necessarily the same", "Water stress always increases biomass", "Assay results are never affected by growth conditions", "Stressed plants stop all secondary metabolism"],
      a: 0,
      e: "Water stress may change specialised metabolism but can reduce biomass, so concentration and total yield can move in opposite directions."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "applied",
      q: "A student argues that a green leaf in bright sunlight is only photosynthesising, not respiring. This is wrong because:",
      o: ["Respiration happens only in roots", "Both photosynthesis and respiration operate in green tissues, including during daylight", "Leaves have no mitochondria", "Respiration and photosynthesis are the same process"],
      a: 1,
      e: "The slides state that both processes operate in green tissues, including during daylight."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "applied",
      q: "In a school practical, an aquatic plant in light releases bubbles of gas. That gas is released because:",
      o: ["Photosystem II extracts electrons from water, releasing O₂ in linear flow", "The Calvin cycle splits water", "Glycolysis releases oxygen", "Stomata pump out carbon dioxide"],
      a: 0,
      e: "In the light reactions PSII extracts electrons from water, and linear flow releases O₂."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "applied",
      q: "Concerning the light reactions of photosynthesis: I. Photosystem II extracts electrons from water II. Electron transport builds a proton gradient across the thylakoid membrane III. ATP synthase uses the gradient to form ATP IV. Cyclic electron flow directly generates NADPH",
      o: ["I and II only", "I, II and III only", "II and IV only", "I, II, III and IV"],
      a: 1,
      e: "Cyclic flow does not directly generate NADPH, so IV is false."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "applied",
      q: "Concerning the Calvin–Benson cycle: I. Rubisco fixes CO₂ onto RuBP II. The reduction stage produces triose phosphate III. RuBP is regenerated to continue the cycle IV. The cycle takes place in the thylakoid membrane",
      o: ["I, II and III only", "I and IV only", "II and III only", "I, II, III and IV"],
      a: 0,
      e: "The cycle runs in the stroma, not the thylakoid membrane, so IV is false."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "applied",
      q: "Concerning C₃, C₄ and CAM plants: I. C₃ plants fix CO₂ directly through Rubisco in mesophyll cells II. C₄ plants concentrate CO₂ spatially III. CAM plants separate initial fixation and Calvin cycle use in time IV. These adaptations have no effect on water use efficiency",
      o: ["I and II only", "II and IV only", "I, II and III only", "I, II, III and IV"],
      a: 2,
      e: "The slides say these adaptations do affect water use efficiency and habitat suitability, so IV is false."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "applied",
      q: "Concerning aerobic respiration: I. Glycolysis occurs in the cytosol and produces pyruvate II. Pyruvate is converted to acetyl-CoA with release of CO₂ III. The citric acid cycle generates NADH and FADH₂ IV. Water is formed at the end of the electron transport sequence",
      o: ["I and III only", "II and IV only", "I, II and IV only", "I, II, III and IV"],
      a: 3,
      e: "All four statements follow the respiration sequence in the slides."
    },
    {
      t: "Photosynthesis & respiration", s: "L5 · Physiology", d: "applied",
      q: "Concerning how growth conditions affect metabolites: I. Light intensity and quality alter carbon assimilation II. Temperature affects enzyme kinetics III. Water stress can reduce biomass IV. Soil nutrients have no influence on chemical profiles",
      o: ["I, II and III only", "I and IV only", "II and III only", "I, II, III and IV"],
      a: 0,
      e: "Soil nutrients do influence chemical profiles, so IV is false. ---"
    },
    /* ----- NEW TOPIC: Secondary metabolites & pathways (25 questions) ----- */
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "core",
      q: "The prerequisites for biosynthesis include precursor compounds, catalytic enzymes and:",
      o: ["Sunlight directly on every reaction", "Chemical energy such as ATP", "A nucleus in every cell", "Chlorophyll"],
      a: 1,
      e: "Biosynthesis requires precursors, chemical energy such as ATP, and enzymes, which may need coenzymes."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "core",
      q: "Plants are estimated to produce over how many distinct natural product molecules?",
      o: ["2,000", "20,000", "200,000", "2,000,000"],
      a: 2,
      e: "The slides put plant natural products at over 200,000 distinct molecules."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "core",
      q: "Which of the following is a primary metabolite?",
      o: ["Morphine", "Amino acids", "Anthocyanins", "Volatile oils"],
      a: 1,
      e: "Sugars, amino acids, nucleotides and lipids are primary metabolites, essential for growth."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "core",
      q: "Secondary (specialised) metabolites serve mainly:",
      o: ["Basic cell growth", "Ecological defence, signalling and interactions", "ATP production", "Cell division"],
      a: 1,
      e: "Secondary metabolites serve ecological defence, signalling and interactions."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "core",
      q: "Enzymes lower the activation energy of a reaction and are:",
      o: ["Consumed in the reaction", "Not consumed", "Converted to products", "Active only at high temperature"],
      a: 1,
      e: "Enzymes are catalysts: they lower activation energy and are not consumed."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "core",
      q: "S-adenosylmethionine (SAM) is important in biosynthesis because it:",
      o: ["Donates methyl groups", "Supplies reducing power", "Carries carbon dioxide", "Stores starch"],
      a: 0,
      e: "SAM donates methyl groups; UDP-sugars support glycosylation."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "core",
      q: "In biosynthetic reductions, the cofactor that supplies reducing power is:",
      o: ["ATP", "SAM", "NADPH", "FAD"],
      a: 2,
      e: "NADPH supplies reducing power; NAD⁺ and FAD support oxidation–reduction."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "core",
      q: "The shikimate pathway begins from:",
      o: ["Acetyl-CoA and malonyl-CoA", "PEP and erythrose-4-phosphate", "Pyruvate and glyceraldehyde-3-phosphate", "Phenylalanine and tyrosine"],
      a: 1,
      e: "The shikimate pathway starts from phosphoenolpyruvate and erythrose-4-phosphate."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "core",
      q: "The end product of the shikimate pathway that branches to the aromatic amino acids is:",
      o: ["DAHP", "Shikimate", "EPSP", "Chorismate"],
      a: 3,
      e: "Chorismate gives rise to phenylalanine, tyrosine and tryptophan."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "core",
      q: "The enzyme PAL converts phenylalanine into:",
      o: ["Cinnamic acid", "Chorismate", "Mevalonate", "Chalcone"],
      a: 0,
      e: "Phenylalanine, acted on by PAL, gives cinnamic acid, the first phenylpropanoid step."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "core",
      q: "Phenylpropanoids characteristically contain which carbon skeleton?",
      o: ["C₆–C₁", "C₆–C₃", "C₅ only", "C₃₀"],
      a: 1,
      e: "Phenylpropanoids often contain a C₆–C₃ skeleton."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "core",
      q: "The enzyme that forms the initial flavonoid scaffold is:",
      o: ["HMG-CoA reductase", "EPSP synthase", "Chalcone synthase", "DAHP synthase"],
      a: 2,
      e: "Chalcone synthase forms the initial flavonoid scaffold from p-coumaroyl-CoA and malonyl-CoA units."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "core",
      q: "A sesquiterpene contains how many carbon atoms?",
      o: ["10", "15", "20", "30"],
      a: 1,
      e: "Sesquiterpenes are C₁₅, built from three C₅ units."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "core",
      q: "In the MVA pathway, HMG-CoA is converted to mevalonate by:",
      o: ["HMG-CoA reductase", "Chalcone synthase", "Rubisco", "PAL"],
      a: 0,
      e: "HMG-CoA reductase catalyses the step from HMG-CoA to mevalonate."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "core",
      q: "The MEP pathway starts from:",
      o: ["Acetyl-CoA alone", "PEP and erythrose-4-phosphate", "Pyruvate and glyceraldehyde-3-phosphate", "Malonyl-CoA and phenylalanine"],
      a: 2,
      e: "The plastidial MEP pathway runs pyruvate + glyceraldehyde-3-phosphate → DXP → MEP."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "applied",
      q: "Two batches of the same medicinal plant species reach a quality control laboratory, but their assays for the active constituent differ widely. The most likely explanation from the slides is:",
      o: ["Botanical identity guarantees identical chemistry, so the assay must be wrong", "Differences in light, water, nutrition and harvest stage alter metabolism, and post harvest handling modifies constituents further", "Secondary metabolites never vary between batches", "Only the colour of the drug matters"],
      a: 1,
      e: "This is the worked case in the slides: identity alone does not guarantee identical chemical quality."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "applied",
      q: "A student is shown the integrated metabolic map and asked which pair of pathways combine to produce flavonoids. The correct pair is:",
      o: ["MVA and MEP", "Shikimate and polyketide", "Glycolysis and the citric acid cycle", "MEP and acetate only"],
      a: 1,
      e: "Flavonoids are C₆–C₃–C₆ compounds of shikimate plus polyketide origin."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "applied",
      q: "A herbal producer dries a volatile oil drug slowly in the open and stores it warm, and the oil content falls. The slides explain this loss as post harvest change through:",
      o: ["Oxidation, hydrolysis or loss of volatile constituents during drying and storage", "Conversion of oils into starch", "Increased enzyme synthesis in the dead drug", "Photosynthesis in the stored drug"],
      a: 0,
      e: "Drying and storage can promote oxidation, hydrolysis or loss of volatile constituents."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "applied",
      q: "A student must state the terpenoid class of menthol and of artemisinin for a practical class. The correct pairing is:",
      o: ["Menthol, diterpenoid; artemisinin, monoterpenoid", "Menthol, monoterpenoid; artemisinin, sesquiterpenoid", "Both are triterpenoids", "Menthol, tetraterpenoid; artemisinin, diterpenoid"],
      a: 1,
      e: "The slides give menthol as a monoterpenoid and artemisinin as a sesquiterpenoid example."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "applied",
      q: "During a practical on crude drug storage structures, a student finds the essential oil of a leaf concentrated in surface structures rather than spread through the leaf. Those structures are:",
      o: ["Latex vessels", "Glandular trichomes and secretory cavities", "Amyloplasts", "Root hairs"],
      a: 1,
      e: "Essential oils and resins accumulate in glandular trichomes and secretory cavities."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "applied",
      q: "Concerning the shikimate pathway: I. It begins from PEP and erythrose-4-phosphate II. DAHP is the first product formed III. EPSP is formed before chorismate IV. Its end products are IPP and DMAPP",
      o: ["I and II only", "I, II and III only", "II and IV only", "I, II, III and IV"],
      a: 1,
      e: "IPP and DMAPP are terpenoid building blocks from the MVA and MEP pathways, so IV is false."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "applied",
      q: "Concerning the terpenoid pathways: I. IPP and DMAPP are C₅ units II. The MVA pathway operates predominantly in the cytosol III. The MEP pathway is plastidial IV. Triterpenes contain 30 carbon atoms",
      o: ["I and III only", "II and IV only", "I, II and IV only", "I, II, III and IV"],
      a: 3,
      e: "All four statements are taken from the slides."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "applied",
      q: "Concerning cofactors in biosynthesis: I. ATP drives phosphorylation and other energy requiring steps II. SAM donates methyl groups III. UDP-sugars support glycosylation IV. NADPH is used only for oxidation reactions",
      o: ["I, II and III only", "I and IV only", "II and III only", "I, II, III and IV"],
      a: 0,
      e: "NADPH supplies reducing power, so IV reverses its role and is false."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "applied",
      q: "Concerning where metabolites accumulate: I. Vacuoles hold many alkaloids, anthocyanins and tannins II. Glandular trichomes and secretory cavities hold essential oils and resins III. Latex systems hold selected alkaloids IV. Lignin accumulates inside the vacuole",
      o: ["I and II only", "II and IV only", "I, II and III only", "I, II, III and IV"],
      a: 2,
      e: "Lignin is deposited in cell walls and extracellular spaces, not the vacuole, so IV is false."
    },
    {
      t: "Secondary metabolites & pathways", s: "L5 · Physiology", d: "applied",
      q: "Concerning mixed biosynthetic pathways: I. Flavonoids combine phenylpropanoid and malonyl derived building blocks II. Prenylated phenolics combine aromatic and isoprenoid origins III. Coumarins carrying prenyl units arise from shikimate plus mevalonic acid contributions IV. Plant anthraquinones can arise only from the shikimate pathway",
      o: ["I, II and III only", "I and IV only", "II and III only", "I, II, III and IV"],
      a: 0,
      e: "The slides state that plant anthraquinones can arise from polyketide routes, so IV is false. ---"
    },
    /* ----- Foundations & taxonomy — expansion (8 questions) ----- */
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "The term taxonomy, from the Greek taxis and nomos, was coined in 1813 by:",
      o: ["Carl Linnaeus", "A. P. de Candolle", "George Bentham", "Charles Darwin"],
      a: 1,
      e: "The slides credit A. P. de Candolle (1813) with coining the term."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "In the word taxonomy, the Greek roots taxis and nomos mean:",
      o: ["Plant and name", "Arrangement and rule", "Order and family", "Life and study"],
      a: 1,
      e: "Taxis means arrangement and nomos means rule."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "A taxon is best defined as:",
      o: ["The highest rank in classification", "A plant with medicinal value", "Any named group of organisms with shared traits", "A group found only at species level"],
      a: 2,
      e: "A taxon can sit at any level, such as species, genus or family."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "The taxonomic ranks most critical in pharmacognosy are:",
      o: ["Kingdom, Division and Class", "Class, Order and Subclass", "Family, Genus and Species", "Tribe, Subfamily and Order"],
      a: 2,
      e: "The slides single out Family, Genus and Species as most critical in pharmacognosy."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "applied",
      q: "A student is given a mango specimen and its classification chart. The family of Mangifera indica is:",
      o: ["Angiospermae", "Dicotyledonae", "Sapindales", "Anacardiaceae"],
      a: 3,
      e: "In the worked example, Angiospermae is the division, Dicotyledonae the class, Sapindales the order and Anacardiaceae the family."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "applied",
      q: "A student compares an unknown crude drug plant with known taxa in a herbarium to determine its correct placement and name. The taxonomic process she is carrying out is:",
      o: ["Characterisation", "Identification", "Nomenclature", "Classification"],
      a: 1,
      e: "Identification is determining correct placement and name by comparison with known taxa."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "applied",
      q: "Two specimens of the same species grown in different soils differ in leaf size and shape, but their flowers agree closely. For classification, the student should rely mainly on the floral characters because reproductive characters are:",
      o: ["Easier to photograph", "More permanent and least affected by environmental conditions", "Always larger than vegetative characters", "The only characters taxonomists are allowed to use"],
      a: 1,
      e: "The slides state that reproductive characters are of a more permanent nature and least affected by the environment."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "applied",
      q: "Concerning the basis of plant classification: I. Reproductive characters such as placentation and floral symmetry are commonly used II. Vegetative characters such as phyllotaxis, venation and stipules are also used III. Seed characters include the number of cotyledons and the nature of the endosperm IV. Classification rests on leaf colour alone",
      o: ["I, II and III only", "I and IV only", "II and IV only", "I, II, III and IV"],
      a: 0,
      e: "Leaf colour alone is never the basis of classification, so IV is false. ---"
    },
    /* ----- Systematics & classification — expansion (8 questions) ----- */
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "The term systematics, from the Greek systema, was coined by Carl Linnaeus in:",
      o: ["Species Plantarum (1753)", "Systema Naturae (1735)", "Historia Plantarum", "The Madrid Code (2025)"],
      a: 1,
      e: "The slides credit Linnaeus and Systema Naturae (1735) with the term."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "The primary aim of plant systematics is to:",
      o: ["Assign two part names to every species", "Count the chromosomes of medicinal plants", "Reconstruct the evolutionary history of plant life", "Prepare powdered drug monographs"],
      a: 2,
      e: "Systematics primarily aims to reconstruct evolutionary history and discover all branches of the tree of life."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "The classification of Bentham and Hooker is an example of a:",
      o: ["Artificial system", "Natural system", "Phylogenetic system", "Numerical system"],
      a: 1,
      e: "Bentham and Hooker proposed the most important natural system, based on overall morphological and anatomical similarities."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "Phylogenetic systems of classification were developed:",
      o: ["Before Aristotle", "By Theophrastus in Historia Plantarum", "After the publication of Darwin's theory of evolution", "By the Madrid Code committee"],
      a: 2,
      e: "The slides place phylogenetic systems after Darwin's theory, in post 1859 systems."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "applied",
      q: "A student groups medicinal plants according to their alkaloid, tannin and isoprenoid content. The branch of taxonomy she is applying is:",
      o: ["Cytotaxonomy", "Numerical taxonomy", "Chemotaxonomy", "Nomenclature"],
      a: 2,
      e: "Chemotaxonomy uses phytoconstituents such as alkaloids, tannins and isoprenoids."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "applied",
      q: "In a practical class, a student examines cells and records chromosome number, shape and size to help classify a plant. She is using:",
      o: ["Cytotaxonomy", "Chemotaxonomy", "An artificial system", "The binomial system"],
      a: 0,
      e: "Cytotaxonomy utilises cytological information: chromosome number, shape and size."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "applied",
      q: "A student assigns codes and numbers to many plant characters on a computer, giving several characters equal importance, and lets the computer group the plants. This is:",
      o: ["An artificial system", "A natural system", "Numerical taxonomy", "A phylogenetic system"],
      a: 2,
      e: "Numerical taxonomy uses computers, codes each character, and gives several characters equal importance."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "applied",
      q: "Concerning artificial systems of classification: I. They are based on a few superficial characters II. Linnaeus used floral structure, the stamens and pistils, in his system III. Aristotle grouped plants simply as herbs, shrubs and trees IV. They reflected evolutionary relationships between plants",
      o: ["I and IV only", "I, II and III only", "II and IV only", "I, II, III and IV"],
      a: 1,
      e: "Artificial systems ignored evolution, so IV is false. ---"
    },
    /* ----- Botanical nomenclature — expansion (8 questions) ----- */
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "Linnaeus first used the binomial system completely in:",
      o: ["Systema Naturae (1735)", "Species Plantarum (1753)", "Historia Plantarum", "The Madrid Code (2025)"],
      a: 1,
      e: "The slides date the complete first use of binomials to Species Plantarum (1753)."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "The International Code of Botanical Nomenclature (ICBN) is now referred to as the:",
      o: ["ICN, the International Code of Nomenclature for Algae, Fungi, and Plants", "ICZN, the zoological code", "Madrid System of Names", "Engler Code"],
      a: 0,
      e: "The modern rules sit in the ICN, with the Madrid Code of 2025 cited in the slides."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "In the name Arum masculatum L., the letter L. is the:",
      o: ["Cultivar name", "Authority name, which is not italicised", "Specific epithet", "Hybrid sign"],
      a: 1,
      e: "The authority, here Linnaeus, follows the specific epithet and is not italicised."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "When the species of a genus is unknown or unspecified in the plural sense, the correct abbreviation is:",
      o: ["sp.", "cv.", "syn.", "spp."],
      a: 3,
      e: "The slides give sp. for singular unspecified and spp. for plural."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "applied",
      q: "A student writes the name of the mango drug plant as \"mangifera Indica\" on a practical sheet. Corrected to follow the rules, it should read:",
      o: ["MANGIFERA INDICA", "mangifera indica", "Mangifera indica", "Mangifera Indica"],
      a: 2,
      e: "The genus is written first and capitalised; the species is written second and in lowercase."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "applied",
      q: "A herbarium label reads \"Senna alata (syn. Cassia alata)\". The abbreviation syn. tells the student that Cassia alata is:",
      o: ["The authority for the name", "A cultivar of Senna alata", "A hybrid parent", "A synonym, the less used of the plant's accepted names"],
      a: 3,
      e: "Synonyms are written after \"syn.\" when a plant has more than one accepted name."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "applied",
      q: "In a handwritten examination answer, a botanical name is correctly presented by:",
      o: ["Writing it in capital letters", "Underlining it", "Putting it in quotation marks", "Adding cv. after it"],
      a: 1,
      e: "Names are italicised when typed and underlined when handwritten."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "applied",
      q: "Concerning cultivar and hybrid names: I. Cultivar names are not italicised II. The first letter of each cultivar name is capitalised III. The hybrid sign x is italicised IV. A cultivar may be indicated by cv. or placed in single quotation marks",
      o: ["I, II and IV only", "I and III only", "III and IV only", "I, II, III and IV"],
      a: 0,
      e: "The hybrid x is not italicised, so III is false. ---"
    },
    /* ----- Plant organs & morphology — expansion (8 questions) ----- */
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "The shoot system of a flowering plant consists of the stem and its appendages, which are:",
      o: ["Roots, root hairs and nodules", "Leaves, buds, flowers and fruits", "Cortex, pith and cambium", "Sepals, petals and stamens only"],
      a: 1,
      e: "The slides define the shoot system as the stem with its leaves, buds, flowers and fruits."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "After fertilisation of a flower, the ovary develops into the:",
      o: ["Seed", "Fruit", "Petal", "Stigma"],
      a: 1,
      e: "The ovary becomes the fruit and the ovules become the seeds."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "A leaf that has no petiole attaching its blade to the stem is described as:",
      o: ["Sessile", "Whorled", "Coriaceous", "Glabrous"],
      a: 0,
      e: "The slides define a leaf without a petiole as sessile."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "The rule that separates a true leaf from a leaflet of a compound leaf is that a true leaf:",
      o: ["Is always larger than a leaflet", "Attaches at a node with an axillary bud, while leaflets have no axillary buds", "Always has a serrated margin", "Is always opposite on the stem"],
      a: 1,
      e: "The diagnostic rule in the slides rests on the axillary bud at the leaf's point of attachment."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "applied",
      q: "A student digs up an underground drug organ and finds nodes, internodes, scale leaves and buds on it. The organ is a:",
      o: ["True root", "Tuberous root", "Rhizome, an underground stem", "Bulb of a flower"],
      a: 2,
      e: "Underground stems are distinguished from roots by nodes, internodes, scale leaves or buds."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "applied",
      q: "Before anything else, a student starting the macroscopic examination of a crude drug should:",
      o: ["Powder the sample for microscopy", "Identify the correct organ first, then describe its diagnostic characters systematically", "Taste the sample", "Run a chemical assay"],
      a: 1,
      e: "The key principle in the slides is: identify the correct organ first, then describe systematically."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "applied",
      q: "A student examining a stem drug records whether it is circular, angular or flattened in cross section, and whether it is hollow or solid. These observations belong to the stem's:",
      o: ["Venation", "Cross sectional outline and consistency characters", "Phyllotaxy", "Stomatal pattern"],
      a: 1,
      e: "Stem description includes habit, consistency and cross sectional outline, as listed in the slides."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "applied",
      q: "A complete macroscopic examination record should include: I. Identity of the plant and organ, and whether it is whole, cut or fragmented II. Dimensions such as length, width and thickness III. Shape, colour, surface and texture IV. The internal arrangement of the vascular bundles",
      o: ["I and IV only", "II and III only", "I, II and III only", "I, II, III and IV"],
      a: 2,
      e: "Internal vascular arrangement is a microscopic character, not a macroscopic one, so IV is false. ---"
    },
    /* ----- Leaves & phyllotaxy — expansion (8 questions) ----- */
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "A whorled leaf arrangement is one in which:",
      o: ["One leaf arises at each node", "Two leaves arise at the same node, opposite each other", "Three or more leaves arise at one node", "Leaves arise only at the stem tip"],
      a: 2,
      e: "Whorled means three or more leaves at a single node."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "Phyllotaxy is best assessed:",
      o: ["On loose dried leaves from a market stall", "On intact shoots, because the arrangement is often lost when leaves are supplied separately", "Only under the microscope", "From the powdered drug"],
      a: 1,
      e: "The slides stress recording arrangement on intact shoots, before collection where possible."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "The expanded blade portion of the leaf is the:",
      o: ["Petiole", "Stipule", "Lamina", "Midrib"],
      a: 2,
      e: "The lamina is the expanded portion, and its outline is often highly diagnostic."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "The leaf base, the region of attachment, may bear stipules or be modified into a:",
      o: ["Sheath", "Tendril of the stem", "Root hair", "Stoma"],
      a: 0,
      e: "The slides note the leaf base may bear stipules or form a sheath."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "applied",
      q: "On a living shoot, a student counts two leaves arising at the same node, directly opposite each other, at every node. The phyllotaxy is:",
      o: ["Alternate", "Opposite", "Whorled", "Sessile"],
      a: 1,
      e: "Two leaves at one node, opposite each other, is the opposite arrangement."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "applied",
      q: "A trader supplies only loose dried leaves, and a student complains she cannot report the phyllotaxy in her monograph description. The correct explanation is that:",
      o: ["Dried leaves have no arrangement characters at all", "Phyllotaxy is a microscopic character", "Arrangement should be recorded before collection, because it is often lost when leaves are supplied separately", "Phyllotaxy does not matter in pharmacognosy"],
      a: 2,
      e: "The slides warn that phyllotaxy is often lost once leaves are supplied separately."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "applied",
      q: "Describing a leaf drug, a student writes \"surface glabrous, texture coriaceous\". She is recording that the leaf is:",
      o: ["Hairy and papery", "Hairless and leathery", "Hairy and fleshy", "Gland dotted and brittle"],
      a: 1,
      e: "Glabrous means hairless, and coriaceous means leathery, per the surface and texture terms in the slides."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "applied",
      q: "Concerning leaf surface, texture and organoleptic characters: I. A glabrous surface is hairless II. Coriaceous describes a leathery texture III. A gland dotted surface is a recognised leaf character IV. Taste should be attempted on any unknown material as a routine first step",
      o: ["I, II and III only", "I and IV only", "II and IV only", "I, II, III and IV"],
      a: 0,
      e: "Taste is attempted only when the material is known to be safe and protocols permit, so IV is false. ---"
    },
    /* ----- Flowers, fruits & seeds — expansion (8 questions) ----- */
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "A complete flower is one that has:",
      o: ["Only sepals and petals", "All four whorls: calyx, corolla, androecium and gynoecium", "Stamens but no carpels", "Carpels but no stamens"],
      a: 1,
      e: "Completeness means all four floral whorls are present."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "An imperfect flower is one that lacks:",
      o: ["The calyx only", "The corolla only", "Either the androecium or the gynoecium", "Both the calyx and the corolla"],
      a: 2,
      e: "Imperfect means one of the two sexual whorls is absent, so the flower is unisexual."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "The androecium of a flower is made up of the:",
      o: ["Sepals", "Petals", "Stamens", "Carpels"],
      a: 2,
      e: "The slides pair calyx with sepals, corolla with petals, androecium with stamens and gynoecium with carpels."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "Which relationship stated in the lecture is correct?",
      o: ["All perfect flowers are complete", "All complete flowers are perfect, but not all perfect flowers are complete", "All incomplete flowers are imperfect", "Perfect flowers lack a gynoecium"],
      a: 1,
      e: "The slides state that all complete flowers are perfect, but not all perfect flowers are complete."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "applied",
      q: "A flower drug specimen has a calyx, stamens and carpels, but no petals at all. The flower is correctly described as:",
      o: ["Complete and perfect", "Incomplete but perfect", "Incomplete and imperfect", "Complete but imperfect"],
      a: 1,
      e: "Both sexual whorls are present, so it is perfect, but a missing corolla makes it incomplete."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "applied",
      q: "A student dissects a flower and finds carpels only, with no stamens anywhere in the flower. The flower is:",
      o: ["Perfect and complete", "Perfect but incomplete", "Imperfect, and therefore also incomplete", "Neither perfect nor imperfect"],
      a: 2,
      e: "The slides state that all imperfect flowers are incomplete."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "applied",
      q: "After fertilisation in a fruit drug plant, a student tracking the parts finds that the seeds in the mature fruit developed from the:",
      o: ["Ovary wall", "Ovules", "Petals", "Sepals"],
      a: 1,
      e: "The slides state that after fertilisation the ovules become seeds."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "applied",
      q: "Concerning flower types: I. A complete flower has all four whorls present II. A perfect flower has both androecium and gynoecium III. All imperfect flowers are incomplete IV. All incomplete flowers are imperfect",
      o: ["I, II and III only", "I and IV only", "II and IV only", "I, II, III and IV"],
      a: 0,
      e: "A flower missing only the calyx is incomplete but can still be perfect, so IV is false. ---"
    },
    /* ----- Macroscopic identification — expansion (8 questions) ----- */
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "In pharmacognosy, plant morphology provides the first level of identity testing for:",
      o: ["Only fresh living plants", "Whole, cut or fragmented organised crude drugs", "Pure isolated compounds", "Powdered drugs only"],
      a: 1,
      e: "The slides present morphology as the first level of identity testing for organised crude drugs."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "Macroscopic examination is valued at the bench because it is:",
      o: ["Slow, expensive and destructive", "A replacement for all laboratory analysis", "Rapid, inexpensive and non destructive", "Only useful for seeds"],
      a: 2,
      e: "The slides describe macroscopic examination in exactly those terms, while noting it should be integrated with microscopy and chemical tests."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "One purpose of macroscopic identification in a drug store is to detect, before laboratory analysis:",
      o: ["The DNA sequence of the plant", "Gross substitution, admixture, deterioration and poor processing", "The exact percentage of active constituent", "The stomatal index"],
      a: 1,
      e: "Detecting gross substitution and deterioration early is a stated purpose in the slides."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "Many crude drug monographs in pharmacopoeias begin with:",
      o: ["A chemical assay", "A macroscopic description", "A microscopic drawing only", "A cultivation protocol"],
      a: 1,
      e: "The slides note that pharmacopoeial quality control often starts with macroscopic description."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "applied",
      q: "A bark drug consignment arrives as flat and curved pieces with a fissured outer surface and a fibrous fracture. In his record, the student's notes on the fissuring and the fracture belong under:",
      o: ["Venation and phyllotaxy", "Surface and fracture characters", "Stomatal type and leaf constants", "Taste and odour only"],
      a: 1,
      e: "Surface (smooth, fissured, striated and so on) and fracture (short, fibrous, splintery, granular) are standard macroscopic recording categories in the slides."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "applied",
      q: "A pharmacist suspects a market sample of a leaf drug has been substituted with a cheaper leaf. The correct first line action is:",
      o: ["Send the whole consignment for assay at once", "Carry out macroscopic examination to detect gross substitution before laboratory analysis", "Powder the sample immediately", "Discard the consignment without examination"],
      a: 1,
      e: "Macroscopy detects gross substitution and admixture before laboratory analysis is committed."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "applied",
      q: "After a macroscopic examination confirms a bark sample looks right, the pharmacist uses the findings next to:",
      o: ["End the quality control process", "Guide sampling and selection of representative material for microscopy, phytochemical tests and assays", "Rename the plant", "Decide the selling price"],
      a: 1,
      e: "The slides list guiding sampling for microscopy and further tests as a role of macroscopic identification."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "applied",
      q: "A macroscopic description of a crude drug should record: I. Dimensions, such as length, width and thickness II. Fracture, such as short, fibrous, splintery or granular III. Organoleptic characters, such as characteristic odour and cautious taste where appropriate IV. The arrangement of cells in the cortex",
      o: ["I and IV only", "I, II and III only", "II and IV only", "I, II, III and IV"],
      a: 1,
      e: "Cortical cell arrangement is seen only microscopically, so IV is false. ---"
    },
    /* ----- Cells & tissue systems — expansion (8 questions) ----- */
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "The three major tissue systems of the plant body are:",
      o: ["Dermal, ground and vascular", "Meristematic, permanent and secretory", "Epidermal, cortical and pith", "Xylem, phloem and cambium"],
      a: 0,
      e: "The slides organise tissues into dermal, ground and vascular systems."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Parenchyma, collenchyma and sclerenchyma together make up the:",
      o: ["Dermal tissue system", "Ground tissue system", "Vascular tissue system", "Meristematic tissue system"],
      a: 1,
      e: "Ground tissue is listed in the slides as parenchyma, collenchyma and sclerenchyma."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Sclerenchyma is best described as tissue that is:",
      o: ["Living and thin walled, storing starch", "Usually dead at maturity, with thick lignified walls, including fibres and sclereids", "Found only in the epidermis", "Responsible for photosynthesis in leaves"],
      a: 1,
      e: "The slides describe sclerenchyma in exactly these terms and note it is often strongly diagnostic."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Increase in the length of roots and shoots is produced by the:",
      o: ["Cork cambium", "Vascular cambium", "Apical meristems", "Endodermis"],
      a: 2,
      e: "Apical meristems increase length, while lateral meristems such as the cambiums contribute to secondary growth."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "applied",
      q: "In a powdered drug, a student finds short, variable shaped cells that are heavily lignified with pits and thick walls. These are:",
      o: ["Parenchyma cells", "Sclereids (stone cells)", "Sieve elements", "Guard cells"],
      a: 1,
      e: "Sclereids are described in the slides as shorter, variable shaped, heavily lignified cells with pits."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "applied",
      q: "A student sections a young growing stem and needs the living tissue that gives flexible support with unevenly thickened walls, especially at the corners. She is looking for:",
      o: ["Sclerenchyma", "Xylem vessels", "Collenchyma", "Cork"],
      a: 2,
      e: "Collenchyma is living, elongated and unevenly thickened at the corners, giving flexible support in young organs."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "applied",
      q: "A vessel fragment in a powder shows spiral secondary wall thickening. Spiral thickening is one of the vessel wall patterns listed in the lecture, alongside:",
      o: ["Annular, scalariform, reticulate and pitted", "Straight, curved, wavy and sinuous", "Simple, compound and rosette", "Capitate and peltate"],
      a: 0,
      e: "The slides list vessel thickening as annular, spiral, scalariform, reticulate or pitted."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "applied",
      q: "Concerning meristematic tissue cells: I. They are generally small and thin walled II. They have dense cytoplasm and prominent nuclei III. Apical meristems increase the length of roots and shoots IV. The vascular cambium and cork cambium are lateral meristems",
      o: ["I and II only", "I, II and III only", "II and IV only", "I, II, III and IV"],
      a: 3,
      e: "All four statements match the meristem description in the slides. ---"
    },
    /* ----- Epidermis & stomata — expansion (8 questions) ----- */
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "The anisocytic stomatal type, the cruciferous type, has:",
      o: ["No distinct subsidiary cells", "Three subsidiary cells, one of them distinctly smaller", "Two subsidiary cells parallel to the guard cells", "Four subsidiary cells around the stoma"],
      a: 1,
      e: "Anisocytic is defined in the slides by three subsidiary cells with one distinctly smaller."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "Two subsidiary cells lying parallel to the guard cells describes the:",
      o: ["Anomocytic type", "Anisocytic type", "Diacytic type", "Paracytic type, the rubiaceous type"],
      a: 3,
      e: "Paracytic stomata have two subsidiary cells parallel to the guard cells."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "A leaf whose stomata are found mainly or only on the lower epidermis is termed:",
      o: ["Epistomatic", "Hypostomatic", "Amphistomatic", "Tetracytic"],
      a: 1,
      e: "Hypostomatic means stomata mainly or only on the lower epidermis."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "When classifying a stomatal complex, the student should base the classification on:",
      o: ["The shape of the pore alone", "The colour of the epidermis", "The relationship of the subsidiary cells to the guard cells", "The size of the leaf"],
      a: 2,
      e: "The slides warn to classify from the subsidiary cell relationship, not from shape alone."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "applied",
      q: "An epidermal peel shows two subsidiary cells whose common wall stands at right angles to the guard cells. The stomatal type is:",
      o: ["Paracytic", "Anisocytic", "Diacytic, the caryophyllaceous type", "Anomocytic"],
      a: 2,
      e: "Diacytic stomata have two subsidiary cells with a common wall at right angles to the guard cells."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "applied",
      q: "A student counts almost no stomata on the upper surface of a leaf drug and concludes the drug has no stomata. Her error is that:",
      o: ["Stomata are never found on leaves", "The leaf may be hypostomatic, and the surface examined must always be recorded because density differs greatly between surfaces", "She should have used a powdered sample", "Guard cells disappear on drying"],
      a: 1,
      e: "The slides stress recording which surface was examined, since incorrect surface selection gives misleading counts."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "applied",
      q: "A powdered leaf drug shows fragments of hairs with a secretory head containing volatile oil. These are:",
      o: ["Covering trichomes", "Glandular trichomes", "Root hairs", "Laticifers"],
      a: 1,
      e: "Glandular, secretory trichomes possess a secretory head and may contain volatile oils or resins."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "applied",
      q: "Concerning trichomes: I. They may be unicellular or multicellular II. Glandular trichomes may contain volatile oils, resins or other metabolites III. Covering hairs may be branched or stellate IV. Recording a leaf simply as \"hairy\" is more diagnostic than describing trichome morphology",
      o: ["I, II and III only", "I and IV only", "II and IV only", "I, II, III and IV"],
      a: 0,
      e: "The slides state the opposite of IV: trichome morphology is often more diagnostic than merely recording hairy or glabrous. ---"
    },
    /* ----- Internal organ anatomy — expansion (8 questions) ----- */
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "In a typical dorsiventral leaf, the palisade tissue is:",
      o: ["Concentrated beneath the lower epidermis", "Absent from the mesophyll", "Concentrated beneath the upper epidermis, with spongy mesophyll more prominent toward the lower surface", "Replaced by vascular bundles"],
      a: 2,
      e: "This arrangement is the defining anatomy of the dorsiventral, bifacial leaf in the slides."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "In a typical young dicot stem, the vascular bundles are:",
      o: ["Scattered through the ground tissue", "Arranged in a ring, each with phloem externally and xylem internally", "Found only in the pith", "Arranged on alternate radii"],
      a: 1,
      e: "The slides describe the dicot stem ring of bundles with phloem outside and xylem inside, and cambium between in open collateral bundles."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "A typical monocot stem differs from a dicot stem because its bundles are:",
      o: ["Arranged in a ring around the pith", "Open collateral with cambium in every bundle", "Scattered through ground tissue that is not clearly divided into cortex and pith, and commonly closed collateral", "Radial, alternating with phloem"],
      a: 2,
      e: "Scattered closed collateral bundles in undifferentiated ground tissue mark the monocot stem in the slides."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "In a typical young dicot root, the vascular tissues are arranged with:",
      o: ["Xylem and phloem side by side in a ring of bundles", "Xylem and phloem on alternate radii, the xylem often forming a central star, with pith small or absent", "Phloem only in the centre", "Bundles scattered in the cortex"],
      a: 1,
      e: "Radial arrangement with a star like xylem is the dicot root pattern in the slides."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "applied",
      q: "A transverse section of an underground drug shows stem like anatomy with scale leaf traces and buds. Microscopically, the material is a:",
      o: ["True root", "Rhizome", "Bark", "Leaf"],
      a: 1,
      e: "The slides contrast rhizomes, whose anatomy is stem like with scale leaf traces and buds, against true roots with radial vascular tissues."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "applied",
      q: "A section shows numerous vascular bundles scattered through ground tissue, many wrapped in a sclerenchymatous sheath. The organ is most likely a:",
      o: ["Dicot stem", "Dicot root", "Monocot stem", "Dorsiventral leaf"],
      a: 2,
      e: "Scattered bundles, sometimes with a sclerenchymatous sheath, are the monocot stem pattern in the slides."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "applied",
      q: "A student identifying a bark drug is reminded that commercial bark consists predominantly of:",
      o: ["Tissues internal to the vascular cambium, mainly wood", "Tissues external to the vascular cambium, from cork through to secondary phloem", "Only the cork layer", "Only the cortex"],
      a: 1,
      e: "The slides state that bark drugs consist predominantly of tissues external to the vascular cambium."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "applied",
      q: "Concerning isobilateral leaves: I. The upper and lower surfaces are more similar anatomically II. Palisade tissue may occur beneath both epidermises III. Stomata may occur on both surfaces IV. Palisade is concentrated beneath the upper epidermis only, with spongy mesophyll below",
      o: ["I and IV only", "II and IV only", "I, II and III only", "I, II, III and IV"],
      a: 2,
      e: "Statement IV describes the dorsiventral leaf, not the isobilateral leaf. ---"
    },
    /* ----- Secretory structures & inclusions — expansion (8 questions) ----- */
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Laticifers are secretory structures that:",
      o: ["Store starch in the vacuole", "Contain latex, and may be articulated or non articulated", "Line internal cavities with secretory cells", "Occur only on the epidermis"],
      a: 1,
      e: "The slides define laticifers as latex containing cells or tubes, articulated or non articulated."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Cystoliths, found in specialised epidermal cells of some plants, are deposits of:",
      o: ["Calcium oxalate", "Silica", "Calcium carbonate", "Starch"],
      a: 2,
      e: "The inclusions table in the slides places cystoliths under calcium carbonate."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Secretory cavities differ from oil cells because cavities are:",
      o: ["Single cells containing oil", "Internal spaces lined by secretory cells, which may contain oils or resins", "Elongated canals containing gum", "Epidermal hairs with secretory heads"],
      a: 1,
      e: "The slides define secretory cavities as internal spaces lined by secretory cells."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "The hilum of a starch grain:",
      o: ["Is always at the edge of the grain", "May be central or eccentric, appearing as a dot, cleft, cross or fissure", "Is the point where the grain joins the cell wall", "Disappears when iodine is added"],
      a: 1,
      e: "Hilum position and appearance are among the starch characters the slides tell students to record."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "applied",
      q: "A student mounts a powdered seed drug, adds iodine solution, and the grains turn blue to blue black. The inclusion confirmed is:",
      o: ["Calcium oxalate", "Mucilage", "Starch", "Fixed oil"],
      a: 2,
      e: "With iodine, starch typically develops a blue to blue black colour, per the slides."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "applied",
      q: "A powder mount shows bundles of needle shaped crystals. These raphides are a form of:",
      o: ["Calcium carbonate", "Calcium oxalate", "Starch", "Tannin"],
      a: 1,
      e: "Raphides are listed among the calcium oxalate forms: prisms, rosettes or druses, raphides, styloids and crystal sand."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "applied",
      q: "In a water mount, certain cells in a leaf powder swell markedly and become gelatinous. The content responsible is:",
      o: ["Lignin", "Suberin", "Mucilage", "Latex"],
      a: 2,
      e: "The slides describe mucilage as swelling in water, occurring in specialised cells or the epidermis."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "applied",
      q: "Concerning calcium oxalate crystals, the forms named in the lecture are: I. Prisms II. Rosettes or druses III. Raphides IV. Cystoliths",
      o: ["I, II and III only", "I and IV only", "II and IV only", "I, II, III and IV"],
      a: 0,
      e: "Cystoliths are calcium carbonate, not calcium oxalate, so IV is false. ---"
    },
    /* ----- Microscopy & reagents — expansion (8 questions) ----- */
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "With a 10× eyepiece and a 40× objective, the total magnification is:",
      o: ["50×", "140×", "400×", "4000×"],
      a: 2,
      e: "Total magnification is eyepiece magnification multiplied by objective magnification, the worked example in the slides."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "Phloroglucinol with hydrochloric acid is used to demonstrate:",
      o: ["Starch, shown blue black", "Lignified tissues, shown pink or red", "Mucilage, shown pink red", "Oils, shown orange red"],
      a: 1,
      e: "The reagent table gives phloroglucinol and HCl for lignified tissues with a pink or red coloration."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "Ruthenium red demonstrates mucilage and pectic substances by a:",
      o: ["Blue black colour", "Orange red colour", "Pink red coloration", "Green fluorescence"],
      a: 2,
      e: "The slides pair ruthenium red with mucilage and a pink red result."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "A section cut across the long axis of an organ, revealing the tissue arrangement from outside to inside, is a:",
      o: ["Longitudinal section", "Transverse section", "Surface view", "Powder mount"],
      a: 1,
      e: "Transverse sections are cut across the long axis, per the slides."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "applied",
      q: "A student needs to test a powdered drug for oils and suberin at the bench. The reagent to reach for is:",
      o: ["Iodine solution", "Ruthenium red", "Sudan III or IV, giving orange red staining", "Phloroglucinol and HCl"],
      a: 2,
      e: "The reagent table assigns Sudan III or IV to lipids, oils and suberin, with an orange red result."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "applied",
      q: "A student's section is too thick and folded, and she cannot interpret the structures. The correct conclusion from the lecture is that:",
      o: ["She should simply increase the magnification", "A diagnostic structure cannot be interpreted reliably from a preparation that is too thick, folded, over stained or contaminated, so she should reprepare it", "She should add more stain until it clears", "Thick sections are preferred for powders"],
      a: 1,
      e: "The slides state this preparation warning directly."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "applied",
      q: "Before examining a pigmented leaf section, a student treats it with chloral hydrate. The purpose of this clearing step is to:",
      o: ["Stain the lignin red", "Remove obscuring cell contents and pigments, improving visibility of diagnostic structures", "Dissolve the cell walls", "Fix the stomata open"],
      a: 1,
      e: "Chloral hydrate is listed as a clearing agent that improves visibility of diagnostic structures."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "applied",
      q: "Good microscopy, as defined in the lecture, requires: I. Adequate magnification II. Good resolution III. Correct illumination IV. Proper specimen preparation",
      o: ["I and II only", "I, II and III only", "III and IV only", "I, II, III and IV"],
      a: 3,
      e: "The slides define good microscopy as all four together. ---"
    },
    /* ----- Quantitative & powder microscopy — expansion (8 questions) ----- */
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "core",
      q: "The stomatal index is calculated as:",
      o: ["SI = E / (E + S) × 100", "SI = S / (E + S) × 100, where S is the number of stomata and E the number of ordinary epidermal cells in the same area", "SI = S × E / 100", "SI = number of stomata per leaf"],
      a: 1,
      e: "This is the formula given in the slides."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "core",
      q: "The palisade ratio is defined as the:",
      o: ["Number of palisade layers in a leaf section", "Average number of palisade cells lying beneath one epidermal cell", "Ratio of upper to lower epidermal cells", "Number of veins per unit area"],
      a: 1,
      e: "The slides define palisade ratio in exactly these terms, from a cleared leaf viewed from the surface."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "core",
      q: "The vein islet number is the average number, per unit area, of:",
      o: ["Free veinlet endings", "Stomata on the lower epidermis", "Small areas of photosynthetic tissue completely surrounded by ultimate vein branches", "Palisade cells under one epidermal cell"],
      a: 2,
      e: "This is the vein islet definition in the slides, determined from a cleared leaf away from the midrib and margin."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "core",
      q: "Compared with stomatal number, the stomatal index is preferred as a constant because it is:",
      o: ["Easier to spell", "Generally less affected by leaf expansion", "Always a whole number", "Measured without a microscope"],
      a: 1,
      e: "The slides state that stomatal index is generally less affected by leaf expansion than simple stomatal number."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "applied",
      q: "In one defined microscopic field of a leaf epidermis, a student counts 12 stomata and 88 ordinary epidermal cells. The stomatal index is:",
      o: ["10.0", "12.0", "13.6", "88.0"],
      a: 1,
      e: "SI = 12 / (88 + 12) × 100 = 12.0."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "applied",
      q: "A student wants to measure the size of starch grains in a powder. Before measuring, she must:",
      o: ["Assume the eyepiece scale is already in micrometres", "Calibrate the ocular micrometre against a stage micrometre for each objective lens she uses", "Use the coarse focus at high power", "Stain the grains with Sudan III"],
      a: 1,
      e: "The slides require calibration for each objective, since calibration changes when the objective changes."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "applied",
      q: "A supplier delivers a green powdered leaf with no intact leaves remaining, as in the lecture's applied case. The soundest identification approach is to:",
      o: ["Rely on the green colour of the powder", "Rely on any single crystal found in one mount", "Search systematically for a combination of diagnostic fragments, such as epidermal fragments and stomatal type, trichomes, vessels, crystals and secretory structures, and compare the set with an authenticated reference", "Reject microscopy and use taste alone"],
      a: 2,
      e: "The slides teach that powder identification depends on the combination and relative abundance of characters, not one isolated fragment."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "applied",
      q: "Concerning powder microscopy: I. Identification depends on the combination and relative abundance of characters II. Unexpected tissues or foreign particles may indicate substitution, contamination or adulteration III. Diagnostic fragments such as stomata, trichomes, fibres and crystals can survive powdering IV. One isolated fragment is sufficient to establish the identity of a powdered drug",
      o: ["I and IV only", "II and IV only", "I, II and III only", "I, II, III and IV"],
      a: 2,
      e: "The slides warn against interpreting any single character in isolation, so IV is false. ---"
    }

  );
})();

/* ---------- KSP 205 — Biochemistry III ---------- */
(function () {
  const subject = (window.SUBJECTS || []).find((entry) => entry.id === "ksp205");
  if (!subject) return;
  subject.questions.push(
    /* ----- NEW TOPIC: RNA splicing (20 questions) ----- */
    {
      t: "RNA splicing", s: "Topic 8", d: "core",
      q: "The discovery that eukaryotic genes contain exons and introns was made in 1977 by:",
      o: ["Watson and Crick", "Roberts and Sharp", "Meselson and Stahl", "Nirenberg and Matthaei"],
      a: 1,
      e: "Richard Roberts and Phillip Sharp discovered the split structure of eukaryotic genes in 1977."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "core",
      q: "In a eukaryotic gene, an intron is best described as:",
      o: ["A DNA piece that encodes part of a protein", "A DNA piece that separates exons and does not encode protein", "The first exon of every gene", "A protein that removes exons"],
      a: 1,
      e: "Introns are the pieces between exons; exons are the pieces that encode parts of proteins."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "core",
      q: "Splicing is the process by which:",
      o: ["Exons are removed and introns are joined", "Introns are removed and exons are joined", "DNA is copied into DNA", "mRNA is copied into protein"],
      a: 1,
      e: "Splicing removes introns and joins exons together."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "core",
      q: "After splicing is complete, the mRNA coding sequence is:",
      o: ["Longer than the protein it encodes", "Completely co-linear with the protein it encodes", "Identical to the intron sequence", "Ready to be transcribed again"],
      a: 1,
      e: "Joining the exons gives a coding sequence that lines up completely with the protein."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "core",
      q: "Introns are removed from the pre-RNA:",
      o: ["After the transcript reaches the ribosome", "During translation in the cytoplasm", "While transcription is ongoing, before transport into the cytoplasm", "Only after the protein is made"],
      a: 2,
      e: "Removal happens during transcription and before the transcript leaves the nucleus."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "core",
      q: "The conserved nucleotides at the 5′ end of an intron, the splice donor site, are:",
      o: ["AG", "GU", "AU", "AC"],
      a: 1,
      e: "The 5′ splice donor site carries GU."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "core",
      q: "The conserved nucleotides at the 3′ end of an intron, the splice acceptor site, are:",
      o: ["GU", "AC", "AG", "UA"],
      a: 2,
      e: "The 3′ splice acceptor site carries AG; together with the 5′ GU it forms the GU-AG rule."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "core",
      q: "Besides the donor and acceptor sites, the third invariant site in an intron is the:",
      o: ["Branch point A", "Pribnow box", "Shine-Dalgarno sequence", "Terminator hairpin"],
      a: 0,
      e: "The branch point A is an invariant site upstream of the 3′ splice site."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "core",
      q: "Minor introns, which do not follow the GU-AG rule, instead follow the:",
      o: ["AG-GU rule", "AU-AC rule", "UU-AA rule", "GC-CG rule"],
      a: 1,
      e: "Minor introns follow a general AU-AC rule with different consensus sequences."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "core",
      q: "The snRNAs that help carry out splicing work because they are:",
      o: ["Identical to the intron sequence", "Enzymes that cut DNA", "Complementary to the consensus sequences at splice junctions", "Found only in the cytoplasm"],
      a: 2,
      e: "snRNAs are complementary to the consensus sequences, so they can recognise the splice junctions."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "core",
      q: "The spliceosome is built from:",
      o: ["One snRNP and a ribosome", "Five snRNPs and more than 100 additional proteins", "DNA polymerase and ligase", "Exons joined to introns"],
      a: 1,
      e: "Five snRNPs plus over 100 proteins form the spliceosome."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "core",
      q: "During splicing, components of the spliceosome interact with:",
      o: ["The CTD of RNA polymerase II", "The small ribosomal subunit", "The beta clamp of DNA polymerase III", "The signal sequence of a protein"],
      a: 0,
      e: "Spliceosome components interact with the CTD of RNA polymerase II."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "core",
      q: "The most common type of alternative splicing is:",
      o: ["Mutually exclusive exons", "Alternative 5′ splice sites", "Alternative 3′ splice sites", "Exon skipping"],
      a: 3,
      e: "Exon skipping, where an exon is included or excluded, is the most common type."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "core",
      q: "Mutually exclusive exons, where only one of several exons is included in the mature mRNA, are illustrated in the slides by:",
      o: ["FGFR2", "The beta globin gene", "The insulin gene", "A bacterial operon"],
      a: 0,
      e: "The slides give FGFR2 as the example of mutually exclusive exons."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "applied",
      q: "A student counts about 21,000 protein coding genes in humans but reads that the proteome contains more than 100,000 proteins, and asks how so few genes can make so many proteins. The explanation from the slides is:",
      o: ["Each gene is transcribed many times a day", "Alternative splicing makes different mRNAs and protein isoforms from the same primary transcript", "Introns are translated into extra proteins", "The ribosome reads each codon twice"],
      a: 1,
      e: "Different exon combinations from one transcript give many isoforms, so proteins outnumber genes."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "applied",
      q: "A mutation changes the GU at the very start of an intron in an important gene, and the patient develops a serious disease even though every exon is normal. The best explanation is that:",
      o: ["Exons cannot be transcribed without GU", "The damaged splice signal causes a splicing defect, and many serious mutations act this way", "The gene has become a minor intron", "The spliceosome has moved to the cytoplasm"],
      a: 1,
      e: "The slides note that many mutations with serious consequences are due to splicing defects; the junctions carry the signals the machine must read."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "applied",
      q: "A laboratory finds that a muscle cell and a nerve cell make two related but different proteins from exactly the same gene, each containing a different subset of the gene's exons. This is an example of:",
      o: ["Constitutive splicing only", "Alternative splicing, with isoforms used in different cell types", "A frameshift mutation", "Termination of transcription"],
      a: 1,
      e: "Alternatively spliced proteins are usually related, contain subsets of the same exons, and are often used in different cell types."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "applied",
      q: "Concerning the conserved signals of a typical intron: I. GU marks the 5′ splice donor site II. AG marks the 3′ splice acceptor site III. A branch point A lies upstream of the 3′ splice site IV. Every intron without exception follows the GU-AG rule",
      o: ["I and II only", "I, II and III only", "II and IV only", "I, II, III and IV"],
      a: 1,
      e: "IV is false because minor introns follow the AU-AC rule instead."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "applied",
      q: "Concerning the spliceosome: I. It is built from five snRNPs II. It contains more than 100 additional proteins besides the snRNPs III. It removes introns and joins exons IV. It is tissue specific, with a different apparatus in each tissue",
      o: ["I, II and III only", "I and IV only", "II and III only", "I, II, III and IV"],
      a: 0,
      e: "IV is false; the splicing apparatus is not tissue specific."
    },
    {
      t: "RNA splicing", s: "Topic 8", d: "applied",
      q: "Which of the following are types of alternative splicing? I. Exon skipping II. Alternative 3′ splice sites III. Mutually exclusive exons IV. Skipping of constitutive exons as the normal rule",
      o: ["I and III only", "II and IV only", "I, II and III only", "I, II, III and IV"],
      a: 2,
      e: "IV is false because constitutive exons are always spliced into the mature mRNA. ---"
    },
    /* ----- Nucleic acid structure — expansion (10 questions) ----- */
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "Besides chromosomal DNA, the genome of a cell can include:",
      o: ["Only the DNA of the nucleus", "Plasmid DNA in prokaryotes and yeast, and organellar DNA in mitochondria and chloroplasts", "RNA stored inside ribosomes only", "Protein sequences in the cell membrane"],
      a: 1,
      e: "The slides list chromosomal DNA, plasmid DNA and organellar DNA as parts of the genome."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "Which organism has the largest number of protein coding genes, according to the slides?",
      o: ["Mycoplasma, about 500", "Humans, about 25,000 to 30,000", "Rice, about 50,000 to 60,000", "They are all equal"],
      a: 2,
      e: "Rice carries roughly 50,000 to 60,000 genes, more than humans and far more than mycoplasma."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "Thymine makes up 13% of the bases in a double stranded DNA molecule. The percentage of cytosine is:",
      o: ["13%", "26%", "37%", "74%"],
      a: 2,
      e: "By Chargaff's rule A equals T, so A is 13% and A plus T is 26%; the remaining 74% is G plus C, split equally, giving 37% cytosine. This is the worked problem in the slides."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "A viral DNA has the composition 25% A, 33% T, 24% G and 18% C. Because A does not equal T and G does not equal C, the slides' problem concludes this DNA must be:",
      o: ["Double stranded", "Single stranded", "Made of RNA", "Circular"],
      a: 1,
      e: "Chargaff's equalities only hold for double stranded DNA, so this phage DNA is single stranded."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "In the DNA backbone, a phosphodiester linkage connects:",
      o: ["A base to a phosphate", "The 5′ carbon of one deoxyribose to the 3′ carbon of the next", "Two bases on opposite strands", "A sugar to its own base"],
      a: 1,
      e: "The backbone is built from 5′ to 3′ phosphodiester bonds between neighbouring sugars."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "In B-DNA, the stacked bases are regularly spaced along the helix axis at:",
      o: ["0.34 nm, with 10 base pairs per complete turn", "1 nm, with 5 base pairs per turn", "3.4 nm, with 100 base pairs per turn", "0.1 nm, with 20 base pairs per turn"],
      a: 0,
      e: "Bases sit 0.34 nm apart, a turn takes 3.4 nm, and there are 10 base pairs per turn in a helix 2 nm wide."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "A-DNA differs from B-DNA in that A-DNA:",
      o: ["Is left handed", "Has 11 base pairs per turn, is wider and flatter, and appears under dehydrating conditions", "Has no major groove at all", "Contains uracil instead of thymine"],
      a: 1,
      e: "A-DNA is right handed but wider, with 11 base pairs per turn, and forms when relative humidity falls to about 75%."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "Z-DNA can be recognised because it is:",
      o: ["Right handed with 10 base pairs per turn", "Left handed, with 12 base pairs per turn and no discernible major groove", "Single stranded", "Found only in RNA"],
      a: 1,
      e: "Z-DNA is the left handed form, favoured by high salt, methylation of C residues and torsional stress."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "In the laboratory, polynucleotides are measured spectrophotometrically because they absorb maximally at:",
      o: ["280 nm, because of their sugars", "260 nm, because of their bases", "340 nm, because of their phosphates", "visible wavelengths, because of their grooves"],
      a: 1,
      e: "The purine and pyrimidine bases absorb ultraviolet light maximally at 260 nm."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "When double stranded DNA is heated and the strands separate, the absorbance at 260 nm rises. This change is called the:",
      o: ["Hyperchromic shift", "Hypochromic shift", "Wobble effect", "Polymerase switch"],
      a: 0,
      e: "Denaturation gives a hyperchromic shift, drawn as a sigmoidal curve; DNA rich in G-C pairs needs a higher temperature to melt."
    },
    /* ----- Nucleotide metabolism — expansion (10 questions) ----- */
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "The salvage enzyme HGPRT is completely deficient in:",
      o: ["Gout caused by PRPP synthetase overactivity", "Lesch-Nyhan syndrome", "Orotic aciduria", "Adenosine deaminase deficiency"],
      a: 1,
      e: "Lesch-Nyhan syndrome is the severe, complete deficiency of HGPRT, with excess uric acid and self directed biting behaviour."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "In the forms of gout described in the slides, uric acid rises mainly because enzyme defects:",
      o: ["Block the excretion of urea", "Make PRPP synthetase or PRPP amidotransferase insensitive to feedback inhibition, or remove the salvage enzyme HGPRT, so de novo nucleotide synthesis speeds up", "Stop the production of PRPP", "Convert pyrimidines into purines"],
      a: 1,
      e: "Loss of feedback control or of salvage raises the rate of de novo synthesis, and the extra purines end as uric acid."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "Severe combined immunodeficiency (SCID) in the slides is caused by genetic deficiency of:",
      o: ["Xanthine oxidase", "HGPRT", "Adenosine deaminase", "Orotidine monophosphate decarboxylase"],
      a: 2,
      e: "Without adenosine deaminase, B and T lymphocytes cannot proliferate or produce antibodies."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "In adenosine deaminase deficiency, deoxyadenosine is converted through dAMP into dATP, and the high dATP then:",
      o: ["Activates ribonucleotide reductase", "Inhibits ribonucleotide reductase at its activity site, shutting off deoxynucleotide biosynthesis", "Is excreted as uric acid", "Builds extra DNA strands"],
      a: 1,
      e: "dATP binds the activity site of ribonucleotide reductase and turns the enzyme off, starving lymphocytes of other deoxynucleotides."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "Orotic aciduria results from deficiency of two enzymes of pyrimidine biosynthesis:",
      o: ["HGPRT and adenosine deaminase", "Xanthine oxidase and guanine deaminase", "Orotate phosphoribosyl transferase and orotidine monophosphate decarboxylase", "Ribonucleotide reductase and nucleoside diphosphate kinase"],
      a: 2,
      e: "Both deficient enzymes act on orotate, which then accumulates and is excreted."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "A child with orotic aciduria typically presents with:",
      o: ["Self mutilation and gouty arthritis", "Severe megaloblastic anaemia resistant to usual treatment, retarded physical development, and needle shaped orotic acid crystals in cooled urine", "Loss of B and T lymphocytes only", "Fatty diarrhoea and weakness"],
      a: 1,
      e: "Those are the presenting features listed in the slides for orotic aciduria."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "UTP is used as an energy source in the cell for:",
      o: ["Protein synthesis at the ribosome", "Activating glucose for glycogen synthesis and galactose", "Lipid metabolism in glycerolipid synthesis", "Forming coenzyme A"],
      a: 1,
      e: "The slides assign glucose and galactose activation to UTP, protein synthesis largely to GTP, and glycerolipid synthesis to CTP."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "The deoxyribose sugar of DNA nucleotides is produced by:",
      o: ["Direct synthesis of deoxyribose in the cytosol", "The action of ribonucleotide reductase on ribonucleotide diphosphates", "Digestion of dietary DNA", "Removal of phosphate from ATP"],
      a: 1,
      e: "Deoxyribose is not synthesised as such; ribonucleotide reductase converts ribonucleotide diphosphates, which are then phosphorylated to dNTPs."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "In pyrimidine catabolism, cytosine and uracil rings are first converted into:",
      o: ["Uric acid", "β-Alanine, which goes on to malonyl-CoA, a precursor for fatty acid biosynthesis", "Hypoxanthine", "Orotic acid"],
      a: 1,
      e: "Pyrimidine breakdown ends in usable carbon units, unlike purines, which end in uric acid."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "Salvage of nucleotide bases works by:",
      o: ["Excreting all used bases and synthesising every nucleotide from scratch", "Phosphoribosyl transferase interconverting bases and nucleoside monophosphates using PRPP", "Digestive nucleases in the intestine", "Xanthine oxidase recycling uric acid"],
      a: 1,
      e: "Salvage recycles bases already made, using PRPP and phosphoribosyl transferase; very little dietary base is ever incorporated."
    },
    /* ----- DNA replication — expansion (10 questions) ----- */
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "The Klenow fragment of DNA polymerase I is:",
      o: ["The 35 kD fragment carrying 5′ to 3′ exonuclease activity", "The 68 kD larger fragment, carrying polymerase and proofreading 3′ to 5′ exonuclease activities, used in synthetic reactions in vitro", "The whole holoenzyme of polymerase III", "A piece of the beta clamp"],
      a: 1,
      e: "Proteolytic cleavage splits pol I; the larger Klenow piece keeps synthesis and proofreading but loses the 5′ to 3′ exonuclease."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "The fidelity of DNA polymerase III replication in vivo is controlled by its proofreading subunit:",
      o: ["The beta clamp", "The epsilon subunit, encoded by the dnaQ gene", "Primase", "DnaA"],
      a: 1,
      e: "The 3′ to 5′ exonuclease proofreading activity of pol III sits in the epsilon subunit, encoded by dnaQ."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "The beta clamp raises the output of polymerase III because it:",
      o: ["Unwinds the double helix", "Encircles the DNA and keeps pol III attached, turning it from a distributive enzyme into a processive one", "Synthesises the RNA primer", "Removes mismatched bases"],
      a: 1,
      e: "Without the clamp the enzyme falls off after about 10 nucleotides; with it, it adds tens of thousands."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "One reason RNA primers must be removed and replaced with DNA is that:",
      o: ["Primers are too long to stay in DNA", "Primase has no proofreading function, so the primer is more likely to contain errors", "RNA cannot pair with DNA", "Ligase cannot work near RNA"],
      a: 1,
      e: "Primase lacks proofreading, so keeping its work would lower the fidelity of the finished strand."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "A mismatched base pair often arises through tautomerisation, for example when cytosine:",
      o: ["Is removed from the strand", "Shifts to its rare imino form and pairs with A instead of G", "Gains a phosphate group", "Becomes thymine permanently"],
      a: 1,
      e: "In its imino form C pairs with A; the 3′ to 5′ exonuclease usually detects and removes the mismatch."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "The overall accuracy of DNA replication is better than:",
      o: ["One error per 100 nucleotides", "One error per 1,000 nucleotides", "One error per 10^10 nucleotides inserted", "One error per genome, always"],
      a: 2,
      e: "Proofreading keeps the error rate below one per 10^10 nucleotides, about one error per genome per 1,000 bacterial replication cycles."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "The end replication problem arises because, on the lagging strand:",
      o: ["The polymerase moves too slowly", "When the last RNA primer is removed, the sequences at the very end have no way to be copied, leaving a single stranded tip", "Telomeres are made of RNA", "The leading strand stops early"],
      a: 1,
      e: "Lagging strand synthesis needs primers ahead of it, so the final primer leaves a gap that shortens the chromosome each cycle."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "Telomerase is a ribonucleoprotein whose two subunits are:",
      o: ["A DNA template and a ligase", "TERC, an RNA that templates the repeat, and TERT, a protein with reverse transcriptase polymerase activity", "Two identical proteins", "A primer and a clamp"],
      a: 1,
      e: "TERC carries the template sequence and TERT does the polymerising."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "Human chromosome ends carry about 10 to 15 kb of tandem repeats of the sequence:",
      o: ["TTGGGG", "AAAAAA", "TTAGGG", "GGGTTT"],
      a: 2,
      e: "Human telomeres repeat TTAGGG; TTGGGG is the Tetrahymena repeat in the slides."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "Werner syndrome, a premature ageing condition in the slides, is caused by mutation of WRN, whose protein:",
      o: ["Makes telomerase RNA", "Associates with the telomere cap proteins such as TRF2, so its loss disrupts the cap and shortens telomeres", "Removes RNA primers", "Proofreads polymerase III"],
      a: 1,
      e: "WRN mutation disrupts the protective telomere cap, giving chromosomal instability and early ageing features."
    },
    /* ----- The genetic code — expansion (10 questions) ----- */
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "A codon must contain at least three nucleotides because with two nucleotides the number of possible words is:",
      o: ["8, which is plenty", "16, still fewer than the 20 amino acids", "64, which is too many", "20, exactly enough"],
      a: 1,
      e: "Four bases taken two at a time give only 16 combinations, so three letters giving 64 codons are required."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "In the poly(U) experiment of Nirenberg and Matthaei, a synthetic mRNA of uracil only produced polyphenylalanine, showing that the codon UUU specifies:",
      o: ["Leucine", "Serine", "Phenylalanine", "A stop signal"],
      a: 2,
      e: "Poly(U) made polyphenylalanine, so UUU was the first codon cracked."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "The only two amino acids specified by a single codon each are:",
      o: ["Leucine and serine", "Methionine and tryptophan", "Alanine and glycine", "Lysine and arginine"],
      a: 1,
      e: "Almost all amino acids have several codons; methionine and tryptophan are the exceptions."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "The stop codon UGA is known by the name:",
      o: ["Amber", "Ochre", "Opal", "Wobble"],
      a: 2,
      e: "UAG is amber, UAA is ochre, and UGA is the opal codon."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "The genetic code is nonoverlapping, as shown in 1961, meaning that a single nucleotide mutation:",
      o: ["Changes three codons and three amino acids", "Alters only one codon and one amino acid", "Always creates a stop codon", "Has no effect on the protein"],
      a: 1,
      e: "Because codons do not share bases, one changed base sits in one codon only."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "Because the code is continuous, with codons side by side and no gaps, insertion or deletion of a single nucleotide:",
      o: ["Affects only the codon where it happens", "Shifts the reading frame from that point to the end of the open reading frame", "Is corrected by the ribosome automatically", "Converts the code into an overlapping one"],
      a: 1,
      e: "A one base insertion or deletion throws every later codon out of frame."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "Within a codon, the base whose change least often alters the meaning of the codon is:",
      o: ["The first (5′) base", "The second base", "The third (3′) base", "All three bases equally"],
      a: 2,
      e: "The slides note that the third base has less effect on codon meaning, which is the root of degeneracy."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "Codon usage differs between organisms; for proline, the slides state that humans prefer CCU, CCA and CCC, whereas prokaryotes prefer:",
      o: ["CCU", "CCA", "CCC", "CCG"],
      a: 3,
      e: "Codons with abundant tRNAs are used more, and the preferred proline codon in prokaryotes is CCG."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "The change CUC to CUG in an mRNA leaves the protein unchanged because both codons specify leucine. Such codons are called:",
      o: ["Nonsense codons", "Synonymous (degenerate) codons", "Amber codons", "Initiation codons"],
      a: 1,
      e: "Codons that encode the same amino acid are synonymous, so the polypeptide is unchanged."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "A known exception to the universality of the genetic code is that:",
      o: ["Some codons have different meanings in mitochondrial genomes", "Bacteria use a two letter code", "Stop codons specify amino acids in humans", "UUU codes for leucine in E. coli"],
      a: 0,
      e: "The code is near universal, but a small number of codons mean different things in mitochondria."
    },
    /* ----- Transcription — expansion (10 questions) ----- */
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "In transcription numbering, the first DNA base to be transcribed is designated:",
      o: ["−1, the promoter base", "+1, the initiation site", "0, the neutral base", "+10, the start base"],
      a: 1,
      e: "The initiation site is +1; positions upstream carry negative numbers and downstream positions positive numbers."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "The −35 consensus sequence of a prokaryotic promoter is:",
      o: ["TATAAT", "TTGACA", "TTAGGG", "AAUAAA"],
      a: 1,
      e: "The promoter carries TTGACA at −35 and TATAAT at −10."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "The −10 consensus sequence of a prokaryotic promoter is also called the:",
      o: ["Shine-Dalgarno sequence", "Pribnow box (TATA box, TATAAT)", "Branch point", "Terminator"],
      a: 1,
      e: "The −10 element TATAAT is the Pribnow box."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "The UP element of a promoter increases transcription because it:",
      o: ["Stops the polymerase at the right place", "Is a region upstream of the −35 element that raises transcription well over tenfold in highly expressed promoters such as rRNA genes", "Codes for the first amino acid", "Removes introns from the transcript"],
      a: 1,
      e: "The UP element, about 20 bp upstream of −35, boosts strong promoters such as those of rRNA genes."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "The stretch between the initiation site and the ATG where the protein coding part begins is called the:",
      o: ["3′ untranslated region", "Intron", "5′ untranslated region (5′ UTR)", "Leader exon"],
      a: 2,
      e: "Transcription usually begins well upstream of the ATG, and the intervening sequence is the 5′ UTR."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "The nucleotide sequence of the RNA transcript is the same as that of:",
      o: ["The template strand, with no changes", "The nontemplate strand of DNA, except that T is replaced by U", "The template strand, except that T is replaced by U", "Neither DNA strand"],
      a: 1,
      e: "RNA matches the nontemplate (coding) strand in sequence, with uracil in place of thymine."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "Because RNA is synthesised 5′ to 3′, the DNA template strand must be oriented:",
      o: ["5′ to 3′ in the direction of travel", "3′ to 5′ in the direction of travel", "In a circle", "Parallel to the RNA"],
      a: 1,
      e: "Complementary strands are antiparallel, so the template runs 3′ to 5′ as the RNA grows 5′ to 3′."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "The energy for adding each nucleotide during elongation comes from:",
      o: ["ATP used by a separate motor protein", "Splitting the high energy triphosphate of the incoming ribonucleotide and releasing inorganic diphosphate", "Hydrolysis of the DNA backbone", "The promoter sequence"],
      a: 1,
      e: "Each ribonucleotide arrives as a triphosphate, and cleaving it powers its own addition."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "The two major mechanisms of transcription termination in bacteria are:",
      o: ["Intrinsic termination and Rho dependent termination", "Amber and opal termination", "Capping and tailing", "Splicing and editing"],
      a: 0,
      e: "Bacterial transcription ends by intrinsic signals or with the help of the Rho factor."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "The pulse-chase experiment, in which cells were briefly fed radioactive uracil and then excess nonradioactive uracil, demonstrated that:",
      o: ["DNA stays in the nucleus", "Newly made mRNA moves into the cytoplasm", "RNA is made of amino acids", "Uracil is found in DNA"],
      a: 1,
      e: "The labelled RNA appeared first in the nucleus and then moved out, showing mRNA travels to the cytoplasm."
    },
    /* ----- Translation — expansion (10 questions) ----- */
    {
      t: "Translation", s: "Topic 6", d: "core",
      q: "In tRNA, the anticodon is carried on the:",
      o: ["Acceptor stem", "Anticodon loop, and it pairs with the mRNA codon by specific base pairing", "D loop only", "5′ end of the molecule"],
      a: 1,
      e: "The cloverleaf tRNA carries its triplet anticodon on the anticodon loop; codons are read 5′ to 3′ and anticodons written 3′ to 5′."
    },
    {
      t: "Translation", s: "Topic 6", d: "core",
      q: "An aminoacyl-tRNA synthetase attaches an amino acid to its tRNA at the:",
      o: ["Anticodon", "Free 3′ end of the tRNA, after which the tRNA is said to be charged", "5′ phosphate", "Middle of the cloverleaf"],
      a: 1,
      e: "There are 20 synthetases, one per amino acid, each with a binding site for the amino acid and one for its cognate tRNA."
    },
    {
      t: "Translation", s: "Topic 6", d: "core",
      q: "Bacteria keep two different methionine tRNAs because:",
      o: ["One is used for initiation (tRNAfMet, later formylated) and the other, tRNAMet, serves at internal AUG codons", "Methionine has two codons", "One works only in eukaryotes", "One carries formyl groups to the ribosome exit"],
      a: 0,
      e: "The initiator tRNA is charged with methionine and then formylated to give fMet-tRNAfMet."
    },
    {
      t: "Translation", s: "Topic 6", d: "core",
      q: "The Shine-Dalgarno sequence positions the ribosome correctly because it base pairs with:",
      o: ["The 5′ cap of the mRNA", "The 3′ end of 16S rRNA in the 30S ribosomal subunit", "The anticodon of the initiator tRNA", "DNA in the promoter"],
      a: 1,
      e: "This pairing places the initiation codon in the P site where the initiator tRNA binds."
    },
    {
      t: "Translation", s: "Topic 6", d: "core",
      q: "During prokaryotic initiation, the job of initiation factor IF3 is to:",
      o: ["Carry the aminoacyl-tRNA to the A site", "Keep the 30S subunit dissociated from the 50S subunit", "Remove the formyl group", "Recognise stop codons"],
      a: 1,
      e: "IF3 holds the subunits apart, while IF1 and IF2 ensure only the initiator tRNA enters the P site."
    },
    {
      t: "Translation", s: "Topic 6", d: "core",
      q: "Eukaryotic initiation differs from prokaryotic initiation in that the 40S subunit:",
      o: ["Binds a Shine-Dalgarno sequence", "Binds the capped 5′ end of the mRNA and scans the 5′ UTR for the first AUG", "Starts at any AUG in the message", "Needs no initiation factors"],
      a: 1,
      e: "The m7G cap recruits the small subunit, which then scans 5′ to 3′ to the first AUG."
    },
    {
      t: "Translation", s: "Topic 6", d: "core",
      q: "In elongation, each aminoacyl-tRNA is delivered to the A site as part of a ternary complex made of:",
      o: ["tRNA, amino acid and EF-Tu", "mRNA, ribosome and release factor", "Two tRNAs and a codon", "EF-G and a stop codon"],
      a: 0,
      e: "EF-Tu escorts the charged tRNA into the A site as a ternary complex."
    },
    {
      t: "Translation", s: "Topic 6", d: "core",
      q: "At termination, bacterial release factor RF1 recognises the stop codons:",
      o: ["UGA only", "UAA and UAG", "UAA and UGA", "AUG and UAA"],
      a: 1,
      e: "RF1 reads UAA or UAG; RF2 reads UAA or UGA, and both trigger hydrolysis of the finished polypeptide from its tRNA."
    },
    {
      t: "Translation", s: "Topic 6", d: "core",
      q: "In a dividing eukaryotic cell, rRNA and tRNA together make up about what share of total RNA?",
      o: ["About 5%", "About 25%", "About 50%", "About 95%, while mRNA is only about 5%"],
      a: 3,
      e: "The functional RNAs dominate because they are far more stable than mRNAs."
    },
    {
      t: "Translation", s: "Topic 6", d: "core",
      q: "A peptide bond forms between two amino acids by linking:",
      o: ["Two carboxyl groups, gaining a water molecule", "The amino end of one amino acid to the carboxyl end of another, with the removal of one water molecule", "Two R groups directly", "A base to a sugar"],
      a: 1,
      e: "Peptide bond formation is a condensation that releases water, and every polypeptide keeps a free amino end and a free carboxyl end."
    },
    /* ----- Post-translational modification — expansion (10 questions) ----- */
    {
      t: "Post-translational modification", s: "Topic 7", d: "core",
      q: "A membrane or secreted protein is directed to the endoplasmic reticulum by:",
      o: ["A nuclear localisation sequence in its middle", "A signal sequence of 15 to 25 amino acids at its amino terminal end, later cleaved by a peptidase", "A polyubiquitin chain", "Its last amino acid only"],
      a: 1,
      e: "The N-terminal signal sequence guides the protein to channels in the ER membrane and is then cut off."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "core",
      q: "Proteins destined for the nucleus carry a nuclear localisation sequence (NLS) which is:",
      o: ["Always at the very end of the protein and cut off on arrival", "Embedded in the interior of the protein and recognised by cytoplasmic receptors that carry it through nuclear pores", "Made of RNA", "The same as a signal sequence"],
      a: 1,
      e: "An NLS works from inside the protein; attaching one to a protein that is not normally nuclear will send that protein into the nucleus."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "core",
      q: "Chaperones help a new protein fold by:",
      o: ["Cutting it into smaller pieces", "Binding hydrophobic regions of incompletely folded proteins, then releasing them for another attempt at folding, in ATP driven cycles", "Adding phosphate groups to it", "Carrying it out of the cell"],
      a: 1,
      e: "Repeated binding and release, powered by ATP hydrolysis, continues until the protein reaches its native conformation."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "core",
      q: "The class of chaperones that is switched on by heat shock and other stresses that increase protein misfolding is called:",
      o: ["Signal proteins", "Stress (heat shock) proteins", "Release factors", "Shelterin"],
      a: 1,
      e: "Some chaperones are always present; the stress or heat shock class is upregulated when misfolding rises."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "core",
      q: "Protein kinases attach phosphate groups taken from ATP to the hydroxyl groups of:",
      o: ["Lysine, arginine and histidine", "Serine, threonine and tyrosine", "Aspartate and glutamate", "Cysteine only"],
      a: 1,
      e: "Phosphorylation targets those three hydroxyl bearing residues, and phosphatases remove the groups again."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "core",
      q: "Ubiquitin, the tag added during ubiquitination, is:",
      o: ["A 76 amino acid protein found only in eukaryotes, attached to the epsilon amino group of lysine residues", "A sugar added to serine", "A lipid found in membranes", "A short RNA molecule"],
      a: 0,
      e: "Chains of this small protein mark the target for the 26S proteasome."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "core",
      q: "The two broad classes of protein that ubiquitination targets for destruction are:",
      o: ["Membrane proteins and secreted proteins", "Short lived proteins such as cell cycle regulators, and proteins that have become damaged or mutated", "All ribosomal proteins", "Only foreign viral proteins"],
      a: 1,
      e: "Both classes are broken down by the proteasome once ubiquitin tagged."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "core",
      q: "In the language of chemical modification, the enzymes that add modifications are called writers, those that remove them are erasers, and the proteins that bind them are:",
      o: ["Readers", "Clamps", "Primers", "Acceptors"],
      a: 0,
      e: "Writers, erasers and readers together run the reversible modification system."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "core",
      q: "The slides estimate that the share of human proteins regulated by phosphorylation is more than:",
      o: ["1%", "5%", "30%", "90%"],
      a: 2,
      e: "Over 30% of human proteins are regulated by phosphorylation, and abnormal phosphorylation is tied to many diseases."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "core",
      q: "Ubiquitination and sumoylation belong to which of the five types of post-translational modification?",
      o: ["Addition of chemical groups", "Addition of complex molecules", "Addition of polypeptides to amino acids", "Cleavage of peptide bonds"],
      a: 2,
      e: "Both attach a small polypeptide to the target protein, unlike phosphorylation (a chemical group) or glycosylation (a complex molecule). ---"
    }

  );
})();

/* ---------- KSP 208 — Pharmaceutical Microbiology ---------- */
(function () {
  const subject = (window.SUBJECTS || []).find((entry) => entry.id === "ksp208");
  if (!subject) return;
  subject.questions.push(
    /* ----- NEW TOPIC: Protozoology (30 questions) ----- */
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "Protozoa are classified into their four main types mainly on the basis of:",
      o: ["Size and shape", "Motility and method of reproduction", "Habitat and host", "Number of nuclei"],
      a: 1,
      e: "The slides classify protozoa by motility and reproduction, giving amoebae, flagellates, ciliates and sporozoans."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "About how many species of protozoa are known?",
      o: ["About 650", "About 6,500", "About 65,000", "About 650,000"],
      a: 2,
      e: "The slides put the group at about 65,000 species."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "The small mouth through which a protozoan ingests solid food particles is the:",
      o: ["Cytostome", "Axostyle", "Karyosome", "Cytoproct"],
      a: 0,
      e: "Solid food is taken in through the cytostome."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "Most protozoa replicate by:",
      o: ["Budding", "Sporulation", "Binary fission", "Conjugation"],
      a: 2,
      e: "Most replicate via binary fission."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "Which of the following amoebae of man is pathogenic?",
      o: ["Entamoeba coli", "Entamoeba gingivalis", "Endolimax nana", "Entamoeba histolytica"],
      a: 3,
      e: "Of the six amoebae of man, only E. histolytica causes disease."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "The infective stage of Entamoeba histolytica is the:",
      o: ["Trophozoite", "Mature cyst", "Metacystic amoeba", "Precyst"],
      a: 1,
      e: "Infection begins when the mature cyst is swallowed."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "A trophozoite of Entamoeba histolytica can be recognised under the microscope by food vacuoles that may contain:",
      o: ["Bacteria only", "Ingested red blood cells", "Starch grains only", "Fat droplets"],
      a: 1,
      e: "Ingested red blood cells in the food vacuoles point to E. histolytica."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "The mature cyst of Entamoeba histolytica contains how many nuclei?",
      o: ["One", "Two", "Four", "Eight"],
      a: 2,
      e: "The nucleus divides twice, so the mature cyst has four nuclei."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "The thick wall of the E. histolytica cyst is made of:",
      o: ["Cellulose", "Chitin", "Keratin", "Peptidoglycan"],
      a: 1,
      e: "The chitinous wall makes the cyst resistant to gastric acid and chlorine."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "Excystation of E. histolytica takes place in the:",
      o: ["Stomach, in acid", "Large intestine, in acid", "Small intestine, in an alkaline environment", "Liver, in bile"],
      a: 2,
      e: "Excystation occurs in the small intestine in an alkaline environment."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "The most common outcome of Entamoeba histolytica infection is:",
      o: ["Amoebic dysentery", "Amoebic liver abscess", "Toxic megacolon", "Asymptomatic carrier state"],
      a: 3,
      e: "Most infections stay asymptomatic; the carrier state is the most common."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "In a formed stool specimen, the stage of E. histolytica usually seen is the:",
      o: ["Trophozoite", "Cyst", "Metacyst", "Sporozoite"],
      a: 1,
      e: "Cysts are usually seen in formed stools; trophozoites appear in diarrhoeic stools."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "For stool diagnosis of amoebiasis, the slides advise that at least how many specimens should be examined?",
      o: ["One", "Two", "Three", "Six"],
      a: 2,
      e: "At least three stool specimens should be examined, shortly after passage."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "After metronidazole treatment of amoebiasis, paromomycin is given in order to:",
      o: ["Kill trophozoites in the liver", "Eliminate cysts remaining in the gut lumen", "Replace lost fluids", "Stop the bleeding"],
      a: 1,
      e: "A luminal amoebicide such as paromomycin clears cysts left in the bowel lumen."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "Giardia lamblia attaches to the wall of the small intestine by means of a:",
      o: ["Hooked rostellum", "Ventral adhesive disc", "Single pseudopodium", "Ring of spines"],
      a: 1,
      e: "It grips the epithelium with an ovoid adhesive disc on its ventral surface."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "The Giardia lamblia trophozoite is said to show a monkey face appearance because it has:",
      o: ["Four nuclei and no flagella", "Two nuclei, two axostyles and four pairs of flagella", "One nucleus and one flagellum", "A large macronucleus and a micronucleus"],
      a: 1,
      e: "The paired nuclei and axostyles give the monkey face look."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "Which stage is NOT known in the genus Trichomonas?",
      o: ["Trophozoite", "Cyst", "Adult", "None of the above stages is known"],
      a: 1,
      e: "No cyst stage is known for Trichomonas; only the trophozoite exists."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "core",
      q: "The primary reservoir host of Balantidium coli is:",
      o: ["Cattle", "Dogs", "Swine", "Snails"],
      a: 2,
      e: "Balantidium coli is often associated with swine, its primary reservoir host."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "applied",
      q: "A student examines a fresh diarrhoeic stool and sees motile trophozoites whose food vacuoles contain ingested red blood cells. The organism most likely is:",
      o: ["Entamoeba coli", "Giardia lamblia", "Entamoeba histolytica", "Balantidium coli"],
      a: 2,
      e: "Trophozoites with ingested red blood cells in a diarrhoeic stool are E. histolytica."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "applied",
      q: "A student collects a stool specimen for amoebiasis diagnosis but leaves it on the bench and examines it the next day, and finds nothing. The main error is that:",
      o: ["The stool should have been refrigerated for a week first", "Stools should be examined shortly after passage, because trophozoites are lost with delay", "Only one specimen is ever needed", "Formed stool is the best specimen for trophozoites"],
      a: 1,
      e: "The slides stress examining stool shortly after passage; delay ruins the trophozoite search."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "applied",
      q: "A student drinks untreated water from a stream during a field trip and weeks later reports fatty diarrhoea, gut disturbance and weakness. Fecal examination is most likely to reveal:",
      o: ["Giardia lamblia cysts or trophozoites", "Trichomonas tenax", "Entamoeba hartmanni cysts causing the illness", "Balantidium coli from swine contact"],
      a: 0,
      e: "Giardia lives in ponds, lakes and streams and classically causes fatty diarrhoea and weakness."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "applied",
      q: "A woman presents with vulvar itching, a yellow and green foul smelling vaginal discharge and painful urination. The protozoan responsible is:",
      o: ["Trichomonas hominis", "Trichomonas tenax", "Trichomonas vaginalis", "Giardia lamblia"],
      a: 2,
      e: "That discharge with dysuria is trichomoniasis, caused by T. vaginalis."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "applied",
      q: "A pig farmer develops fever, abdominal pain and bloody diarrhoea that looks like amoebic dysentery, and stool examination is arranged to look for trophozoites with Lugol's iodine staining. The likely parasite is:",
      o: ["Balantidium coli", "Entamoeba gingivalis", "Chilomastix mesnili", "Trichomonas vaginalis"],
      a: 0,
      e: "Balantidium coli, from its swine reservoir, mimics amoebic dysentery and is treated with tetracyclines, metronidazole or iodoquinol."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "applied",
      q: "A community treats its drinking water with chlorine only, yet amoebiasis and giardiasis keep occurring. The best explanation from the slides is that:",
      o: ["Chlorine makes cysts more infective", "The cysts of both parasites are resistant to chlorine, so filtration is necessary", "The parasites enter through the skin", "Boiling spreads the cysts"],
      a: 1,
      e: "Both E. histolytica and Giardia cysts resist chlorine; water must be filtered (1 micron or less for amoebae) or boiled."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "applied",
      q: "Concerning the cyst of Entamoeba histolytica: I. It is resistant to gastric acid and chlorine II. It is killed by heat above 40 °C and by drying III. It is the stage usually found in formed stool IV. It contains a single nucleus when mature",
      o: ["I and II only", "I, II and III only", "II and IV only", "I, II, III and IV"],
      a: 1,
      e: "The mature cyst has four nuclei, not one, so IV is false; I, II and III are all from the slides."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "applied",
      q: "Concerning Giardia lamblia: I. It attaches to the small intestine by a ventral adhesive disc II. It spreads through the bloodstream to other organs III. It reproduces by binary fission IV. It remains confined to the lumen of the small intestine",
      o: ["I and III only", "II and IV only", "I, III and IV only", "I, II, III and IV"],
      a: 2,
      e: "Giardia does NOT spread via the bloodstream, so II is false."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "applied",
      q: "Concerning Trichomonas vaginalis: I. Its infective stage is the cyst II. Its diagnostic stage is the trophozoite III. Its life cycle is direct IV. It is transmitted by sexual intercourse",
      o: ["II, III and IV only", "I and II only", "I, III and IV only", "II and IV only"],
      a: 0,
      e: "Trichomonas has no cyst stage, so I is false; the trophozoite is both infective and diagnostic."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "applied",
      q: "Which of the following are extraintestinal manifestations of amoebiasis? I. Liver abscess II. Pleuropulmonary disease III. Toxic megacolon IV. Brain abscess",
      o: ["I and IV only", "I, II and IV only", "II and III only", "I, II, III and IV"],
      a: 1,
      e: "Toxic megacolon is an intestinal complication, so III is the odd one out."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "applied",
      q: "Prevention and control of amoebiasis includes: I. Drinking only filtered or boiled water II. Washing fresh fruit and vegetables with clean water III. Screening family members and close contacts of an index case IV. Drinking unpasteurised milk and cheese freely",
      o: ["I, II and III only", "I and IV only", "II and III only", "I, II, III and IV"],
      a: 0,
      e: "Unpasteurised dairy is something the slides say to avoid, so IV is false."
    },
    {
      t: "Protozoology", s: "Unit 5", d: "applied",
      q: "Concerning ciliates and Balantidium coli: I. Ciliates move by many short cilia II. The macronucleus is involved in vegetative functions III. The micronucleus is involved in sexuality IV. Balantidium coli is classified as a flagellate",
      o: ["I and II only", "II and IV only", "I, II and III only", "I, II, III and IV"],
      a: 2,
      e: "Balantidium coli is a ciliate, not a flagellate, so IV is false."
    },
    /* ----- NEW TOPIC: Fungi & mycotic infections (30 questions) ----- */
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "Mycology is the study of:",
      o: ["Bacteria", "Fungi", "Viruses", "Protozoa"],
      a: 1,
      e: "Mycology is the study of fungi, and clinical mycology covers fungi that cause disease in humans."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "The sterol found in the fungal plasma membrane is:",
      o: ["Cholesterol", "Ergosterol", "Lanosterol", "Sitosterol"],
      a: 1,
      e: "Fungal membranes carry ergosterol where mammalian membranes carry cholesterol."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "The rigid fungal cell wall is built mainly from:",
      o: ["Peptidoglycan", "Cellulose only", "Chitin, polysaccharides and polypeptides", "Keratin"],
      a: 2,
      e: "The wall is made of chitin, polysaccharides and polypeptides, and is about 90 percent carbohydrate."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "Fungi are described as chemoheterotrophs because they:",
      o: ["Make food from sunlight", "Require organic compounds for carbon and chemical sources for energy", "Fix nitrogen from the air", "Live only inside host cells"],
      a: 1,
      e: "Lacking chlorophyll, fungi must take in organic compounds for carbon and energy."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "The filaments of a mold are called:",
      o: ["Septa", "Haustoria", "Hyphae", "Conidia"],
      a: 2,
      e: "The filaments of a mold are hyphae, and masses of them form the mycelium."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "Hyphae that have no cross walls and contain many nuclei are called:",
      o: ["Septate", "Coenocytic", "Dimorphic", "Pseudohyphae"],
      a: 1,
      e: "Hyphae without septa are coenocytic."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "Yeasts commonly reproduce asexually by:",
      o: ["Budding", "Binary fission", "Fragmentation of hyphae", "Zoospores"],
      a: 0,
      e: "Unicellular yeasts reproduce asexually, often by budding, and sexually by spore formation."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "A tangled mass of hyphae that can be seen with the unaided eye, as in bread mold, is a:",
      o: ["Spore", "Mycelium", "Rhizoid", "Sclerotium"],
      a: 1,
      e: "A visible mat or bundle of hyphae is a mycelium."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "Amphotericin B and several other antifungal agents act against fungi at the level of:",
      o: ["The ribosome", "Ergosterol in the plasma membrane", "The chitin synthase gene only", "The mitochondria only"],
      a: 1,
      e: "Several antifungal agents interfere with ergosterol or its synthesis, and amphotericin B acts at the membrane."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "One function of the fungal cell wall is to:",
      o: ["Carry out photosynthesis", "Protect the cell against osmotic lysis", "Produce flagella", "Store starch"],
      a: 1,
      e: "The wall gives shape and protects against osmotic lysis, UV radiation and lytic enzymes."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "The optimum pH range for most fungi is:",
      o: ["pH 2.0 to 3.0", "pH 5.0 to 7.0", "pH 7.0 to 9.0", "pH 10.0 to 11.0"],
      a: 1,
      e: "Most fungi grow best at pH 5.0 to 7.0, though a few tolerate pH 2 or pH 10 to 11."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "Dermatophytes digest the keratin of skin, hair and nails using the enzyme:",
      o: ["Keratinase", "Catalase", "Coagulase", "Hyaluronidase"],
      a: 0,
      e: "Dermatophytes secrete keratinase, which degrades keratin."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "Ringworm of the scalp is called:",
      o: ["Tinea pedis", "Tinea cruris", "Tinea capitis", "Tinea nigra"],
      a: 2,
      e: "Tinea capitis affects the scalp and can form bald spots."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "Athlete's foot is:",
      o: ["Tinea corporis", "Tinea pedis", "Tinea barbae", "Tinea versicolor"],
      a: 1,
      e: "Athlete's foot is tinea pedis."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "Which dermatophyte genus has the largest number of species listed in the slides, 24 species?",
      o: ["Epidermophyton", "Microsporum", "Trichophyton", "Candida"],
      a: 2,
      e: "Trichophyton has 24 species, against 17 for Microsporum and 2 for Epidermophyton."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "In Candida albicans, the pathogenic form is the:",
      o: ["Unicellular yeast form", "Filamentous form", "Cyst form", "Spore form"],
      a: 1,
      e: "Candida is dimorphic: the yeast form is harmless, the filamentous form is pathogenic."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "Systemic mycoses are usually acquired by:",
      o: ["Sexual contact", "Inhalation of spores of fungi living in the soil", "Insect bites", "Contaminated blood transfusion"],
      a: 1,
      e: "Systemic mycoses usually begin when soil fungi are inhaled, and they are not contagious."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "core",
      q: "Histoplasma capsulatum characteristically grows on:",
      o: ["Seaweed and salt water", "Bird droppings, chicken manure and bat guano", "Dry saline desert soils only", "Human skin scales"],
      a: 1,
      e: "Histoplasma grows on bird droppings, chicken manure and bat guano; its inhaled conidia infect the lungs first."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "applied",
      q: "A student scrapes a white, thick, mucoid plaque from a patient's tongue and finds it comes off easily for examination. The condition and organism are:",
      o: ["Tinea corporis, caused by Trichophyton", "Thrush, caused by Candida albicans", "Aspergilloma, caused by Aspergillus", "Chromoblastomycosis, caused by a soil hyphomycete"],
      a: 1,
      e: "White mucoid plaques that scrape off the tongue are thrush, a Candida albicans infection."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "applied",
      q: "A barefoot farmer in the tropics steps on a thorn, and months later wart like growths appear on his foot and leg. The diagnosis is:",
      o: ["Mycotic mycetoma", "Sporotrichosis", "Chromoblastomycosis", "Tinea pedis"],
      a: 2,
      e: "Chromoblastomycosis follows thorn or wood sliver implantation in barefoot people and gives wart like growths."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "applied",
      q: "A student shows a photograph of a round, red plaque on the arm with a scaly margin, spreading outward in a ring. This classic appearance is:",
      o: ["Tinea corporis", "Tinea nigra", "White piedra", "Deep candidiasis"],
      a: 0,
      e: "Erythematous circinate plaques with scaly margins are the classic look of tinea corporis, ringworm."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "applied",
      q: "An AIDS patient who is severely immunosuppressed develops a rapidly progressive fungal infection of the lungs after inhaling spores. This pattern is:",
      o: ["Bronchopulmonary aspergillosis", "Aspergilloma", "Invasive aspergillosis", "Pityriasis versicolor"],
      a: 2,
      e: "Invasive aspergillosis is the form seen in the severely debilitated and immunosuppressed."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "applied",
      q: "In the laboratory, a student examines a mold and notes that its hyphae have no cross walls at all. The hyphae should be reported as:",
      o: ["Septate", "Coenocytic", "Budding", "Dimorphic"],
      a: 1,
      e: "Hyphae lacking septa are coenocytic and hold many nuclei."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "applied",
      q: "A patient who once had tuberculosis now has a ball of fungal mycelia sitting inside an old lung cavity, and the surgical team is called in. The lesion is an:",
      o: ["Aspergilloma", "Amoeboma", "Mycetoma", "Rhizoid"],
      a: 0,
      e: "An aspergilloma is a mycelial ball in a lung cavity left by earlier TB, and surgery is often required."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "applied",
      q: "Concerning the general properties of fungi: I. They are eukaryotic organisms II. They possess chlorophyll and are autotrophic III. Their cell walls contain chitin IV. They are chemoheterotrophs",
      o: ["I and III only", "I, III and IV only", "II and IV only", "I, II, III and IV"],
      a: 1,
      e: "Fungi lack chlorophyll and are not autotrophic, so II is false."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "applied",
      q: "Opportunistic mycoses are expected in: I. AIDS and cancer patients II. Patients treated with broad spectrum antibiotics III. The very old and the very young IV. Healthy individuals with intact defences, as the usual pattern",
      o: ["I, II and III only", "I and IV only", "II and III only", "I, II, III and IV"],
      a: 0,
      e: "Opportunists cause disease only when defences are weakened; none causes disease in healthy individuals."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "applied",
      q: "Concerning subcutaneous mycoses: I. They are caused by saprophytic fungi living in soil or on vegetation II. Infection occurs by implantation of spores or mycelial fragments into a skin wound III. They can spread to the lymph vessels IV. They are usually acquired by inhaling spores into the lungs",
      o: ["I and II only", "I, II and III only", "II, III and IV only", "I, II, III and IV"],
      a: 1,
      e: "Entry is through a wound, not by inhalation; inhalation is the route of systemic mycoses."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "applied",
      q: "Concerning Candida albicans: I. It is a normal component of the gut mycota II. It is a dimorphic fungus III. It is favoured by moist surfaces IV. Its filamentous form is the harmless form",
      o: ["I, II and III only", "I and IV only", "II and III only", "I, II, III and IV"],
      a: 0,
      e: "The yeast form is the harmless one; the filamentous form is pathogenic, so IV is false."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "applied",
      q: "Concerning systemic mycoses: I. Histoplasmosis begins as a primary lung infection II. Coccidioidomycosis resembles tuberculosis III. Systemic mycoses are highly contagious between people IV. Coccidioides immitis lives in dry, saline soils",
      o: ["I and III only", "II and IV only", "I, II and IV only", "I, II, III and IV"],
      a: 2,
      e: "Systemic mycoses are not contagious, so III is false."
    },
    {
      t: "Fungi & mycotic infections", s: "Unit 6", d: "applied",
      q: "Concerning mycoses in AIDS patients: I. Candidiasis is seen in two thirds of AIDS patients II. Oesophageal candidiasis is a strong indicator of AIDS III. Cryptococcosis is a strong indicator of AIDS IV. Aspergillosis never occurs in AIDS patients",
      o: ["I, II and III only", "I and II only", "II, III and IV only", "I, II, III and IV"],
      a: 0,
      e: "Aspergillosis is one of the mycoses listed in AIDS patients, so IV is false."
    },
    /* ----- Introduction & scope — expansion (8 questions) ----- */
    {
      t: "Introduction & scope", s: "Unit 1", d: "core",
      q: "The word microbiology is derived from the Greek words \"micros\" and \"bios\", which mean:",
      o: ["Small and life", "Tiny and disease", "Many and cells", "Simple and organism"],
      a: 0,
      e: "Micros means small and bios means life; microbiology is the science of microorganisms and their effects on other living organisms."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "core",
      q: "The primary goal of pharmaceutical microbiology is to:",
      o: ["Treat patients with antibiotics", "Prevent and control microbial contamination during manufacturing, storage and distribution of pharmaceuticals", "Diagnose infections in hospital patients", "Produce vaccines for animals"],
      a: 1,
      e: "The slides define the goal as preventing and controlling contamination through the whole life of a pharmaceutical product."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "core",
      q: "Chloramphenicol is produced by:",
      o: ["Streptomyces aureofaciens", "Streptomyces erythraeus", "Streptomyces venezuelae", "Penicillium notatum"],
      a: 2,
      e: "From the antibiotic table: S. venezuelae gives chloramphenicol, S. aureofaciens gives tetracycline, S. erythraeus gives erythromycin and P. notatum gives penicillin."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "A quality control officer tests the water used in a production plant. Apart from the total microbial count, the water must always be tested for the presence of:",
      o: ["Salmonella", "Escherichia coli", "Staphylococcus aureus", "Pseudomonas aeruginosa"],
      a: 1,
      e: "The slides state that water is always tested for total microbial count and the presence of E. coli."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "A sterile parenteral product is ready for release, and the laboratory must check it for endotoxins as a quality control test. The test used is the:",
      o: ["Catalase test", "Bacterial Endotoxins Test (LAL, gel clot)", "Gram stain", "Citrate utilisation test"],
      a: 1,
      e: "The Bacterial Endotoxins Test, using the LAL gel clot method, is the quality control test for endotoxins in parenterals and medical devices."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "A trainee in the production unit records that Pseudomonas denitrificans is used to produce riboflavin (vitamin B2). This record is wrong because P. denitrificans produces:",
      o: ["Gluconic acid", "Cobalamine (vitamin B12)", "Penicillin", "Griseofulvin"],
      a: 1,
      e: "P. denitrificans produces cobalamine (B12); riboflavin (B2) is produced by Clostridium butylicum."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "Which of the following producer and product pairings are correct? I. Penicillium notatum produces penicillin II. Streptomyces erythraeus produces chloramphenicol III. Aspergillus niger produces gluconic acid IV. Lactobacillus lactis is used in cheese production",
      o: ["I and III only", "I, III and IV only", "II and IV only", "I, II, III and IV"],
      a: 1,
      e: "II is false because chloramphenicol comes from S. venezuelae, not S. erythraeus; I, III and IV match the slides."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "Pharmaceutical microbiology deals with: I. Causative agents of disease II. Diagnostic procedures for identifying causative agents III. Preventive measures against disease IV. Microorganisms related to the production of antibiotics, enzymes, vitamins and vaccines",
      o: ["I and II only", "I, II and III only", "II and IV only", "I, II, III and IV"],
      a: 3,
      e: "All four are named in the slides as the concern of pharmaceutical microbiology."
    },
    /* ----- History of microbiology — expansion (8 questions) ----- */
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "The scientist known as the Father of Microbiology, who first observed and described microorganisms and called them animalcules, is:",
      o: ["Robert Koch", "Louis Pasteur", "Antony van Leeuwenhoek", "Joseph Lister"],
      a: 2,
      e: "Leeuwenhoek built a microscope, discovered microorganisms in 1675 and named bacteria and protozoa animalcules."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "The Father of antiseptic surgery, who sprayed a fine mist of carbolic acid in the operating theatre, is:",
      o: ["Edward Jenner", "Lord Joseph Lister", "Paul Ehrlich", "Alexander Fleming"],
      a: 1,
      e: "Lister concluded that wound infections are due to microorganisms and used carbolic acid spray to destroy them in theatre."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "Vaccination to prevent smallpox was discovered by:",
      o: ["Francesco Redi", "John Tyndall", "Robert Hooke", "Edward Jenner"],
      a: 3,
      e: "Jenner discovered the technique of vaccination against smallpox."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "A student boils mutton gravy, leaves it open, finds tiny organisms in it and claims they arose spontaneously from the gravy itself. The scientist whose work showed that air carried germs to the culture medium, arguing against this claim, is:",
      o: ["Lazzaro Spallanzani", "John Needham", "Roger Bacon", "Aristotle"],
      a: 0,
      e: "Spallanzani demonstrated that air carried germs to the culture medium; Needham was the one who proposed spontaneous arising on mutton gravy."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "During a surgery demonstration, a student is asked why carbolic acid is sprayed into the air of the operating theatre. The practice comes from the work of:",
      o: ["Koch, on solid media", "Lister, on antiseptic surgery", "Pasteur, on pasteurisation", "Fleming, on penicillin"],
      a: 1,
      e: "Lister devised the carbolic acid spray after concluding that wound infections are due to microorganisms."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "A student studying anthrax isolates the same bacterium from every diseased animal and shows it to be the causative agent of the disease. This mirrors the work of:",
      o: ["Robert Hooke", "Augustino Bassi", "Robert Koch", "Fracastoro"],
      a: 2,
      e: "Koch was first to link a microbe with a particular disease, proving Bacillus anthracis causes anthrax and later that Mycobacterium tuberculosis causes tuberculosis."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "Koch's postulates, as given in the slides, include: I. The same pathogen must be present in every case of the disease II. The pathogen must be isolated from the diseased host and grown in pure culture III. The pathogen from the pure culture must cause the same disease when inoculated into a new healthy host IV. The pathogen must be re-isolated from the inoculated animal and shown to be the same original pathogen",
      o: ["I and II only", "I, II and III only", "II and IV only", "I, II, III and IV"],
      a: 3,
      e: "All four statements are listed among Koch's postulates in the slides."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "Which of the following history statements are correct? I. Francesco Redi showed that maggots would not arise from decaying meat II. John Tyndall described the tyndallisation process for killing microorganisms III. Fracastoro described communicable diseases as caused by living agents called germs IV. Robert Hooke discovered penicillin",
      o: ["I, II and III only", "I and IV only", "II, III and IV only", "I, II, III and IV"],
      a: 0,
      e: "IV is false because penicillin was discovered by Alexander Fleming; Hooke was first to report on cell structure."
    },
    /* ----- Taxonomy & nomenclature — expansion (8 questions) ----- */
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "Taxonomy consists of three parts: classification, identification and:",
      o: ["Sterilisation", "Nomenclature", "Cultivation", "Staining"],
      a: 1,
      e: "Taxonomy is made of classification, identification and nomenclature of organisms."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "The most precise method of classifying microorganisms is:",
      o: ["Phenotypic classification", "Colony morphology", "Genotypic classification", "Serotyping"],
      a: 2,
      e: "The slides call genotypic classification the most precise method, using DNA hybridisation and nucleic acid sequence analysis."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "In the binomial system of nomenclature:",
      o: ["The genus name is written in lower case and the species name is capitalised", "The species name may be abbreviated but the genus name may not", "The genus name is capitalised and may be abbreviated, while the species name is never abbreviated", "A species name may be used alone without the genus name"],
      a: 2,
      e: "The genus name is capitalised and may be abbreviated; the species name is never abbreviated and never used alone."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "applied",
      q: "A student receives a new bacterial isolate and first obtains a pure culture of it, then investigates its morphological, biochemical and molecular properties to place it into a known group. The student is carrying out:",
      o: ["Nomenclature", "Identification", "Sterilisation", "Pasteurisation"],
      a: 1,
      e: "Identification is determining the identity of an isolate, starting from a pure culture and then investigating its properties."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "applied",
      q: "In the laboratory, a student groups bacteria using colony morphology, biochemical activity, antibiogram and serotyping. The type of classification being used is:",
      o: ["Genotypic classification", "Phenotypic classification", "Binomial nomenclature", "Three domain classification"],
      a: 1,
      e: "Morphology, colony characters, biochemical activity, antibiogram, serotyping and phage typing are all phenotypic methods in the slides."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "applied",
      q: "A student writes the name of the tubercle bacillus in a report. Which of the following is the correct scientific name with its accepted trivial name pairing?",
      o: ["Neisseria gonorrhoeae — meningococcus", "Streptococcus pyogenes — gonococcus", "Mycobacterium tuberculosis — tubercle bacillus", "Neisseria meningitidis — group A streptococcus"],
      a: 2,
      e: "The slides pair the tubercle bacillus with Mycobacterium tuberculosis; meningococcus is N. meningitidis, gonococcus is N. gonorrhoeae and group A streptococcus is S. pyogenes."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "applied",
      q: "In the three domain system: I. Eubacteria have peptidoglycan in the cell wall and are sensitive to antibiotics II. Archaea have cell walls that lack peptidoglycan III. Archaea live in extreme environments IV. Eukarya includes Protista, Fungi, Plantae and Animalia",
      o: ["I and III only", "II and IV only", "I, II and III only", "I, II, III and IV"],
      a: 3,
      e: "All four statements match the three domain system as given in the slides."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "applied",
      q: "Strains that differ from one another are named as follows: I. Biovars differ in biochemical or physiological properties II. Morphovars vary in morphology III. Serovars vary in antigenic properties IV. Serovars vary in morphology",
      o: ["I, II and III only", "I and IV only", "II, III and IV only", "I, II, III and IV"],
      a: 0,
      e: "IV is false because variation in morphology defines morphovars, not serovars."
    },
    /* ----- Bacterial staining — expansion (8 questions) ----- */
    {
      t: "Bacterial staining", s: "Unit 2", d: "core",
      q: "Gram positive bacteria appear violet after Gram staining because they:",
      o: ["Retain safranin and have a thin peptidoglycan wall", "Retain crystal violet and have a thick peptidoglycan wall", "Retain carbol fuchsin and contain mycolic acid", "Retain methylene blue and have no cell wall"],
      a: 1,
      e: "Gram positive bacteria retain crystal violet, stain purple or violet, and have a thick peptidoglycan cell wall."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "core",
      q: "Acid fast bacteria retain carbol fuchsin in the Ziehl Neelsen stain mainly because their cell walls:",
      o: ["Are made of thick peptidoglycan", "Contain a high amount of mycolic acid and are waxy and nearly impermeable", "Contain no lipids at all", "Are covered by a capsule"],
      a: 1,
      e: "The slides attribute acid fastness to the waxy wall with high mycolic acid content, which also makes these bacteria highly resistant to disinfectants."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "core",
      q: "Which of the following is a differential staining method?",
      o: ["Simple staining with methylene blue", "Gram staining", "Capsule staining", "Flagellar staining"],
      a: 1,
      e: "Differential staining uses more than one stain to distinguish groups of microorganisms; Gram and acid fast staining are the examples given, while capsule and flagellar stains are special stains."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "applied",
      q: "A student stains a sputum smear by the Ziehl Neelsen method. The bacilli appear reddish pink while the background takes the blue counterstain. The organism is most likely:",
      o: ["Staphylococcus aureus", "Escherichia coli", "Mycobacterium tuberculosis", "Neisseria gonorrhoeae"],
      a: 2,
      e: "Acid fast bacilli such as M. tuberculosis retain carbol fuchsin (reddish pink); non acid fast organisms retain methylene blue and appear blue."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "applied",
      q: "A student uses only crystal violet on a smear so that the shape and arrangement of the bacteria can be seen against the background. The technique used is:",
      o: ["Differential staining", "Simple staining", "Acid fast staining", "Negative staining"],
      a: 1,
      e: "Simple staining uses a single dye to give contrast and reveal morphology and arrangement; crystal violet and methylene blue are the examples in the slides."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "applied",
      q: "A student is asked to demonstrate the capsule of a bacterium under the microscope. The correct approach from the slides is to use a:",
      o: ["Simple stain", "Gram stain", "Special (specific) stain for capsules", "Wet mount only"],
      a: 2,
      e: "Specific stains reveal specific bacterial structures, and capsule staining and flagellar staining are the examples given."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "applied",
      q: "Gram negative bacteria: I. Retain safranin II. Stain pink or red III. Have a thin peptidoglycan cell wall IV. Retain crystal violet as their final colour",
      o: ["I, II and III only", "I and IV only", "II, III and IV only", "I, II, III and IV"],
      a: 0,
      e: "IV is false because Gram negative bacteria lose crystal violet and finally retain safranin, appearing pink or red."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "applied",
      q: "Concerning acid fast staining: I. Ziehl Neelsen and Kinyoun are both acid fast staining methods II. Acid fast bacteria are highly resistant to disinfectants III. Acid fast bacteria have a high content of mycolic acids IV. Non acid fast bacteria retain carbol fuchsin and appear red",
      o: ["I and II only", "II and IV only", "I, II and III only", "I, II, III and IV"],
      a: 2,
      e: "IV is false because non acid fast bacteria lack mycolic acid and retain methylene blue, appearing blue."
    },
    /* ----- Specimen collection & microscopy — expansion (8 questions) ----- */
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "The accuracy of diagnostic test results depends on the selection, timing and:",
      o: ["Cost of the specimen container", "Method of collection of the specimen", "Size of the laboratory", "Age of the patient"],
      a: 1,
      e: "The slides list selection, timing and method of collection as the factors accurate results depend on."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "As a general guideline, specimens for microbial diagnosis should be collected:",
      o: ["After antimicrobial therapy has been completed", "Only when the patient has a fever", "Before antimicrobial therapy is started", "At any time, since therapy does not affect results"],
      a: 2,
      e: "The collection guidelines in the slides include collecting the specimen before antimicrobial therapy."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "Which of the following is an unstained (wet) preparation?",
      o: ["Gram stained smear", "Hanging drop method", "Ziehl Neelsen smear", "Capsule stained smear"],
      a: 1,
      e: "Unstained preparations are the wet mount (saline, iodine) and the hanging drop method; the rest are stained preparations."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "applied",
      q: "A student collects a throat swab with bare hands, uses a non sterile container, and sends it to the laboratory the next day without any transport medium. Which guideline has NOT been broken?",
      o: ["Aseptic precautions and sterile equipment", "Prompt transportation of the specimen to the laboratory", "Avoiding contamination of the specimen", "None of the above; all three guidelines were broken"],
      a: 3,
      e: "The slides require aseptic precautions with sterile equipment, avoidance of contamination and prompt transport, often in transport media; the student broke all three."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "applied",
      q: "A student prepares a saline wet mount of a stool specimen and examines it directly under the microscope without any stain. This method belongs to:",
      o: ["Simple staining", "Differential staining", "Unstained preparation under morphologic identification", "Special staining"],
      a: 2,
      e: "Wet mount (saline, iodine) is listed under unstained preparations used for morphologic identification."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "applied",
      q: "A student records the colonies on a culture plate by their shape, size, elevation, edge, surface, transparency and consistency. Colony characteristics are useful in the laboratory because:",
      o: ["All bacteria produce identical colonies", "Different species of bacteria can produce different colonies, and some produce pigment", "Colony characters replace the need for any other test", "Colonies are only useful for counting bacteria"],
      a: 1,
      e: "The slides state that different species produce different colonies, and some bacteria produce pigment during growth on the medium."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "applied",
      q: "Guidelines for microbial specimen collection include: I. The quantity of material must be adequate II. The sample should be representative of the infectious process III. Contamination must be avoided, using aseptic precautions and sterile equipment IV. The specimen should be transported promptly to the laboratory",
      o: ["I and IV only", "I, II and III only", "II and III only", "I, II, III and IV"],
      a: 3,
      e: "All four are specimen collection guidelines in the slides."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "applied",
      q: "Concerning organisms that are difficult to culture: I. Mycobacteria grow very slowly II. Treponema pallidum cannot be cultured in vitro III. Obligate intracellular bacteria such as Chlamydia and Rickettsia need cell culture IV. Mycobacterium leprae grows readily on nutrient agar within 24 hours",
      o: ["I, II and III only", "I and IV only", "II, III and IV only", "I, II, III and IV"],
      a: 0,
      e: "IV is false because M. leprae is uncultivable; diagnosis of such organisms relies on molecular and serological methods."
    },
    /* ----- Culture media — expansion (8 questions) ----- */
    {
      t: "Culture media", s: "Unit 2", d: "core",
      q: "Semi solid media, used for demonstrating bacterial motility, contain agar at a concentration of:",
      o: ["1 to 3 percent", "0.2 to 0.5 percent", "5 percent", "10 percent"],
      a: 1,
      e: "Semi solid media hold only 0.2 to 0.5 percent agar, unlike solid media at 1 to 3 percent; Stuart's and Amies media are examples."
    },
    {
      t: "Culture media", s: "Unit 2", d: "core",
      q: "Nutrient agar is correctly described as:",
      o: ["Peptone water with blood added", "Nutrient broth plus 2 percent agar", "Nutrient broth plus gelatin only", "A synthetic medium of pure chemicals"],
      a: 1,
      e: "Nutrient broth (peptone, meat extract and NaCl) solidified with 2 percent agar gives nutrient agar, a simple basal medium."
    },
    {
      t: "Culture media", s: "Unit 2", d: "core",
      q: "Which of the following is an enrichment medium used for isolating Salmonella and Shigella from faeces?",
      o: ["Selenite F broth", "MacConkey agar", "Blood agar", "Stuart's medium"],
      a: 0,
      e: "Selenite F broth is a liquid enrichment medium for Salmonella and Shigella; alkaline peptone water enriches Vibrio cholerae."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "A student wants to demonstrate the motility of a bacterium but pours a plate of nutrient agar with 2 percent agar and looks for spreading growth. The mistake is that motility is demonstrated in:",
      o: ["Liquid broth only", "Semi solid medium with 0.2 to 0.5 percent agar", "Blood agar", "Transport medium"],
      a: 1,
      e: "Motility is shown in semi solid medium; a firm 2 percent agar plate is for isolating discrete colonies."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "A cerebrospinal fluid specimen is sent for culture, but the fastidious organism fails to grow on plain nutrient agar. The medium that should have been used is an enriched medium such as:",
      o: ["Peptone water", "Selenite F broth", "Blood agar or chocolate agar", "Cary Blair medium"],
      a: 2,
      e: "Enriched media carry added blood, serum or egg, promote fastidious organisms, and are used for sterile body fluids such as blood and CSF."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "A student places a faecal specimen into Cary Blair medium before sending it to a distant laboratory. Cary Blair belongs to which class of media?",
      o: ["Selective media", "Transport media", "Anaerobic media", "Enriched media"],
      a: 1,
      e: "Cary Blair is a transport medium for faecal samples; transport media maintain viability, prevent drying and stop overgrowth of unwanted bacteria."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "The composition of culture media includes: I. Peptone and protein extracts as an amino nitrogen base II. Buffered salts such as phosphates, which prevent excessive changes in pH III. Selective agents, which inhibit unwanted organisms IV. Indicator dyes such as phenol red, which show pH changes after fermentation",
      o: ["I and II only", "I, II and III only", "III and IV only", "I, II, III and IV"],
      a: 3,
      e: "All four components and their roles are listed in the composition slides."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "Which of the following selective medium and target organism pairings are correct? I. MacConkey medium — Gram negative bacteria II. TCBS — Vibrio cholerae III. LJ medium — Mycobacterium tuberculosis IV. Mannitol salt agar — Vibrio cholerae",
      o: ["I, II and III only", "I and IV only", "II, III and IV only", "I, II, III and IV"],
      a: 0,
      e: "IV is false because mannitol salt agar selects Gram positive staphylococci, not Vibrio cholerae."
    },
    /* ----- Culture methods — expansion (8 questions) ----- */
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "The main purpose of the streak culture (streak plate) method is to:",
      o: ["Estimate the viable count in urine", "Isolate bacteria in pure culture from clinical samples", "Demonstrate gelatin liquefaction", "Test antibiotic sensitivity on a uniform lawn"],
      a: 1,
      e: "In streak culture the inoculum is distributed thinly over the plate with a loop to obtain isolated colonies in pure culture."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "A lawn culture is prepared mainly for:",
      o: ["Antibiotic sensitivity testing", "Demonstrating oxygen requirements", "Maintaining stock cultures", "Quantitative urine culture"],
      a: 0,
      e: "Lawn culture gives a uniform surface growth, used for antibiotic sensitivity testing, preparing bacterial antigens and vaccines, and bacteriophage typing."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "The pour plate method is used to:",
      o: ["Grow anaerobes from deep wounds", "Estimate the viable bacterial count in a suspension and for quantitative urine cultures", "Provide pure growth on an agar slope", "Demonstrate motility in semi solid medium"],
      a: 1,
      e: "Pour plate isolates organisms from liquid specimens, estimates viable counts and is used for quantitative urine cultures."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "applied",
      q: "A student needs a pure growth of an isolate for slide agglutination and biochemical tests. The culture method to prepare is:",
      o: ["Stab culture", "Lawn culture", "Stroke culture on an agar slope", "Pour plate culture"],
      a: 2,
      e: "Stroke culture on an agar slant provides pure growth for slide agglutination, biochemical and other diagnostic tests."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "applied",
      q: "A student punctures a tube of gelatin medium with a long straight wire and later checks whether the gelatin has liquefied. The student has performed a:",
      o: ["Stab culture", "Streak culture", "Lawn culture", "Liquid culture"],
      a: 0,
      e: "Stab culture is made by puncturing a medium such as gelatin or glucose agar with a straight wire; it demonstrates gelatin liquefaction, oxygen requirements and maintains stock cultures."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "applied",
      q: "A pus specimen from a deep wound is submitted, and the laboratory is asked to culture it for anaerobes. Specimens cultured for anaerobes include all of the following EXCEPT:",
      o: ["Abscesses", "Blood and CSF", "Bites and deep wounds", "A superficial throat swab taken for a routine sore throat"],
      a: 3,
      e: "The slides list abscesses, blood, CSF, bites, deep wounds and dead tissues as specimens for anaerobic culture."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "applied",
      q: "Recognised types of streaking include: I. Quadrant streaking II. T streaking III. Continuous streaking IV. Zig zag streaking",
      o: ["I and II only", "I, II and III only", "I and IV only", "I, II, III and IV"],
      a: 3,
      e: "Quadrant, T, continuous, radiant and zig zag streaking are all listed types of streak culture."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "applied",
      q: "Liquid culture is used for: I. Blood culture II. Sterility tests III. Biochemical examination IV. Obtaining discrete colonies on a solid surface",
      o: ["I, II and III only", "I and IV only", "II, III and IV only", "I, II, III and IV"],
      a: 0,
      e: "IV is false because discrete colonies are obtained on solid media, not in liquid culture, which is inoculated by touching with a charged loop."
    },
    /* ----- Biochemical tests — expansion (8 questions) ----- */
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "In the catalase test, a positive result is shown by:",
      o: ["A pink colour change", "Visible bubbles when the organism is exposed to hydrogen peroxide", "A black precipitate", "Clearing of the medium"],
      a: 1,
      e: "Catalase producing organisms release visible bubbles with hydrogen peroxide; staphylococci are positive and streptococci are negative."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "The coagulase test identifies S. aureus because coagulase:",
      o: ["Splits urea into ammonia and carbon dioxide", "Converts soluble fibrinogen to insoluble fibrin", "Produces indole from tryptophan", "Reduces nitrate to nitrite"],
      a: 1,
      e: "Coagulase converts fibrinogen to fibrin, and the test differentiates S. aureus from coagulase negative staphylococci such as S. epidermidis."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "Triple Sugar Iron (TSI) agar contains the three sugars glucose, lactose and sucrose, together with:",
      o: ["Bile salts and crystal violet", "Ferrous sulfate, sodium thiosulphate and the pH indicator phenol red", "Blood and serum", "Citrate as the only carbon source"],
      a: 1,
      e: "TSI is a composite medium with the three sugars, ferrous sulfate, sodium thiosulphate, peptone and phenol red to study sugar fermentation, gas and H2S production."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "A student reads a TSI tube and records a yellow slant with a yellow butt. According to the slides, this result indicates a:",
      o: ["Non lactose fermenter", "Non fermenter", "Lactose fermenter", "H2S producer"],
      a: 2,
      e: "In the TSI key given in the slides, yellow slant and yellow butt mean lactose fermenters, pink slant with yellow butt means non lactose fermenters, and black colour means H2S production."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "A student's TSI tube turns black in the butt. The black colour tells the student that the organism has produced:",
      o: ["Gas", "Indole", "Hydrogen sulphide (H2S)", "Ammonia"],
      a: 2,
      e: "Black colour in TSI indicates H2S production; gas is shown by bubbles or cracks in the medium."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "A wound isolate gives a positive oxidase test with Kovacs oxidase reagent. From this result the student can correctly conclude that the organism is NOT:",
      o: ["Pseudomonas", "A member of the Enterobacteriaceae", "Neisseria", "Vibrio"],
      a: 1,
      e: "Enterobacteriaceae are oxidase negative, while Pseudomonas, Neisseria, Vibrio, Campylobacter and Brucella are oxidase positive."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "Concerning the indole test: I. It detects the ability of a microbe to split indole from the amino acid tryptophan II. The enzyme involved is tryptophanase, which also yields pyruvic acid and ammonia III. Ehrlich's or Kovac's reagent is used IV. Salmonella is a typical indole positive organism",
      o: ["I, II and III only", "I and IV only", "II, III and IV only", "I, II, III and IV"],
      a: 0,
      e: "IV is false because Salmonella is indole negative in the slides; E. coli, Proteus vulgaris, Citrobacter and K. oxytoca are positive."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "Concerning the urease and citrate tests: I. Urease splits urea into ammonia, carbon dioxide and water II. Proteus vulgaris is urease positive III. Klebsiella pneumoniae is citrate positive IV. Escherichia coli is citrate positive",
      o: ["I and III only", "II and IV only", "I, II and III only", "I, II, III and IV"],
      a: 2,
      e: "IV is false because E. coli is the citrate negative example in the slides, while K. pneumoniae is positive."
    },
    /* ----- Pathogenicity & virulence — expansion (8 questions) ----- */
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "Virulence is best defined as the:",
      o: ["Ability of a parasite to cause disease", "Degree or intensity of pathogenicity", "Ability to produce toxins only", "Number of pathogens needed to infect 50 percent of hosts"],
      a: 1,
      e: "Pathogenicity is the ability to cause disease; virulence is the degree or intensity of that pathogenicity."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "An opportunistic pathogen is one that:",
      o: ["Always causes disease in healthy hosts by direct interaction", "Is part of the normal flora and causes disease when it gains access to other tissue sites or the host is immunocompromised", "Can only be transmitted by vectors", "Produces toxins in food before it is eaten"],
      a: 1,
      e: "The slides contrast opportunistic pathogens with primary pathogens, which cause disease by direct interaction with a healthy host."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "The first step in the disease process is entrance and attachment, and adherence is mediated by molecules called:",
      o: ["Toxoids", "Adhesins, on structures such as pili and fimbriae", "Endotoxins", "Capsules only"],
      a: 1,
      e: "Adhesins on pili and fimbriae bind complementary receptor sites on the host cell surface, after which colonisation follows."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "A patient develops an infection after surgery when an organism from his own normal flora enters a normally sterile tissue site. The organism is behaving as a:",
      o: ["Primary pathogen", "Opportunistic pathogen", "Non pathogenic commensal only", "Vector borne pathogen"],
      a: 1,
      e: "Normal flora organisms that cause disease after gaining access to other sites, or when the host is immunocompromised, are opportunistic pathogens."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "A student notes that Clostridium tetani produces a number of virulence factors yet does not spread through tissues, while Bacillus anthracis is highly invasive. The ability of a pathogen to spread to adjacent tissues is called:",
      o: ["Adherence", "Colonisation", "Invasiveness", "Toxigenicity"],
      a: 2,
      e: "Invasiveness is the ability to spread to adjacent tissues; C. tetani is the non invasive example and B. anthracis and Yersinia pestis are highly invasive examples."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "A laboratory report states that viable bacteria are present in a patient's blood sample. The correct term for this finding is:",
      o: ["Toxemia", "Bacteremia", "Septicemia", "Intoxication"],
      a: 1,
      e: "Bacteremia is the presence of viable bacteria in the blood; septicemia is pathogens or their toxins in the blood."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "The course of an infectious process includes: I. The incubation period, after pathogen entry and before signs and symptoms II. The prodromal stage, when signs and symptoms begin but are not clear enough for diagnosis III. The period of illness, when the disease is most severe and signs and symptoms are more specific IV. Convalescence, when signs and symptoms begin to disappear",
      o: ["I and III only", "II and IV only", "I, II and III only", "I, II, III and IV"],
      a: 3,
      e: "All four stages are listed in the course of the infectious process in the slides."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "Pathogens resist host defences by: I. Producing capsules that prevent phagocytosis II. Fusing with adjacent cells to avoid exposure to antimicrobial proteins in the host III. Changing antigenic sites by mutation or phase variation IV. Relying only on toxins, with no other mechanism",
      o: ["I, II and III only", "I and IV only", "II, III and IV only", "I, II, III and IV"],
      a: 0,
      e: "IV is false because the slides list many evasion mechanisms besides toxins, including decoy proteins, proteases and survival inside host cells."
    },
    /* ----- Toxins — expansion (8 questions) ----- */
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "Exotoxins are best described as:",
      o: ["Heat stable components of the cell wall that are weakly immunogenic", "Soluble, heat labile proteins secreted into the surroundings as the pathogen grows", "Secondary metabolites of fungi found in food crops", "Toxins that are only active inside the bacterium"],
      a: 1,
      e: "Exotoxins are soluble, heat labile proteins, are highly immunogenic, stimulate antitoxin production and can be converted into toxoids."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "Endotoxins differ from exotoxins in that endotoxins are:",
      o: ["Heat stable and weakly immunogenic, yet toxic in nanogram amounts", "Heat labile and highly immunogenic", "Secreted proteins with A and B subunits", "Produced only by fungi"],
      a: 0,
      e: "Endotoxins are heat stable, weakly immunogenic, generally similar despite their source, and cause fever, weakness, diarrhoea, inflammation, intestinal haemorrhage and fibrinolysis."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "The carcinogenic aflatoxin, a mycotoxin that contaminates food crops, is produced by:",
      o: ["Claviceps purpurea", "Aspergillus flavus", "Stachybotrys species", "Penicillium notatum"],
      a: 1,
      e: "Aspergillus flavus and A. parasiticus produce aflatoxin; Claviceps purpurea (ergot) is linked with lysergic acid and Stachybotrys with satratoxins."
    },
    {
      t: "Toxins", s: "Unit 3", d: "applied",
      q: "A group of students fall ill shortly after eating a meal, and investigation shows the food already contained a preformed toxin before it was eaten, with no live pathogen needed. This disease pattern is an:",
      o: ["Intoxication", "Toxemia", "Bacteremia", "Colonisation"],
      a: 0,
      e: "Intoxications are diseases that result from the entry of a specific preformed toxin into the host."
    },
    {
      t: "Toxins", s: "Unit 3", d: "applied",
      q: "In preparing a vaccine component, a technician chemically inactivates tetanus exotoxin so that it loses toxicity but still stimulates protective antibodies. The product is a:",
      o: ["Antitoxin", "Toxoid", "Superantigen", "Endotoxin"],
      a: 1,
      e: "Chemically inactivated exotoxins that remain immunogenic are toxoids; tetanus toxoid is the example given in the slides."
    },
    {
      t: "Toxins", s: "Unit 3", d: "applied",
      q: "A severely ill patient is found to have toxins circulating in the blood. The condition is called:",
      o: ["Intoxication", "Bacteremia", "Toxemia", "Prodromal stage"],
      a: 2,
      e: "Toxemia is the condition caused by toxins in the blood of the host."
    },
    {
      t: "Toxins", s: "Unit 3", d: "applied",
      q: "Concerning AB exotoxins and exotoxin types: I. The A subunit is responsible for the toxic effect II. The B subunit binds to the specific target cell III. Membrane disrupting exotoxins are a recognised type of exotoxin IV. Superantigens are a recognised type of exotoxin",
      o: ["I and II only", "I, II and III only", "II and IV only", "I, II, III and IV"],
      a: 3,
      e: "All four match the slides: AB toxins have A (toxic) and B (binding) subunits, and the types listed are AB, specific host site, membrane disrupting and superantigens."
    },
    {
      t: "Toxins", s: "Unit 3", d: "applied",
      q: "Mycotoxins: I. Are secondary metabolites of fungi II. Are common contaminants of food crops III. Include satratoxins produced by Stachybotrys, which damage tissues IV. Include penicillin, produced by Claviceps purpurea",
      o: ["I, II and III only", "I and IV only", "II, III and IV only", "I, II, III and IV"],
      a: 0,
      e: "IV is false because Claviceps purpurea (ergot) produces the hallucinogen lysergic acid, not penicillin."
    },
    /* ----- Transmission & host factors — expansion (8 questions) ----- */
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "The five main modes of transmission of pathogens are airborne, contact, vehicle, vector borne and:",
      o: ["Vertical", "Fomite only", "Sexual only", "Water borne only"],
      a: 0,
      e: "The slides list airborne, contact, vehicle, vector borne and vertical as the five main modes of transmission."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "The infectious dose 50 (ID50) is the:",
      o: ["Dose that kills 50 percent of experimental animals", "Number of pathogens that will infect 50 percent of an experimental group of hosts in a specified time", "Number of toxins in the blood of a host", "Dose of antibiotic that cures 50 percent of patients"],
      a: 1,
      e: "ID50 measures infectivity; the dose that kills 50 percent of experimental animals is the LD50."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "Infections passed from animals to humans are termed:",
      o: ["Intoxications", "Zoonoses", "Toxemias", "Opportunistic infections"],
      a: 1,
      e: "Sources of pathogens can be animate or inanimate, and animal to human infections are zoonoses; the reservoir is where the pathogen normally resides."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "applied",
      q: "A student is told that simple handwashing protects against infection in the dose experiments discussed in class. Handwashing works in this context because it:",
      o: ["Increases the ID50 of the pathogen itself", "Reduces the number of pathogens reaching the host", "Converts pathogens into toxoids", "Destroys the reservoir permanently"],
      a: 1,
      e: "The slides note under ID50 that handwashing reduces the number of pathogens."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "applied",
      q: "A pathogen reaches a patient but fails to start an infection because it never contacts the tissue carrying its specific surface receptors. The missing requirement is:",
      o: ["Tropism", "Toxigenicity", "Invasiveness", "Convalescence"],
      a: 0,
      e: "Transmission alone is not enough; tropism, contact with the appropriate host tissue determined by specific cell surface receptors, is required."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "applied",
      q: "A malnourished, stressed patient with weak defence mechanisms develops an infection from a small exposure, while a healthy colleague exposed the same way stays well. The difference is explained by host susceptibility, which depends on:",
      o: ["The defence mechanisms of the host and the pathogenicity of the pathogen, with nutrition, genetic predisposition and stress also playing a role", "The colour of the colonies on the culture plate", "The type of culture medium used in the laboratory", "The incubation period of the disease"],
      a: 0,
      e: "The slides name host defence mechanisms and pathogen pathogenicity as the two main factors, with nutrition, genetic predisposition and stress also contributing."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "applied",
      q: "Concerning transmission and virulence, as given in the slides: I. Direct contact transmission tends to be less virulent II. Vector borne pathogens tend to be highly virulent in the human host but relatively benign in the vector III. A greater ability to survive outside the host is linked with greater virulence IV. Transmission alone is enough for infection to occur, with no need for tissue contact",
      o: ["I, II and III only", "I and IV only", "II, III and IV only", "I, II, III and IV"],
      a: 0,
      e: "IV is false because transmission alone is not enough; the pathogen must also make contact with the appropriate host tissue (tropism)."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "applied",
      q: "Concerning how pathogens grow in the host: I. Extracellular pathogens grow outside cells, in blood and tissue fluids II. Obligate intracellular pathogens grow only when inside cells III. Facultative intracellular pathogens grow only inside cells and never outside IV. The lethal dose 50 (LD50) is the dose that kills 50 percent of experimental animals within a specified period",
      o: ["I and IV only", "I, II and IV only", "II, III and IV only", "I, II, III and IV"],
      a: 1,
      e: "III is false because facultative intracellular pathogens can grow within or outside cells; obligate intracellular pathogens grow only inside cells."
    },
    /* ----- Trematodes — expansion (8 questions) ----- */
    {
      t: "Trematodes", s: "Unit 4", d: "core",
      q: "Trematodes (flukes) are best described as:",
      o: ["Segmented, round worms with a complete digestive tract", "Unsegmented, dorsoventrally flattened, leaf like worms with two suckers", "Segmented tapeworms made of proglottids", "Unicellular parasites of the blood"],
      a: 1,
      e: "Flukes are unsegmented, dorsoventrally flattened and leaf like, covered by a thick tegument, with oral and ventral suckers as organs of attachment."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "core",
      q: "The infective stage of flukes, with the exception of the schistosomes, is the:",
      o: ["Miracidium", "Redia", "Cercaria", "Metacercaria"],
      a: 3,
      e: "The developmental order is egg, miracidium (first larval stage), sporocyst, redia, cercariae, then metacercariae, the infective stage except in Schistosoma."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "core",
      q: "The eggs of Schistosoma mansoni are recognised by a:",
      o: ["Terminal spine", "Conspicuous lateral spine", "Thick striated shell with six hooklets", "Operculum and a thin shell"],
      a: 1,
      e: "S. mansoni eggs are large, rounded at both ends, with a lateral spine; S. haematobium eggs have a terminal spine and S. japonicum eggs have a thin shell with no operculum."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "A student examines a stool smear and finds a large egg with a conspicuous lateral spine containing a mature miracidium. The parasite is:",
      o: ["Schistosoma haematobium", "Schistosoma japonicum", "Schistosoma mansoni", "Paragonimus westermani"],
      a: 2,
      e: "The lateral spine identifies S. mansoni, whose adults live in the venules of the large intestine and whose eggs are looked for in stool."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "A patient who regularly eats raw or undercooked freshwater crabs presents with fever, coughing and haemoptysis. The lung fluke responsible, and the specimen where its eggs are looked for, are:",
      o: ["Fasciola hepatica — eggs in bile", "Paragonimus westermani — eggs in sputum", "Clonorchis sinensis — eggs in blood", "Fasciolopsis buski — eggs in urine"],
      a: 1,
      e: "P. westermani is acquired from raw or undercooked crabs and crayfish containing metacercariae, causes paragonimiasis, and its eggs are found in sputum or pleural fluid aspirates."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "A student is organising urine collection for a suspected Schistosoma haematobium case. To improve egg detection, the urine should be collected:",
      o: ["Early in the morning only", "Between noon and 3 PM", "Only after exercise at night", "From the first urine of the day, kept for a week"],
      a: 1,
      e: "The slides recommend collecting urine between noon and 3 PM for S. haematobium eggs, with centrifugation and examination of the sediment to enhance detection."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "The developmental forms of trematodes, in order, are: I. Miracidium, the first larval stage II. Sporocyst, the second larval stage III. Redia, the third larval stage IV. Cercariae, the fourth larval stage",
      o: ["I and II only", "I, II and III only", "II and IV only", "I, II, III and IV"],
      a: 3,
      e: "All four stages and their order are given in the slides, following the egg stage and before the metacercariae."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "Adult schistosomes live in the following sites: I. S. japonicum lives in the venules of the small intestine II. S. mansoni lives in the venules of the large intestine III. S. haematobium lives in the venules of the urinary bladder IV. S. mansoni lives in the venules of the urinary bladder",
      o: ["I, II and III only", "I and IV only", "II, III and IV only", "I, II, III and IV"],
      a: 0,
      e: "IV is false because the urinary bladder venules belong to S. haematobium, not S. mansoni."
    },
    /* ----- Cestodes & nematodes — expansion (8 questions) ----- */
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "core",
      q: "The eggs of Taenia species are:",
      o: ["Easily told apart by species under the microscope", "Spherical, 31 to 43 micrometres, with an embryo bearing six hooklets and a thick striated outer membrane, and indistinguishable between T. saginata and T. solium", "Oval, colourless and not bile stained, with a thin hyaline shell", "Operculated and passed only in urine"],
      a: 1,
      e: "Taenia eggs of both species look identical; the oval colourless egg described in C is the hookworm egg."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "core",
      q: "In hookworm infection, man is infected by:",
      o: ["Swallowing the eggs in contaminated food", "The third stage (L3) filariform larva, usually penetrating the skin", "Eating undercooked pork", "The bite of an insect vector"],
      a: 1,
      e: "The host is infected by the larva, not the egg; the L3 filariform stage is the non feeding infective stage and the usual route is the skin."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "core",
      q: "The hookworm egg is best described as:",
      o: ["Oval or elliptical, about 60 by 40 micrometres, colourless, not bile stained, with a thin transparent hyaline shell", "Round with radial striations and six hooklets", "Large with a lateral spine", "Thick walled and bile stained"],
      a: 0,
      e: "These are the measurements and features of the hookworm egg given in the slides."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "A student holds a gravid proglottid with forceps, rinses it in water and counts 15 to 20 lateral branches. The tapeworm is:",
      o: ["Taenia solium", "Taenia saginata", "Echinococcus species", "A trematode"],
      a: 1,
      e: "T. saginata gravid proglottids have 15 to 20 lateral arms, while T. solium has 7 to 13, usually about 9; speciation needs proglottids or the scolex because the eggs are identical."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "A barefoot farmer presents with progressive iron deficiency anaemia and protein deficiency, and stool examination is requested. The most likely parasite, and a key preventive measure, are:",
      o: ["Schistosoma mansoni — boil drinking water", "Hookworm — do not walk barefoot in known infected areas", "Taenia solium — cook pork thoroughly", "Paragonimus westermani — avoid raw crabs"],
      a: 1,
      e: "Hookworm causes intestinal inflammation with iron deficiency anaemia and protein deficiency, and prevention includes not walking barefoot in infected areas and not using raw sewage as fertiliser."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "A student examines the stool of a patient three weeks after a suspected Taenia infection and reports the patient free of taeniasis because no eggs or proglottids were seen. The error is that:",
      o: ["Taenia eggs are only found in urine", "Microscopic diagnosis by eggs and proglottids is not possible during the first 3 months, before adult tapeworms develop", "Stool examination is never used for Taenia", "The eggs would have hatched in the stool by then"],
      a: 1,
      e: "The slides state that egg and proglottid diagnosis is not possible in the first 3 months following infection, and repeated examination with concentration techniques improves detection of light infections."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "Concerning cysticercosis: I. Larvae commonly encyst in muscles and subcutaneous tissue, where small swellings may be found under the skin II. Larvae encysting in the brain can cause epilepsy and other neurological symptoms III. A person carrying adult T. solium can infect himself with eggs from his own faeces by the faeco oral route IV. The adult tapeworms are more likely to cause disease than the larvae",
      o: ["I, II and III only", "I and IV only", "II, III and IV only", "I, II, III and IV"],
      a: 0,
      e: "IV is false because the slides state the larvae are more likely to cause disease than the adult tapeworms."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "Concerning the hookworm life cycle: I. The first and second stage larvae (L1 and L2) are in the rhabditiform stage II. The third stage larva (L3) is the filariform, non feeding, infective stage III. After skin penetration, larvae travel in the circulation to the lungs, pass up the trachea, are swallowed and reach the small intestine IV. The egg is the infective stage for man",
      o: ["I and III only", "II and IV only", "I, II and III only", "I, II, III and IV"],
      a: 2,
      e: "IV is false because man is infected by the larva, not the egg; worms take about 5 to 9 weeks from penetration to maturity in the intestine."
    }

  );
})();

/* ---------- KAF 103 — Introduction to French ---------- */
(function () {
  const subject = (window.SUBJECTS || []).find((entry) => entry.id === "kaf103");
  if (!subject) return;
  subject.questions.push(
    /* ----- NEW TOPIC: Avoir mal à (20 questions) ----- */
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "How do you say \"I have a headache\" in French?",
      o: ["Je suis mal à la tête", "J'ai mal à la tête", "J'ai mal au tête", "Je fais mal à la tête"],
      a: 1,
      e: "The expression is avoir mal à, and tête is feminine (la tête), so à la tête. — In English: The expression is \"avoir mal à\", and \"tête\" is feminine (\"la tête\"), so \"à la tête\" (\"I have a headache\")."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "\"Elle a mal ___ dents.\" Choose the correct word.",
      o: ["au", "à la", "aux", "à l'"],
      a: 2,
      e: "Dents is plural (les dents), and à + les = aux. — In English: \"Dents\" is plural (\"les dents\", the teeth), and \"à\" + \"les\" = \"aux\"."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "What does \"Il a mal au cou\" mean?",
      o: ["He has a headache", "He has a neck ache", "He has backache", "He has a sore throat"],
      a: 1,
      e: "Le cou is the neck, and à + le = au. — In English: \"Le cou\" is the neck, and \"à\" + \"le\" = \"au\"."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "How do you say \"You have backache\" (formal you)?",
      o: ["Vous avez mal à la dos", "Vous avez mal aux dos", "Vous avez mal au dos", "Vous êtes mal au dos"],
      a: 2,
      e: "Le dos is masculine singular, so à + le = au dos. — In English: \"Le dos\" (the back) is masculine singular, so \"à\" + \"le\" = \"au dos\"."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "Which body part is \"les genoux\"?",
      o: ["The elbows", "The knees", "The fingers", "The shoulders"],
      a: 1,
      e: "Les genoux are the knees: \"Ils ont mal aux genoux\" means their knees hurt. — In English: \"Les genoux\" are the knees: \"Ils ont mal aux genoux\" means their knees hurt."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "\"Je porte des lunettes parce que j'ai mal ___ yeux.\" Choose the correct word.",
      o: ["au", "aux", "à la", "à les"],
      a: 1,
      e: "Les yeux is plural, so à + les = aux. \"À les\" never exists in French. — In English: \"Les yeux\" (the eyes) is plural, so \"à\" + \"les\" = \"aux\". \"À les\" never exists in French."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "How do you say \"She has toothache\"?",
      o: ["Elle a mal aux dents", "Elle a mal à la dents", "Elle a mal au dent", "Elle est mal aux dents"],
      a: 0,
      e: "Teeth are plural in this expression: mal aux dents. — In English: Teeth are plural in this expression: \"mal aux dents\" (toothache)."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "What is \"l'épaule\" in English?",
      o: ["The ear", "The elbow", "The shoulder", "The stomach"],
      a: 2,
      e: "L'épaule is the shoulder: \"J'ai mal à l'épaule.\" — In English: \"L'épaule\" is the shoulder: \"J'ai mal à l'épaule\" (\"My shoulder hurts\")."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "\"Nous avons mal ___ yeux.\" Choose the correct word.",
      o: ["à la", "au", "à l'", "aux"],
      a: 3,
      e: "Yeux is plural, so the form is aux yeux. — In English: \"Yeux\" (eyes) is plural, so the form is \"aux yeux\"."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "Which sentence is correct?",
      o: ["J'ai mal à l'oreille", "J'ai mal au oreille", "J'ai mal aux oreille", "J'ai mal à le oreille"],
      a: 0,
      e: "Oreille starts with a vowel, so the article is l' and the form is à l'oreille. — In English: \"Oreille\" (ear) starts with a vowel, so the article is \"l'\" and the form is \"à l'oreille\"."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "How do you say \"My stomach hurts me\" using the faire pattern?",
      o: ["Mon ventre me font mal", "Mon ventre me fait mal", "Mon ventre fait me mal", "Mon ventre me fais mal"],
      a: 1,
      e: "One body part takes fait: \"Mon ventre me fait mal.\" — In English: One body part takes \"fait\": \"Mon ventre me fait mal\" (\"My stomach hurts\", literally \"makes me hurt\")."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "\"Mes dents me ___ mal.\" Choose the correct word.",
      o: ["fait", "fais", "font", "faire"],
      a: 2,
      e: "Dents is plural, so the verb is font: \"Mes dents me font mal.\" — In English: \"Dents\" (teeth) is plural, so the verb is \"font\": \"Mes dents me font mal\" (\"My teeth hurt\")."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "What does \"avoir de la fièvre\" mean?",
      o: ["To have chills", "To have a fever", "To be afraid", "To be sleepy"],
      a: 1,
      e: "Avoir de la fièvre means to have a fever; chills are \"des frissons\". — In English: \"Avoir de la fièvre\" means to have a fever; chills are \"des frissons\"."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "How do you say \"I have chills\"?",
      o: ["J'ai des frissons", "J'ai mal aux frissons", "Je suis des frissons", "J'ai de la frisson"],
      a: 0,
      e: "The lesson's expression is avoir des frissons. — In English: The lesson's expression is \"avoir des frissons\" (to have chills/shivers)."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "Which of these is a body part in the chest area?",
      o: ["Le menton", "La poitrine", "La joue", "Le front"],
      a: 1,
      e: "La poitrine (also le thorax) is the chest; menton is chin, joue is cheek, front is forehead. — In English: \"La poitrine\" (also \"le thorax\") is the chest; \"menton\" is chin, \"joue\" is cheek, \"front\" is forehead."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "\"Quand nous avons mal à la tête, nous prenons ___.\" Complete the lesson sentence.",
      o: ["du paracétamol", "des lunettes", "un dentiste", "de la fièvre"],
      a: 0,
      e: "From the lesson: when we have a headache, we take paracetamol. — In English: From the lesson: when we have a headache, we take paracetamol."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "What does \"J'ai mal à la taille\" mean?",
      o: ["I have a headache", "I have waist pain", "I have a sore hand", "I have heart pain"],
      a: 1,
      e: "La taille is the waist. — In English: \"La taille\" is the waist."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "Choose the correct translation of \"Their knees hurt.\"",
      o: ["Ils ont mal à la genoux", "Ils ont mal au genoux", "Ils ont mal aux genoux", "Ils sont mal aux genoux"],
      a: 2,
      e: "Genoux is plural, so à + les = aux genoux, with the verb ont for ils. — In English: \"Genoux\" (knees) is plural, so \"à\" + \"les\" = \"aux genoux\", with the verb \"ont\" for \"ils\"."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "Which word means \"the tongue\"?",
      o: ["La lèvre", "La langue", "La bouche", "La joue"],
      a: 1,
      e: "La langue is the tongue; la lèvre is the lip and la bouche is the mouth. — In English: \"La langue\" is the tongue; \"la lèvre\" is the lip and \"la bouche\" is the mouth."
    },
    {
      t: "Avoir mal à", s: "Leçon 5", d: "core",
      q: "\"Elle va chez le dentiste parce qu'elle a mal ___.\" Complete the sentence.",
      o: ["à la tête", "au dos", "aux dents", "au cou"],
      a: 2,
      e: "You visit the dentist for your teeth: mal aux dents. --- — In English: You visit the dentist for your teeth: \"mal aux dents\" (toothache)."
    },
    /* ----- NEW TOPIC: Formation des phrases simples (20 questions) ----- */
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "Which pronoun replaces \"Bernice, Bertha et Tena\" (two women and one man)?",
      o: ["Elles", "Ils", "Nous", "Vous"],
      a: 1,
      e: "Any group with a man in it takes ils, even if women are more. — In English: Any group with a man in it takes \"ils\" (they, masculine), even if there are more women."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "\"Abigail et Beatrice\" are replaced by which pronoun?",
      o: ["Ils", "Il", "Elles", "Nous"],
      a: 2,
      e: "A group of women only takes elles. — In English: A group of women only takes \"elles\" (they, feminine)."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "\"Bernice et moi\" is replaced by which pronoun?",
      o: ["Vous", "Nous", "Ils", "On"],
      a: 1,
      e: "When \"I\" am inside the group, the pronoun is nous (we). — In English: When \"I\" am inside the group, the pronoun is \"nous\" (we)."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "Which pronoun stands for \"un stylo\" (a pen)?",
      o: ["Elle", "Il", "Ils", "On"],
      a: 1,
      e: "Stylo is masculine, so the pronoun is il. — In English: \"Stylo\" (pen) is masculine, so the pronoun is \"il\" (it)."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "Complete: \"Je ___ Nancy.\" (My name is Nancy.)",
      o: ["s'appelle", "m'appelle", "t'appelles", "appelle"],
      a: 1,
      e: "With je, the verb s'appeler becomes je m'appelle. — In English: With \"je\", the verb \"s'appeler\" becomes \"je m'appelle\" (my name is)."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "How do you ask a friend \"What is your name?\"",
      o: ["Comment vous appelez-vous ?", "Comment tu t'appelles ?", "Tu m'appelles comment ?", "Comment il s'appelle ?"],
      a: 1,
      e: "For a friend you use tu: Comment tu t'appelles ? — In English: For a friend you use \"tu\": \"Comment tu t'appelles ?\" (What's your name?)."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "Complete: \"Nous ___ Sammy et Grace.\" (We are called Sammy and Grace.)",
      o: ["nous appelons", "vous appelez", "s'appellent", "m'appelons"],
      a: 0,
      e: "With nous, the form is nous nous appelons. — In English: With \"nous\", the form is \"nous nous appelons\" (our names are / we are called)."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "Complete: \"Je ___ étudiant.\"",
      o: ["ai", "suis", "es", "sommes"],
      a: 1,
      e: "Profession takes être: je suis étudiant. — In English: Profession takes \"être\": \"je suis étudiant\" (I am a student)."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "Complete: \"Ils ___ une maison en France.\"",
      o: ["sont", "ont", "êtes", "avons"],
      a: 1,
      e: "Owning something takes avoir: ils ont une maison. — In English: Owning something takes \"avoir\": \"ils ont une maison\" (they have a house)."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "How do you say \"I am 20 years old\"?",
      o: ["Je suis 20 ans", "J'ai 20 ans", "Je fais 20 ans", "J'ai 20 années vieilles"],
      a: 1,
      e: "Age always uses avoir in French: J'ai 20 ans. — In English: Age always uses \"avoir\" in French: \"J'ai 20 ans\" (I am 20 years old)."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "Complete: \"Elle ___ infirmière.\"",
      o: ["a", "est", "ont", "sommes"],
      a: 1,
      e: "Elle est infirmière (She is a nurse). Profession takes être. — In English: \"Elle est infirmière\" (She is a nurse). Profession takes \"être\"."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "Complete: \"Vous ___ une question.\"",
      o: ["êtes", "avez", "avons", "sont"],
      a: 1,
      e: "Vous avez une question (You have a question). — In English: \"Vous avez une question\" (You have a question)."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "What does \"Elles ont peur des serpents\" mean?",
      o: ["They are afraid of snakes", "They are hungry for snakes", "They have pet snakes", "They are sleepy snakes"],
      a: 0,
      e: "Avoir peur de means to be afraid of. — In English: \"Avoir peur de\" means to be afraid of."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "Complete: \"Il ___ au professeur.\" (He is speaking to the teacher.)",
      o: ["parles", "parlons", "parle", "parlez"],
      a: 2,
      e: "With il, parler becomes il parle. — In English: With \"il\", \"parler\" becomes \"il parle\" (he speaks)."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "Complete: \"Ils parlent ___ enfants.\"",
      o: ["à la", "au", "à les", "aux"],
      a: 3,
      e: "À + les = aux: ils parlent aux enfants. — In English: \"À\" + \"les\" = \"aux\": \"ils parlent aux enfants\" (they speak to the children)."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "Which sentence is correct?",
      o: ["Elle est paresseux", "Elle est paresseuse", "Elle est paresseuses", "Elle es paresseuse"],
      a: 1,
      e: "A woman takes the feminine adjective: paresseuse. — In English: A woman takes the feminine adjective: \"paresseuse\" (lazy)."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "Complete: \"Nous ___ français avec notre professeur.\"",
      o: ["parlez", "parlent", "parlons", "parle"],
      a: 2,
      e: "With nous, parler becomes nous parlons. — In English: With \"nous\", \"parler\" becomes \"nous parlons\" (we speak)."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "What does \"J'ai sommeil\" mean?",
      o: ["I am right", "I am sleepy", "I am thirsty", "I need sleep medicine"],
      a: 1,
      e: "Avoir sommeil means to feel sleepy: \"Je dors parce que j'ai sommeil.\" — In English: \"Avoir sommeil\" means to feel sleepy: \"Je dors parce que j'ai sommeil\" (I am sleeping because I feel sleepy)."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "Complete: \"Tu ___ tort.\" (You are wrong.)",
      o: ["es", "as", "suis", "avez"],
      a: 1,
      e: "Avoir tort means to be wrong, so with tu the form is tu as tort. — In English: \"Avoir tort\" means to be wrong, so with \"tu\" the form is \"tu as tort\" (you are wrong)."
    },
    {
      t: "Formation des phrases simples", s: "Leçon 6", d: "core",
      q: "Which is the correct way to say \"an old man\"?",
      o: ["Un vieux homme", "Un vieil homme", "Un vieille homme", "Un homme vieil"],
      a: 1,
      e: "Before a vowel sound, vieux becomes vieil: un vieil homme. --- — In English: Before a vowel sound, \"vieux\" (old) becomes \"vieil\": \"un vieil homme\" (an old man)."
    },
    /* ----- NEW TOPIC: Les déterminants et les noms (20 questions) ----- */
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "Which article completes the sentence? \"___ garçon va à l'école.\" (A boy goes to school.)",
      o: ["Le", "Un", "Du", "La"],
      a: 1,
      e: "The boy is not specified, so the indefinite article un is used for a masculine singular noun. — In English: The boy is not specified, so the indefinite article \"un\" is used for a masculine singular noun."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "Choose the correct article: \"___ fille est très intelligente.\"",
      o: ["Un", "Une", "Des", "Du"],
      a: 1,
      e: "Fille is feminine singular, so the indefinite article is une. — In English: \"Fille\" (girl) is feminine singular, so the indefinite article is \"une\"."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "What is the plural of \"un journal\" (a newspaper)?",
      o: ["Des journals", "Des journales", "Des journaux", "Des journaus"],
      a: 2,
      e: "Nouns ending in -al make their plural in -aux: des journaux. — In English: Nouns ending in \"-al\" make their plural in \"-aux\": \"des journaux\" (newspapers)."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "What is the plural of \"un festival\"?",
      o: ["Des festivaux", "Des festivals", "Des festivales", "Des festival"],
      a: 1,
      e: "Festival is an exception and takes a regular plural: des festivals. — In English: \"Festival\" is an exception and takes a regular plural: \"des festivals\"."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "Choose the correct article: \"J'écoute souvent ___ radio.\"",
      o: ["le", "la", "les", "un"],
      a: 1,
      e: "Radio is feminine and known, so the definite article la is used, as in the lesson. — In English: \"Radio\" is feminine and known, so the definite article \"la\" is used, as in the lesson."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "Choose the correct article: \"___ homme est mon oncle.\"",
      o: ["Le", "La", "L'", "Les"],
      a: 2,
      e: "Homme begins with a silent h, so le becomes l': l'homme. — In English: \"Homme\" (man) begins with a silent h, so \"le\" becomes \"l'\": \"l'homme\"."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "Choose the correct article: \"___ Ghana est un pays paisible.\"",
      o: ["La", "L'", "Les", "Le"],
      a: 3,
      e: "Country names take the definite article, and Ghana is masculine: le Ghana. — In English: Country names take the definite article, and Ghana is masculine: \"le Ghana\"."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "Choose the correct article: \"Elle étudie ___ médecine.\"",
      o: ["le", "la", "les", "du"],
      a: 1,
      e: "School subjects take the definite article, and médecine is feminine: la médecine. — In English: School subjects take the definite article, and \"médecine\" (medicine) is feminine: \"la médecine\"."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "Choose the correct article: \"J'aime ___ chocolat.\"",
      o: ["un", "du", "le", "des"],
      a: 2,
      e: "Verbs of liking like aimer take the definite article: J'aime le chocolat. — In English: Verbs of liking like \"aimer\" take the definite article: \"J'aime le chocolat\" (I like chocolate)."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "Choose the correct article: \"Je mange ___ pain.\"",
      o: ["le", "un", "du", "la"],
      a: 2,
      e: "Bread is uncountable here, so the partitive du is used: je mange du pain. — In English: Bread is uncountable here, so the partitive \"du\" is used: \"je mange du pain\" (I eat bread / some bread)."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "Choose the correct article: \"Je bois ___ eau.\"",
      o: ["du", "de la", "de l'", "des"],
      a: 2,
      e: "Eau starts with a vowel, so the partitive is de l': je bois de l'eau. — In English: \"Eau\" (water) starts with a vowel, so the partitive is \"de l'\": \"je bois de l'eau\" (I drink water)."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "Choose the correct article: \"Elle prépare ___ viande.\"",
      o: ["du", "de la", "le", "de l'"],
      a: 1,
      e: "Viande is feminine and uncountable, so the partitive is de la viande. — In English: \"Viande\" (meat) is feminine and uncountable, so the partitive is \"de la viande\"."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "Complete the negative sentence: \"Je ne mange pas ___ riz.\"",
      o: ["du", "de", "le", "des"],
      a: 1,
      e: "In negative sentences the partitive becomes de: je ne mange pas de riz. — In English: In negative sentences the partitive becomes \"de\": \"je ne mange pas de riz\" (I don't eat rice)."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "Complete the sentence: \"Tu ne bois pas ___ eau.\"",
      o: ["de l'", "du", "d'", "la"],
      a: 2,
      e: "In the negative, de becomes d' before a vowel: tu ne bois pas d'eau. — In English: In the negative, \"de\" becomes \"d'\" before a vowel: \"tu ne bois pas d'eau\" (you don't drink water)."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "Choose the correct article: \"Nous avons fait ___ belles excursions.\"",
      o: ["des", "de", "les", "du"],
      a: 1,
      e: "Before a plural adjective placed before the noun, des becomes de: de belles excursions. — In English: Before a plural adjective placed before the noun, \"des\" becomes \"de\": \"de belles excursions\" (beautiful trips)."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "Choose the correct phrase: \"Il boit deux tasses ___ café.\"",
      o: ["du", "de", "des", "le"],
      a: 1,
      e: "After a measure word like tasse, you use de: deux tasses de café. — In English: After a measure word like \"tasse\" (cup), you use \"de\": \"deux tasses de café\" (two cups of coffee)."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "Choose the correct article: \"___ enfants adorent les bonbons.\"",
      o: ["Le", "La", "Les", "Des"],
      a: 2,
      e: "Enfants is plural and the children are spoken of in general, so the definite article les is used. — In English: \"Enfants\" (children) is plural and the children are spoken of in general, so the definite article \"les\" is used."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "Choose the correct article: \"J'achète ___ biscuits.\"",
      o: ["du", "des", "de la", "le"],
      a: 1,
      e: "Biscuits are plural and countable, bought in some quantity: des biscuits, as in the lesson (Il achète des beignets, tu achètes des biscuits). — In English: Biscuits are plural and countable, bought in some quantity: \"des biscuits\", as in the lesson (\"Il achète des beignets, tu achètes des biscuits\" — He buys doughnuts, you buy biscuits)."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "What is the plural of \"un hôpital\"?",
      o: ["Des hôpitals", "Des hôpitales", "Des hôpitaux", "Des hôpitauxs"],
      a: 2,
      e: "Like journal and animal, hôpital makes its plural in -aux: des hôpitaux. — In English: Like \"journal\" and \"animal\", \"hôpital\" (hospital) makes its plural in \"-aux\": \"des hôpitaux\"."
    },
    {
      t: "Les déterminants et les noms", s: "Leçon 7", d: "core",
      q: "Choose the correct article: \"___ États-Unis sont un grand pays.\"",
      o: ["Le", "La", "L'", "Les"],
      a: 3,
      e: "États-Unis is a plural country name, so it takes les. --- — In English: \"États-Unis\" (United States) is a plural country name, so it takes \"les\"."
    },
    /* ----- NEW TOPIC: Grammar clinic: que, qui, quel (10 questions) ----- */
    {
      t: "Grammar clinic: que, qui, quel", s: "Leçon 7", d: "core",
      q: "\"L'homme ___ parle est mon professeur.\" Choose the correct word.",
      o: ["que", "qui", "quel", "qu'est-ce que"],
      a: 1,
      e: "The man is doing the speaking, so the subject word qui is used. — In English: The man is doing the speaking, so the subject word \"qui\" (who) is used."
    },
    {
      t: "Grammar clinic: que, qui, quel", s: "Leçon 7", d: "core",
      q: "\"Le livre ___ je lis est intéressant.\" Choose the correct word.",
      o: ["qui", "quel", "que", "aux"],
      a: 2,
      e: "A subject (je) follows and the book receives the action, so que is used. — In English: A subject (\"je\") follows and the book receives the action, so \"que\" is used."
    },
    {
      t: "Grammar clinic: que, qui, quel", s: "Leçon 7", d: "core",
      q: "\"___ tu fais ?\" (What are you doing?) Choose the correct opening.",
      o: ["Quel", "Qui", "Qu'est-ce que", "Quelles"],
      a: 2,
      e: "Asking \"what\" about an action uses the fixed block qu'est-ce que. — In English: Asking \"what\" about an action uses the fixed block \"qu'est-ce que\"."
    },
    {
      t: "Grammar clinic: que, qui, quel", s: "Leçon 7", d: "core",
      q: "\"___ âge as-tu ?\" Choose the correct word.",
      o: ["Quelle", "Quel", "Que", "Qui"],
      a: 1,
      e: "Âge is masculine singular, so quel is used: Quel âge as-tu ? — In English: \"Âge\" (age) is masculine singular, so \"quel\" is used: \"Quel âge as-tu ?\" (How old are you?)."
    },
    {
      t: "Grammar clinic: que, qui, quel", s: "Leçon 7", d: "core",
      q: "\"___ est votre nationalité ?\" Choose the correct word.",
      o: ["Quel", "Quels", "Quelle", "Que"],
      a: 2,
      e: "Nationalité is feminine singular, so quelle is used. — In English: \"Nationalité\" (nationality) is feminine singular, so \"quelle\" is used."
    },
    {
      t: "Grammar clinic: que, qui, quel", s: "Leçon 7", d: "core",
      q: "\"___ langues parlez-vous ?\" Choose the correct word.",
      o: ["Quelle", "Quelles", "Quel", "Qu'est-ce que"],
      a: 1,
      e: "Langues is feminine plural, so quelles is used. — In English: \"Langues\" (languages) is feminine plural, so \"quelles\" is used."
    },
    {
      t: "Grammar clinic: que, qui, quel", s: "Leçon 7", d: "core",
      q: "\"L'homme ___ il voit est son oncle.\" Choose the correct word.",
      o: ["qui", "qu'", "quel", "au"],
      a: 1,
      e: "Que shortens to qu' before the vowel sound of \"il\". — In English: \"Que\" shortens to \"qu'\" before the vowel sound of \"il\"."
    },
    {
      t: "Grammar clinic: que, qui, quel", s: "Leçon 7", d: "core",
      q: "\"J'ai mal ___ dos.\" Choose the correct word.",
      o: ["à la", "aux", "au", "à l'"],
      a: 2,
      e: "À + le dos = au dos. — In English: \"À\" + \"le dos\" (the back) = \"au dos\"."
    },
    {
      t: "Grammar clinic: que, qui, quel", s: "Leçon 7", d: "core",
      q: "\"Ils parlent ___ enfants.\" Choose the correct word.",
      o: ["au", "aux", "à la", "à l'"],
      a: 1,
      e: "À + les enfants = aux enfants. — In English: \"À\" + \"les enfants\" (the children) = \"aux enfants\"."
    },
    {
      t: "Grammar clinic: que, qui, quel", s: "Leçon 7", d: "core",
      q: "\"___ jour c'est aujourd'hui ?\" Choose the correct word.",
      o: ["Quelle", "Que", "Qui", "Quel"],
      a: 3,
      e: "Jour is masculine singular and a noun follows, so quel is used, exactly as in the days of the week lesson. --- — In English: \"Jour\" (day) is masculine singular and a noun follows, so \"quel\" is used, exactly as in the days of the week lesson."
    }

  );
})();
