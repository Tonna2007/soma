/* KSP 201 — Physical Chemistry (Mr. Otabil)
   Question bank grounded in Lectures 1-4: weak acids & bases, electrolytic
   conductance & EMF, bioinorganic chemistry, polarimetry. */
window.SUBJECTS = window.SUBJECTS || [];
window.SUBJECTS.push({
  id: "ksp201",
  code: "KSP 201",
  title: "Physical Chemistry",
  lecturer: "Mr. Otabil",
  blurb: "Weak acids and bases, buffers, electrolytic conductance, EMF, bioinorganic chemistry and polarimetry.",
  accent: "#b45309",
  accentSoft: "#fdf3e3",
  topics: [
    "Acids, bases & pH",
    "Buffers & Henderson–Hasselbalch",
    "Conductance & EMF",
    "Bioinorganic chemistry",
    "Polarimetry"
  ],
  questions: [
    /* ---------- ACIDS, BASES & pH ---------- */
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "core",
      q: "According to the Brønsted–Lowry theory, an acid is best defined as a substance that:",
      o: ["Accepts a pair of electrons", "Donates a proton (H⁺)", "Accepts a proton (H⁺)", "Donates a pair of electrons"],
      a: 1,
      e: "Brønsted–Lowry acids are proton donors; bases are proton acceptors. Electron-pair donation and acceptance define Lewis acids and bases, not Brønsted–Lowry ones."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "core",
      q: "Which definition describes a Lewis acid?",
      o: ["A proton donor", "A proton acceptor in water", "An electron-pair acceptor", "An electron-pair donor"],
      a: 2,
      e: "A Lewis acid accepts an electron pair. This broader definition is why Zn²⁺ behaves as a Lewis acid in biochemical systems."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "core",
      q: "A solution has a pH of 7.0 at 25 °C. This means the solution is:",
      o: ["Strongly acidic", "Weakly acidic", "Neutral", "Alkaline"],
      a: 2,
      e: "On the 0–14 pH scale, pH 7 is neutral (pure water). Values below 7 are acidic and values above 7 are alkaline."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "core",
      q: "Which relationship between Ka, pKa and acid strength is correct?",
      o: ["The larger the Ka, the weaker the acid", "The smaller the pKa, the stronger the acid", "pKa is directly proportional to acid strength", "Ka and pKa are unrelated"],
      a: 1,
      e: "pKa = −log Ka. A strong acid has a large Ka and therefore a small (or negative) pKa. The stronger the acid, the further the dissociation equilibrium lies to the right."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "applied",
      q: "Four acids have the pKa values shown. Which is the strongest acid?",
      o: ["pKa 16.0", "pKa 9.2", "pKa 4.76", "pKa 3.2"],
      a: 3,
      e: "Acid strength increases as pKa decreases. pKa 3.2 corresponds to the largest Ka and therefore the strongest acid of the four."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "applied",
      q: "A weak acid has Ka = 1.8 × 10⁻⁵. Its pKa is approximately:",
      o: ["4.74", "5.26", "9.26", "1.80"],
      a: 0,
      e: "pKa = −log(1.8 × 10⁻⁵) = 4 − log 1.8 = 4 − 0.26 = 4.74. This is the pKa of acetic acid used throughout the buffer lecture."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "applied",
      q: "When a strong acid is dissolved in water, its conjugate base is:",
      o: ["Also a strong base", "A weak base", "A strong acid", "Not formed at all"],
      a: 1,
      e: "An inverse relationship exists between acidity and basicity. A strong acid readily donates its proton, producing a weak conjugate base; a strong base produces a weak conjugate acid."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "core",
      q: "The conjugate base of dihydrogen phosphate, H₂PO₄⁻, is:",
      o: ["H₃PO₄", "HPO₄²⁻", "PO₄³⁻", "P₂O₅"],
      a: 1,
      e: "Removing one proton from H₂PO₄⁻ leaves HPO₄²⁻. Adding a proton would give the conjugate acid H₃PO₄."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "applied",
      q: "Which reaction produces a solution that is slightly acidic?",
      o: ["HCl + NaOH", "CH₃COOH + NaOH", "HCl + NH₃", "CH₃COOH + NH₃"],
      a: 2,
      e: "A strong acid with a weak base gives a slightly acidic solution because the weak base cannot completely neutralise the strong acid (NH₄Cl is acidic). Strong acid + strong base is neutral; weak acid + strong base is slightly basic; weak acid + weak base depends on relative strengths."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "applied",
      q: "Acetic acid is titrated with sodium hydroxide. The resulting solution at the equivalence point is:",
      o: ["Neutral, because acid and base neutralise each other", "Slightly acidic, due to unreacted acetic acid remaining", "Slightly basic, because the acetate ion is a weak base", "Strongly acidic, due to hydrolysis of Na⁺"],
      a: 2,
      e: "A weak acid with a strong base gives a slightly basic solution. The acetate ion formed hydrolyses to regenerate some OH⁻, so the equivalence point lies above pH 7."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "core",
      q: "Which statement about acid strength is TRUE?",
      o: ["Acid strength is the tendency of an acid to accept a proton", "Acidity is measured by an equilibrium constant", "Ka > 1 means the equilibrium lies far to the left", "The smaller the Ka, the stronger the acid"],
      a: 1,
      e: "Acidity is quantified by the acid dissociation constant Ka. Ka > 1 means the equilibrium lies far to the right; the larger the Ka, the stronger the acid."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "applied",
      q: "What is the pH of a 0.01 M solution of HCl?",
      o: ["1", "2", "7", "12"],
      a: 1,
      e: "HCl is a strong acid and dissociates completely, so [H⁺] = 0.01 M = 10⁻² M and pH = −log(10⁻²) = 2."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "applied",
      q: "What is the pH of a 0.001 M solution of NaOH?",
      o: ["3", "7", "11", "14"],
      a: 2,
      e: "NaOH is a strong base, so [OH⁻] = 10⁻³ M and pOH = 3. Since pH + pOH = 14, pH = 11."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "core",
      q: "Which of the following is a weak base?",
      o: ["NaOH", "KOH", "NH₃", "Ba(OH)₂"],
      a: 2,
      e: "Ammonia accepts protons only partially in water (Kb = 1.8 × 10⁻⁵), making it a weak base. NaOH, KOH and Ba(OH)₂ are strong bases that dissociate completely."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "core",
      q: "Which property is characteristic of bases?",
      o: ["Sour taste and turning blue litmus red", "Bitter taste and turning red litmus blue", "Complete dissociation in every solvent", "Production of H⁺ ions when dissolved in water"],
      a: 1,
      e: "The lecture lists bitter taste, slippery feel and turning red litmus blue as properties of bases. Sour taste and blue litmus turning red are acid properties."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "applied",
      q: "A 0.1 M solution of a weak acid has Ka = 1.0 × 10⁻⁵. Its pH is approximately:",
      o: ["1.0", "3.0", "5.0", "7.0"],
      a: 1,
      e: "For a weak acid, [H⁺] ≈ √(Ka × C) = √(10⁻⁵ × 0.1) = √10⁻⁶ = 10⁻³ M. pH = 3.0."
    },
    {
      t: "Acids, bases & pH", s: "Lecture 1", d: "core",
      q: "Which acid is found in vinegar?",
      o: ["Citric acid", "Lactic acid", "Acetic acid", "Sulphuric acid"],
      a: 2,
      e: "Vinegar contains acetic acid (CH₃COOH); citrus fruits contain citric acid. Hydrochloric, nitric and sulphuric acids are the inorganic examples given in the lecture."
    },

    /* ---------- BUFFERS ---------- */
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "core",
      q: "A buffer solution is best defined as an aqueous system that:",
      o: ["Resists small pH changes on adding acid or base", "Has a pH of exactly 7 under all conditions", "Completely prevents any change in pH at all", "Contains equal concentrations of a strong acid and base"],
      a: 0,
      e: "Buffers resist pH change on addition of small amounts of acid or base. They do not prevent pH change absolutely, and they are made from a weak acid and its conjugate base (or a weak base and its conjugate acid)."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "core",
      q: "An acetic acid–acetate buffer consists of:",
      o: ["A strong acid plus its sodium salt", "A weak acid and its conjugate base", "A weak base with a strong acid", "Two strong electrolytes in water"],
      a: 1,
      e: "The buffer system is a weak acid (the proton donor, CH₃COOH) plus its conjugate base (the proton acceptor, CH₃COO⁻)."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "core",
      q: "The Henderson–Hasselbalch equation is:",
      o: ["pH = pKa + log([HA]/[A⁻])", "pH = pKa − log([A⁻]/[HA])", "pH = pKa + log([A⁻]/[HA])", "pH = pKa × log([A⁻]/[HA])"],
      a: 2,
      e: "pH = pKa + log([A⁻]/[HA]). It relates pH, pKa and the molar ratio of proton acceptor to donor, and it describes the shape of any weak-acid titration curve."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "applied",
      q: "A buffer has pKa 4.76 and [A⁻]/[HA] = 1. Its pH is:",
      o: ["4.76", "5.76", "3.76", "7.00"],
      a: 0,
      e: "log(1) = 0, so pH = pKa + 0 = 4.76. This is the midpoint of the acetic acid titration curve, where [CH₃COOH] = [CH₃COO⁻]."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "applied",
      q: "A lactic acid/lactate buffer has pKa 3.86. If its pH is 4.86, the ratio [A⁻]/[HA] is:",
      o: ["0.1", "1", "10", "100"],
      a: 2,
      e: "4.86 = 3.86 + log([A⁻]/[HA]), so log(ratio) = 1 and the ratio = 10."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "applied",
      q: "A phosphate buffer has pKa 7.2. To prepare a solution of pH 6.2, the required [A⁻]/[HA] ratio is:",
      o: ["0.1", "1.0", "2.0", "10"],
      a: 0,
      e: "6.2 = 7.2 + log(ratio), so log(ratio) = −1 and the ratio = 0.1. The buffer is one pH unit below its pKa, so the acid form predominates tenfold."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "applied",
      q: "A buffer has pKa 6.37 and [A⁻]/[HA] = 0.1. Its pH is:",
      o: ["4.37", "5.37", "6.37", "7.37"],
      a: 1,
      e: "pH = pKa + log([A⁻]/[HA]) = 6.37 + log(0.1) = 6.37 − 1 = 5.37. The same arithmetic rearranges to pKa = pH − log(0.1) when pKa is the unknown."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "applied",
      q: "A histidine buffer has pKa 6.0 and [A⁻]/[HA] = 4. Its pH is:",
      o: ["6.0", "6.6", "5.4", "10.0"],
      a: 1,
      e: "pH = 6.0 + log 4 = 6.0 + 0.6 = 6.6."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "applied",
      q: "A solution has pH 5.2 when [HA] = [A⁻]. The pKa of the acid is:",
      o: ["4.2", "5.2", "6.2", "Cannot be determined without Ka"],
      a: 1,
      e: "When [HA] = [A⁻], log([A⁻]/[HA]) = 0, so pH = pKa. Therefore pKa = 5.2."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "applied",
      q: "In a buffer system, [HA] = 0.01 M and [A⁻] = 0.1 M, with pKa 4.76. The pH is:",
      o: ["3.76", "4.76", "5.76", "6.76"],
      a: 2,
      e: "pH = 4.76 + log(0.1/0.01) = 4.76 + log 10 = 4.76 + 1 = 5.76."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "applied",
      q: "A buffer has pH 7.4 and the acid has pKa 7.2. The [A⁻]/[HA] ratio is approximately:",
      o: ["0.63", "1.00", "1.58", "2.51"],
      a: 2,
      e: "7.4 = 7.2 + log(ratio), so log(ratio) = 0.2 and ratio = 10^0.2 ≈ 1.58."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "applied",
      q: "A mixture contains 0.042 M NaH₂PO₄ and 0.058 M Na₂HPO₄. Given pKa 7.2, its pH is approximately:",
      o: ["6.86", "7.06", "7.34", "7.86"],
      a: 2,
      e: "Here HA = H₂PO₄⁻ (0.042 M) and A⁻ = HPO₄²⁻ (0.058 M). pH = 7.2 + log(0.058/0.042) = 7.2 + log 1.38 = 7.2 + 0.14 = 7.34."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "applied",
      q: "The bicarbonate buffer of blood has pKa 6.1 and pH 7.4. The ratio [HCO₃⁻]/[H₂CO₃] is approximately:",
      o: ["1.3", "10", "20", "40"],
      a: 2,
      e: "7.4 = 6.1 + log(ratio), so log(ratio) = 1.3 and ratio = 10^1.3 ≈ 20. This 20:1 ratio is what makes the bicarbonate system an effective extracellular buffer."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "applied",
      q: "A buffer's pH is 2 units BELOW its pKa. The ratio [A⁻]/[HA] is:",
      o: ["0.01", "0.1", "1", "100"],
      a: 0,
      e: "−2 = log(ratio), so ratio = 10⁻² = 0.01. The protonated acid form is 100 times more abundant than the conjugate base."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "core",
      q: "At the midpoint of the titration curve of a weak acid:",
      o: ["pH = 7 always", "pH = pKa and [HA] = [A⁻]", "All the acid has been neutralised", "Buffering capacity is at its minimum"],
      a: 1,
      e: "At the midpoint, half of the acid has been converted to its conjugate base, so [HA] = [A⁻] and pH = pKa. Buffering capacity is at its maximum at this point."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "applied",
      q: "Which pair would NOT function as a buffer system?",
      o: ["CH₃COOH / CH₃COO⁻", "H₂PO₄⁻ / HPO₄²⁻", "NH₄⁺ / NH₃", "HCl / NaCl"],
      a: 3,
      e: "A buffer needs a weak acid and its conjugate base (or a weak base and its conjugate acid). HCl is a strong acid, so HCl/NaCl has no reserve of weak acid to absorb added base and is not a buffer."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "applied",
      q: "A buffer is most effective (maximum buffering capacity) when:",
      o: ["pH is far above the pKa", "pH is far below the pKa", "pH equals the pKa", "The buffer is completely diluted"],
      a: 2,
      e: "At pH = pKa the acid and conjugate base are present in equal amounts, giving the greatest capacity to neutralise added acid or base. The lecture states the buffer has maximum buffering capacity at the midpoint."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "applied",
      q: "Equal volumes of 0.1 M acetic acid and 0.1 M sodium acetate are mixed. The pH of the mixture is:",
      o: ["Below 4.76, with the acid in excess", "Equal to the pKa of acetic acid (4.76)", "Above 7, because acetate is a weak base", "Always 7.0, because acid and salt cancel out"],
      a: 1,
      e: "Equal concentrations of the weak acid and its conjugate base give a ratio of 1, so pH = pKa = 4.76."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "core",
      q: "Which statement about the biological importance of buffers is TRUE?",
      o: ["Buffers allow body pH to change widely to fight infection", "Buffers are the first line of defence against pH changes", "Only the blood is buffered; cells have no buffering capacity", "Buffer systems operate only in the laboratory, not in vivo"],
      a: 1,
      e: "Weak acids and bases buffer cells and tissues against pH changes, and the organism's first line of defence against changes in internal pH is its buffer systems. Intracellular proteins contribute many weak acid/base side chains."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "applied",
      q: "A buffer is made with pKa 8.0 and a ratio [A⁻]/[HA] of 0.1. Its pH is:",
      o: ["7.0", "7.9", "8.1", "9.0"],
      a: 0,
      e: "pH = 8.0 + log(0.1) = 8.0 − 1.0 = 7.0."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "applied",
      q: "At a pH below its pKa, a weak acid exists mainly in which form?",
      o: ["The deprotonated base form (A⁻)", "The protonated acid form (HA)", "Equal amounts of HA and A⁻", "A precipitated salt"],
      a: 1,
      e: "When pH < pKa, the equilibrium lies towards the protonated acid form (HA). As pH rises above pKa, the deprotonated form (A⁻) predominates."
    },
    {
      t: "Buffers & Henderson–Hasselbalch", s: "Lecture 1", d: "core",
      q: "The Henderson–Hasselbalch equation allows calculation of all of the following EXCEPT:",
      o: ["pKa, given pH and the donor/acceptor ratio", "pH, given pKa and the donor/acceptor ratio", "The molar ratio of donor and acceptor, given pH and pKa", "The absolute concentration of water in the solution"],
      a: 3,
      e: "The three uses listed in the lecture are calculating pKa, calculating pH, and calculating the donor/acceptor ratio. The water concentration is essentially constant and is not determined from the equation."
    },

    /* ---------- CONDUCTANCE & EMF ---------- */
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "core",
      q: "Electromotive force (emf) is defined as:",
      o: ["The current flowing through an external circuit", "The maximum potential difference between two electrodes", "The resistance of the electrolyte between them", "The power consumed by a galvanic cell under an external load"],
      a: 1,
      e: "EMF is the maximum potential difference between the two electrodes of a cell under open-circuit conditions, measured in volts. It is the driving force for electron flow in redox reactions."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "core",
      q: "A galvanic (voltaic) cell differs from an electrolytic cell in that a galvanic cell:",
      o: ["Requires an external power source to operate", "Is driven by a spontaneous redox reaction", "Drives a non-spontaneous reaction uphill", "Contains no electrodes or electrolyte"],
      a: 1,
      e: "Galvanic cells are driven by spontaneous chemical reactions that produce a current. Electrolytic cells require an external source of electrical energy to drive a non-spontaneous reaction."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "core",
      q: "In an electrochemical cell, the anode is the electrode where:",
      o: ["Reduction occurs", "Oxidation occurs", "Electrons are consumed", "No reaction occurs"],
      a: 1,
      e: "Oxidation always occurs at the anode and reduction at the cathode. The lecture classifies electrodes as the anode (oxidation half) and cathode (reduction half)."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "core",
      q: "The standard hydrogen electrode (SHE) is assigned a standard electrode potential of:",
      o: ["+1.00 V", "+0.34 V", "0.00 V", "−0.76 V"],
      a: 2,
      e: "By convention, the SHE has E° = 0 V. All other standard electrode potentials are measured against it."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "core",
      q: "A positive standard electrode potential (E°) indicates that the electrode has:",
      o: ["A stronger tendency to lose electrons and be oxidised", "A stronger tendency to gain electrons (be reduced)", "No tendency to react with other species", "A lower concentration of ions in solution"],
      a: 1,
      e: "A positive E° means a stronger tendency to gain electrons (reduction). For example, Cu²⁺/Cu has E° = +0.34 V, so Cu²⁺ readily accepts electrons to form Cu metal."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "calc",
      q: "Calculate the electrode potential of Cu²⁺ + 2e⁻ → Cu when [Cu²⁺] = 0.01 M and E° = +0.34 V.",
      o: ["+0.28 V", "+0.34 V", "+0.40 V", "+0.46 V"],
      a: 0,
      e: "Use E = E° − (0.0592/n) log(1/[Cu²⁺]). n = 2, log(1/0.01) = 2, so E = 0.34 − (0.0592/2)(2) = 0.34 − 0.0592 = +0.28 V."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "calc",
      q: "Calculate the electrode potential of Zn²⁺ + 2e⁻ → Zn when [Zn²⁺] = 0.001 M and E° = −0.76 V.",
      o: ["−0.67 V", "−0.76 V", "−0.85 V", "−0.94 V"],
      a: 2,
      e: "E = −0.76 − (0.0592/2) log(1/0.001) = −0.76 − (0.0296 × 3) = −0.76 − 0.0888 = −0.85 V."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "calc",
      q: "The half-reaction Ag⁺ + e⁻ → Ag has E° = +0.80 V. What is E when [Ag⁺] = 0.05 M?",
      o: ["+0.72 V", "+0.77 V", "+0.80 V", "+0.88 V"],
      a: 0,
      e: "n = 1, so E = 0.80 − 0.0592 log(1/0.05) = 0.80 − 0.0592(1.30) = 0.80 − 0.077 = +0.72 V."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "calc",
      q: "The Daniell cell Zn | Zn²⁺ (0.1 M) || Cu²⁺ (1.0 M) | Cu has E° = 1.10 V. Its EMF at 25 °C is:",
      o: ["1.07 V", "1.10 V", "1.13 V", "1.16 V"],
      a: 2,
      e: "E = 1.10 − (0.0592/2) log([Zn²⁺]/[Cu²⁺]) = 1.10 − 0.0296 log(0.1) = 1.10 + 0.0296 = 1.13 V."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "calc",
      q: "For M²⁺ + 2e⁻ → M with E° = −0.25 V, calculate E when [M²⁺] = 0.2 M.",
      o: ["−0.23 V", "−0.25 V", "−0.27 V", "−0.31 V"],
      a: 2,
      e: "E = −0.25 − (0.0592/2) log(1/0.2) = −0.25 − 0.0296(0.699) = −0.25 − 0.021 = −0.27 V."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "applied",
      q: "According to the Nernst equation, increasing the concentration of Cu²⁺ around a copper electrode will:",
      o: ["Decrease the electrode potential", "Increase the electrode potential", "Have no effect on the potential", "Reverse the electrode reaction"],
      a: 1,
      e: "E = E° − (0.0592/n) log(1/[Cu²⁺]). Raising [Cu²⁺] lowers log(1/[Cu²⁺]) and therefore raises E, making reduction more favourable."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "core",
      q: "Electrical resistance of a conductor is:",
      o: ["Directly proportional to length and inversely to area", "Inversely proportional to length and directly to area", "Independent of both its length and its area", "Measured in siemens rather than in ohms (Ω)"],
      a: 0,
      e: "R ∝ l and R ∝ 1/A, combined as R = ρl/A. Resistance is measured in ohms (Ω); conductance (1/R) is measured in siemens."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "core",
      q: "Which order correctly ranks resistivity from lowest to highest, as given in the lecture?",
      o: ["Nichrome < aluminium < copper", "Copper < aluminium < nichrome", "Aluminium < copper < nichrome", "Copper < nichrome < aluminium"],
      a: 1,
      e: "Copper has the lowest resistivity, then aluminium, then nichrome. Resistivity depends on the material, not on the dimensions of the conductor."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "core",
      q: "The unit of conductance is the:",
      o: ["Ohm (Ω)", "Siemens (S)", "Volt (V)", "Ampere (A)"],
      a: 1,
      e: "Conductance is the reciprocal of resistance (C = 1/R) and is measured in siemens (S), formerly called the mho."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "applied",
      q: "Which expression correctly relates current, voltage and conductance?",
      o: ["I = C/V", "I = V/C", "I = CV", "I = C²V"],
      a: 2,
      e: "From Ohm's law I = V/R and conductance C = 1/R, therefore I = CV. Current rises with either greater conductance or greater voltage."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "core",
      q: "The cell constant of a conductivity cell is defined as:",
      o: ["A/l", "l/A", "l × A", "R × A"],
      a: 1,
      e: "Cell constant K = l/A, where l is the distance between the electrodes and A is their cross-sectional area. It has units of cm⁻¹."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "core",
      q: "Specific conductance (κ) is related to resistance (R) and cell constant (K) by:",
      o: ["κ = K × R", "κ = K / R", "κ = R / K", "κ = 1/(K × R)"],
      a: 1,
      e: "κ = K/R (equivalently κ = 1/ρ). Since conductance = 1/R, specific conductance is the conductance of a 1 cm cube of solution."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "calc",
      q: "A conductivity cell has electrodes 1.5 cm apart with cross-sectional area 4.5 cm². The resistance of a 0.5 N solution is 15 Ω. The specific conductance is:",
      o: ["2.22 × 10⁻² S cm⁻¹", "4.50 × 10⁻² S cm⁻¹", "6.67 × 10⁻² S cm⁻¹", "3.33 × 10⁻¹ S cm⁻¹"],
      a: 0,
      e: "K = l/A = 1.5/4.5 = 0.333 cm⁻¹. κ = K/R = 0.333/15 = 0.0222 S cm⁻¹ = 2.22 × 10⁻² S cm⁻¹."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "core",
      q: "Equivalent conductance is the conductance of all the ions produced by:",
      o: ["One mole of electrolyte in a fixed volume", "One gram-equivalent of electrolyte", "One gram of the pure electrolyte", "One litre of pure solvent at 25 °C"],
      a: 1,
      e: "Equivalent conductance (Λeq) is the conductance of all ions produced by one gram-equivalent of an electrolyte in a given volume between electrodes 1 cm apart. Molar conductance refers to one mole."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "core",
      q: "The unit of molar conductance is:",
      o: ["S cm⁻¹", "S cm² eq⁻¹", "Ω⁻¹ cm² mol⁻¹", "Ω cm"],
      a: 2,
      e: "Molar conductance Λm has units of Ω⁻¹ cm² mol⁻¹ (equivalently S cm² mol⁻¹). Equivalent conductance has units of S cm² eq⁻¹."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "calc",
      q: "The specific conductance of 0.025 M CaCl₂ at 25 °C is 12.04 × 10⁻² S m⁻¹. Its molar conductance is:",
      o: ["4.82 S cm² mol⁻¹", "48.2 S cm² mol⁻¹", "482 S cm² mol⁻¹", "0.482 S cm² mol⁻¹"],
      a: 1,
      e: "Convert κ to S cm⁻¹: 12.04 × 10⁻² S m⁻¹ = 1.204 × 10⁻³ S cm⁻¹. Then Λm = 1000κ/C = (1000 × 1.204 × 10⁻³)/0.025 = 48.16 ≈ 48.2 S cm² mol⁻¹."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "applied",
      q: "Which statement about strong and weak electrolytes is correct?",
      o: ["Strong electrolytes have low molar conductance because they ionise partially", "Weak electrolytes have high molar conductance because they ionise completely in water", "Strong electrolytes have high molar conductance because they ionise almost completely", "Molar conductance is the same for all electrolytes at a given concentration"],
      a: 2,
      e: "Strong electrolytes (NaCl, HCl) ionise almost completely and have high Λm. Weak electrolytes (CH₃COOH) ionise partially and have low Λm."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "applied",
      q: "When a strong electrolyte solution is diluted, its molar conductance:",
      o: ["Decreases, because fewer ions are present", "Increases, because ions become more mobile", "Remains exactly constant at all dilutions", "Becomes zero as the electrolyte is removed"],
      a: 1,
      e: "Dilution reduces viscosity (raising ion mobility) and causes more dissociation of the electrolyte, increasing the number of active ions. Molar conductance therefore increases on dilution."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "applied",
      q: "Which factor would DECREASE the conductance of an electrolyte solution?",
      o: ["Raising the temperature", "Increasing the viscosity of the solvent", "Using a strong electrolyte instead of a weak one", "Increasing the concentration of ions"],
      a: 1,
      e: "Higher viscosity hinders ion movement and lowers conductance. The lecture lists nature of electrolyte, concentration, temperature and viscosity of solvent as factors affecting conductance."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "applied",
      q: "Why is deionised water preferred over ordinary water in conductivity measurements?",
      o: ["Ordinary water conducts far too little to measure", "Impurity ions would add to the measured conductance", "Deionised water has a higher boiling point and lower density", "Ordinary water slowly attacks the platinum electrodes"],
      a: 1,
      e: "Ordinary water may contain impurity ions that conduct, so the measured conductance would not reflect the electrolyte being studied. Deionised water removes this interference."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "applied",
      q: "The electrodes of a conductivity apparatus are platinised in order to:",
      o: ["Increase the internal resistance of the cell", "Prevent accumulation of ions at the electrodes", "Make the solution more concentrated near the plates", "Change the cell constant of the apparatus"],
      a: 1,
      e: "Platinum coating (platinisation) prevents accumulation of ions at the electrodes, keeping the measured conductance stable and accurate."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "applied",
      q: "The cell constant of a conductivity cell is determined by:",
      o: ["Measuring the mass and surface area of the electrodes", "Calibrating with a solution of known conductivity", "Drying the cell overnight at 100 °C in an oven", "Assuming it is always exactly 1.0 cm⁻¹ for any cell"],
      a: 1,
      e: "The cell is calibrated using a solution whose conductivity is accurately known (commonly KCl). The measured conductance then gives the cell constant."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "applied",
      q: "A rechargeable battery acts as which type of cell while it is being recharged?",
      o: ["A galvanic cell", "An electrolytic cell", "A standard hydrogen electrode", "A concentration cell"],
      a: 1,
      e: "On discharge it acts as a galvanic cell; while being recharged it acts as an electrolytic cell because an external source drives the non-spontaneous reaction."
    },
    {
      t: "Conductance & EMF", s: "Lecture 2", d: "applied",
      q: "Molar conductance is preferred over electrolytic conductivity when comparing different solutions because:",
      o: ["It is easier and quicker to measure experimentally", "It accounts for the moles of ions per unit volume", "It is completely independent of temperature", "It does not require electrodes or a conductivity cell"],
      a: 1,
      e: "Electrolytic conductivity alone is unsuitable for comparing solutions because each contains different numbers of ions at different concentrations. Molar conductance normalises to one mole of electrolyte."
    },

    /* ---------- BIOINORGANIC ---------- */
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Bioinorganic chemistry is best described as the study of:",
      o: ["Organic molecules and their reactions in living organisms", "The role of metals and non-metals in biological processes", "The synthesis of inorganic drugs and catalysts only", "The chemistry of soil, rocks and inorganic minerals"],
      a: 1,
      e: "Bioinorganic chemistry examines the role of metals and non-metals in biological processes. Only about 30–40 elements are utilised biologically."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Approximately how many elements are utilised in biological processes?",
      o: ["10–15", "30–40", "60–70", "92"],
      a: 1,
      e: "The lecture states that only 30 to 40 elements are utilised in biological processes."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Approximately 99% of the human body is composed of how many elements?",
      o: ["4", "11", "19", "30"],
      a: 1,
      e: "99% of the body comprises 11 elements: H, C, N, O, P, S, Cl (as phosphate, sulphate and chloride) plus the bulk metal ions Na, Mg, K and Ca."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Which group represents the bulk metal ion nutrients?",
      o: ["Fe, Cu, Zn, Mn", "Na, Mg, K, Ca", "Mo, Co, Cr, V", "Al, Si, Ti, Zr"],
      a: 1,
      e: "Na, Mg, K and Ca are bulk metal ion nutrients. Fe, Cu, Zn, Mn, Co and Mo are trace elements; Al, Si, Ti and Zr are abundant but non-essential."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Of the 30 elements used biologically, how many are trace elements and how many of these are transition elements?",
      o: ["19 trace, 12 transition", "12 trace, 19 transition", "11 trace, 4 transition", "19 trace, 7 transition"],
      a: 0,
      e: "The lecture states that 19 of the 30 elements are trace elements, and 12 of those are transition elements, such as Fe, Cu, Zn, Mn, Co and Mo."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Which of the following is a non-essential element?",
      o: ["Iron", "Zinc", "Aluminium", "Copper"],
      a: 2,
      e: "Aluminium (with strontium, barium and tin) is listed as non-essential: it plays no positive biological role and its absence does not affect the organism."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Which is NOT one of the criteria for an element to be considered essential?",
      o: ["A deficiency abnormality appears when it is withdrawn from the diet", "The deficiency can be relieved by adding the element back", "The element is present in every foodstuff in high concentration", "A specific biochemical function is associated with the element"],
      a: 2,
      e: "The criteria are: presence in tissues at comparable concentrations, a deficiency abnormality on withdrawal, relief of that abnormality on re-addition, accompanying specific biochemical changes, and a specific biochemical function. High concentration in every food is not a criterion."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "The total iron in a 70 kg adult is about 4.3 g. What percentage is present in haemoglobin?",
      o: ["About 3%", "About 30%", "About 70%", "About 95%"],
      a: 2,
      e: "About 70% of body iron is in haemoglobin and about 3% in myoglobin. Most of the remainder is stored as ferritin."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "The major iron storage protein in mammals is:",
      o: ["Haemoglobin", "Myoglobin", "Ferritin", "Transferrin"],
      a: 2,
      e: "Ferritin is the major iron storage protein. It is found mainly in the spleen, liver and bone marrow, and also in plant chloroplasts and fungi."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Cobalt is an essential trace element because it is a constituent of:",
      o: ["Haemoglobin", "Vitamin B₁₂", "Carbonic anhydrase", "Thyroxine"],
      a: 1,
      e: "Cobalt is a constituent of vitamin B₁₂ (cobalamin), which is required for the formation of haemoglobin in vivo. Cobalt also activates a number of enzymes."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "applied",
      q: "Which statement about lead is correct?",
      o: ["It is an essential trace element for haem synthesis", "It has no known biological function and is toxic", "It is essential for normal vitamin B₁₂ function", "It is non-toxic to the central nervous system"],
      a: 1,
      e: "Lead has no known biological function, is a cumulative poison to mammals, inhibits haemoglobin synthesis and is very toxic to the CNS. Anaemia is one symptom of lead poisoning."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Zinc is described as a Lewis acid in biochemical systems. This means zinc:",
      o: ["Donates a proton", "Accepts an electron pair", "Donates an electron pair", "Acts as a strong base"],
      a: 1,
      e: "A Lewis acid accepts an electron pair. Zn²⁺ is a soft acceptor compared with Mg²⁺, Ca²⁺ or Mn²⁺ and therefore acts as a stronger Lewis acid towards many biomolecules."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Which zinc-containing enzyme is vital for respiration because it catalyses the carbonic acid–CO₂ equilibrium?",
      o: ["Carbonic anhydrase", "Catalase", "Cytochrome oxidase", "Nitrogenase"],
      a: 0,
      e: "Carbonic anhydrase contains zinc and catalyses CO₂ + H₂O → H₂CO₃, a reaction that is otherwise very slow. It is vital for respiration."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Zinc-finger proteins are important because they:",
      o: ["Store iron in the liver", "Recognise and bind DNA", "Transport oxygen in blood", "Catalyse the breakdown of hydrogen peroxide"],
      a: 1,
      e: "Zinc-finger proteins recognise and bind DNA. Their finger-like projections fit into the grooves of the helix; the structure collapses in the absence of Zn²⁺."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Metal ions in biomolecules may play:",
      o: ["Only catalytic roles at the active site", "Only structural roles in maintaining shape", "Structural roles, catalytic roles, or both", "Neither structural nor catalytic roles at all"],
      a: 2,
      e: "Metal ions can have structural roles, catalytic roles, or both. Catalytic metals sit at the active site of a metalloenzyme; structural metals (e.g. in zinc fingers) stabilise architecture."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "A metalloenzyme that has lost its metal ion is:",
      o: ["Fully active", "More active than the holoenzyme", "Inactive", "Converted into a different enzyme"],
      a: 2,
      e: "The lecture states bluntly that metalloenzymes without metal ions are simply inactive. The metal is required at the active site for catalysis."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "applied",
      q: "The reactivity of a metalloprotein is determined primarily by:",
      o: ["The molecular weight and shape of the protein", "The metal's electronic structure and oxidation state", "The colour and density of the metal ion in solution", "The temperature of the laboratory at the time of assay"],
      a: 1,
      e: "Reactivity is defined by the metal's electronic structure and oxidation state, which are in turn determined by its coordination environment (ligand donor atoms) and molecular geometry."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Which set of factors explains why certain elements were selected for use in biological systems?",
      o: ["Abundance, basic fitness, efficiency and solubility", "Colour, density, radioactivity and market cost", "Atomic mass, melting point, taste and smell of salts", "Only crustal abundance, ignoring all other factors"],
      a: 0,
      e: "The four factors given are abundance (earth's crust or oceans), basic fitness (intrinsic chemical suitability), efficiency, and solubility under physiological conditions."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "applied",
      q: "Why are 3d metals rather than 4d metals selected for the catalytic centres of metalloenzymes?",
      o: ["3d metals are heavier and more stable", "Lighter elements are more abundant", "4d metals are more toxic", "3d metals form no complexes"],
      a: 1,
      e: "Lighter elements are more abundant, so they are utilised more. This is why 3d metals (Sc to Cu) rather than 4d metals dominate metalloenzyme catalytic centres."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "applied",
      q: "Aluminium and silicon are abundant, yet they are not essential elements. The main reason is that:",
      o: ["They are radioactive and decay too quickly", "They form insoluble oxides at biological pH", "They are too light to take part in reactions", "They cannot be absorbed by plants or animals"],
      a: 1,
      e: "Al, Si, Ti and Zr form insoluble oxides at biological pH and do not form stable complexes with biologically significant complexing agents. Insolubility under physiological conditions rules out their selection."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "applied",
      q: "Molybdenum is remarkable in bioinorganic chemistry because it is:",
      o: ["The most abundant transition metal in the crust", "The only essential metal outside the 3d series", "A non-essential trace element with no known role", "Unable to change its oxidation state in solution"],
      a: 1,
      e: "Mo is about 50,000 times less abundant than Fe, yet it is the only metal in the second or third transition series known to be essential to life."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "applied",
      q: "Molybdenum's biological versatility is attributed to its ability to:",
      o: ["Form stable compounds in several oxidation states", "Act only as the fully oxidised Mo⁶⁺ ion", "Form insoluble oxides at neutral pH", "Replace iron as the oxygen carrier in haemoglobin"],
      a: 0,
      e: "Mo shows oxidation states from +2 to +6 and coordination numbers from 4 to 8, allowing it to participate in a wide variety of redox chemistry."
    },
    {
      t: "Bioinorganic chemistry", s: "Lecture 3", d: "core",
      q: "Which of the following is an ultratrace element?",
      o: ["Calcium", "Sodium", "Molybdenum", "Chlorine"],
      a: 2,
      e: "All essential elements other than iron, copper, zinc, fluorine and boron involve less than 10 mg in the adult human and are considered ultratrace. Mo is a trace/ultratrace transition element; Ca, Na and Cl are bulk elements."
    },

    /* ---------- POLARIMETRY ---------- */
    {
      t: "Polarimetry", s: "Lecture 4", d: "core",
      q: "Polarimetry is a technique used to measure:",
      o: ["The pH of chiral solutions", "The optical activity of chiral compounds", "The conductivity of electrolyte solutions", "The molecular weight of proteins"],
      a: 1,
      e: "Polarimetry measures the optical activity of inorganic and organic chiral compounds by measuring the change in the direction of vibration of polarised light."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "core",
      q: "Optical activity is defined as the ability of a substance to:",
      o: ["Rotate the plane of polarised light", "Absorb ultraviolet light at 260 nm", "Conduct electricity in solution", "Dissolve in both water and oil"],
      a: 0,
      e: "Optical activity is the ability of certain substances to rotate the plane of polarised light when it passes through them."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "core",
      q: "A chiral compound is one that:",
      o: ["Is freely superimposable on its mirror image", "Cannot be superimposed on its mirror image", "Contains no asymmetric carbon atoms at all", "Rotates light in one direction only, never both"],
      a: 1,
      e: "Chiral molecules cannot be superimposed on their mirror image. Molecules analysed by polarimetry must be optically active and contain an asymmetric carbon atom."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "core",
      q: "Polarised light is best described as light whose waves:",
      o: ["Vibrate in all planes", "Vibrate in a single plane", "Have been converted to sound", "Contain no electric field"],
      a: 1,
      e: "Polarised light vibrates in a single plane. A polarimeter measures the rotation of that plane by an optically active sample."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "core",
      q: "A substance designated dextrorotatory ('d' or '+') rotates the plane of polarised light:",
      o: ["Counterclockwise", "Clockwise", "By 180° only", "Not at all"],
      a: 1,
      e: "Dextro (d, +) means clockwise rotation; levo (l, −) means counterclockwise rotation. Lactic acid is the lecturer's example of an optically active compound."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "core",
      q: "Which of the following is NOT among the factors that affect the magnitude of optical rotation listed in the lecture?",
      o: ["Nature of the substance", "Length of the liquid column", "Concentration of the solution", "Colour of the container"],
      a: 3,
      e: "The six factors are: nature of substance, path length, concentration, nature of solvent, temperature, and wavelength of light. The colour of the container has no effect."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "core",
      q: "Biot's law states that, for a given wavelength and temperature, the observed rotation α is:",
      o: ["Directly proportional to path length and concentration", "Inversely proportional to path length and concentration", "Independent of concentration", "Proportional only to temperature"],
      a: 0,
      e: "α ∝ l and α ∝ c, so α ∝ l × c. Introducing the proportionality constant gives α = [α]lc, where [α] is the specific rotation."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "core",
      q: "The specific rotation [α] is calculated using:",
      o: ["[α] = α × l × c", "[α] = α / (l × c)", "[α] = (l × c) / α", "[α] = α + l + c"],
      a: 1,
      e: "[α] = α/(l × c), where α is the observed rotation in degrees, l is the path length in decimetres and c is the concentration in g/mL."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "core",
      q: "In the specific rotation equation, the path length l is expressed in:",
      o: ["Centimetres", "Metres", "Decimetres", "Millimetres"],
      a: 2,
      e: "Path length is expressed in decimetres (dm) and concentration in g/mL, giving specific rotation units of °·dm⁻¹·(g/mL)⁻¹."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "core",
      q: "The standard light source for polarimetry is the sodium D-line at:",
      o: ["260 nm", "340 nm", "589 nm", "750 nm"],
      a: 2,
      e: "The sodium D-line at 589 nm is used because it is very bright and stable, lies in the visible range (easy to detect), and gives consistent results."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "core",
      q: "Which component of a polarimeter is the Nicol prism that intercepts the polarised ray after it emerges from the sample?",
      o: ["Polariser", "Analyser", "Graduated circle", "Sample tube"],
      a: 1,
      e: "The analyser is a Nicol prism aligned to intercept the linearly polarised ray emerging from the sample. The polariser is a quartz prism; the graduated circle measures the rotation angle."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "calc",
      q: "A solution gives an observed rotation of 10.5° in a 20 cm polarimeter tube. The concentration is 10 g per 100 mL. The specific rotation is:",
      o: ["5.25°", "52.5°", "525°", "0.525°"],
      a: 1,
      e: "l = 20 cm = 2 dm; c = 10 g/100 mL = 0.1 g/mL. [α] = α/(lc) = 10.5/(2 × 0.1) = 52.5°."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "calc",
      q: "The specific rotation of a compound is +52.5°. A solution in a 1.0 dm tube has concentration 5 g per 100 mL. The observed rotation is:",
      o: ["0.525°", "2.625°", "26.25°", "52.5°"],
      a: 1,
      e: "c = 5 g/100 mL = 0.05 g/mL. α = [α] × l × c = 52.5 × 1.0 × 0.05 = 2.625°."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "calc",
      q: "A sample shows an observed rotation of −8.2° in a 10 cm tube. If its specific rotation is −20°, the concentration is:",
      o: ["4.10 g/100 mL", "0.041 g/100 mL", "41.0 g/100 mL", "0.41 g/100 mL"],
      a: 2,
      e: "l = 10 cm = 1 dm. c = α/([α]l) = −8.2/(−20 × 1) = 0.41 g/mL = 41.0 g/100 mL."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "calc",
      q: "If the concentration of an optically active solution is doubled while path length is kept constant, the observed rotation will:",
      o: ["Halve", "Double", "Remain unchanged", "Become zero"],
      a: 1,
      e: "By Biot's law α ∝ l × c. At constant path length, doubling the concentration doubles the observed rotation."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "calc",
      q: "If the path length is halved and the concentration is doubled, the observed rotation will:",
      o: ["Double", "Halve", "Remain unchanged", "Become negative"],
      a: 2,
      e: "α ∝ l × c. Halving l and doubling c gives (0.5l)(2c) = lc, so the rotation is unchanged."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "applied",
      q: "An equimolar mixture of the two enantiomers of a chiral drug (a racemic mixture) will:",
      o: ["Rotate light strongly clockwise", "Rotate light strongly counterclockwise", "Produce no net optical rotation", "Decompose spontaneously"],
      a: 2,
      e: "Enantiomers rotate plane-polarised light equally but in opposite directions. An equimolar racemic mixture therefore has no net rotation and is optically inactive."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "applied",
      q: "Which of the following compounds would be suitable for polarimetric analysis?",
      o: ["Glycine (no asymmetric carbon)", "Ethanol", "Lactic acid", "NaCl"],
      a: 2,
      e: "Polarimetry requires an optically active molecule containing an asymmetric carbon. Lactic acid is the lecture's example of an optically active substance; glycine, ethanol and NaCl are achiral."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "applied",
      q: "Saccharimetry, an important application of polarimetry, is used to:",
      o: ["Measure the concentration of sugars", "Measure the pH of blood plasma", "Determine the activity of enzymes", "Measure the conductivity of sugar syrup"],
      a: 0,
      e: "Saccharimetry uses polarimetry to measure sugar concentration, particularly high concentrations. Visual saccharimeters are called polaroscopes."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "applied",
      q: "The qualitative application of polarimetry is that optical activity is the only parameter available for distinguishing between:",
      o: ["Acids and bases", "D and L enantiomers", "Gram-positive and Gram-negative bacteria", "Strong and weak electrolytes"],
      a: 1,
      e: "Optical activity distinguishes D and L isomeric forms (enantiomers), which have identical physical properties apart from the direction of rotation."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "core",
      q: "The specific rotation of a compound is written as [α]λᵗ to indicate that it depends on:",
      o: ["Pressure and volume", "Temperature and wavelength", "Concentration and colour", "Solvent and container size"],
      a: 1,
      e: "Optical rotation depends on temperature and wavelength, so specific rotation is reported at a stated temperature (t) and wavelength (λ), commonly the sodium D-line."
    },
    {
      t: "Polarimetry", s: "Lecture 4", d: "calc",
      q: "A compound has [α] = +50° and an observed rotation of +10° in a 1 dm tube. Its concentration is:",
      o: ["0.2 g/mL (20 g/100 mL)", "0.5 g/mL (50 g/100 mL)", "2.0 g/mL (200 g/100 mL)", "0.02 g/mL (2 g/100 mL)"],
      a: 0,
      e: "c = α/([α] × l) = 10/(50 × 1) = 0.2 g/mL, which equals 20 g/100 mL."
    }
  ]
});
