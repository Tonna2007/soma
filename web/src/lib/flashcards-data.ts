// GENERATED — do not edit by hand. Run /tmp/soma-extract/extract.mjs.
// Source: the verified Arena course banks (~/workspace/kaaf-arena/*.html,
// the same banks behind data/arena-courses.js in Tonna2007/soma).
// TEMPORARY Phase 1 fallback — remove in Phase 2 when the Go API + Postgres
// database land (build instructions §1.2). Until then the player reads
// questions from this file; the answers travel with the client bundle, so
// server-side scoring (§9 #6) is NOT in force yet — see web/README.md.
// Plain course names only. No codes, no lecturer names, no source names.

export interface BankFlashcard {
  id: string;
  course: string;
  q: string;
  a: string;
}

export const FLASHCARDS: BankFlashcard[] = [
  {
    "id": "health-education-and-promotion-fc-1",
    "course": "health-education-and-promotion",
    "q": "WHO 1948 definition of health?",
    "a": "A state of complete physical, mental and social wellbeing — not merely absence of disease or infirmity. Later: socially and economically productive life."
  },
  {
    "id": "health-education-and-promotion-fc-2",
    "course": "health-education-and-promotion",
    "q": "Name the 4 concepts of health (NEW LESSON 1).",
    "a": "Biomedical (germ theory / body as machine), Ecological (equilibrium with environment), Psychosocial (social-psychological-cultural-economic-political), Holistic (synthesis of all three)."
  },
  {
    "id": "health-education-and-promotion-fc-3",
    "course": "health-education-and-promotion",
    "q": "Limitation of the biomedical concept?",
    "a": "Minimised environmental, social, psychological and cultural determinants."
  },
  {
    "id": "health-education-and-promotion-fc-4",
    "course": "health-education-and-promotion",
    "q": "Criticism of the ecological concept?",
    "a": "Focuses on external environment; internal factors (genetics, etc.) also cause disease."
  },
  {
    "id": "health-education-and-promotion-fc-5",
    "course": "health-education-and-promotion",
    "q": "6 dimensions of health (Group 2)?",
    "a": "Physical, mental, social, emotional, spiritual, environmental."
  },
  {
    "id": "health-education-and-promotion-fc-6",
    "course": "health-education-and-promotion",
    "q": "6 groups of health determinants (Group 2)?",
    "a": "Biological; lifestyle; social (SDOH); environmental; healthcare access; cultural & policy."
  },
  {
    "id": "health-education-and-promotion-fc-7",
    "course": "health-education-and-promotion",
    "q": "WHO definition of Health Promotion + year/city?",
    "a": "Enabling people to increase control over, and improve, their health. Ottawa, 1986."
  },
  {
    "id": "health-education-and-promotion-fc-8",
    "course": "health-education-and-promotion",
    "q": "5 Ottawa action areas?",
    "a": "Build healthy public policy; Create supportive environments; Strengthen community action; Develop personal skills; Reorient health services."
  },
  {
    "id": "health-education-and-promotion-fc-9",
    "course": "health-education-and-promotion",
    "q": "Health Promotion formula used in class?",
    "a": "Health education + healthy public policy + environmental support."
  },
  {
    "id": "health-education-and-promotion-fc-10",
    "course": "health-education-and-promotion",
    "q": "3 components of health promotion?",
    "a": "Health education, health protection, disease prevention."
  },
  {
    "id": "health-education-and-promotion-fc-11",
    "course": "health-education-and-promotion",
    "q": "4 levels of prevention (lecturer)?",
    "a": "Primordial → Primary → Secondary → Tertiary."
  },
  {
    "id": "health-education-and-promotion-fc-12",
    "course": "health-education-and-promotion",
    "q": "Primordial vs primary prevention?",
    "a": "Primordial: stop risk factors appearing (childhood habits). Primary: stop disease occurring (vaccines, modify existing risks)."
  },
  {
    "id": "health-education-and-promotion-fc-13",
    "course": "health-education-and-promotion",
    "q": "Secondary prevention tools?",
    "a": "Screening (mammogram, Pap, BSE, X-ray, BP), prompt treatment, referral. Lecture also lists low-dose aspirin after MI."
  },
  {
    "id": "health-education-and-promotion-fc-14",
    "course": "health-education-and-promotion",
    "q": "Tertiary prevention tools?",
    "a": "Disability limitation + rehabilitation."
  },
  {
    "id": "health-education-and-promotion-fc-15",
    "course": "health-education-and-promotion",
    "q": "Life expectancy 1900 vs 1950s?",
    "a": "Men 46.3 → 65; women 48.3 → 71. Shift from infections to chronic NCDs."
  },
  {
    "id": "health-education-and-promotion-fc-16",
    "course": "health-education-and-promotion",
    "q": "Chronic / NCD definition?",
    "a": "Not infectious; typically lasts > 3 months; lifestyle / medicines / surgery."
  },
  {
    "id": "health-education-and-promotion-fc-17",
    "course": "health-education-and-promotion",
    "q": "HBM developers + year?",
    "a": "Rosenstock, Hochbaum, Kegels — 1950s, U.S. Public Health Service."
  },
  {
    "id": "health-education-and-promotion-fc-18",
    "course": "health-education-and-promotion",
    "q": "6 HBM constructs?",
    "a": "Perceived susceptibility, severity, benefits, barriers (strongest predictor), cues to action, self-efficacy (added later)."
  },
  {
    "id": "health-education-and-promotion-fc-19",
    "course": "health-education-and-promotion",
    "q": "TPB — who, year, 3 pillars?",
    "a": "Ajzen 1991. Intention predicted by attitude, subjective norms, perceived behavioural control."
  },
  {
    "id": "health-education-and-promotion-fc-20",
    "course": "health-education-and-promotion",
    "q": "TTM stages + timeframes?",
    "a": "Precontemplation (no plan in 6 mo) → Contemplation (ambivalent, ≤6 mo) → Preparation (≤30 days) → Action (<6 mo doing it) → Maintenance (≥6 mo)."
  },
  {
    "id": "health-education-and-promotion-fc-21",
    "course": "health-education-and-promotion",
    "q": "What counselling fits each TTM stage?",
    "a": "PC: awareness, no confrontation. C: decisional balance. Prep/Action: tools, technique. Maint: relapse prevention + praise."
  },
  {
    "id": "health-education-and-promotion-fc-22",
    "course": "health-education-and-promotion",
    "q": "SCT core ideas (Bandura)?",
    "a": "Triadic reciprocal determinism (person ↔ behaviour ↔ environment). Self-efficacy = #1 adherence predictor. Outcome expectations, observational learning, reinforcement."
  },
  {
    "id": "health-education-and-promotion-fc-23",
    "course": "health-education-and-promotion",
    "q": "How do pharmacists build self-efficacy?",
    "a": "Mastery (teach-back), vicarious (peer stories), verbal persuasion (specific praise), environmental cues (labels, alarms)."
  },
  {
    "id": "health-education-and-promotion-fc-24",
    "course": "health-education-and-promotion",
    "q": "~% of chronic-disease patients non-adherent?",
    "a": "About 50%."
  },
  {
    "id": "health-education-and-promotion-fc-25",
    "course": "health-education-and-promotion",
    "q": "Types of need in assessment?",
    "a": "Normative (experts/standards), felt/expressed (community), comparative (vs similar groups). Plus asset mapping."
  },
  {
    "id": "health-education-and-promotion-fc-26",
    "course": "health-education-and-promotion",
    "q": "PRECEDE-PROCEED looks at?",
    "a": "Predisposing, enabling and reinforcing factors."
  },
  {
    "id": "health-education-and-promotion-fc-27",
    "course": "health-education-and-promotion",
    "q": "SMART?",
    "a": "Specific, Measurable, Achievable, Relevant, Time-bound."
  },
  {
    "id": "health-education-and-promotion-fc-28",
    "course": "health-education-and-promotion",
    "q": "Process vs impact vs outcome objectives?",
    "a": "Process = what you delivered. Impact = immediate knowledge/attitude/intention. Outcome = long-term health status."
  },
  {
    "id": "health-education-and-promotion-fc-29",
    "course": "health-education-and-promotion",
    "q": "4 evaluation types?",
    "a": "Formative (development), process (implementation), impact (immediate change), outcome (long-term health)."
  },
  {
    "id": "health-education-and-promotion-fc-30",
    "course": "health-education-and-promotion",
    "q": "What is PDC?",
    "a": "Proportion of Days Covered — refill-based adherence metric."
  },
  {
    "id": "health-education-and-promotion-fc-31",
    "course": "health-education-and-promotion",
    "q": "5 intervention levels (Group 4)?",
    "a": "Individual, interpersonal, community, organisational/workplace, national policy (e.g. NHIS, tobacco)."
  },
  {
    "id": "health-education-and-promotion-fc-32",
    "course": "health-education-and-promotion",
    "q": "Principles of healthy public policy?",
    "a": "Equity, participation, intersectoral action, sustainability, accountability."
  },
  {
    "id": "health-education-and-promotion-fc-33",
    "course": "health-education-and-promotion",
    "q": "Ghana healthy-public-policy examples?",
    "a": "NHIS, tobacco control, school feeding, expanded immunisation, WASH, maternal-child health."
  },
  {
    "id": "health-education-and-promotion-fc-34",
    "course": "health-education-and-promotion",
    "q": "Malaria: agent, vector, peak biting?",
    "a": "Plasmodium (P. falciparum in Ghana); female Anopheles; dusk to dawn."
  },
  {
    "id": "health-education-and-promotion-fc-35",
    "course": "health-education-and-promotion",
    "q": "Highest-risk malaria groups?",
    "a": "Children <5, pregnant women, immunocompromised."
  },
  {
    "id": "health-education-and-promotion-fc-36",
    "course": "health-education-and-promotion",
    "q": "Best personal malaria protection?",
    "a": "Sleep under a properly hung LLIN every night."
  },
  {
    "id": "health-education-and-promotion-fc-37",
    "course": "health-education-and-promotion",
    "q": "Malaria treatment / vector tools?",
    "a": "RDT then ACTs. LLINs, IRS, larvicide. IPTp, SMC, CHWs."
  },
  {
    "id": "health-education-and-promotion-fc-38",
    "course": "health-education-and-promotion",
    "q": "IPC impact split (words / tone / body)?",
    "a": "7% / 38% / 55%."
  },
  {
    "id": "health-education-and-promotion-fc-39",
    "course": "health-education-and-promotion",
    "q": "4 principles of interpersonal communication?",
    "a": "Inescapable, irreversible, complicated, contextual."
  },
  {
    "id": "health-education-and-promotion-fc-40",
    "course": "health-education-and-promotion",
    "q": "Johari Window quadrants?",
    "a": "Open (both know), Blind (others know), Hidden (only you know), Unknown (neither knows)."
  },
  {
    "id": "health-education-and-promotion-fc-41",
    "course": "health-education-and-promotion",
    "q": "GATHER counselling steps?",
    "a": "Greet, Ask, Tell, Help, Explain, Return."
  },
  {
    "id": "health-education-and-promotion-fc-42",
    "course": "health-education-and-promotion",
    "q": "REDI counselling steps?",
    "a": "Rapport-building, Exploration, Decision-making, Implementing the decision."
  },
  {
    "id": "health-education-and-promotion-fc-43",
    "course": "health-education-and-promotion",
    "q": "Elements of communication?",
    "a": "Communicators, message, feedback, channel, noise, context."
  },
  {
    "id": "health-education-and-promotion-fc-44",
    "course": "health-education-and-promotion",
    "q": "Pharmacist Ottawa examples — policy / skills / reorient?",
    "a": "Policy: advocate smoke ban / alcohol tax. Skills: inhaler, labels, home BP. Reorient: vaccines, screening, cessation clinics."
  },
  {
    "id": "health-education-and-promotion-fc-45",
    "course": "health-education-and-promotion",
    "q": "Health-promotion challenges for pharmacists?",
    "a": "Time/workload, knowledge gaps, poor coordination, staff shortages. Community pharmacists are the solution because they are close to patients."
  },
  {
    "id": "health-education-and-promotion-fc-46",
    "course": "health-education-and-promotion",
    "q": "Age-group variables (0–12 / 13–35 / 36–59 / 60+)?",
    "a": "Kids: parents, school, vaccines. Youth: peers, risk-taking, RH, social media. Midlife: work stress, NCD risk, caregiving. Elderly: isolation, fixed income, mobility, chronic illness."
  },
  {
    "id": "organic-chemistry-fc-47",
    "course": "organic-chemistry",
    "q": "What is the IUPAC suffix for alkanes, alkenes, and alkynes?",
    "a": "-ane (alkane), -ene (alkene), -yne (alkyne)"
  },
  {
    "id": "organic-chemistry-fc-48",
    "course": "organic-chemistry",
    "q": "What is the IUPAC name for a 6-carbon straight-chain alkane?",
    "a": "Hexane"
  },
  {
    "id": "organic-chemistry-fc-49",
    "course": "organic-chemistry",
    "q": "Name this group: (CH₃)₂CH–",
    "a": "Isopropyl (i-Pr)"
  },
  {
    "id": "organic-chemistry-fc-50",
    "course": "organic-chemistry",
    "q": "Name this group: (CH₃)₃C–",
    "a": "tert-butyl (t-Bu)"
  },
  {
    "id": "organic-chemistry-fc-51",
    "course": "organic-chemistry",
    "q": "What does the locant in '2-hexene' indicate?",
    "a": "The C=C double bond is between carbons 2 and 3"
  },
  {
    "id": "organic-chemistry-fc-52",
    "course": "organic-chemistry",
    "q": "What is cis-2-butene vs trans-2-butene — which is MORE stable?",
    "a": "trans-2-butene is more stable (less steric strain; substituents point away from each other)"
  },
  {
    "id": "organic-chemistry-fc-53",
    "course": "organic-chemistry",
    "q": "What does Z mean in E/Z nomenclature?",
    "a": "Z = zusammen = 'same' — two HIGH-priority groups on the SAME side"
  },
  {
    "id": "organic-chemistry-fc-54",
    "course": "organic-chemistry",
    "q": "What does E mean in E/Z nomenclature?",
    "a": "E = entgegen = 'opposite' — two HIGH-priority groups on OPPOSITE sides"
  },
  {
    "id": "organic-chemistry-fc-55",
    "course": "organic-chemistry",
    "q": "What are the 3 stages of free-radical halogenation?",
    "a": "Initiation → Propagation → Termination"
  },
  {
    "id": "organic-chemistry-fc-56",
    "course": "organic-chemistry",
    "q": "What is the product of alkane combustion?",
    "a": "CO₂ + H₂O + heat (energy)"
  },
  {
    "id": "organic-chemistry-fc-57",
    "course": "organic-chemistry",
    "q": "What is pyrolysis and what does it produce?",
    "a": "Thermal cracking (400–600°C): alkane → H₂ + smaller alkane + alkene"
  },
  {
    "id": "organic-chemistry-fc-58",
    "course": "organic-chemistry",
    "q": "Two identical substituents need what prefix?",
    "a": "di- (e.g. 2,2-dimethyl)"
  },
  {
    "id": "organic-chemistry-fc-59",
    "course": "organic-chemistry",
    "q": "Does di-/tri- count when alphabetising substituents?",
    "a": "NO. di-/tri-/tetra- are ignored. But 'iso' DOES count."
  },
  {
    "id": "organic-chemistry-fc-60",
    "course": "organic-chemistry",
    "q": "What is the common name for 2-methyl-1,3-butadiene?",
    "a": "Isoprene (building block of natural rubber)"
  },
  {
    "id": "organic-chemistry-fc-61",
    "course": "organic-chemistry",
    "q": "What is the common name for ethene?",
    "a": "Ethylene"
  },
  {
    "id": "organic-chemistry-fc-62",
    "course": "organic-chemistry",
    "q": "What is the 'vinyl' group in IUPAC?",
    "a": "Ethenyl (CH₂=CH–)"
  },
  {
    "id": "organic-chemistry-fc-63",
    "course": "organic-chemistry",
    "q": "When a ring and a chain compete for 'parent', what wins?",
    "a": "Whichever has MORE carbons becomes the parent"
  },
  {
    "id": "organic-chemistry-fc-64",
    "course": "organic-chemistry",
    "q": "What is the formal charge formula?",
    "a": "Formal charge = valence e⁻ − lone pair e⁻ − ½(bonding e⁻)"
  },
  {
    "id": "organic-chemistry-fc-65",
    "course": "organic-chemistry",
    "q": "In alkene naming, what takes priority for numbering — double bond or substituents?",
    "a": "The C=C double bond ALWAYS wins the numbering decision first"
  },
  {
    "id": "organic-chemistry-fc-66",
    "course": "organic-chemistry",
    "q": "How many bonds does carbon always form?",
    "a": "4 bonds (tetravalent)"
  },
  {
    "id": "organic-chemistry-fc-67",
    "course": "organic-chemistry",
    "q": "What is 3-methylpentane's parent chain?",
    "a": "Pentane (5 carbons); methyl substituent at C3"
  },
  {
    "id": "organic-chemistry-fc-68",
    "course": "organic-chemistry",
    "q": "Name: CH₂=CHCH₂– in IUPAC",
    "a": "Prop-2-en-1-yl (common name: allyl)"
  },
  {
    "id": "organic-chemistry-fc-69",
    "course": "organic-chemistry",
    "q": "What halogen substituent names are used?",
    "a": "fluoro-, chloro-, bromo-, iodo-"
  },
  {
    "id": "organic-chemistry-fc-70",
    "course": "organic-chemistry",
    "q": "In skeletal structures, are O–H bonds hidden like C–H?",
    "a": "NO. Only C–H bonds are hidden. Heteroatom hydrogens (–OH, –NH) must be drawn explicitly."
  },
  {
    "id": "organic-chemistry-fc-71",
    "course": "organic-chemistry",
    "q": "What is the stability order for alkenes?",
    "a": "tetrasubstituted > trisubstituted > disubstituted (trans) > disubstituted (cis) > monosubstituted > unsubstituted"
  },
  {
    "id": "organic-chemistry-fc-72",
    "course": "organic-chemistry",
    "q": "What is the difference between an alcohol and a phenol?",
    "a": "Alcohol: OH on a saturated (alkyl) carbon. Phenol: OH attached to a benzene ring carbon."
  },
  {
    "id": "organic-chemistry-fc-73",
    "course": "organic-chemistry",
    "q": "How are primary, secondary, and tertiary alcohols classified?",
    "a": "By number of alkyl groups on the carbinol carbon (C bearing OH): 1°, 2°, 3° = 1, 2, or 3 alkyl groups."
  },
  {
    "id": "organic-chemistry-fc-74",
    "course": "organic-chemistry",
    "q": "IUPAC suffix for alcohols? How is the chain numbered?",
    "a": "Suffix -ol (drop -e of alkane). Number so OH gets the lowest possible locant."
  },
  {
    "id": "organic-chemistry-fc-75",
    "course": "organic-chemistry",
    "q": "If a molecule has both OH and C=C, which gets the lower number?",
    "a": "The –OH group takes preference over the double/triple bond for the lower number."
  },
  {
    "id": "organic-chemistry-fc-76",
    "course": "organic-chemistry",
    "q": "Why do lower alcohols have high boiling points and dissolve in water?",
    "a": "Hydrogen bonding: δ+ H of OH attracts lone pairs on O of another molecule or of water."
  },
  {
    "id": "organic-chemistry-fc-77",
    "course": "organic-chemistry",
    "q": "Why are phenols more acidic than alcohols?",
    "a": "Phenoxide ion is resonance-stabilized — negative charge delocalized into the benzene ring. Alkoxides cannot do this."
  },
  {
    "id": "organic-chemistry-fc-78",
    "course": "organic-chemistry",
    "q": "What does the Lucas test distinguish, and what are the reagents?",
    "a": "Distinguishes 1°/2°/3° alcohols. Reagents: conc. HCl + ZnCl₂ at room temperature."
  },
  {
    "id": "organic-chemistry-fc-79",
    "course": "organic-chemistry",
    "q": "Lucas test times: 1° vs 2° vs 3°?",
    "a": "3° almost immediate cloudiness; 2° ~5 minutes; 1° no reaction under Lucas conditions."
  },
  {
    "id": "organic-chemistry-fc-80",
    "course": "organic-chemistry",
    "q": "Hydration of alkenes vs hydroboration–oxidation — regiochemistry?",
    "a": "Acid hydration = Markovnikov. Hydroboration–oxidation = anti-Markovnikov addition of H₂O."
  },
  {
    "id": "organic-chemistry-fc-81",
    "course": "organic-chemistry",
    "q": "Oxidation products: primary vs secondary alcohols?",
    "a": "1° → aldehyde (PCC) or carboxylic acid (strong oxidant). 2° → ketone. 3° generally do not oxidize easily."
  },
  {
    "id": "organic-chemistry-fc-82",
    "course": "organic-chemistry",
    "q": "Acid-catalyzed dehydration: which alcohols react most readily?",
    "a": "Tertiary > secondary > primary (tracks carbocation stability). 1° often impractical."
  },
  {
    "id": "organic-chemistry-fc-83",
    "course": "organic-chemistry",
    "q": "pKa of 2,4,6-trinitrophenol (picric acid) is about?",
    "a": "≈ 0.6 — a very strong acid for a phenol (NO₂ groups stabilize phenoxide)."
  },
  {
    "id": "medical-psychology-fc-84",
    "course": "medical-psychology",
    "q": "Who proposed the Biopsychosocial Model & in what year?",
    "a": "George Engel, 1977"
  },
  {
    "id": "medical-psychology-fc-85",
    "course": "medical-psychology",
    "q": "Freud’s 5 stages in order?",
    "a": "Oral → Anal → Phallic → Latency → Genital"
  },
  {
    "id": "medical-psychology-fc-86",
    "course": "medical-psychology",
    "q": "Who proposed the Sick Role (1951)?",
    "a": "Talcott Parsons (functionalism)"
  },
  {
    "id": "medical-psychology-fc-87",
    "course": "medical-psychology",
    "q": "Foster & Anderson’s 3 disease causation theories?",
    "a": "Personalistic, Naturalistic, Emotionalistic"
  },
  {
    "id": "medical-psychology-fc-88",
    "course": "medical-psychology",
    "q": "Twumasi’s 3 disease management systems?",
    "a": "Traditional, Orthodox/Western, Chinese"
  },
  {
    "id": "medical-psychology-fc-89",
    "course": "medical-psychology",
    "q": "Iconic vs Echoic vs Haptic memory?",
    "a": "Iconic=sight, Echoic=sound, Haptic=touch"
  },
  {
    "id": "medical-psychology-fc-90",
    "course": "medical-psychology",
    "q": "STM duration? How to increase capacity?",
    "a": "~20–30 seconds; chunking"
  },
  {
    "id": "medical-psychology-fc-91",
    "course": "medical-psychology",
    "q": "Declarative vs Procedural LTM?",
    "a": "Declarative=facts (explicit); Procedural=skills (implicit)"
  },
  {
    "id": "medical-psychology-fc-92",
    "course": "medical-psychology",
    "q": "Recall vs Recognition?",
    "a": "Recall produces info; Recognition accepts/rejects shown info"
  },
  {
    "id": "medical-psychology-fc-93",
    "course": "medical-psychology",
    "q": "What is fixation (Freud)?",
    "a": "Getting stuck at a stage from overindulgence or frustration"
  },
  {
    "id": "medical-psychology-fc-94",
    "course": "medical-psychology",
    "q": "Oedipus complex — which stage & ages?",
    "a": "Phallic stage, ages 3–6"
  },
  {
    "id": "medical-psychology-fc-95",
    "course": "medical-psychology",
    "q": "Vygotsky’s key idea?",
    "a": "ZPD — tasks doable with guidance from a more knowledgeable other"
  },
  {
    "id": "medical-psychology-fc-96",
    "course": "medical-psychology",
    "q": "Piaget’s 4 stages?",
    "a": "Sensorimotor, Preoperational, Concrete Operational, Formal Operational"
  },
  {
    "id": "medical-psychology-fc-97",
    "course": "medical-psychology",
    "q": "Peter Conrad is known for?",
    "a": "Medicalization (deviance → medical problems)"
  },
  {
    "id": "medical-psychology-fc-98",
    "course": "medical-psychology",
    "q": "Foucault’s medical gaze?",
    "a": "Objectifying the body as disease site; social control"
  },
  {
    "id": "medical-psychology-fc-99",
    "course": "medical-psychology",
    "q": "McIntire (1991) medical sociology facets?",
    "a": "Doctors as social class + rules of medical community–society interaction"
  },
  {
    "id": "medical-psychology-fc-100",
    "course": "medical-psychology",
    "q": "Disease vs Illness vs Sickness?",
    "a": "Disease=pathology; Illness=subjective experience; Sickness=social role"
  },
  {
    "id": "medical-psychology-fc-101",
    "course": "medical-psychology",
    "q": "4 components of Parsons’ Sick Role?",
    "a": "2 rights (exempt duties; not blamed) + 2 duties (want recovery; seek help)"
  },
  {
    "id": "medical-psychology-fc-102",
    "course": "medical-psychology",
    "q": "Appiah-Kubi (1979) linked witchcraft to?",
    "a": "Infertility / misfortune (personalistic)"
  },
  {
    "id": "medical-psychology-fc-103",
    "course": "medical-psychology",
    "q": "Mueller: religion affects health via which 3 mechanisms?",
    "a": "Psychosocial, behavioral, physiological"
  },
  {
    "id": "medical-psychology-fc-104",
    "course": "medical-psychology",
    "q": "3 fundamental characteristics of memory?",
    "a": "Input, Storage, Output"
  },
  {
    "id": "medical-psychology-fc-105",
    "course": "medical-psychology",
    "q": "4 process steps of memory?",
    "a": "Encoding, Storage, Retrieval/Recall, Recognition"
  },
  {
    "id": "medical-psychology-fc-106",
    "course": "medical-psychology",
    "q": "Who said humans are inherently biopsychosocial organisms?",
    "a": "Melchert (2007)"
  },
  {
    "id": "medical-psychology-fc-107",
    "course": "medical-psychology",
    "q": "Guttmacher (1979) critique of biomedical model?",
    "a": "Rejects psychological & emotional variables in illness"
  },
  {
    "id": "medical-psychology-fc-108",
    "course": "medical-psychology",
    "q": "Erikson vs Freud lifespan?",
    "a": "Erikson = whole lifespan (8 stages); Freud focused early life more"
  },
  {
    "id": "medical-psychology-fc-109",
    "course": "medical-psychology",
    "q": "Latency stage key feature?",
    "a": "Sexual interest suppressed; social & academic skills develop"
  },
  {
    "id": "medical-psychology-fc-110",
    "course": "medical-psychology",
    "q": "Genital stage goal?",
    "a": "Balance across life areas; mature relationships outside family"
  },
  {
    "id": "medical-psychology-fc-111",
    "course": "medical-psychology",
    "q": "Sensory memory duration?",
    "a": "Less than one second"
  },
  {
    "id": "medical-psychology-fc-112",
    "course": "medical-psychology",
    "q": "Memory span increases between which ages?",
    "a": "16–26 years"
  },
  {
    "id": "medical-psychology-fc-113",
    "course": "medical-psychology",
    "q": "Opoku (1978) on traditional healing?",
    "a": "Herbs, roots, ritual cleansing, sacrifices; knowledge from nature observation"
  },
  {
    "id": "medical-psychology-fc-114",
    "course": "medical-psychology",
    "q": "Irving Zola’s idea?",
    "a": "Medicine as institution of social control"
  },
  {
    "id": "medical-psychology-fc-115",
    "course": "medical-psychology",
    "q": "WHO definition of health?",
    "a": "Complete physical, mental & social well-being — not merely absence of disease"
  },
  {
    "id": "medical-psychology-fc-116",
    "course": "medical-psychology",
    "q": "Functionalism view of illness?",
    "a": "Disrupts society; healthcare restores equilibrium"
  },
  {
    "id": "medical-psychology-fc-117",
    "course": "medical-psychology",
    "q": "Conflict theory on health?",
    "a": "Inequality → unequal illness risk & care quality"
  },
  {
    "id": "medical-psychology-fc-118",
    "course": "medical-psychology",
    "q": "Encoding creates what coded form?",
    "a": "Engrams / codes for storage"
  },
  {
    "id": "medical-psychology-fc-119",
    "course": "medical-psychology",
    "q": "Who founded the first psychology lab (1879, Leipzig)?",
    "a": "Wilhelm Wundt — start of modern experimental psychology (structuralism/introspection)."
  },
  {
    "id": "medical-psychology-fc-120",
    "course": "medical-psychology",
    "q": "Structuralism’s method was…?",
    "a": "Introspection — subjects describe their own mental processes (hard to verify)."
  },
  {
    "id": "medical-psychology-fc-121",
    "course": "medical-psychology",
    "q": "Functionalism’s core question?",
    "a": "What does the mind DO? How does behaviour help adapt to the environment? (William James)"
  },
  {
    "id": "medical-psychology-fc-122",
    "course": "medical-psychology",
    "q": "Who coined ‘stream of consciousness’?",
    "a": "William James"
  },
  {
    "id": "medical-psychology-fc-123",
    "course": "medical-psychology",
    "q": "Gestalt slogan?",
    "a": "The whole is greater than the sum of its parts."
  },
  {
    "id": "medical-psychology-fc-124",
    "course": "medical-psychology",
    "q": "Gestalt three founders?",
    "a": "Max Wertheimer (phi phenomenon), Wolfgang Köhler (insight), Kurt Koffka (perception/development)"
  },
  {
    "id": "medical-psychology-fc-125",
    "course": "medical-psychology",
    "q": "Name 5 Gestalt laws of organization.",
    "a": "Proximity, Similarity, Closure, Continuity, Figure–Ground"
  },
  {
    "id": "medical-psychology-fc-126",
    "course": "medical-psychology",
    "q": "Who is founder of behaviourism?",
    "a": "John B. Watson — observable measurable behaviour only"
  },
  {
    "id": "medical-psychology-fc-127",
    "course": "medical-psychology",
    "q": "Classical vs Operant conditioning?",
    "a": "Classical = learning by association (Pavlov). Operant = learning by consequences (Skinner)."
  },
  {
    "id": "medical-psychology-fc-128",
    "course": "medical-psychology",
    "q": "Law of Effect — who?",
    "a": "Edward Thorndike — satisfying outcomes → behaviour repeated"
  },
  {
    "id": "medical-psychology-fc-129",
    "course": "medical-psychology",
    "q": "Positive vs negative reinforcement?",
    "a": "Both INCREASE behaviour. + adds pleasant; − removes unpleasant."
  },
  {
    "id": "medical-psychology-fc-130",
    "course": "medical-psychology",
    "q": "Humanistic key figures?",
    "a": "Carl Rogers (client-centred) and Abraham Maslow (growth/potential)"
  },
  {
    "id": "medical-psychology-fc-131",
    "course": "medical-psychology",
    "q": "Cognitive psychology studies?",
    "a": "Mental processes: perception, memory, attention, language, problem-solving, reasoning"
  },
  {
    "id": "medical-psychology-fc-132",
    "course": "medical-psychology",
    "q": "Atkinson & Shiffrin multi-store model?",
    "a": "Sensory → Short-term → Long-term memory stores (1968)"
  },
  {
    "id": "medical-psychology-fc-133",
    "course": "medical-psychology",
    "q": "Miller’s magical number?",
    "a": "7 ± 2 — limited working memory capacity (1956)"
  },
  {
    "id": "medical-psychology-fc-134",
    "course": "medical-psychology",
    "q": "Schema theory — memory is…?",
    "a": "Reconstructive (Bartlett), shaped by prior knowledge frameworks"
  },
  {
    "id": "medical-psychology-fc-135",
    "course": "medical-psychology",
    "q": "Constructivism in one line?",
    "a": "Learners actively construct knowledge; not empty containers (Piaget, Vygotsky, Bruner)"
  },
  {
    "id": "medical-psychology-fc-136",
    "course": "medical-psychology",
    "q": "Bruner’s 3 modes of representation?",
    "a": "Enactive (action) → Iconic (images) → Symbolic (language/symbols)"
  },
  {
    "id": "medical-psychology-fc-137",
    "course": "medical-psychology",
    "q": "Sternberg’s 3 components of successful intelligence?",
    "a": "Analytical, Creative, Practical"
  },
  {
    "id": "medical-psychology-fc-138",
    "course": "medical-psychology",
    "q": "Gardner’s 8 intelligences?",
    "a": "Visual-spatial, Bodily-kinesthetic, Musical, Linguistic, Logical-mathematical, Intrapersonal, Interpersonal, Naturalistic"
  },
  {
    "id": "medical-psychology-fc-139",
    "course": "medical-psychology",
    "q": "Emotional intelligence (Mayer & Salovey)?",
    "a": "Monitor own & others’ emotions, discriminate them, use to guide thinking/action"
  },
  {
    "id": "medical-psychology-fc-140",
    "course": "medical-psychology",
    "q": "Wechsler’s definition of intelligence?",
    "a": "Global capacity to think rationally, act purposefully, deal effectively with environment"
  },
  {
    "id": "medical-psychology-fc-141",
    "course": "medical-psychology",
    "q": "Little Albert experiment showed?",
    "a": "Watson — classical conditioning of fear in humans (rat + loud noise)"
  },
  {
    "id": "medical-psychology-fc-142",
    "course": "medical-psychology",
    "q": "Phi phenomenon?",
    "a": "Wertheimer — illusion of movement from successive flashing lights (Gestalt)"
  },
  {
    "id": "biochemistry-2-fc-143",
    "course": "biochemistry-2",
    "q": "What is the rate-limiting enzyme of the TCA cycle?",
    "a": "Isocitrate Dehydrogenase"
  },
  {
    "id": "biochemistry-2-fc-144",
    "course": "biochemistry-2",
    "q": "What is the rate-limiting enzyme of the Pentose Phosphate Pathway (PPP)?",
    "a": "Glucose-6-Phosphate Dehydrogenase (G6PD)"
  },
  {
    "id": "biochemistry-2-fc-145",
    "course": "biochemistry-2",
    "q": "What is the rate-limiting enzyme of the Urea Cycle?",
    "a": "Carbamoyl Phosphate Synthetase I (CPS-I)"
  },
  {
    "id": "biochemistry-2-fc-146",
    "course": "biochemistry-2",
    "q": "What obligate allosteric activator is required for CPS-I activity?",
    "a": "N-acetylglutamate (NAG)"
  },
  {
    "id": "biochemistry-2-fc-147",
    "course": "biochemistry-2",
    "q": "What is the rate-limiting enzyme of Cholesterol Synthesis?",
    "a": "HMG-CoA Reductase"
  },
  {
    "id": "biochemistry-2-fc-148",
    "course": "biochemistry-2",
    "q": "Which drug class competitively inhibits HMG-CoA Reductase?",
    "a": "Statins (e.g., Atorvastatin, Simvastatin)"
  },
  {
    "id": "biochemistry-2-fc-149",
    "course": "biochemistry-2",
    "q": "What is the rate-limiting enzyme of Fatty Acid Synthesis?",
    "a": "Acetyl-CoA Carboxylase (ACC)"
  },
  {
    "id": "biochemistry-2-fc-150",
    "course": "biochemistry-2",
    "q": "What coenzyme is required for Acetyl-CoA Carboxylase (ACC)?",
    "a": "Biotin (Vitamin B7)"
  },
  {
    "id": "biochemistry-2-fc-151",
    "course": "biochemistry-2",
    "q": "Which enzyme converts Succinate to Fumarate in the TCA cycle and is also Complex II of ETC?",
    "a": "Succinate Dehydrogenase"
  },
  {
    "id": "biochemistry-2-fc-152",
    "course": "biochemistry-2",
    "q": "What coenzyme is required for Transketolase in the non-oxidative PPP?",
    "a": "Thiamine Pyrophosphate (TPP / Vitamin B1)"
  },
  {
    "id": "biochemistry-2-fc-153",
    "course": "biochemistry-2",
    "q": "What condition is caused by G6PD deficiency when exposed to oxidative stress?",
    "a": "Acute Hemolytic Anemia (Heinz bodies)"
  },
  {
    "id": "biochemistry-2-fc-154",
    "course": "biochemistry-2",
    "q": "How many NADH, FADH₂, and GTP are produced per turn of the TCA cycle?",
    "a": "3 NADH, 1 FADH₂, 1 GTP"
  },
  {
    "id": "biochemistry-2-fc-155",
    "course": "biochemistry-2",
    "q": "Where in the hepatocyte do the first two steps of the Urea Cycle occur?",
    "a": "Mitochondrial matrix"
  },
  {
    "id": "biochemistry-2-fc-156",
    "course": "biochemistry-2",
    "q": "Which lipoprotein carries dietary triglycerides from intestines to tissues?",
    "a": "Chylomicrons"
  },
  {
    "id": "biochemistry-2-fc-157",
    "course": "biochemistry-2",
    "q": "Which lipoprotein is known as 'Good Cholesterol' and performs reverse cholesterol transport?",
    "a": "HDL (High-Density Lipoprotein)"
  },
  {
    "id": "biochemistry-2-fc-158",
    "course": "biochemistry-2",
    "q": "Which apolipoprotein is present on LDL and VLDL?",
    "a": "Apo B-100"
  },
  {
    "id": "biochemistry-2-fc-159",
    "course": "biochemistry-2",
    "q": "Which apolipoprotein activates Lipoprotein Lipase (LPL)?",
    "a": "Apo C-II"
  },
  {
    "id": "biochemistry-2-fc-160",
    "course": "biochemistry-2",
    "q": "What molecule carries fatty acyl-CoA into the mitochondria for β-oxidation?",
    "a": "Carnitine (via CPT-1)"
  },
  {
    "id": "biochemistry-2-fc-161",
    "course": "biochemistry-2",
    "q": "What molecule inhibits CPT-1 to prevent simultaneous fatty acid synthesis and oxidation?",
    "a": "Malonyl-CoA"
  },
  {
    "id": "biochemistry-2-fc-162",
    "course": "biochemistry-2",
    "q": "What is the final enzyme of the Urea Cycle that releases urea?",
    "a": "Arginase"
  },
  {
    "id": "biochemistry-2-fc-163",
    "course": "biochemistry-2",
    "q": "What amino acid donates the second nitrogen atom in the Urea Cycle?",
    "a": "Aspartate"
  },
  {
    "id": "biochemistry-2-fc-164",
    "course": "biochemistry-2",
    "q": "What two products are formed by G6PD in the first step of PPP?",
    "a": "6-Phosphoglucono-δ-lactone + NADPH"
  },
  {
    "id": "biochemistry-2-fc-165",
    "course": "biochemistry-2",
    "q": "Does the Pentose Phosphate Pathway produce or consume ATP directly?",
    "a": "NO. Neither generates nor consumes ATP directly."
  },
  {
    "id": "biochemistry-2-fc-166",
    "course": "biochemistry-2",
    "q": "Which enzyme deficiency is the most common urea cycle disorder (X-linked)?",
    "a": "Ornithine Transcarbamylase (OTC) deficiency"
  },
  {
    "id": "biochemistry-2-fc-167",
    "course": "biochemistry-2",
    "q": "What metabolite condenses with Acetyl-CoA in the first step of the TCA cycle?",
    "a": "Oxaloacetate (OAA)"
  },
  {
    "id": "professional-development-fc-168",
    "course": "professional-development",
    "q": "What is the diagnostic threshold for Fasting Plasma Glucose (FPG) for Diabetes?",
    "a": "≥ 7.0 mmol/L (126 mg/dL)"
  },
  {
    "id": "professional-development-fc-169",
    "course": "professional-development",
    "q": "What is the diagnostic threshold for HbA1c in Diabetes?",
    "a": "≥ 6.5% (48 mmol/mol)"
  },
  {
    "id": "professional-development-fc-170",
    "course": "professional-development",
    "q": "What is the first-line oral antidiabetic drug for Type 2 Diabetes?",
    "a": "Metformin (Biguanide)"
  },
  {
    "id": "professional-development-fc-171",
    "course": "professional-development",
    "q": "Which major antidiabetic drug class carries the highest risk of Hypoglycemia?",
    "a": "Sulfonylureas (e.g. Glibenclamide, Gliclazide)"
  },
  {
    "id": "professional-development-fc-172",
    "course": "professional-development",
    "q": "Why should insulin injection sites be rotated regularly?",
    "a": "To prevent lipohypertrophy (lumpy fat accumulation impairing absorption)"
  },
  {
    "id": "professional-development-fc-173",
    "course": "professional-development",
    "q": "At what temperature range must UNOPENED insulin be stored?",
    "a": "2°C to 8°C (refrigerated)"
  },
  {
    "id": "professional-development-fc-174",
    "course": "professional-development",
    "q": "How long can IN-USE insulin be kept at room temperature?",
    "a": "Up to 28 days (below 25-30°C)"
  },
  {
    "id": "professional-development-fc-175",
    "course": "professional-development",
    "q": "What is the 'Rule of 15' for hypoglycemia?",
    "a": "Give 15g simple carbs → wait 15 mins → recheck glucose → repeat if still < 3.9 mmol/L"
  },
  {
    "id": "professional-development-fc-176",
    "course": "professional-development",
    "q": "What blood glucose value defines hypoglycemia?",
    "a": "< 3.9 mmol/L (70 mg/dL)"
  },
  {
    "id": "professional-development-fc-177",
    "course": "professional-development",
    "q": "Which insulin is the ONLY type suitable for intravenous (IV) infusion in DKA?",
    "a": "Short-acting Regular (Soluble) Insulin"
  },
  {
    "id": "professional-development-fc-178",
    "course": "professional-development",
    "q": "What is the window of time to give Alteplase (rt-PA) in acute ischemic stroke?",
    "a": "Within 4.5 hours of symptom onset"
  },
  {
    "id": "professional-development-fc-179",
    "course": "professional-development",
    "q": "What diagnostic scan MUST be performed immediately before giving thrombolytics for stroke?",
    "a": "Non-contrast Head CT scan (to rule out hemorrhagic stroke)"
  },
  {
    "id": "professional-development-fc-180",
    "course": "professional-development",
    "q": "What does F.A.S.T. stand for in stroke awareness?",
    "a": "F = Face drooping, A = Arm weakness, S = Speech difficulty, T = Time to call emergency"
  },
  {
    "id": "professional-development-fc-181",
    "course": "professional-development",
    "q": "Which antidiabetic drug class is contraindicated in NYHA Class III/IV Heart Failure?",
    "a": "Thiazolidinediones / TZDs (e.g., Pioglitazone, Rosiglitazone)"
  },
  {
    "id": "professional-development-fc-182",
    "course": "professional-development",
    "q": "Which SGLT-2 inhibitor benefit makes them ideal for patients with chronic kidney disease?",
    "a": "Renoprotective & Cardioprotective benefits"
  },
  {
    "id": "professional-development-fc-183",
    "course": "professional-development",
    "q": "What common side effect is associated with SGLT-2 inhibitors?",
    "a": "Genital mycotic infections (thrush) and UTIs due to glucosuria"
  },
  {
    "id": "professional-development-fc-184",
    "course": "professional-development",
    "q": "Which DPP-4 inhibitor does NOT require renal dose adjustment?",
    "a": "Linagliptin"
  },
  {
    "id": "professional-development-fc-185",
    "course": "professional-development",
    "q": "What angle of injection is recommended for subcutaneous insulin in normal weight individuals?",
    "a": "90° angle (or 45° if very thin)"
  },
  {
    "id": "professional-development-fc-186",
    "course": "professional-development",
    "q": "How long should you hold the insulin pen plunger down after depressing it?",
    "a": "10 seconds"
  },
  {
    "id": "professional-development-fc-187",
    "course": "professional-development",
    "q": "What is Gestational Diabetes Mellitus (GDM)?",
    "a": "Glucose intolerance first recognized during pregnancy (2nd/3rd trimester)"
  },
  {
    "id": "professional-development-fc-188",
    "course": "professional-development",
    "q": "What is the Rx symbol in a prescription called?",
    "a": "The Superscription"
  },
  {
    "id": "professional-development-fc-189",
    "course": "professional-development",
    "q": "Name the 5 Rights of Medication Administration.",
    "a": "Right Patient, Right Drug, Right Dose, Right Route, Right Time"
  },
  {
    "id": "professional-development-fc-190",
    "course": "professional-development",
    "q": "What secondary stroke prevention drug is indicated for non-valvular atrial fibrillation?",
    "a": "Oral Anticoagulant (Warfarin or DOAC like Apixaban/Rivaroxaban)"
  },
  {
    "id": "professional-development-fc-191",
    "course": "professional-development",
    "q": "What primary mechanism describes Metformin?",
    "a": "Inhibits hepatic gluconeogenesis and increases peripheral insulin sensitivity"
  },
  {
    "id": "professional-development-fc-192",
    "course": "professional-development",
    "q": "What is the standard secondary prevention dose of Aspirin following ischemic stroke?",
    "a": "75 mg to 100 mg daily"
  },
  {
    "id": "human-physiology-fc-193",
    "course": "human-physiology",
    "q": "What is the functional structural unit of the kidney?",
    "a": "The Nephron"
  },
  {
    "id": "human-physiology-fc-194",
    "course": "human-physiology",
    "q": "Where in the nephron is 100% of glucose and amino acids reabsorbed?",
    "a": "Proximal Convoluted Tubule (PCT)"
  },
  {
    "id": "human-physiology-fc-195",
    "course": "human-physiology",
    "q": "Which segment of the loop of Henle is permeable to water but impermeable to solutes?",
    "a": "Descending Loop of Henle"
  },
  {
    "id": "human-physiology-fc-196",
    "course": "human-physiology",
    "q": "Which transporter in the thick ascending loop of Henle is blocked by Furosemide?",
    "a": "NKCC2 (Na⁺-K⁺-2Cl⁻ cotransporter)"
  },
  {
    "id": "human-physiology-fc-197",
    "course": "human-physiology",
    "q": "What hormone increases Na⁺ reabsorption and K⁺ secretion in the distal nephron?",
    "a": "Aldosterone"
  },
  {
    "id": "human-physiology-fc-198",
    "course": "human-physiology",
    "q": "What hormone increases water permeability of collecting ducts via Aquaporin-2?",
    "a": "ADH (Antidiuretic Hormone / Vasopressin)"
  },
  {
    "id": "human-physiology-fc-199",
    "course": "human-physiology",
    "q": "What enzyme is released by Juxtaglomerular (JG) cells in response to low BP?",
    "a": "Renin"
  },
  {
    "id": "human-physiology-fc-200",
    "course": "human-physiology",
    "q": "What is the normal Glomerular Filtration Rate (GFR) in an adult?",
    "a": "~125 mL/min (~180 L/day)"
  },
  {
    "id": "human-physiology-fc-201",
    "course": "human-physiology",
    "q": "What causes polyuria and polydipsia in uncontrolled diabetes mellitus?",
    "a": "Osmotic diuresis (unreabsorbed glucose in tubules exerts osmotic pressure holding water)"
  },
  {
    "id": "human-physiology-fc-202",
    "course": "human-physiology",
    "q": "What condition results from deficiency of ADH?",
    "a": "Diabetes Insipidus (Central)"
  },
  {
    "id": "human-physiology-fc-203",
    "course": "human-physiology",
    "q": "What pump maintains the resting membrane potential of -70 mV in neurons?",
    "a": "Na⁺/K⁺ ATPase pump (3 Na⁺ out, 2 K⁺ in)"
  },
  {
    "id": "human-physiology-fc-204",
    "course": "human-physiology",
    "q": "Which ion influx triggers depolarization phase of an action potential?",
    "a": "Na⁺ (Sodium)"
  },
  {
    "id": "human-physiology-fc-205",
    "course": "human-physiology",
    "q": "Which ion efflux triggers repolarization phase of an action potential?",
    "a": "K⁺ (Potassium)"
  },
  {
    "id": "human-physiology-fc-206",
    "course": "human-physiology",
    "q": "Name the 3 auditory ossicles of the middle ear in order from eardrum inward.",
    "a": "Malleus (Hammer), Incus (Anvil), Stapes (Stirrup)"
  },
  {
    "id": "human-physiology-fc-207",
    "course": "human-physiology",
    "q": "Which organ in the inner ear is responsible for hearing?",
    "a": "The Cochlea (specifically Organ of Corti)"
  },
  {
    "id": "human-physiology-fc-208",
    "course": "human-physiology",
    "q": "Which inner ear structures are responsible for dynamic balance and equilibrium?",
    "a": "Semicircular Canals and Vestibule"
  },
  {
    "id": "human-physiology-fc-209",
    "course": "human-physiology",
    "q": "What structure equalizes pressure between middle ear and nasopharynx?",
    "a": "Eustachian Tube"
  },
  {
    "id": "human-physiology-fc-210",
    "course": "human-physiology",
    "q": "Which stomach cells produce Hydrochloric Acid (HCl) and Intrinsic Factor?",
    "a": "Parietal Cells"
  },
  {
    "id": "human-physiology-fc-211",
    "course": "human-physiology",
    "q": "Intrinsic factor is required for the absorption of which essential nutrient?",
    "a": "Vitamin B12"
  },
  {
    "id": "human-physiology-fc-212",
    "course": "human-physiology",
    "q": "Which stomach cells secrete Pepsinogen?",
    "a": "Chief Cells"
  },
  {
    "id": "human-physiology-fc-213",
    "course": "human-physiology",
    "q": "What autonomic nervous system division controls 'Fight or Flight' responses?",
    "a": "Sympathetic Nervous System"
  },
  {
    "id": "human-physiology-fc-214",
    "course": "human-physiology",
    "q": "What neurotransmitter is released by postganglionic sympathetic fibers?",
    "a": "Norepinephrine (Noradrenaline)"
  },
  {
    "id": "human-physiology-fc-215",
    "course": "human-physiology",
    "q": "What neurotransmitter is released by parasympathetic postganglionic fibers?",
    "a": "Acetylcholine (ACh)"
  },
  {
    "id": "human-physiology-fc-216",
    "course": "human-physiology",
    "q": "Where does primary nutrient absorption occur in the gastrointestinal tract?",
    "a": "Small Intestine (Jejunum & Duodenum)"
  },
  {
    "id": "human-physiology-fc-217",
    "course": "human-physiology",
    "q": "What cranial nerve carries auditory and vestibular information to the brain?",
    "a": "Cranial Nerve VIII (Vestibulocochlear Nerve)"
  },
  {
    "id": "information-technology-fc-218",
    "course": "information-technology",
    "q": "What is the primary technological component of 1st Generation computers?",
    "a": "Vacuum Tubes"
  },
  {
    "id": "information-technology-fc-219",
    "course": "information-technology",
    "q": "What technology replaced vacuum tubes in 2nd Generation computers?",
    "a": "Transistors"
  },
  {
    "id": "information-technology-fc-220",
    "course": "information-technology",
    "q": "3rd Generation computers are defined by what technology?",
    "a": "Integrated Circuits (ICs)"
  },
  {
    "id": "information-technology-fc-221",
    "course": "information-technology",
    "q": "What technological breakthrough enabled 4th Generation computers?",
    "a": "Microprocessors (VLSI / ULSI)"
  },
  {
    "id": "information-technology-fc-222",
    "course": "information-technology",
    "q": "What is the fundamental difference between data and information?",
    "a": "Data is raw unprocessed facts; Information is processed, meaningful context."
  },
  {
    "id": "information-technology-fc-223",
    "course": "information-technology",
    "q": "What are the two primary components of the CPU?",
    "a": "ALU (Arithmetic Logic Unit) and CU (Control Unit)"
  },
  {
    "id": "information-technology-fc-224",
    "course": "information-technology",
    "q": "Is RAM volatile or non-volatile?",
    "a": "Volatile (loses contents when power is switched off)"
  },
  {
    "id": "information-technology-fc-225",
    "course": "information-technology",
    "q": "What does BIOS stand for and where is it stored?",
    "a": "Basic Input/Output System — stored in non-volatile ROM"
  },
  {
    "id": "information-technology-fc-226",
    "course": "information-technology",
    "q": "Give two examples of System Software.",
    "a": "Operating Systems (Windows/Linux) and Utility Programs (Antivirus)"
  },
  {
    "id": "information-technology-fc-227",
    "course": "information-technology",
    "q": "Which network topology features a single central hub to which all nodes connect?",
    "a": "Star Topology"
  },
  {
    "id": "information-technology-fc-228",
    "course": "information-technology",
    "q": "Which network topology provides the highest level of redundancy and fault tolerance?",
    "a": "Mesh Topology"
  },
  {
    "id": "information-technology-fc-229",
    "course": "information-technology",
    "q": "What type of malware spreads automatically across networks WITHOUT requiring user action?",
    "a": "Worm"
  },
  {
    "id": "information-technology-fc-230",
    "course": "information-technology",
    "q": "What type of malware attaches to legitimate files and requires human execution to spread?",
    "a": "Virus"
  },
  {
    "id": "information-technology-fc-231",
    "course": "information-technology",
    "q": "What does the acronym HTTP stand for?",
    "a": "Hypertext Transfer Protocol"
  },
  {
    "id": "information-technology-fc-232",
    "course": "information-technology",
    "q": "What does IP stand for in IP Address?",
    "a": "Internet Protocol"
  },
  {
    "id": "information-technology-fc-233",
    "course": "information-technology",
    "q": "What are the 3 elements of the Security CIA Triad?",
    "a": "Confidentiality, Integrity, Availability"
  },
  {
    "id": "information-technology-fc-234",
    "course": "information-technology",
    "q": "What is Phishing?",
    "a": "Fraudulent attempts to obtain sensitive information by posing as a trustworthy entity in electronic communication."
  },
  {
    "id": "information-technology-fc-235",
    "course": "information-technology",
    "q": "What type of memory serves as a high-speed buffer between CPU registers and main RAM?",
    "a": "Cache Memory"
  },
  {
    "id": "information-technology-fc-236",
    "course": "information-technology",
    "q": "How many bits make up 1 Byte?",
    "a": "8 bits"
  },
  {
    "id": "information-technology-fc-237",
    "course": "information-technology",
    "q": "What is 1 Kilobyte (KB) in binary bytes?",
    "a": "1024 Bytes (2¹⁰)"
  },
  {
    "id": "information-technology-fc-238",
    "course": "information-technology",
    "q": "What type of software manages hardware resources and provides a user interface?",
    "a": "Operating System (OS)"
  },
  {
    "id": "information-technology-fc-239",
    "course": "information-technology",
    "q": "What is a WAN? Give the ultimate example.",
    "a": "Wide Area Network — Example: The Internet"
  },
  {
    "id": "information-technology-fc-240",
    "course": "information-technology",
    "q": "What device converts digital signals to analog for transmission over telephone lines?",
    "a": "Modem (Modulator-Demodulator)"
  },
  {
    "id": "information-technology-fc-241",
    "course": "information-technology",
    "q": "What is Ransomware?",
    "a": "Malware that encrypts files and demands a ransom for the decryption key."
  },
  {
    "id": "information-technology-fc-242",
    "course": "information-technology",
    "q": "What does DNS stand for and what is its role?",
    "a": "Domain Name System — translates human domain names (google.com) to IP addresses."
  },
  {
    "id": "communication-skills-fc-243",
    "course": "communication-skills",
    "q": "Who wrote the play 'Anowa'?",
    "a": "Ama Ata Aidoo"
  },
  {
    "id": "communication-skills-fc-244",
    "course": "communication-skills",
    "q": "Who wrote the novel 'Second Class Citizen'?",
    "a": "Buchi Emecheta"
  },
  {
    "id": "communication-skills-fc-245",
    "course": "communication-skills",
    "q": "What is the setting of 'Anowa'?",
    "a": "1870s Gold Coast (colonial Ghana)"
  },
  {
    "id": "communication-skills-fc-246",
    "course": "communication-skills",
    "q": "Name Anowa's husband.",
    "a": "Kofi Ako"
  },
  {
    "id": "communication-skills-fc-247",
    "course": "communication-skills",
    "q": "What practice by Kofi Ako causes the deep moral rift in their marriage?",
    "a": "Buying and trading enslaved human beings"
  },
  {
    "id": "communication-skills-fc-248",
    "course": "communication-skills",
    "q": "What physical condition of Kofi Ako is exposed at the end of the play?",
    "a": "Impotence"
  },
  {
    "id": "communication-skills-fc-249",
    "course": "communication-skills",
    "q": "How do Kofi Ako and Anowa die?",
    "a": "Kofi Ako shoots himself; Anowa drowns herself in the river."
  },
  {
    "id": "communication-skills-fc-250",
    "course": "communication-skills",
    "q": "Who are Badua and Osam?",
    "a": "Anowa's mother (Badua) and father (Osam)"
  },
  {
    "id": "communication-skills-fc-251",
    "course": "communication-skills",
    "q": "What is the setting of 'Second Class Citizen'?",
    "a": "Lagos, Nigeria and London, UK (1960s)"
  },
  {
    "id": "communication-skills-fc-252",
    "course": "communication-skills",
    "q": "Who is the protagonist of 'Second Class Citizen'?",
    "a": "Adah Ofili"
  },
  {
    "id": "communication-skills-fc-253",
    "course": "communication-skills",
    "q": "What cruel act does Francis do to Adah's manuscript in 'Second Class Citizen'?",
    "a": "He burns her manuscript ('The Bride Price')"
  },
  {
    "id": "communication-skills-fc-254",
    "course": "communication-skills",
    "q": "What does the MEAL plan stand for in academic paragraph writing?",
    "a": "Main idea, Evidence, Analysis, Link"
  },
  {
    "id": "communication-skills-fc-255",
    "course": "communication-skills",
    "q": "Where should a thesis statement ideally be placed in an academic essay?",
    "a": "At the very end of the introductory paragraph"
  },
  {
    "id": "communication-skills-fc-256",
    "course": "communication-skills",
    "q": "How do you cite a work by 3 or more authors in-text in APA 7th edition?",
    "a": "(Author et al., Year)"
  },
  {
    "id": "communication-skills-fc-257",
    "course": "communication-skills",
    "q": "Is it acceptable to introduce brand new evidence in the conclusion of an essay?",
    "a": "NO! Never introduce new evidence in the conclusion."
  },
  {
    "id": "communication-skills-fc-258",
    "course": "communication-skills",
    "q": "What do the Old Man and Old Woman represent in 'Anowa'?",
    "a": "The 'Being-The-Mouth-That-Eats-Salt-And-Pepper' — societal chorus/gossip"
  },
  {
    "id": "communication-skills-fc-259",
    "course": "communication-skills",
    "q": "In 'Second Class Citizen', what job does Adah work in London to support her family?",
    "a": "Librarian"
  },
  {
    "id": "communication-skills-fc-260",
    "course": "communication-skills",
    "q": "What main theme is symbolized by Kofi Ako's impotence?",
    "a": "Moral decay, spiritual emptiness, and loss of true manhood caused by enslaving others."
  },
  {
    "id": "communication-skills-fc-261",
    "course": "communication-skills",
    "q": "What is the term for presenting someone else's ideas as your own without credit?",
    "a": "Plagiarism"
  },
  {
    "id": "communication-skills-fc-262",
    "course": "communication-skills",
    "q": "In the communication process, what converts thoughts into a sendable message?",
    "a": "Encoding (by the Sender)"
  },
  {
    "id": "communication-skills-fc-263",
    "course": "communication-skills",
    "q": "What is any interference that distorts a message called?",
    "a": "Noise"
  },
  {
    "id": "communication-skills-fc-264",
    "course": "communication-skills",
    "q": "What is the receiver's response to a message called?",
    "a": "Feedback"
  },
  {
    "id": "communication-skills-fc-265",
    "course": "communication-skills",
    "q": "What village is Anowa originally from?",
    "a": "Yebi"
  },
  {
    "id": "communication-skills-fc-266",
    "course": "communication-skills",
    "q": "What did Osam suggest doing to Anowa when she was a young girl?",
    "a": "Making her a priestess (Okomfo)"
  },
  {
    "id": "communication-skills-fc-267",
    "course": "communication-skills",
    "q": "What term describes the double oppression of racism and sexism faced by women like Adah?",
    "a": "Double Colonization / Double Marginalization"
  }
];
