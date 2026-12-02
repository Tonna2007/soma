// GENERATED — do not edit by hand. Run /tmp/soma-extract/extract.mjs.
// Source: the verified Arena course banks (~/workspace/kaaf-arena/*.html,
// the same banks behind data/arena-courses.js in Tonna2007/soma).
// TEMPORARY Phase 1 fallback — remove in Phase 2 when the Go API + Postgres
// database land (build instructions §1.2). Until then the player reads
// questions from this file; the answers travel with the client bundle, so
// server-side scoring (§9 #6) is NOT in force yet — see web/README.md.
// Plain course names only. No codes, no lecturer names, no source names.

export interface BankQuestion {
  id: string;
  course: string;
  topic: string;
  /** "obj" = multiple choice (4 options); "sub" = type-the-answer drill. */
  type: "obj" | "sub";
  q: string;
  opts?: string[];
  /** Index of the correct option (obj only). */
  ans?: number;
  /** Exact answer text (sub only). */
  answer?: string;
  hint?: string;
  why: string;
}

export const BANK: BankQuestion[] = [
  {
    "id": "health-education-and-promotion-1",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "WHO (1948) defines health as:",
    "why": "NEW LESSON 1. Later the idea of a socially and economically productive life was added. The definition is positive — it sets a standard of ‘positive health’.",
    "opts": [
      "Only the absence of disease or infirmity",
      "A state of complete physical, mental and social wellbeing and not merely an absence of disease or infirmity",
      "The ability to run a marathon",
      "Having a normal laboratory result"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-2",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "After the original 1948 wording, WHO also added that health includes:",
    "why": "NEW LESSON 1 slide: ‘now added — the ability to lead a socially and economically productive life.’",
    "opts": [
      "Never taking medicines",
      "The ability to lead a socially and economically productive life",
      "Living past 100 years",
      "Freedom from all risk factors"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-3",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "The biomedical concept of health is based mainly on:",
    "why": "Body treated as a machine; disease = breakdown; doctor’s job is to repair the machine.",
    "opts": [
      "The Ottawa Charter",
      "The germ theory of disease — pathogens invade the host",
      "Johari Window",
      "Asset mapping"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-4",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "A listed LIMITATION of the biomedical concept is that it:",
    "why": "Medical and social science later showed the biomedical model was inadequate on its own.",
    "opts": [
      "Over-emphasises parks and walkways",
      "Minimised environmental, social, psychological and cultural determinants of health",
      "Ignored germs completely",
      "Banned hospitals"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-5",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "The ecological concept views health as:",
    "why": "Supports clean air, safe water and a healthy atmosphere. If a person can adjust to different environments, they are considered healthy.",
    "opts": [
      "Absence of germs only",
      "A dynamic equilibrium between man and his environment; disease is maladjustment to the environment",
      "Only spiritual wellbeing",
      "A prescription label"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-6",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "A criticism of the ecological concept on the lecture is that it:",
    "why": "Ecologists raised ‘imperfect man = imperfect environment’, but internal factors also cause disease.",
    "opts": [
      "Ignores germs only",
      "Considers the external environment but underplays the internal environment (e.g. genetic inheritance, mental retardation)",
      "Bans clean water",
      "Is the same as the holistic model"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-7",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "The psychosocial concept says health is influenced by:",
    "why": "It covers mental, emotional, social and spiritual dimensions of being healthy — the public’s perception of health.",
    "opts": [
      "Only bacteria",
      "Social, psychological, cultural, economic and political factors of the individual, family, community or nation",
      "Only the urea cycle",
      "Only hospital architecture"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-8",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "The holistic concept of health is:",
    "why": "Holistic = ‘wholeness’. A person is healthy when physical, emotional, social, spiritual and mental aspects are well. Emphasis: promotion and protection of health.",
    "opts": [
      "Only germ theory",
      "A synthesis of biomedical + ecological + psychosocial concepts; wellbeing of the whole person in their environment",
      "Only vaccination",
      "Only income"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-9",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Holistic health on the slide is maintained by all EXCEPT:",
    "why": "The holistic definition looks outward from the person as well as inward, and stresses that contributing factors are interrelated.",
    "opts": [
      "Exercise and sensible eating",
      "Successful relationships and fulfilment in life/work",
      "Lack of stress and being at peace with yourself",
      "Ignoring the environment and looking only inward"
    ],
    "ans": 3
  },
  {
    "id": "health-education-and-promotion-10",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Dimensions of health listed for pharmacy practice include all EXCEPT:",
    "why": "Group 2: physical, mental, social, emotional, spiritual, environmental.",
    "opts": [
      "Physical, mental and social",
      "Emotional and spiritual",
      "Environmental",
      "Only the prescription symbol"
    ],
    "ans": 3
  },
  {
    "id": "health-education-and-promotion-11",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Physical health in pharmacy practice is mainly about:",
    "why": "Pharmacists monitor adverse effects, give vaccines and manage HTN/diabetes.",
    "opts": [
      "Only prayer",
      "Optimal body function — medication management, disease prevention, immunisations, chronic-disease care",
      "Only housing policy",
      "Johari Window"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-12",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Mental health on the Group 2 slide includes:",
    "why": "Pharmacists: identify issues, MTM for psychiatric drugs, watch interactions that affect mental state, counsel on adherence/side effects.",
    "opts": [
      "Only muscle strength",
      "Emotional, psychological and cognitive wellbeing — managing stress, relationships and wise decisions",
      "Only air quality",
      "Only taxes"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-13",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Social health refers to:",
    "why": "Needs empathy, communication and a support system. Community pharmacists use social context to tailor regimens.",
    "opts": [
      "LDL particle size",
      "The capacity to build meaningful relationships and engage constructively in a community",
      "Only germ theory",
      "Only tertiary rehab"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-14",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Spiritual health in pharmacy practice mainly requires the pharmacist to:",
    "why": "Direct spiritual care is not typically in scope; understanding the dimension supports holistic, patient-centred care.",
    "opts": [
      "Become the patient’s pastor",
      "Show cultural competence and respect beliefs that may affect adherence or treatment choices",
      "Refuse all medicines",
      "Diagnose possession"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-15",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "A pharmacist contribution to ENVIRONMENTAL health on the slide is:",
    "why": "Also: living environment can affect access to pharmacies or healthy food.",
    "opts": [
      "Writing the inscription only",
      "Safe medication disposal, sustainable pharmacy practice, and educating on environment–health links",
      "Ignoring unused medicines",
      "Banning all parks"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-16",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Biological determinants of health listed are:",
    "why": "Dose adjustments for age; genetic variation can change how a drug is metabolised.",
    "opts": [
      "Parks only",
      "Age, sex and genetics (affecting drug response, metabolism and excretion)",
      "Only NHIS cards",
      "Only peer pressure"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-17",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Lifestyle determinants pharmacists can counsel on include:",
    "why": "Brief interventions for smoking cessation; diet advice in diabetes/HTN.",
    "opts": [
      "Eye colour",
      "Diet, exercise, smoking and alcohol",
      "Blood group only",
      "Height only"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-18",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Social determinants of health (SDOH) on the slide include:",
    "why": "Pharmacists can screen for unmet social needs, connect to assistance programmes, and advocate for health equity.",
    "opts": [
      "Only blood pressure",
      "Education, income and employment — which affect adherence and access",
      "Only inhaler technique",
      "Only the Ottawa year"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-19",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Healthcare-access as a determinant is improved when pharmacists:",
    "why": "Especially important in underserved areas — pharmacies are a vital first contact.",
    "opts": [
      "Close community pharmacies",
      "Provide medicines, immunisations and basic screenings and help patients navigate the system",
      "Refuse referrals",
      "Only compound ointments"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-20",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Cultural and policy determinants matter because:",
    "why": "Advocacy for favourable policy expands the public-health role.",
    "opts": [
      "Culture never affects medicines",
      "Beliefs shape adherence and health-seeking; drug regulation, reimbursement and scope-of-practice policies shape what pharmacists can do",
      "Policy is irrelevant to pharmacy",
      "Only genetics matter"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-21",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "WHO (Ottawa Charter) defines health promotion as:",
    "why": "Ottawa 1986. Add ‘life into the years’, not just ‘years onto life’.",
    "opts": [
      "Only giving out medicines",
      "The process of enabling people to increase control over, and to improve, their health",
      "Building hospitals only",
      "Treating infectious disease in isolation"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-22",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "The first International Conference on Health Promotion that produced the Ottawa Charter was held in:",
    "why": "1986 Ottawa Charter is the framework your slides use.",
    "opts": [
      "Alma-Ata, 1978",
      "Ottawa, 1986",
      "Geneva, 2000",
      "Accra, 1995"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-23",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Health education (WHO) is:",
    "why": "Education is one component. Promotion is broader.",
    "opts": [
      "The same as surgery",
      "Any combination of learning experiences designed to help people improve health by increasing knowledge or influencing attitudes",
      "Only vaccination",
      "Only legislation"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-24",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "The formula used in class is Health Promotion =",
    "why": "Education is necessary but not sufficient. Programmes also target the ‘causes of the causes’.",
    "opts": [
      "Health education only",
      "Health education + healthy public policy + environmental support",
      "Medicine + surgery",
      "Screening only"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-25",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "A core idea of health promotion is balancing individual behaviour with:",
    "why": "Make the healthy choice the easy choice.",
    "opts": [
      "Ignoring the environment",
      "Creating environments where healthier choices become easier choices",
      "Punishing patients",
      "Hospital beds only"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-26",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "In the first half of the 20th century, leading causes of death were infectious diseases. Health promotion later focused on chronic / noncommunicable disease because:",
    "why": "Life expectancy rose (men 46.3 → 65; women 48.3 → 71 by the 1950s) as sanitation, immunisation and antibiotics worked.",
    "opts": [
      "Infections disappeared forever",
      "Causes of death shifted to chronic diseases driven by lifestyle and environment",
      "Hospitals closed",
      "Vaccines were banned"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-27",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "A chronic / noncommunicable disease is defined in the notes as a condition that typically lasts longer than:",
    "why": "Not infectious; managed with lifestyle, medicines or surgery. Example: high cholesterol from years of saturated fat.",
    "opts": [
      "3 days",
      "3 weeks",
      "3 months",
      "30 years"
    ],
    "ans": 2
  },
  {
    "id": "health-education-and-promotion-28",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "At the start of the 20th century, life expectancy was about 46.3 years (men) and 48.3 (women). By the 1950s it had risen to about:",
    "why": "Gains from immunisation, antibiotics, maternal-child health and sanitation.",
    "opts": [
      "50 and 52",
      "65 (men) and 71 (women)",
      "80 and 90",
      "It fell"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-29",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Leading causes of death at the beginning of the twentieth century were:",
    "why": "Infectious diseases dominated before vaccines and antibiotics were widely available.",
    "opts": [
      "Diabetes and obesity",
      "Influenza, pneumonia, tuberculosis and gastrointestinal infections",
      "Stroke only",
      "Road traffic only"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-30",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Life expectancy is defined on the lecture as:",
    "why": "Rates vary across race and ethnicity because of policies, health-care access and individual choices.",
    "opts": [
      "Maximum possible human lifespan",
      "The average number of years a person from a specific cohort is projected to live from a given point in time",
      "Years spent in hospital",
      "Age at first vaccination"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-31",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "How many action areas does the Ottawa Charter list?",
    "why": "Build healthy public policy; create supportive environments; strengthen community action; develop personal skills; reorient health services.",
    "opts": [
      "3",
      "5",
      "7",
      "10"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-32",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Tobacco tax, sugar tax, or banning smoking in public places is which Ottawa action area?",
    "why": "Put health on policymakers’ agenda. Pharmacists can advocate for these laws.",
    "opts": [
      "Develop personal skills",
      "Build healthy public policy",
      "Reorient health services",
      "Strengthen community action only"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-33",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Walkable neighbourhoods, parks, smoke-free spaces and access to quality food are:",
    "why": "Make the places people live, work and play a source of health — and they reduce obesity/diabetes risk.",
    "opts": [
      "Create supportive environments",
      "Tertiary prevention only",
      "Inscription on a prescription",
      "Urea cycle steps"
    ],
    "ans": 0
  },
  {
    "id": "health-education-and-promotion-34",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Community diabetes walks, health camps, 1st-Saturday clean-ups in Ghana, and communities taking ownership of their health needs are:",
    "why": "WHO: empower communities to get more involved. They then embrace the changes.",
    "opts": [
      "Build healthy public policy only",
      "Strengthen community action",
      "Primordial prevention only",
      "Tertiary rehab only"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-35",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Teaching a patient correct inhaler or insulin-pen technique is:",
    "why": "Equip individuals with knowledge, skills and confidence. Also: health literacy, self-monitoring, disease management.",
    "opts": [
      "Build healthy public policy",
      "Develop personal skills",
      "Create supportive environments",
      "Reorient health services only"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-36",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Pharmacy vaccination (flu, COVID-19, HPV), BP/sugar screening, and smoking-cessation clinics illustrate:",
    "why": "Shift the system from only treating illness toward prevention and whole-person well-being.",
    "opts": [
      "Reorient health services",
      "Only tertiary prevention",
      "Superscription",
      "Ketogenesis"
    ],
    "ans": 0
  },
  {
    "id": "health-education-and-promotion-37",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Building healthy public policy aims to:",
    "why": "All sectors — government, unions, NGOs — must consider health as they write policy.",
    "opts": [
      "Treat only hospital inpatients",
      "Put health on the agenda of policymakers so legislation considers health consequences",
      "Replace all nurses",
      "Ban health education"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-38",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Which pair is the best match of Ottawa area → pharmacy example?",
    "why": "Vaccines/screening shift the service toward prevention. Inhaler technique is personal skills; tax is policy.",
    "opts": [
      "Develop personal skills → sugar-tax law",
      "Reorient health services → flu vaccines and BP screening in the pharmacy",
      "Build healthy public policy → teaching inhaler technique",
      "Create supportive environments → writing the Rx symbol"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-39",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "The three components of health promotion on the lecture are:",
    "why": "Educative, protective and preventive measures, continuously.",
    "opts": [
      "Surgery, radiotherapy, dialysis",
      "Health education, health protection, disease prevention",
      "Rx, inscription, signa",
      "LDL, HDL, VLDL"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-40",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Health protection is mainly about:",
    "why": "Safe water, dustbins, sanitary latrines — environmental modification.",
    "opts": [
      "Teaching inhaler technique only",
      "Policies and practices that protect the physical environment (safe water, sanitation, waste)",
      "Giving statins only",
      "Naming fatty acids"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-41",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Disease prevention aims to eradicate, eliminate or minimise the impact of disease. Modifiable risk behaviours listed include:",
    "why": "These drive the chronic diseases health promotion targets.",
    "opts": [
      "Eye colour",
      "Tobacco use, poor eating habits, lack of physical activity",
      "Blood group",
      "Height"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-42",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Primordial prevention means:",
    "why": "Mass education so children never start smoking or high-cholesterol diets.",
    "opts": [
      "Rehab after stroke",
      "Preventing the emergence of risk factors that have not yet appeared, often from childhood",
      "Screening for existing cancer",
      "Palliative care"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-43",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Primary prevention is action taken:",
    "why": "Vaccination, risk-factor modification for CHD, hypertension, cancer.",
    "opts": [
      "After disability is permanent",
      "Prior to onset of disease, removing the possibility it will occur",
      "Only in ICUs",
      "Only with surgery"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-44",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Mammograms, Pap smears, BP checks and seeking unrecognised disease are:",
    "why": "Halt or slow disease at an incipient stage; treat before irreversible change.",
    "opts": [
      "Primordial",
      "Primary",
      "Secondary",
      "Tertiary"
    ],
    "ans": 2
  },
  {
    "id": "health-education-and-promotion-45",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Tertiary prevention focuses on people already affected. Its tools are:",
    "why": "Improve quality of life, limit complications, restore function (e.g. stroke physiotherapy).",
    "opts": [
      "Only vaccines",
      "Disability limitation and rehabilitation",
      "Only health education of children",
      "Building parks only"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-46",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Daily low-dose aspirin after a heart attack to prevent another event is classified as:",
    "why": "Notes list this under secondary (arrest progress / prevent further events). Know how your lecturer grouped it.",
    "opts": [
      "Primordial",
      "Primary",
      "Secondary",
      "Health protection only"
    ],
    "ans": 2
  },
  {
    "id": "health-education-and-promotion-47",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Secondary-prevention interventions on the slide include:",
    "why": "Catch disease early and treat before irreversible pathology.",
    "opts": [
      "Only building parks",
      "Early detection (screening, BSE, Pap smear, X-ray), prompt treatment and referral",
      "Only childhood vaccine campaigns",
      "Only disability rehab"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-48",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Secondary prevention for an infected person can at the same time provide primary prevention for:",
    "why": "Lecture: treat unrecognised disease and stop spread to others.",
    "opts": [
      "Nobody",
      "Their potential contacts (by reversing communicability)",
      "Only the elderly",
      "Only pharmacists"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-49",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Pharmacist roles in promoting health include all EXCEPT:",
    "why": "Advocacy, education (quit smoking, control BP, lower cholesterol, activity), compliance — not taking over diagnosis.",
    "opts": [
      "Patient advocacy and encouraging exercise",
      "BP checks and referral",
      "Encouraging adherence",
      "Replacing the physician for diagnosis of all disease"
    ],
    "ans": 3
  },
  {
    "id": "health-education-and-promotion-50",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "A listed challenge that stops pharmacists doing health promotion is:",
    "why": "Solution: community pharmacists are well placed because they are close to patients.",
    "opts": [
      "Too many parks",
      "Time / workload, inadequate knowledge, poor coordination, personnel shortage",
      "Ottawa Charter being illegal",
      "Patients refusing all counselling forever"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-51",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Health promotion is still underused because:",
    "why": "It also has to be justified against competing claims for society’s resources.",
    "opts": [
      "It has no definition",
      "Most effort still goes to disease management rather than prevention",
      "Ottawa banned it",
      "Pharmacists are legally forbidden to counsel"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-52",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "For children (0–12), a key variable affecting health promotion is:",
    "why": "They rely on caregivers for nutrition, hygiene and vaccines. Also SES and cultural feeding/vaccine beliefs.",
    "opts": [
      "Occupational stress",
      "Parental/guardian influence, school environment and immunisation coverage",
      "Dementia",
      "Atrial fibrillation only"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-53",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Risk-taking (smoking, alcohol, unprotected sex) and peer influence are highlighted for:",
    "why": "Also reproductive health, education level, social media.",
    "opts": [
      "Infants only",
      "Young adults (13–35)",
      "Only the elderly",
      "Foetuses"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-54",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Work stress, chronic-disease risk and family caregiving pressures are typical of:",
    "why": "Need screening access and lifestyle intervention.",
    "opts": [
      "Neonates",
      "Middle-aged adults (36–59)",
      "Toddlers",
      "Only students"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-55",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Isolation, fixed income, mobility/transport barriers and chronic illness dominate health-promotion barriers for:",
    "why": "Social support and accessibility matter as much as the message.",
    "opts": [
      "Teenagers",
      "Elderly adults (60+)",
      "Schoolchildren only",
      "Athletes only"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-56",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Goals of health promotion on the slide include all EXCEPT:",
    "why": "Also: access to needed services; promote quality of life.",
    "opts": [
      "Reduce inequalities in health",
      "Empower people to make healthier choices",
      "Equip people to determine their own health",
      "Replace all clinical care with posters"
    ],
    "ans": 3
  },
  {
    "id": "health-education-and-promotion-57",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Health promotion work occurs outside the health sector and therefore needs:",
    "why": "It is everybody’s business.",
    "opts": [
      "Only consultants",
      "Teachers, police, engineers, religious groups, NGOs — people who may not see themselves as health workers",
      "Only surgeons",
      "Only laboratory scientists"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-58",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Health education is described as one of the most cost-effective interventions because:",
    "why": "Targets: public, patients, priority groups, providers, leaders, decision-makers.",
    "opts": [
      "It always replaces drugs",
      "Many diseases can be prevented if people are informed and take precautions in time",
      "It is illegal to treat disease",
      "It raises LDL"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-59",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Explaining a drug label in simple language is developing:",
    "why": "Lecture table: health literacy = labels, schedules, side effects in plain terms.",
    "opts": [
      "Health literacy (personal skills)",
      "Tertiary rehab only",
      "Primordial policy only",
      "The inscription"
    ],
    "ans": 0
  },
  {
    "id": "health-education-and-promotion-60",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Instructing a patient how to monitor blood pressure or glucose at home is listed as:",
    "why": "Personal-skills table: medication use, health literacy, self-monitoring, disease management.",
    "opts": [
      "Self-monitoring (develop personal skills)",
      "Primordial mass media only",
      "Tertiary rehab only",
      "Health protection sanitation"
    ],
    "ans": 0
  },
  {
    "id": "health-education-and-promotion-61",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Which is a pharmacist example of building healthy public policy?",
    "why": "Also: healthy workplace lunches/gyms, capacity building, legislation on disease prevention.",
    "opts": [
      "Teaching one patient an inhaler",
      "Advocating for a smoking ban in public areas or higher tax on some alcoholic drinks",
      "Rolling an NPH vial",
      "Writing 5/7 on a label"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-62",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Health behaviours are defined on the Group 1 slide as:",
    "why": "Cognitive mediation: knowledge and beliefs shape actions. Influences = perceptions, motivations, skills, social environments.",
    "opts": [
      "Only taking antibiotics",
      "Actions taken by individuals aimed at preventing disease or detecting it early",
      "Hospital construction",
      "Writing prescriptions"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-63",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Approximately what fraction of patients with chronic diseases do NOT take medicines as prescribed?",
    "why": "Non-adherence → poor outcomes, more hospitalisation, huge cost. Pharmacists move from ‘pill dispensing’ to behavioural counselling.",
    "opts": [
      "5%",
      "About 50%",
      "99%",
      "0%"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-64",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "The Health Belief Model was developed in the 1950s by social psychologists at the U.S. Public Health Service, including:",
    "why": "HBM explains/predicts health behaviour from beliefs and perceptions.",
    "opts": [
      "Ajzen only",
      "Irwin Rosenstock, Godfrey Hochbaum and Stephen Kegels",
      "Bandura only",
      "Prochaska only"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-65",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "In HBM, the MOST significant predictor of behaviour is usually:",
    "why": "Side effects, cost, complexity, stigma. Pharmacist’s job is often to lower the barrier so benefits outweigh costs.",
    "opts": [
      "Blood group",
      "Perceived barriers",
      "Hair colour",
      "Hospital name"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-66",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Self-efficacy was:",
    "why": "If a patient feels they cannot manage an injection or a strict schedule, they are unlikely to start.",
    "opts": [
      "The original only HBM construct",
      "Added later to HBM — confidence you can perform the behaviour",
      "A type of vaccine",
      "A tertiary-prevention tool only"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-67",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "A hypertensive patient who stops tablets because they ‘don’t feel sick’ mainly shows:",
    "why": "Pharmacist educates on long-term stroke/MI risk to raise perceived threat.",
    "opts": [
      "High perceived severity",
      "Low perceived susceptibility (and often low severity) — hypertension is ‘silent’",
      "Perfect self-efficacy",
      "Maintenance stage"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-68",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Cues to action in pharmacy include:",
    "why": "Every refill encounter can be an external cue.",
    "opts": [
      "Ignoring refills",
      "Pharmacist reminders, pill-box alarms, family advice, or new symptoms",
      "Only surgery dates",
      "Only tax laws"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-69",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Theory of Planned Behaviour (Ajzen, 1991) says behaviour is best predicted by:",
    "why": "Perceived control can also affect behaviour directly when the patient lacks means/ability.",
    "opts": [
      "Hospital size",
      "Intention — shaped by attitude, subjective norms and perceived behavioural control",
      "Only genetics",
      "Only cost"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-70",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "In TPB, subjective norms are:",
    "why": "Pharmacy: mention family support and peer success stories.",
    "opts": [
      "Lab reference ranges",
      "Perceived social pressure from important others",
      "Tablet colours",
      "Ottawa action areas"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-71",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "A pharmacist who switches a patient to once-daily dosing and auto-refills is mainly improving which TPB pillar?",
    "why": "Also organisers. Attitude work = emphasise positive outcomes and address fears.",
    "opts": [
      "Subjective norms only",
      "Perceived behavioural control (make the behaviour feel doable)",
      "Primordial prevention",
      "Johari hidden self"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-72",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "In the Transtheoretical Model, precontemplation means:",
    "why": "Patient: ‘I don’t need to quit smoking; I’m fine.’ Uninformed, under-informed, or demoralised.",
    "opts": [
      "Already quit for 2 years",
      "No intention to change in the foreseeable future (usually the next 6 months)",
      "Planning action this week",
      "Only relapse"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-73",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Contemplation is characterised by:",
    "why": "‘I know I should take my meds, but I’m not sure it’s worth the side effects.’",
    "opts": [
      "Zero awareness",
      "Awareness + ambivalence — weighing pros and cons, no firm commitment yet",
      "6+ months of action",
      "Only policy change"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-74",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "A patient planning to quit smoking within 30 days (and maybe already bought a pill box) is in:",
    "why": "Preparation = concrete plan in the immediate future (usually next month). Ready for practical advice.",
    "opts": [
      "Precontemplation",
      "Contemplation",
      "Preparation",
      "Maintenance"
    ],
    "ans": 2
  },
  {
    "id": "health-education-and-promotion-75",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Action in TTM (medication adherence) is the patient who has taken medicines exactly as prescribed for:",
    "why": "Greatest time/energy commitment. After ≥6 months → maintenance (prevent relapse).",
    "opts": [
      "10 years",
      "Less than six months",
      "Never",
      "Only one dose"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-76",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Maintenance requires the healthy behaviour to have lasted at least:",
    "why": "Less tempted to relapse; growing confidence.",
    "opts": [
      "1 week",
      "1 month",
      "6 months",
      "10 years"
    ],
    "ans": 2
  },
  {
    "id": "health-education-and-promotion-77",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Stage-matched counselling: for PRECONTEMPLATION the pharmacist should mainly:",
    "why": "Do not waste technical training on someone not ready. Contemplation = decisional balance. Prep/Action = tools. Maintenance = relapse prevention.",
    "opts": [
      "Teach inhaler technique immediately",
      "Raise awareness of risks/benefits without being confrontational (consciousness-raising)",
      "Only give a pill organiser",
      "Discharge the patient"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-78",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Social Cognitive Theory (Bandura) is built on triadic reciprocal determinism, meaning:",
    "why": "Belief in the drug (personal) ↔ adherence (behaviour) ↔ pharmacy accessibility (environment).",
    "opts": [
      "Only genes matter",
      "Personal factors, behaviour and environment continuously influence each other",
      "Only hospitals matter",
      "Only taxes matter"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-79",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "In SCT, the single most important predictor of medication adherence is:",
    "why": "Belief you can perform the behaviour even under stress/obstacles.",
    "opts": [
      "Tablet colour",
      "Self-efficacy",
      "Hospital logo",
      "NHIS logo only"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-80",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "A pharmacist who has the patient demonstrate insulin-pen technique step by step is building self-efficacy via:",
    "why": "Other SCT tools: vicarious experience (peer stories), verbal persuasion (specific praise), environmental cues (large-print labels, alarms).",
    "opts": [
      "Only threats",
      "Mastery experiences",
      "Primordial tax",
      "Johari unknown self"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-81",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "An integrated pharmacy strategy on the Group 1 slide uses models in this order of jobs:",
    "why": "Result: active listening, motivational interviewing, shared decision-making — provider of care, not just products.",
    "opts": [
      "TTM to build skill, SCT to time the message",
      "HBM+TPB to assess barriers/intention; TTM to time the message; SCT to build skill/confidence",
      "Only HBM forever",
      "Only posters"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-82",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Modern health promotion shifts focus from individual behaviour alone to the ‘causes of the causes’, meaning:",
    "why": "Aim is empowerment through multisectoral collaboration.",
    "opts": [
      "Only bacteria",
      "Social, economic and environmental factors",
      "Only tablet names",
      "Only surgery lists"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-83",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "A NORMATIVE need is:",
    "why": "Felt/expressed = what the community identifies or seeks. Comparative = gaps vs similar populations.",
    "opts": [
      "What the community itself says it wants",
      "Defined by experts against established standards",
      "A gap vs a similar population only",
      "A hospital budget"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-84",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Asset mapping in needs assessment means:",
    "why": "Modern assessments look at assets as well as deficits.",
    "opts": [
      "Listing only diseases",
      "Uncovering community strengths — local leaders and existing social networks — not only problems",
      "Only counting hospital beds",
      "Only lab reagents"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-85",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "PRECEDE-PROCEED is used to understand:",
    "why": "Planning framework for health-promotion programmes.",
    "opts": [
      "Only Ottawa years",
      "Predisposing, enabling and reinforcing factors",
      "Only amino-acid pKa",
      "Only Rx parts"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-86",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "A GOAL versus an OBJECTIVE:",
    "why": "Example goal: ‘Improving heart health in the elderly.’",
    "opts": [
      "They are identical",
      "A goal is the long-term vision; objectives are specific measurable milestones",
      "Objectives are always vague",
      "Goals must be finished in 1 day"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-87",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "PROCESS objectives measure:",
    "why": "Impact = immediate knowledge/attitude/intention change. Outcome = long-term health status (incidence, mortality).",
    "opts": [
      "20-year mortality only",
      "Delivery of activities — workshops held, materials distributed",
      "Only genetics",
      "Only tertiary rehab"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-88",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "IMPACT objectives measure:",
    "why": "Do not confuse with outcome (long-term disease/death rates) or process (what you delivered).",
    "opts": [
      "Only national GDP",
      "Immediate changes in knowledge, attitudes or behavioural intentions after an intervention",
      "Only building construction",
      "Only life expectancy in 50 years"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-89",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "SMART objectives are:",
    "why": "Example: increase hypertensive patients using pill organisers by 20% by 31 Dec 2027.",
    "opts": [
      "Silent, Mild, Average, Random, Temporary",
      "Specific, Measurable, Achievable, Relevant, Time-bound",
      "Surgical, Medical, Acute, Rapid, Tertiary",
      "Social, Mental, Artistic, Rural, Taxable"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-90",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "The socio-ecological model says implementation should target:",
    "why": "Individual = coaching. Interpersonal = peers/support groups. Community/policy = smoke-free zones, workplace wellness.",
    "opts": [
      "Only the individual",
      "Individual, interpersonal, AND community/policy levels",
      "Only genes",
      "Only one poster"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-91",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Without cultural competence, even a scientifically sound programme will likely:",
    "why": "Adapt language, delivery and content to cultural norms and literacy.",
    "opts": [
      "Always succeed",
      "Fail to engage the target population",
      "Replace NHIS",
      "Cure malaria overnight"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-92",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "FORMATIVE evaluation happens:",
    "why": "Process = during implementation (reach, attendance, fidelity). Impact = immediate knowledge/behaviour. Outcome = long-term health status.",
    "opts": [
      "50 years later only",
      "During development — pilot-testing materials and refining programme logic",
      "Only after death rates fall",
      "Never"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-93",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "PROCESS evaluation tracks:",
    "why": "Evaluation is a continuous loop — justifies funding and lets you pivot.",
    "opts": [
      "Only national cancer mortality in 20 years",
      "Reach, attendance and adherence to the plan during implementation",
      "Only genetics",
      "Only tablet colour"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-94",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "In the ‘My Health, My Meds’ case, non-adherence was driven mainly by:",
    "why": "Short-term: 80% using an organiser/reminder by month 6. Long-term: raise PDC (Proportion of Days Covered) 15% in 12 months.",
    "opts": [
      "Drug cost only",
      "Complex dosing schedules and forgetfulness — so they used organisers, SMS alerts and MTM",
      "Lack of pharmacies in the country",
      "Ottawa Charter being unknown"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-95",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "PDC in the adherence campaign means:",
    "why": "Paired with clinical markers (BP) plus subjective self-report/interviews.",
    "opts": [
      "Pharmacy Degree Certificate",
      "Proportion of Days Covered — an objective refill-based adherence metric",
      "Primary Disease Clinic",
      "Public Disease Code"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-96",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Key takeaways for programme success include all EXCEPT:",
    "why": "Use data to refine in real time. Evidence-based but flexible.",
    "opts": [
      "Plan sustainability / exit strategy from day one",
      "Equity first — reach those with greatest need, not just the easiest",
      "Stakeholder buy-in so the community is partnered with, not ‘done to’",
      "Skip evaluation if the poster looks nice"
    ],
    "ans": 3
  },
  {
    "id": "health-education-and-promotion-97",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Health-promotion interventions are designed at which set of levels?",
    "why": "Good health is not achieved by individuals alone — families, communities and governments must work together.",
    "opts": [
      "Only the laboratory",
      "Individual, interpersonal, community, organisational and policy",
      "Only tertiary ICU",
      "Only international courts"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-98",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Individual-level intervention is mainly:",
    "why": "Goal: empower the person to make informed decisions. Also mental-health / stress sessions.",
    "opts": [
      "A national sugar tax",
      "One-to-one or small-group counselling on personal behaviour and knowledge (e.g. diabetes diet/meds)",
      "Building a motorway",
      "Only IRS spraying"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-99",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Parents encouraging fruit instead of junk food, or friends supporting a quit attempt, is:",
    "why": "Also HIV/AIDS peer education; workplace walking / quit-smoking groups. Goal: normalise healthy behaviour.",
    "opts": [
      "Only primordial vaccine policy",
      "Interpersonal intervention (family and peer influence)",
      "Tertiary rehab only",
      "Johari unknown self"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-100",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "A team offering free BP screening plus health talks in a neighbourhood is:",
    "why": "Goal: raise health literacy and access, and foster community ownership.",
    "opts": [
      "Only a national Act of Parliament",
      "Community outreach — needs assessment + local partnerships",
      "Only individual counselling",
      "Only a laboratory SOP"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-101",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "A university annual staff/student screening, gym memberships, or school meal + PE programmes are:",
    "why": "Goal: healthy environment, productivity, less illness.",
    "opts": [
      "Only Ottawa 1986 text",
      "Organisational / workplace (or school) health programmes",
      "Only tertiary stroke rehab",
      "Only TPB norms"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-102",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Ghana’s NHIS, public smoking bans and taxes on sugar-sweetened drinks are:",
    "why": "Protect whole populations, reduce inequalities, support access.",
    "opts": [
      "Individual counselling only",
      "National health policies / healthy public policy",
      "Only Johari Window",
      "Only SCT mastery"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-103",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "WHO describes healthy public policy as policy that:",
    "why": "Aims: equity, supportive environments, access to essential services.",
    "opts": [
      "Ignores all sectors except hospitals",
      "Puts health on the agenda of policymakers across all sectors and levels",
      "Bans community pharmacists",
      "Replaces education"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-104",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Principles of healthy public policy on the slide include all EXCEPT:",
    "why": "Citizens should participate; education, agriculture, transport, housing and health should work together.",
    "opts": [
      "Equity and participation",
      "Intersectoral action and sustainability",
      "Accountability for health impacts of decisions",
      "Leaving citizens out of policy forever"
    ],
    "ans": 3
  },
  {
    "id": "health-education-and-promotion-105",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "A Health Impact Assessment is:",
    "why": "Other strategies: evidence-based decisions, community engagement, advocacy, legislation.",
    "opts": [
      "A lipid panel",
      "Evaluating how a proposed policy may affect public health before/as it is made",
      "A tertiary rehab score",
      "A flashcard"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-106",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Ghana examples of healthy public policy listed include all EXCEPT:",
    "why": "Also policies for clean water / sanitation.",
    "opts": [
      "NHIS / NHIA",
      "Tobacco-control regulations and school feeding",
      "Expanded immunisation and maternal-child health initiatives",
      "Banning all health education in schools"
    ],
    "ans": 3
  },
  {
    "id": "health-education-and-promotion-107",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Listed challenges to healthy public policy include:",
    "why": "Also lack of public awareness.",
    "opts": [
      "Too much data and unlimited money",
      "Limited finance, political interference, conflicting interests, weak implementation, poor data, cultural barriers",
      "Ottawa being too new",
      "Pharmacists having no patients"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-108",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Malaria is caused by Plasmodium parasites. In Ghana the most common and dangerous species is:",
    "why": "Transmitted by the bite of an infected female Anopheles mosquito, mainly dusk to dawn.",
    "opts": [
      "P. vivax only",
      "P. falciparum",
      "P. malariae only",
      "Trypanosoma"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-109",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Groups at greatest risk of severe malaria in Ghana are:",
    "why": "Affects all ages, but these groups bear the worst burden.",
    "opts": [
      "Only healthy athletes",
      "Children under 5, pregnant women, and people with weak immunity",
      "Only men over 80 in Europe",
      "Only pharmacists"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-110",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "A key behavioural risk factor for malaria is:",
    "why": "Peak biting is at night. Outdoor dusk-to-dawn activity without protection is another risk.",
    "opts": [
      "Using an LLIN every night",
      "Inconsistent use of insecticide-treated nets (owning a net but not sleeping under it, or using a torn/expired net)",
      "Covering water pots",
      "Wearing long sleeves at dusk"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-111",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Stopping antimalarials when fever improves is dangerous because:",
    "why": "Poor adherence is a listed behavioural risk.",
    "opts": [
      "It always cures faster",
      "Remaining parasites survive → relapse and contributes to drug resistance",
      "It is recommended by WHO",
      "It prevents anaemia"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-112",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Delayed care-seeking / self-medication for fever, chills and headache increases risk of:",
    "why": "Seek care within 24–48 hours of symptoms.",
    "opts": [
      "Milder disease only",
      "Severe anaemia, convulsions, organ failure and death",
      "Better immunity forever",
      "Shorter parasite life"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-113",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Environmental determinants that favour malaria in Ghana include:",
    "why": "Transmission rises during/after rainy seasons.",
    "opts": [
      "Snow and frost",
      "Warm humid climate (about 25–30 °C), rainfall, and stagnant water (puddles, blocked drains, uncovered storage)",
      "Deserts only",
      "High-altitude glaciers"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-114",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Social determinants that raise malaria risk include:",
    "why": "Open eaves / thatched roofs give mosquitoes easy indoor access.",
    "opts": [
      "High health literacy only",
      "Low health literacy, poor housing (open eaves, no screens), and poverty (cannot buy nets/repellents or travel to a facility)",
      "Screened windows only",
      "Free ACTs for all always"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-115",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "The most effective personal protection listed is:",
    "why": "Also: clear standing water, repellents/IRS, long sleeves and light-coloured clothing at dusk.",
    "opts": [
      "Eating more sugar",
      "Sleeping under a properly hung long-lasting insecticidal net (LLIN) every night",
      "Leaving doors open",
      "Storing water uncovered"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-116",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Confirmed malaria should be treated promptly with:",
    "why": "RDTs confirm infection; ACTs reduce severity and transmission.",
    "opts": [
      "Any leftover antibiotic",
      "Recommended ACTs after diagnosis (e.g. RDT)",
      "Aspirin only",
      "Cough syrup"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-117",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Vector-control programmes listed for Ghana include:",
    "why": "Health-system strengthening: subsidised tests/drugs, CHWs, IPTp and SMC.",
    "opts": [
      "Only counselling posters",
      "Mass LLIN distribution, indoor residual spraying (IRS), and larvicide in high-risk areas",
      "Only tertiary rehab",
      "Only NHIS ID cards"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-118",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "IPTp and SMC in the malaria strategy refer to:",
    "why": "Part of health-system strengthening with trained community health workers.",
    "opts": [
      "Insulin pens",
      "Preventive medicines — Intermittent Preventive Treatment in pregnancy, and Seasonal Malaria Chemoprevention",
      "Ottawa action areas",
      "TPB pillars"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-119",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Interpersonal communication is:",
    "why": "Includes voice, facial expression, body language and gestures. Used to assess, teach, explain care and comfort.",
    "opts": [
      "Only written exams",
      "The process of exchanging information, ideas and feelings through verbal or non-verbal means (often face-to-face)",
      "Only radio adverts",
      "Only legislation"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-120",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "On the lecture, the impact of communication is generated roughly as:",
    "why": "It is not just what is said — how it is said and the non-verbal message matter most.",
    "opts": [
      "90% words, 5% tone, 5% body",
      "Words 7%, voice tone 38%, body language 55%",
      "100% words",
      "50% words, 50% laws"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-121",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Elements of interpersonal communication listed are:",
    "why": "Diagram: sender → message → receiver, with feedback returning.",
    "opts": [
      "Only the stethoscope",
      "Communicators, message, feedback, channel, noise, context",
      "Only Ottawa’s five areas",
      "Only SMART letters"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-122",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "The four principles of interpersonal communication are that it is:",
    "why": "You cannot ‘un-say’ something; meaning depends on context.",
    "opts": [
      "Optional, reversible, simple, context-free",
      "Inescapable, irreversible, complicated and contextual",
      "Only written, only legal, only loud, only short",
      "Always one-way"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-123",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "In the Johari Window, the BLIND self is information:",
    "why": "Open = known to self and others. Hidden = known to self, unknown to others. Unknown = known to neither.",
    "opts": [
      "You and others both know",
      "Others know about you, but you do not",
      "Only you know",
      "Nobody knows"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-124",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "In the Johari Window, information you know but others do not is the:",
    "why": "Counselling often helps a patient move hidden concerns (side-effect fear, stigma) into the open self.",
    "opts": [
      "Open self",
      "Blind self",
      "Hidden self",
      "Unknown self"
    ],
    "ans": 2
  },
  {
    "id": "health-education-and-promotion-125",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "GATHER, listed on the counselling lecture outline, stands for:",
    "why": "Lesson 5 outline — a stepwise counselling approach (common in family-planning / health counselling).",
    "opts": [
      "Give, Argue, Test, Hide, Exit, Run",
      "Greet, Ask, Tell, Help, Explain, Return",
      "Goal, Asset, Tax, Hospital, Exam, Rx",
      "Germ, Antigen, Toxin, Host, Enzyme, RNA"
    ],
    "ans": 1
  },
  {
    "id": "health-education-and-promotion-126",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "REDI, listed on the counselling lecture outline, stands for:",
    "why": "Lesson 5 outline — another structured counselling process alongside GATHER.",
    "opts": [
      "Rapport-building, Exploration, Decision-making, Implementing the decision",
      "Random, Emergency, Drug, Injection",
      "Read, Eat, Draw, Ignore",
      "Rehab, Exercise, Diet, Insulin only"
    ],
    "ans": 0
  },
  {
    "id": "health-education-and-promotion-127",
    "course": "health-education-and-promotion",
    "topic": "All topics",
    "type": "obj",
    "q": "Interactive communication with patients about condition or treatment is described as:",
    "why": "Nurses/pharmacists use it to gather information, teach, explain care and support.",
    "opts": [
      "A monologue only",
      "Dialogue — not just language used, but tone, face, gestures and body language",
      "Only a poster",
      "Only a law"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-128",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "Which suffix indicates an alkene in IUPAC nomenclature?",
    "why": "Alkanes end -ane (single bonds only). Alkenes end -ene (C=C). Alkynes end -yne (C≡C). Alcohols often -ol.",
    "opts": [
      "–ane",
      "–ene",
      "–yne",
      "–ol"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-129",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "The root 'hept-' refers to a main carbon chain of how many carbons?",
    "why": "Carbon roots: meth1 eth2 prop3 but4 pent5 hex6 hept7 oct8 non9 dec10. Hept- = 7 carbons.",
    "opts": [
      "6",
      "7",
      "8",
      "9"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-130",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "What determines the PARENT chain in alkene naming?",
    "why": "For alkenes the parent chain MUST include the double bond — even if a longer chain without C=C exists.",
    "opts": [
      "The longest chain overall",
      "The chain containing the C=C double bond",
      "The chain with most alkyl groups",
      "The chain with halogens"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-131",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "Which disubstituted alkene isomer is generally MORE stable?",
    "why": "Trans is usually more stable than cis because bulky groups are farther apart → less steric strain.",
    "opts": [
      "Cis",
      "Trans",
      "Both are equal",
      "Depends on temperature"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-132",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "In E/Z nomenclature based on Cahn-Ingold-Prelog priority rules, 'Z' (zusammen) means:",
    "why": "Z = zusammen = “same side”: the two HIGH CIP-priority groups are on the same side of the double bond. E = opposite.",
    "opts": [
      "High-priority groups on opposite sides",
      "High-priority groups on the same side",
      "Low-priority groups on opposite sides",
      "Triple bond present"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-133",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "What is the initial stage of free-radical halogenation of alkanes?",
    "why": "Free-radical halogenation order: Initiation (light splits X₂) → Propagation (chain) → Termination (radicals combine).",
    "opts": [
      "Propagation",
      "Initiation",
      "Termination",
      "Elimination"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-134",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "What reagent/condition is required to initiate halogenation of alkanes?",
    "why": "Need light (hν) or heat to homolytically split Cl₂/Br₂ into radicals that start the chain.",
    "opts": [
      "Water",
      "Light (hν) or high heat",
      "Sodium hydroxide",
      "Acid catalyst"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-135",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "The multiplying prefix used for 3 identical substituents is:",
    "why": "Multiplying prefixes: di- (2), tri- (3), tetra- (4). They do NOT count when alphabetising names.",
    "opts": [
      "di-",
      "tri-",
      "tetra-",
      "penta-"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-136",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "When alphabetising substituents, which prefix IS included in the alphabetical order?",
    "why": "Ignore di-/tri-/tetra- when alphabetising, but iso- COUNTS (isopropyl sorts under I).",
    "opts": [
      "di-",
      "tri-",
      "iso-",
      "sec-"
    ],
    "ans": 2
  },
  {
    "id": "organic-chemistry-137",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "Complete combustion of methane yields which products?",
    "why": "Complete combustion of hydrocarbons → CO₂ + H₂O + heat. Incomplete can make CO or soot.",
    "opts": [
      "CO + H₂",
      "CO₂ + H₂O",
      "C + H₂O",
      "CH₃OH + H₂"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-138",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "An alkane containing 4 carbons in its parent chain is named:",
    "why": "4-carbon straight alkane = butane (but- root + -ane).",
    "opts": [
      "Propane",
      "Butane",
      "Pentane",
      "Ethane"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-139",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "The alkyl group (CH₃)₃C– is named:",
    "why": "(CH₃)₃C– is tert-butyl (t-Bu): central C bonded to three methyls.",
    "opts": [
      "Isopropyl",
      "sec-butyl",
      "tert-butyl",
      "n-butyl"
    ],
    "ans": 2
  },
  {
    "id": "organic-chemistry-140",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "In a cycloalkane with only ONE substituent, is a locant number required?",
    "why": "One substituent on a ring needs no number — all ring positions are equivalent until a second group appears.",
    "opts": [
      "Yes, always",
      "No, not required",
      "Only for halogens",
      "Only if 6 carbons"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-141",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "Pyrolysis (thermal cracking) of alkanes occurs at what temperature range?",
    "why": "Pyrolysis/cracking = heat alkanes ~400–600°C with no O₂ → smaller alkanes + alkenes + H₂ (industrial feedstock).",
    "opts": [
      "100–200°C",
      "400–600°C",
      "800–1000°C",
      "20–25°C"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-142",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "In IUPAC, how are halogens named as substituents?",
    "why": "As substituents: fluoro-, chloro-, bromo-, iodo- (not fluoride/chloride as the name).",
    "opts": [
      "fluoride, chloride, bromide",
      "fluoro, chloro, bromo, iodo",
      "halogeno-",
      "haloalkane-"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-143",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "Which alkene has the HIGHEST thermodynamic stability?",
    "why": "More alkyl groups on the C=C = more stable. Tetrasubstituted > tri > di (trans > cis) > mono > ethene.",
    "opts": [
      "Monosubstituted",
      "Disubstituted (cis)",
      "Trisubstituted",
      "Tetrasubstituted"
    ],
    "ans": 3
  },
  {
    "id": "organic-chemistry-144",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "What heat of hydrogenation value indicates a MORE stable alkene?",
    "why": "More stable alkene releases LESS heat on hydrogenation. Lower heat released = more stable starting alkene.",
    "opts": [
      "Higher heat released",
      "Lower heat released",
      "Zero heat released",
      "Negative pressure"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-145",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "What is the common name for 2-methyl-1,3-butadiene?",
    "why": "2-methyl-1,3-butadiene’s common name is isoprene — building block of natural rubber/terpenes.",
    "opts": [
      "Vinyl chloride",
      "Isoprene",
      "Acetylene",
      "Ethylene"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-146",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "What is the common name for ethene?",
    "why": "Ethene (IUPAC) = ethylene (common). Ethyne = acetylene.",
    "opts": [
      "Acetylene",
      "Ethylene",
      "Propylene",
      "Vinyl"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-147",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "What is the IUPAC ethenyl group commonly called?",
    "why": "The ethenyl group CH₂=CH– is commonly called vinyl.",
    "opts": [
      "Allyl",
      "Vinyl",
      "Phenyl",
      "Benzyl"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-148",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "The group CH₂=CHCH₂– is IUPAC prop-2-en-1-yl. What is its common name?",
    "why": "CH₂=CHCH₂– common name = allyl (IUPAC prop-2-en-1-yl).",
    "opts": [
      "Vinyl",
      "Allyl",
      "Isopropyl",
      "Isobutyl"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-149",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "Formal charge formula is:",
    "why": "Formal charge = valence e⁻ − lone-pair e⁻ − ½(bonding e⁻). Sum of FCs must equal overall charge.",
    "opts": [
      "Valence e⁻ − lone pair e⁻ − ½(bonding e⁻)",
      "Valence e⁻ + bonding e⁻",
      "Lone pair e⁻ − ½(valence e⁻)",
      "Bonds − lone pairs"
    ],
    "ans": 0
  },
  {
    "id": "organic-chemistry-150",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "When numbering a carbon chain with both a C=C bond and substituents, which takes priority for lowest number?",
    "why": "Give the double bond the lowest locant first — C=C beats alkyl/halogen substituents for numbering priority.",
    "opts": [
      "Substituents",
      "The C=C double bond",
      "Halogens",
      "Alkyl groups"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-151",
    "course": "organic-chemistry",
    "topic": "All topics",
    "type": "obj",
    "q": "In structural formulas, which hydrogens MUST be drawn explicitly?",
    "why": "In skeletal structures only C–H is hidden. Draw H on heteroatoms (–OH, –NH) explicitly.",
    "opts": [
      "Hydrogens on carbons",
      "Hydrogens on heteroatoms (e.g. –OH, –NH)",
      "Hydrogens on methyl groups",
      "All hydrogens"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-152",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the IUPAC name for a 7-carbon straight-chain alkane with no branches.",
    "why": "The exact answer is “heptane”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: 7 carbons = hept + ane.",
    "answer": "heptane",
    "hint": "7 carbons = hept + ane"
  },
  {
    "id": "organic-chemistry-153",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the IUPAC name: 5-carbon chain, double bond at C1, ethyl group at C2.",
    "why": "The exact answer is “2-ethyl-1-pentene”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: 2-ethyl + 1-pentene.",
    "answer": "2-ethyl-1-pentene",
    "hint": "2-ethyl + 1-pentene"
  },
  {
    "id": "organic-chemistry-154",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the IUPAC name: 4-carbon chain, double bonds at C1 and C3, methyl at C2.",
    "why": "The exact answer is “2-methyl-1,3-butadiene”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: Also known as isoprene.",
    "answer": "2-methyl-1,3-butadiene",
    "hint": "Also known as isoprene"
  },
  {
    "id": "organic-chemistry-155",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the IUPAC name: 6-carbon ring with one methyl substituent.",
    "why": "The exact answer is “methylcyclohexane”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: Single substituent on ring needs no number.",
    "answer": "methylcyclohexane",
    "hint": "Single substituent on ring needs no number"
  },
  {
    "id": "organic-chemistry-156",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the IUPAC name: 8C chain + methyl@C2 + ethyl@C5 + methyl@C6.",
    "why": "The exact answer is “5-ethyl-2,6-dimethyloctane”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: Alphabetical: ethyl before dimethyl.",
    "answer": "5-ethyl-2,6-dimethyloctane",
    "hint": "Alphabetical: ethyl before dimethyl"
  },
  {
    "id": "organic-chemistry-157",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the IUPAC name: 7C chain + Cl at C2 + methyl at C5.",
    "why": "The exact answer is “2-chloro-5-methylheptane”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: chloro before methyl.",
    "answer": "2-chloro-5-methylheptane",
    "hint": "chloro before methyl"
  },
  {
    "id": "organic-chemistry-158",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the IUPAC name: 6C chain + double bond at C2.",
    "why": "The exact answer is “2-hexene”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: 6 carbons + double bond at C2.",
    "answer": "2-hexene",
    "hint": "6 carbons + double bond at C2"
  },
  {
    "id": "organic-chemistry-159",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the IUPAC name for the substituent CH₃CH₂–",
    "why": "The exact answer is “ethyl”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: Ethane minus H.",
    "answer": "ethyl",
    "hint": "Ethane minus H"
  },
  {
    "id": "organic-chemistry-160",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the IUPAC name for acetylene (HC≡CH).",
    "why": "The exact answer is “ethyne”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: 2 carbons + triple bond.",
    "answer": "ethyne",
    "hint": "2 carbons + triple bond"
  },
  {
    "id": "organic-chemistry-161",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the IUPAC name: 3-carbon chain with a C≡C triple bond.",
    "why": "The exact answer is “propyne”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: 3 carbons + yne.",
    "answer": "propyne",
    "hint": "3 carbons + yne"
  },
  {
    "id": "organic-chemistry-162",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the IUPAC name: 4-carbon chain with a C≡C triple bond at C1.",
    "why": "The exact answer is “1-butyne”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: but-1-yne or 1-butyne.",
    "answer": "1-butyne",
    "hint": "but-1-yne or 1-butyne"
  },
  {
    "id": "organic-chemistry-163",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the IUPAC name: cyclopentane + ethyl@1 + methyl@3.",
    "why": "The exact answer is “1-ethyl-3-methylcyclopentane”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: ethyl gets C1 alphabetically.",
    "answer": "1-ethyl-3-methylcyclopentane",
    "hint": "ethyl gets C1 alphabetically"
  },
  {
    "id": "organic-chemistry-164",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the IUPAC name: 2-carbon chain with a C=C double bond.",
    "why": "The exact answer is “ethene”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: Ethylene = ethene.",
    "answer": "ethene",
    "hint": "Ethylene = ethene"
  },
  {
    "id": "organic-chemistry-165",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the IUPAC name: 3-carbon chain with a C=C double bond.",
    "why": "The exact answer is “propene”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: Propylene = propene.",
    "answer": "propene",
    "hint": "Propylene = propene"
  },
  {
    "id": "organic-chemistry-166",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Predict the inorganic byproduct: CH₄ + Cl₂ / UV light.",
    "why": "The exact answer is “hcl”. Type it cleanly — for organic names, hyphens/commas/spelling all count.",
    "answer": "hcl",
    "hint": "HCl"
  },
  {
    "id": "organic-chemistry-167",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Predict carbon product: CH₄ + Cl₂ / UV light.",
    "why": "The exact answer is “chloromethane”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: CH₃Cl / chloromethane.",
    "answer": "chloromethane",
    "hint": "CH₃Cl / chloromethane"
  },
  {
    "id": "organic-chemistry-168",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type IUPAC: 5C straight alkane.",
    "why": "The exact answer is “pentane”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: pent + ane.",
    "answer": "pentane",
    "hint": "pent + ane"
  },
  {
    "id": "organic-chemistry-169",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type IUPAC: 6C straight alkane.",
    "why": "The exact answer is “hexane”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: hex + ane.",
    "answer": "hexane",
    "hint": "hex + ane"
  },
  {
    "id": "organic-chemistry-170",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type IUPAC: 8C straight alkane.",
    "why": "The exact answer is “octane”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: oct + ane.",
    "answer": "octane",
    "hint": "oct + ane"
  },
  {
    "id": "organic-chemistry-171",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type IUPAC: 4C straight alkane.",
    "why": "The exact answer is “butane”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: but + ane.",
    "answer": "butane",
    "hint": "but + ane"
  },
  {
    "id": "organic-chemistry-172",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type name for (CH₃)₂CH– group.",
    "why": "The exact answer is “isopropyl”. Type it cleanly — for organic names, hyphens/commas/spelling all count.",
    "answer": "isopropyl",
    "hint": "isopropyl"
  },
  {
    "id": "organic-chemistry-173",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type name for (CH₃)₃C– group.",
    "why": "(CH₃)₃C– is tert-butyl (t-Bu): central C bonded to three methyls.",
    "answer": "tert-butyl",
    "hint": "tert-butyl"
  },
  {
    "id": "organic-chemistry-174",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type IUPAC: 5C chain, methyl branch on middle carbon.",
    "why": "The exact answer is “3-methylpentane”. Type it cleanly — for organic names, hyphens/commas/spelling all count.",
    "answer": "3-methylpentane",
    "hint": "3-methylpentane"
  },
  {
    "id": "organic-chemistry-175",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type common name of ethene.",
    "why": "The exact answer is “ethylene”. Type it cleanly — for organic names, hyphens/commas/spelling all count.",
    "answer": "ethylene",
    "hint": "ethylene"
  },
  {
    "id": "organic-chemistry-176",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type common name of ethyne.",
    "why": "The exact answer is “acetylene”. Type it cleanly — for organic names, hyphens/commas/spelling all count.",
    "answer": "acetylene",
    "hint": "acetylene"
  },
  {
    "id": "organic-chemistry-177",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type common name of 2-methyl-1,3-butadiene.",
    "why": "2-methyl-1,3-butadiene’s common name is isoprene — building block of natural rubber/terpenes.",
    "answer": "isoprene",
    "hint": "isoprene"
  },
  {
    "id": "organic-chemistry-178",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the 3 free-radical stages in order (use →).",
    "why": "The exact answer is “initiation → propagation → termination”. Type it cleanly — for organic names, hyphens/commas/spelling all count.",
    "answer": "initiation → propagation → termination",
    "hint": "Initiation → Propagation → Termination"
  },
  {
    "id": "organic-chemistry-179",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Combustion products of complete alkane burn?",
    "why": "The exact answer is “co2 + h2o”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: CO₂ + H₂O (+ heat).",
    "answer": "co2 + h2o",
    "hint": "CO₂ + H₂O (+ heat)"
  },
  {
    "id": "organic-chemistry-180",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Pyrolysis temperature range (°C) for alkanes?",
    "why": "Pyrolysis/cracking = heat alkanes ~400–600°C with no O₂ → smaller alkanes + alkenes + H₂ (industrial feedstock).",
    "answer": "400-600",
    "hint": "400–600°C"
  },
  {
    "id": "organic-chemistry-181",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type suffix for triple bond compounds.",
    "why": "The exact answer is “yne”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: -yne.",
    "answer": "yne",
    "hint": "-yne"
  },
  {
    "id": "organic-chemistry-182",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type suffix for double bond compounds.",
    "why": "The exact answer is “ene”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: -ene.",
    "answer": "ene",
    "hint": "-ene"
  },
  {
    "id": "organic-chemistry-183",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type formal charge formula words: valence minus lone pairs minus half bonding.",
    "why": "Formal charge = valence e⁻ − lone-pair e⁻ − ½(bonding e⁻). Sum of FCs must equal overall charge. Tip: FC = valence − LP − ½(bonding e⁻).",
    "answer": "valence - lone pair - 1/2 bonding",
    "hint": "FC = valence − LP − ½(bonding e⁻)"
  },
  {
    "id": "organic-chemistry-184",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type IUPAC: 6-ring with TWO methyls separated by one carbon (1,3).",
    "why": "The exact answer is “1,3-dimethylcyclohexane”. Type it cleanly — for organic names, hyphens/commas/spelling all count.",
    "answer": "1,3-dimethylcyclohexane",
    "hint": "1,3-dimethylcyclohexane"
  },
  {
    "id": "organic-chemistry-185",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type halogen substituent names order F Cl Br I as prefixes.",
    "why": "The exact answer is “fluoro chloro bromo iodo”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: fluoro-, chloro-, bromo-, iodo-.",
    "answer": "fluoro chloro bromo iodo",
    "hint": "fluoro-, chloro-, bromo-, iodo-"
  },
  {
    "id": "organic-chemistry-186",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type IUPAC vinyl group modern name.",
    "why": "The exact answer is “ethenyl”. Type it cleanly — for organic names, hyphens/commas/spelling all count. Tip: ethenyl (vinyl).",
    "answer": "ethenyl",
    "hint": "ethenyl (vinyl)"
  },
  {
    "id": "organic-chemistry-187",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Master pattern slots for every organic name:",
    "why": "Every IUPAC name slots: PREFIX (substituents) + LOCANT (numbers) + PARENT (chain length) + SUFFIX (main function).",
    "opts": [
      "Only suffix",
      "PREFIX + LOCANT + PARENT + SUFFIX",
      "Colour + smell",
      "Only molecular weight"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-188",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "If two chains tie for longest, pick the one with:",
    "why": "If two chains have equal length, choose the one with MORE substituents as the parent.",
    "opts": [
      "Fewer substituents",
      "MORE substituents",
      "More hydrogens",
      "Fewer branches always"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-189",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "For alkenes, parent chain MUST:",
    "why": "Alkene parent must contain the C=C even if that makes the chain shorter than another path.",
    "opts": [
      "Ignore the double bond",
      "Contain the C=C even if a longer chain exists",
      "Always be 6 carbons",
      "Start with halogen"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-190",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "‘iso-’ when alphabetising substituents:",
    "why": "Ignore di-/tri-/tetra- when alphabetising, but iso- COUNTS (isopropyl sorts under I).",
    "opts": [
      "Is ignored like di-",
      "COUNTS (isopropyl under i)",
      "Is illegal",
      "Only for rings"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-191",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Complete combustion of propane (C₃H₈) needs how many O₂ in the balanced equation C₃H₈ + ?O₂ → 3CO₂ + 4H₂O?",
    "why": "Balanced: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Count atoms both sides.",
    "opts": [
      "3",
      "4",
      "5",
      "6"
    ],
    "ans": 2
  },
  {
    "id": "organic-chemistry-192",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "In free-radical halogenation, light causes:",
    "why": "Light splits X–X so each atom gets one electron (homolysis) → two radicals. That’s initiation.",
    "opts": [
      "Heterolytic water split",
      "Homolytic cleavage of X₂ into radicals",
      "Ionic precipitation",
      "Only melting"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-193",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Trans alkenes are generally more stable than cis because:",
    "why": "Trans is usually more stable than cis because bulky groups are farther apart → less steric strain.",
    "opts": [
      "They are heavier",
      "Less steric strain (groups farther apart)",
      "They have more H always",
      "They are gases"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-194",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "CIP priority is based primarily on:",
    "why": "CIP priority: higher atomic number atom attached to the double-bond carbon ranks higher (Br > Cl > O > C > H).",
    "opts": [
      "Alphabetical name",
      "Atomic number (higher = higher priority)",
      "Colour",
      "Smell"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-195",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Carbon always forms how many bonds in stable organic molecules (tetravalent)?",
    "why": "Carbon is tetravalent in ordinary organic molecules: it forms 4 bonds.",
    "opts": [
      "2",
      "3",
      "4",
      "6"
    ],
    "ans": 2
  },
  {
    "id": "organic-chemistry-196",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Predicted bonds for oxygen (6 valence e⁻) = 8 − 6 =",
    "why": "Rule of thumb: bonds ≈ 8 − valence e⁻. Oxygen has 6 valence e⁻ → typically 2 bonds + 2 lone pairs.",
    "opts": [
      "1",
      "2",
      "3",
      "4"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-197",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "An alcohol has an OH group attached to which type of carbon?",
    "why": "Alcohols: OH on a saturated C (R–OH). Phenols: OH on an aromatic ring carbon (Ar–OH).",
    "opts": [
      "A carbon in a benzene ring only",
      "A saturated (alkyl) carbon",
      "Only a carbonyl carbon",
      "Only a triple-bond carbon"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-198",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "A phenol has an OH group attached to:",
    "why": "Phenols = OH connected to a carbon of a benzene ring. Parent compound: phenol, C₆H₅OH.",
    "opts": [
      "Any alkyl chain",
      "A carbon in a benzene ring",
      "Only methane",
      "Only a cyclohexane ring"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-199",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Classification of alcohols (1°, 2°, 3°) depends on the number of alkyl groups on the:",
    "why": "Primary/secondary/tertiary alcohols: count alkyl groups bonded to the carbinol carbon — the C that carries the –OH.",
    "opts": [
      "Oxygen atom",
      "Carbinol carbon (C bearing the OH)",
      "Farthest methyl group",
      "Benzene ring only"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-200",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "IUPAC naming of alcohols: the parent chain must contain the OH, and the suffix is:",
    "why": "Drop the -e of the parent alkane and add -ol (ethanol, propanol). Number so OH gets the lowest locant.",
    "opts": [
      "-ane",
      "-ene",
      "-ol",
      "-one"
    ],
    "ans": 2
  },
  {
    "id": "organic-chemistry-201",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "When both an OH group and a C=C double bond are present, which gets priority for the lower number?",
    "why": "–OH takes preference over C=C or C≡C for the lower number. Include both features in the name when possible.",
    "opts": [
      "The double bond always",
      "The –OH group",
      "Whichever is alphabetically first",
      "Neither — random"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-202",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "For cyclic alcohols, numbering always starts at:",
    "why": "In cyclic alcohols, the carbon with the OH is C1 — numbering starts there.",
    "opts": [
      "The methyl substituent",
      "The carbon bearing the –OH",
      "Any random carbon",
      "The largest substituent only"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-203",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Two hydroxyl groups on a molecule use which IUPAC suffix style?",
    "why": "Two OH → -diol; three → -triol. Adjacent 1,2-diols are often called 1,2-glycols. Many OH → polyols.",
    "opts": [
      "-ol only",
      "-diol",
      "-ene",
      "-al"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-204",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Lower alcohols dissolve in water mainly because of:",
    "why": "Polar O–H forms H-bonds with water. As the alkyl chain grows, solubility falls because the nonpolar part dominates.",
    "opts": [
      "Ionic bonds only",
      "Hydrogen bonding with water",
      "Being nonpolar gases",
      "Metallic bonding"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-205",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Compared with similar alkanes, alcohols have higher boiling points mainly due to:",
    "why": "H-bonding between alcohol molecules holds them together → elevated boiling point vs alkanes of similar mass.",
    "opts": [
      "Colour",
      "Intermolecular hydrogen bonding",
      "Being lighter always",
      "Having no oxygen"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-206",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Why is phenol more acidic than a typical alcohol (e.g. cyclohexanol)?",
    "why": "Phenoxide ArO⁻ delocalizes the negative charge by resonance into the ring. Alkoxide RO⁻ cannot — so phenols are stronger acids.",
    "opts": [
      "Phenol has more carbons",
      "The phenoxide ion is resonance-stabilized into the benzene ring",
      "Alcohols cannot lose H ever",
      "Phenol has no oxygen"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-207",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Electron-withdrawing substituents on a phenol make it:",
    "why": "E-withdrawing groups stabilize the phenoxide conjugate base → stronger acid. E-donating groups make phenols less acidic.",
    "opts": [
      "Less acidic",
      "More acidic",
      "Nonpolar only",
      "Unable to dissolve"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-208",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "The approximate pKₐ of 2,4,6-trinitrophenol is:",
    "why": "Ortho/para nitro groups greatly increase phenol acidity. 2,4,6-trinitrophenol pKₐ ≈ 0.6 — a very strong acid for a phenol.",
    "opts": [
      "16",
      "10",
      "0.6",
      "14"
    ],
    "ans": 2
  },
  {
    "id": "organic-chemistry-209",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Acid-catalyzed hydration of alkenes follows which regiochemistry?",
    "why": "H⁺/H₂O addition to C=C is Markovnikov. Primary alcohols (except ethanol) are not generally made this way.",
    "opts": [
      "Anti-Markovnikov only",
      "Markovnikov’s rule",
      "No rule",
      "Always 1° alcohols only"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-210",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Hydroboration–oxidation of an alkene gives net addition of water that is:",
    "why": "B₂H₆ then alkaline H₂O₂ → anti-Markovnikov hydration of the alkene.",
    "opts": [
      "Markovnikov",
      "Anti-Markovnikov",
      "No addition",
      "Only free-radical"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-211",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Lucas reagent is concentrated HCl plus which catalyst?",
    "why": "Lucas test: alcohol + conc. HCl + ZnCl₂ at room temperature. Cloudiness = alkyl chloride forming (insoluble).",
    "opts": [
      "NaOH",
      "ZnCl₂",
      "FeCl₃ only",
      "Pt metal"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-212",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "In the Lucas test, which class of alcohol reacts almost immediately?",
    "why": "3° alcohols → almost immediate cloudiness. 2° ~5 minutes. 1° — no reaction under Lucas conditions.",
    "opts": [
      "Primary",
      "Secondary",
      "Tertiary",
      "None of them"
    ],
    "ans": 2
  },
  {
    "id": "organic-chemistry-213",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Acid-catalyzed dehydration of alcohols to alkenes is easiest for:",
    "why": "Reactivity: 3° >> 2° > 1° (carbocation intermediate). 3° dehydrate readily; 1° need very harsh conditions.",
    "opts": [
      "Primary alcohols",
      "Secondary alcohols",
      "Tertiary alcohols",
      "Methanol only"
    ],
    "ans": 2
  },
  {
    "id": "organic-chemistry-214",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Oxidation of a secondary alcohol typically yields a:",
    "why": "2° alcohols oxidize to ketones (e.g. Na₂Cr₂O₇). 1° → aldehyde (PCC) or carboxylic acid (strong oxidants).",
    "opts": [
      "Carboxylic acid only",
      "Ketone",
      "Alkane",
      "Alkyne"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-215",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Which reagent selectively oxidizes a primary alcohol to an aldehyde (not carboxylic acid)?",
    "why": "PCC in dichloromethane stops at the aldehyde. Stronger oxidants (KMnO₄, dichromate) often go to carboxylic acid.",
    "opts": [
      "Hot KMnO₄ always",
      "PCC (pyridinium chlorochromate) in CH₂Cl₂",
      "Concentrated HCl only",
      "NaBH₄ only"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-216",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Conversion of 1° alcohols to alkyl chlorides often uses SOCl₂ because they are:",
    "why": "3° alcohols react readily with HCl/HBr. 1° (and many 2°) need SOCl₂ or PBr₃ (SN2-type conversion).",
    "opts": [
      "Always gases",
      "Resistant to simple HX compared with 3° alcohols",
      "More acidic than phenols always",
      "Unable to form C–O bonds"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-217",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "Alcohols can act as weak bases and be protonated by strong acids to give:",
    "why": "Weak Brønsted bases: ROH + H⁺ → ROH₂⁺ (oxonium ion). They are also weakly acidic → RO⁻ or ArO⁻ + H₃O⁺.",
    "opts": [
      "Carbanions",
      "Oxonium ions ROH₂⁺",
      "Only free radicals",
      "Alkynes"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-218",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "obj",
    "q": "As the carbon chain of an alcohol gets longer, water solubility generally:",
    "why": "Longer nonpolar alkyl portion dominates; H-bonding of one OH is not enough → solubility in water decreases.",
    "opts": [
      "Increases forever",
      "Decreases",
      "Stays identical always",
      "Becomes ionic"
    ],
    "ans": 1
  },
  {
    "id": "organic-chemistry-219",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the IUPAC name for CH₃OH.",
    "why": "CH₃OH = methanol (common: methyl alcohol).",
    "answer": "methanol",
    "hint": "1C + ol"
  },
  {
    "id": "organic-chemistry-220",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the IUPAC name for CH₃CH₂OH.",
    "why": "CH₃CH₂OH = ethanol (common: ethyl alcohol).",
    "answer": "ethanol",
    "hint": "2C + ol"
  },
  {
    "id": "organic-chemistry-221",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the IUPAC suffix used for alcohols (letters only, no dash).",
    "why": "IUPAC alcohols end in -ol (drop -e of alkane + ol).",
    "answer": "ol",
    "hint": "-ol"
  },
  {
    "id": "organic-chemistry-222",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the class of alcohol with THREE alkyl groups on the carbinol carbon (word or 3°).",
    "why": "3 alkyl groups on carbinol C → tertiary (3°) alcohol.",
    "answer": "tertiary",
    "hint": "tertiary / 3°"
  },
  {
    "id": "organic-chemistry-223",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the class of alcohol with ONE alkyl group on the carbinol carbon.",
    "why": "1 alkyl group on carbinol C → primary (1°) alcohol R–CH₂OH.",
    "answer": "primary",
    "hint": "primary / 1°"
  },
  {
    "id": "organic-chemistry-224",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Lucas test: type the catalyst formula mixed with conc. HCl.",
    "why": "Lucas reagent = conc. HCl + ZnCl₂.",
    "answer": "zncl2",
    "hint": "ZnCl₂"
  },
  {
    "id": "organic-chemistry-225",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the product functional group when a 2° alcohol is oxidized.",
    "why": "Secondary alcohols oxidize to ketones.",
    "answer": "ketone",
    "hint": "ketone"
  },
  {
    "id": "organic-chemistry-226",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the selective reagent abbreviation that oxidizes 1° alcohols to aldehydes.",
    "why": "PCC (pyridinium chlorochromate) in CH₂Cl₂ → aldehyde from 1° alcohol.",
    "answer": "pcc",
    "hint": "PCC"
  },
  {
    "id": "organic-chemistry-227",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the regiochemistry word for acid-catalyzed alkene hydration (Markovnikov or anti-Markovnikov).",
    "why": "Acid hydration of alkenes follows Markovnikov’s rule.",
    "answer": "markovnikov",
    "hint": "Markovnikov"
  },
  {
    "id": "organic-chemistry-228",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the regiochemistry of hydroboration–oxidation (one word: anti-Markovnikov).",
    "why": "Hydroboration–oxidation gives anti-Markovnikov addition of water.",
    "answer": "anti-markovnikov",
    "hint": "anti-Markovnikov"
  },
  {
    "id": "organic-chemistry-229",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the ion name for ArO⁻ from a phenol.",
    "why": "Phenol loses H⁺ → phenoxide ion ArO⁻ (resonance-stabilized).",
    "answer": "phenoxide",
    "hint": "phenoxide"
  },
  {
    "id": "organic-chemistry-230",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the ion name for RO⁻ from an alcohol.",
    "why": "Alcohol loses H⁺ → alkoxide ion RO⁻.",
    "answer": "alkoxide",
    "hint": "alkoxide"
  },
  {
    "id": "organic-chemistry-231",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type IUPAC name: 3-carbon chain with OH on the middle carbon.",
    "why": "Secondary C₃ alcohol = 2-propanol (propan-2-ol); common: isopropyl alcohol.",
    "answer": "2-propanol",
    "hint": "2-propanol / propan-2-ol"
  },
  {
    "id": "organic-chemistry-232",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "Type the parent name for C₆H₅OH (simplest ArOH).",
    "why": "C₆H₅OH is phenol — parent of the phenol class.",
    "answer": "phenol",
    "hint": "phenol"
  },
  {
    "id": "organic-chemistry-233",
    "course": "organic-chemistry",
    "topic": "Exact Naming & Reaction Prediction Drills",
    "type": "sub",
    "q": "In Lucas test, primary alcohols: react or no reaction?",
    "why": "1° alcohols do not react under Lucas conditions (room temp HCl/ZnCl₂).",
    "answer": "no reaction",
    "hint": "no reaction"
  },
  {
    "id": "medical-psychology-234",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "Human development’s THREE domains are:",
    "why": "Human development is studied in THREE domains: physical (body/brain/motor), cognitive (thinking/memory/language), and psychosocial (emotions/personality/relationships).",
    "opts": [
      "Biological, chemical, social",
      "Physical, cognitive, psychosocial",
      "Genetic, hormonal, cultural",
      "Oral, anal, phallic"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-235",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "Heredity (nature) is best defined as:",
    "why": "Nature/heredity = traits passed from parents through genes on chromosomes (height, eye colour, disease risk). Environment is everything outside that.",
    "opts": [
      "All external conditions affecting a person",
      "Transmission of traits from parents via genes",
      "Peer influence only",
      "Culture alone"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-236",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "Freud believed adult personality problems mainly result from:",
    "why": "Freud’s big claim: adult personality problems come from unresolved early childhood stages (fixation from overindulgence or frustration).",
    "opts": [
      "Genetics only",
      "Early life experiences & unresolved stages",
      "School failure",
      "Diet"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-237",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "Oral stage lasts approximately:",
    "why": "Oral stage = birth to ~1.5 years. Pleasure zone = mouth (feeding). Fixation later → smoking, nail-biting, overeating, dependency.",
    "opts": [
      "0–1.5 years",
      "1.5–3 years",
      "3–6 years",
      "6–puberty"
    ],
    "ans": 0
  },
  {
    "id": "medical-psychology-238",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "Anal stage primary focus is:",
    "why": "Anal stage (~1.5–3 yrs): libido focuses on bowel/bladder control. How parents handle toilet training shapes later control vs messiness traits.",
    "opts": [
      "Mouth & feeding",
      "Bladder & bowel control / toilet training",
      "Peer friendships",
      "Abstract logic"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-239",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "Phallic stage ages:",
    "why": "Phallic stage = ages 3–6. Genitals are the focus; this is when Oedipus/Electra dynamics appear.",
    "opts": [
      "0–1.5",
      "1.5–3",
      "3–6",
      "Puberty onward"
    ],
    "ans": 2
  },
  {
    "id": "medical-psychology-240",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "The Oedipus complex is characteristic of which stage?",
    "why": "Oedipus complex occurs in Freud’s phallic stage (about ages 3–6).",
    "opts": [
      "Oral",
      "Anal",
      "Phallic",
      "Latency"
    ],
    "ans": 2
  },
  {
    "id": "medical-psychology-241",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "Resolving Oedipus complex (~5–6 yrs) involves the child:",
    "why": "Oedipus complex occurs in Freud’s phallic stage (about ages 3–6).",
    "opts": [
      "Rejecting both parents",
      "Identifying with the same-sex parent",
      "Leaving home",
      "Entering formal operations"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-242",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "During Latency, libido is mostly:",
    "why": "Latency: sexual interests largely suppressed; energy goes to school, peers, skills.",
    "opts": [
      "Focused on feeding",
      "Focused on toilet training",
      "Suppressed / redirected to social & academic skills",
      "Fully mature genital"
    ],
    "ans": 2
  },
  {
    "id": "medical-psychology-243",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "Genital stage begins:",
    "why": "Genital stage starts at puberty: mature sexuality; pleasure source becomes someone outside the family. Goal = balance in life.",
    "opts": [
      "At birth",
      "At age 3",
      "At puberty",
      "Only after marriage"
    ],
    "ans": 2
  },
  {
    "id": "medical-psychology-244",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "Oral fixation may show as:",
    "why": "Stuck at oral stage (overfed or frustrated as infant) → adult habits around the mouth: smoking, nail-biting, overeating, dependency or aggression.",
    "opts": [
      "Perfect organization only",
      "Smoking, nail-biting, overeating issues",
      "Inability to walk",
      "Colour blindness"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-245",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "Erikson’s theory is best summarized as:",
    "why": "Erikson expanded Freud into the WHOLE lifespan: 8 psychosocial stages, each a crisis (e.g. Identity vs Role Confusion in teens).",
    "opts": [
      "5 body-zone stages only",
      "8 psychosocial stages across the lifespan",
      "4 cognitive stages only",
      "Moral dilemmas only"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-246",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "Piaget’s stage with abstract & hypothetical thinking (12+) is:",
    "why": "Piaget’s cognitive stages describe how children’s thinking develops.",
    "opts": [
      "Sensorimotor",
      "Preoperational",
      "Concrete operational",
      "Formal operational"
    ],
    "ans": 3
  },
  {
    "id": "medical-psychology-247",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "Vygotsky emphasized cognitive growth through:",
    "why": "Vygotsky stressed social interaction, culture, and the Zone of Proximal Development.",
    "opts": [
      "Genetics alone",
      "Libido fixation",
      "Social interaction and culture (ZPD)",
      "Toilet training"
    ],
    "ans": 2
  },
  {
    "id": "medical-psychology-248",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "Kohlberg’s theory mainly addresses:",
    "why": "Kohlberg mapped how people reason about right vs wrong — pre-conventional (punishment/reward) → conventional (rules) → post-conventional (universal ethics).",
    "opts": [
      "Motor skills",
      "Moral reasoning levels",
      "Sensory memory",
      "Prescription writing"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-249",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "“Erogenous zone” means:",
    "why": "Erogenous zone = the body area that is the pleasure focus of that Freud stage (mouth, anus, genitals…).",
    "opts": [
      "A legal district",
      "Body area that is the stage’s pleasure focus",
      "A type of neuron",
      "A disease theory"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-250",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "Fixation means:",
    "why": "Fixation = getting stuck at a stage because of too much gratification OR too much frustration; adult traits echo that stage.",
    "opts": [
      "Perfect stage completion",
      "Getting stuck at a stage due to overindulgence or frustration",
      "Forgetting everything",
      "Chunking data"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-251",
    "course": "medical-psychology",
    "topic": "Development / Freud",
    "type": "obj",
    "q": "Electra complex refers to:",
    "why": "Electra complex = girls’ parallel to Oedipus in the phallic stage (desire for father, rivalry with mother — term used in teaching Freud).",
    "opts": [
      "Boys’ rivalry with father",
      "Girls’ parallel dynamic to Oedipus",
      "Adult career choice",
      "Iconic memory"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-252",
    "course": "medical-psychology",
    "topic": "Memory",
    "type": "obj",
    "q": "Memory, per Woodworth & Marquis (1948), consists in:",
    "why": "Definition (Woodworth & Marquis): memory = remembering what was previously learned and using it later.",
    "opts": [
      "Only dreaming",
      "Remembering what was previously learned",
      "Only genetic recall",
      "Ignoring past experience"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-253",
    "course": "medical-psychology",
    "topic": "Memory",
    "type": "obj",
    "q": "Sensory (immediate) memory typically lasts:",
    "why": "Sensory/immediate memory lasts less than one second and is automatic.",
    "opts": [
      "Less than 1 second",
      "20–30 minutes",
      "Years",
      "Lifelong only"
    ],
    "ans": 0
  },
  {
    "id": "medical-psychology-254",
    "course": "medical-psychology",
    "topic": "Memory",
    "type": "obj",
    "q": "Iconic memory stores:",
    "why": "Iconic = visual sensory memory; Echoic = auditory; Haptic = touch.",
    "opts": [
      "Sounds",
      "Touch",
      "Visual information",
      "Facts only"
    ],
    "ans": 2
  },
  {
    "id": "medical-psychology-255",
    "course": "medical-psychology",
    "topic": "Memory",
    "type": "obj",
    "q": "Echoic memory stores:",
    "why": "Echoic memory stores sound briefly (slides sometimes misspell it ‘Econic’).",
    "opts": [
      "Visual images",
      "Auditory information",
      "Touch only",
      "Motor skills"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-256",
    "course": "medical-psychology",
    "topic": "Memory",
    "type": "obj",
    "q": "Haptic memory is for:",
    "why": "Haptic memory = sensory memory for TOUCH stimuli.",
    "opts": [
      "Smell",
      "Taste",
      "Touch stimuli",
      "Vision"
    ],
    "ans": 2
  },
  {
    "id": "medical-psychology-257",
    "course": "medical-psychology",
    "topic": "Memory",
    "type": "obj",
    "q": "Short-term memory lasts about:",
    "why": "STM lasts about 20–30 seconds; capacity improves with chunking.",
    "opts": [
      "1 ms",
      "20–30 seconds",
      "2 hours",
      "Forever"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-258",
    "course": "medical-psychology",
    "topic": "Memory",
    "type": "obj",
    "q": "Chunking primarily improves:",
    "why": "Chunking groups information so STM can hold more for longer.",
    "opts": [
      "Eye colour",
      "Short-term memory capacity/duration",
      "Bone density",
      "Blood type"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-259",
    "course": "medical-psychology",
    "topic": "Memory",
    "type": "obj",
    "q": "Declarative (explicit) memory is memory for:",
    "why": "Declarative/explicit = facts; procedural/implicit = skills/how-to.",
    "opts": [
      "How to ride a bike",
      "Specific facts/information",
      "Muscle stretch only",
      "Heart rate"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-260",
    "course": "medical-psychology",
    "topic": "Memory",
    "type": "obj",
    "q": "Procedural (implicit) memory examples include:",
    "why": "Procedural/implicit LTM = skills and how-to (riding a bike, reading) — often hard to put into words.",
    "opts": [
      "What you ate for breakfast",
      "Class lecture facts only",
      "Riding a bicycle / reading skill",
      "Listing capitals only"
    ],
    "ans": 2
  },
  {
    "id": "medical-psychology-261",
    "course": "medical-psychology",
    "topic": "Memory",
    "type": "obj",
    "q": "Encoding/Registration means:",
    "why": "Encoding/registration turns sensory input into codes/engrams for storage.",
    "opts": [
      "Deleting memories",
      "Translating sensory info into a coded form (engrams)",
      "Only recognition",
      "Only sleep"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-262",
    "course": "medical-psychology",
    "topic": "Memory",
    "type": "obj",
    "q": "RECALL vs RECOGNITION — which is true?",
    "why": "Recall produces info yourself; recognition accepts/rejects what you’re shown (like MCQ).",
    "opts": [
      "They are identical",
      "Recall produces material; recognition accepts/rejects it",
      "Recognition always fails",
      "Recall only works for smells"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-263",
    "course": "medical-psychology",
    "topic": "Memory",
    "type": "obj",
    "q": "Memory span increases between ages:",
    "why": "Memory span generally improves between ages 16–26; younger people usually remember better than the elderly.",
    "opts": [
      "1–5",
      "16–26",
      "40–50",
      "70–80"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-264",
    "course": "medical-psychology",
    "topic": "Memory",
    "type": "obj",
    "q": "Which is an INTRINSIC factor influencing memory?",
    "why": "Intrinsic = inside the person (sleep, age, will to learn, intelligence, emotions).",
    "opts": [
      "Distraction in the hall",
      "Amount of material printed",
      "Rest and sleep",
      "Monotonous textbook layout"
    ],
    "ans": 2
  },
  {
    "id": "medical-psychology-265",
    "course": "medical-psychology",
    "topic": "Memory",
    "type": "obj",
    "q": "Which is an EXTRINSIC factor?",
    "why": "Extrinsic = outside (distraction, teaching quality, amount of material).",
    "opts": [
      "Intelligence",
      "Will to learn",
      "Distraction",
      "Age"
    ],
    "ans": 2
  },
  {
    "id": "medical-psychology-266",
    "course": "medical-psychology",
    "topic": "Memory",
    "type": "obj",
    "q": "Three fundamental characteristics of memory are:",
    "why": "Memory nature: INPUT (form traces) → STORAGE (keep them temp/permanent) → OUTPUT (bring them back).",
    "opts": [
      "Oral, anal, phallic",
      "Input, storage, output",
      "CNS, PNS, ANS",
      "Trust, hope, will"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-267",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Talcott Parsons proposed the Sick Role in:",
    "why": "Talcott Parsons (1951) proposed the Sick Role within functionalism.",
    "opts": [
      "1948",
      "1951",
      "1975",
      "1977"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-268",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Which is a DUTY in Parsons’ Sick Role?",
    "why": "Talcott Parsons (1951) proposed the Sick Role within functionalism.",
    "opts": [
      "Be exempt from work",
      "Not be blamed for illness",
      "Must want to recover & seek medical help",
      "Ignore the doctor"
    ],
    "ans": 2
  },
  {
    "id": "medical-psychology-269",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "George Engel’s Biopsychosocial Model year:",
    "why": "George Engel (1977) integrated biological, psychological, and social dimensions.",
    "opts": [
      "1951",
      "1965",
      "1977",
      "1991"
    ],
    "ans": 2
  },
  {
    "id": "medical-psychology-270",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Biopsychosocial model integrates:",
    "why": "George Engel (1977) integrated biological, psychological, and social dimensions.",
    "opts": [
      "Only cells",
      "Biological, psychological, and social dimensions",
      "Only economics",
      "Only genetics"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-271",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Guttmacher (1979) said the biomedical model rejects:",
    "why": "Guttmacher (1979) attacked pure biomedical thinking: it pretends only pathogens/cells cause disease and ignores emotions/psychology.",
    "opts": [
      "Surgery",
      "Psychological and emotional variables in illness",
      "Germs",
      "X-rays"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-272",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Foster & Anderson (1978) — illness blamed on a witch is:",
    "why": "Three disease causation theories: personalistic, naturalistic, emotionalistic.",
    "opts": [
      "Naturalistic",
      "Emotionalistic",
      "Personalistic",
      "Techno-oriented"
    ],
    "ans": 2
  },
  {
    "id": "medical-psychology-273",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Naturalistic disease theory emphasizes:",
    "why": "Naturalistic = impersonal causes: germs, climate, body imbalance — not a witch targeting you.",
    "opts": [
      "Ancestral curses only",
      "Impersonal/systemic causes e.g. germs",
      "Only envy",
      "Only grief"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-274",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Emotionalistic theories claim disease can come from:",
    "why": "Emotionalistic = intense feelings (fright, grief, shock, envy) believed to cause illness.",
    "opts": [
      "Only bacteria",
      "Intense emotional experiences",
      "Vitamin C alone",
      "Gravity"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-275",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Twumasi (1975) disease management systems include all EXCEPT:",
    "why": "Twumasi (1975): traditional, orthodox/Western, and Chinese systems of disease management.",
    "opts": [
      "Traditional",
      "Orthodox/scientific",
      "Chinese method",
      "Martian crystal healing"
    ],
    "ans": 3
  },
  {
    "id": "medical-psychology-276",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Traditional African healing is described as holistic because it considers:",
    "why": "Traditional African healing is holistic because diagnosis/treatment cover physical + social + psychological sides of the person.",
    "opts": [
      "Only the organ",
      "Social, psychological AND physical aspects",
      "Only lab values",
      "Only insurance"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-277",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Peter Conrad is associated with:",
    "why": "Conrad is known for medicalization — defining more human problems as medical.",
    "opts": [
      "Sick role",
      "Medicalization",
      "ZPD",
      "Stream of consciousness"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-278",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Foucault’s “medical gaze” refers to:",
    "why": "Foucault’s medical gaze objectifies the body as a site of disease and social control.",
    "opts": [
      "Compassionate listening only",
      "Objectifying the body as a site of disease",
      "Pharmacy inventory",
      "Internet browsing"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-279",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Disease vs Illness — Disease is:",
    "why": "Disease = objective pathology (lab/diagnosis). Illness = lived experience of symptoms. Sickness = social role society grants.",
    "opts": [
      "Only feelings",
      "Objective pathological condition",
      "Social role only",
      "Always fake"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-280",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Sickness in sociology mainly means:",
    "why": "Sickness = the social role (e.g. sick leave) that society recognizes when someone is ill — not just the lab result.",
    "opts": [
      "Lab diagnosis alone",
      "The social role society recognizes when someone is ill",
      "Only pain score",
      "Only fever"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-281",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Functionalism views good health as:",
    "why": "Functionalism: society needs healthy members. Too much illness = roles fail = social dysfunction.",
    "opts": [
      "Irrelevant to society",
      "Essential for society’s smooth functioning",
      "Only a private luxury",
      "A fashion trend"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-282",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Conflict theory on health emphasizes:",
    "why": "Conflict theory: class/race/gender inequality produces unequal disease risk and unequal healthcare quality.",
    "opts": [
      "Everyone has equal care",
      "Inequality shapes health and healthcare quality",
      "Only genes matter",
      "Only weather"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-283",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Appiah-Kubi (1979) discussed witchcraft in relation to:",
    "why": "Personalistic = active agent (witch, spirit, sorcerer) causes illness.",
    "opts": [
      "Malaria vaccines",
      "Infertility / misfortune (personalistic)",
      "CPU design",
      "IUPAC naming"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-284",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Mueller et al.: religion may affect health through:",
    "why": "Mueller et al.: religion can affect health via psychosocial, behavioral, and physiological pathways.",
    "opts": [
      "Only superstition",
      "Psychosocial, behavioral, and physiological mechanisms",
      "Only surgery",
      "Only placebo sugar"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-285",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Spiritual history is best taken:",
    "why": "Take a spiritual history at new patient visits or admission — not every routine visit — and don’t force religion on nonreligious patients.",
    "opts": [
      "Every 5 minutes",
      "At new patient evaluation or hospital admission",
      "Never",
      "Only on birthdays"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-286",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "McIntire (1991) said medical sociology studies doctors as:",
    "why": "McIntire (1991): medical sociology studies doctors as a social class AND the rules linking medicine with society.",
    "opts": [
      "Only technicians",
      "A social class + medical community–society interactions",
      "Only surgeons",
      "Only nurses"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-287",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Melchert (2007) argued biopsychosocial dimensions are:",
    "why": "Biopsychosocial = biological + psychological + social dimensions intertwined. Patient’s experience matters; they shouldn’t be a passive object.",
    "opts": [
      "Fully separate",
      "Inextricably intertwined",
      "Irrelevant",
      "Alphabetical"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-288",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Opoku (1978): traditional prevention/cure includes:",
    "why": "Opoku (1978): African traditional care uses herbs/roots, ritual cleansing, sacrifices; plant knowledge comes from observing nature.",
    "opts": [
      "Only MRI",
      "Herbs, roots, ritual cleansing, sacrifices",
      "Only antibiotics",
      "Only chemotherapy"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-289",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "In functionalism, poor medical care is “dysfunctional” because:",
    "why": "Poor medical care is dysfunctional because sick people can’t return to roles and healthy people become more vulnerable — society suffers.",
    "opts": [
      "It looks bad on TV",
      "Ill people struggle to return to roles; healthy may become ill",
      "Doctors dislike holidays",
      "Hospitals are too quiet"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-290",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Social constructionism argues illness is:",
    "why": "Social constructionism: what counts as “illness” is shaped by culture/power, not pure biology alone (e.g. homosexuality once labelled a disorder).",
    "opts": [
      "Only bacteria",
      "Also defined by society/culture, not purely biology",
      "Never real",
      "Only genetic"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-291",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Irving Zola is a proponent of ideas about:",
    "why": "Zola: medicine expands as social control by redefining social problems as medical ones.",
    "opts": [
      "Alkene stability",
      "Medicine as social control / expanding medical definitions",
      "Nephron filtration only",
      "Echoic memory only"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-292",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Modern psychology’s formal start is usually dated to 1879 when:",
    "why": "Wundt’s 1879 Leipzig lab is the conventional start of modern experimental psychology (structuralism/introspection).",
    "opts": [
      "Freud published Interpretation of Dreams",
      "Wundt opened the first psychology lab in Leipzig",
      "Watson published Behaviourism",
      "Rogers invented client-centred therapy"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-293",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Structuralists studied the mind mainly using:",
    "why": "Structuralists broke consciousness into elements using introspection — subjects reported their own mental experiences (not verifiable like modern methods).",
    "opts": [
      "fMRI",
      "Introspection",
      "Skinner boxes only",
      "Gene sequencing"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-294",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "William James is most associated with which school?",
    "why": "James founded American functionalism: study what the mind does and how behaviour helps adaptation, not just mental structure.",
    "opts": [
      "Structuralism",
      "Functionalism",
      "Behaviourism",
      "Gestalt"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-295",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Functionalists mainly ask:",
    "why": "Functionalism asks about function/purpose of mind and behaviour for survival and everyday adaptation.",
    "opts": [
      "What chemicals make dreams?",
      "What does the mind DO / how does behaviour help adaptation?",
      "How many neurons exist?",
      "What is the atomic number of carbon?"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-296",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "‘Stream of consciousness’ is linked to:",
    "why": "William James described consciousness as a continuous flowing stream, not static pieces.",
    "opts": [
      "B.F. Skinner",
      "William James",
      "Ivan Pavlov",
      "Max Wertheimer"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-297",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "John Dewey is a major proponent of:",
    "why": "Dewey helped launch functionalism at Chicago and stressed learning through experience and adaptation.",
    "opts": [
      "Radical behaviourism only",
      "Functionalism (learning through experience)",
      "Only psychoanalysis",
      "Only neuroscience"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-298",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Gestalt psychology’s key claim is:",
    "why": "Gestalt: the whole percept is greater than the sum of sensory parts (holistic organisation).",
    "opts": [
      "Only reinforcement matters",
      "The whole is greater than the sum of its parts",
      "Mind has only three boxes",
      "There is no perception"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-299",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "The phi phenomenon (apparent motion) is associated with:",
    "why": "Wertheimer’s phi phenomenon shows apparent motion from flashing lights — classic Gestalt evidence.",
    "opts": [
      "Skinner",
      "Max Wertheimer",
      "Pavlov",
      "Engel"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-300",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Wolfgang Köhler is known for studying:",
    "why": "Köhler studied insight learning (“aha!”) in chimpanzees, not trial-and-error alone.",
    "opts": [
      "Toilet training only",
      "Insight learning in chimpanzees",
      "Client-centred therapy only",
      "The sick role"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-301",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Which is a Gestalt law of perceptual organization?",
    "why": "Closure: the mind fills gaps to complete incomplete shapes as wholes.",
    "opts": [
      "Extinction",
      "Closure",
      "Id",
      "Superscription"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-302",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Figure–ground organization means:",
    "why": "Figure–ground: we separate the focal object (figure) from the background (ground).",
    "opts": [
      "Only hearing music",
      "Brain separates focal object (figure) from surrounding (ground)",
      "Only punishment works",
      "Genes ignore environment"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-303",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Founder of behaviourism is:",
    "why": "John B. Watson founded behaviourism: psychology should study only observable, measurable behaviour.",
    "opts": [
      "Freud",
      "John B. Watson",
      "Rogers",
      "Wertheimer"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-304",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Pavlov is famous for:",
    "why": "Pavlov discovered classical conditioning: learning by association (e.g., bell + food → salivation).",
    "opts": [
      "Operant lever pressing",
      "Classical conditioning (dogs / association)",
      "Client-centred therapy",
      "Multiple intelligences"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-305",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "In classical conditioning, extinction means:",
    "why": "Extinction: the conditioned response weakens when the CS is repeatedly presented without the US.",
    "opts": [
      "First learning stage",
      "Conditioned response weakens over time",
      "Adding punishment always",
      "IQ test creation"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-306",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Thorndike’s Law of Effect states:",
    "why": "Thorndike: behaviours followed by satisfying outcomes are more likely to be repeated.",
    "opts": [
      "Only genetics matter",
      "Behaviours followed by satisfying outcomes are likely repeated",
      "Mind has no structure",
      "Memory lasts 1 ms only"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-307",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Operant conditioning is most associated with:",
    "why": "Skinner developed operant conditioning — behaviour shaped by consequences (reinforcement/punishment).",
    "opts": [
      "Wundt",
      "B.F. Skinner",
      "Wertheimer",
      "Maslow only"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-308",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Giving praise for good grades is an example of:",
    "why": "Positive reinforcement adds something pleasant to increase a behaviour.",
    "opts": [
      "Positive punishment",
      "Positive reinforcement",
      "Negative punishment",
      "Extinction only"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-309",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Taking away a phone to reduce bad behaviour is:",
    "why": "Negative punishment removes something enjoyable to decrease a behaviour.",
    "opts": [
      "Positive reinforcement",
      "Negative reinforcement",
      "Negative punishment",
      "Classical acquisition"
    ],
    "ans": 2
  },
  {
    "id": "medical-psychology-310",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Little Albert experiment demonstrated:",
    "why": "Watson classically conditioned fear of a white rat by pairing it with a loud noise.",
    "opts": [
      "Insight in chimps",
      "Classical conditioning of fear in a child (Watson)",
      "Operant reinforcement only",
      "Multiple intelligences"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-311",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "A major WEAKNESS of behaviourism is that it:",
    "why": "It largely ignores thoughts, emotions, and other internal mental processes.",
    "opts": [
      "Is never scientific",
      "Ignores thoughts and emotions",
      "Only studies dreams",
      "Rejects all experiments"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-312",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Freud’s psychoanalysis emphasizes:",
    "why": "Psychoanalysis focuses on unconscious desires, conflicts, and childhood influences.",
    "opts": [
      "Only observable lever presses",
      "Unconscious desires and conflicts",
      "Only IQ scores",
      "Only nutrition"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-313",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "In Freud’s model, the Superego represents:",
    "why": "Superego = morals, values, conscience; Id = pleasure now; Ego = reality balancer.",
    "opts": [
      "Immediate pleasure only",
      "Morals and values",
      "Only muscle memory",
      "Only sensory icons"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-314",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Humanistic psychology is associated with:",
    "why": "Rogers and Maslow took a positive view of free will and growth (vs Freud’s drives / behaviourism’s mechanism).",
    "opts": [
      "Watson & Pavlov only",
      "Carl Rogers and Abraham Maslow",
      "Only Wundt",
      "Only Twumasi"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-315",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Cognitive psychology is best defined as the study of:",
    "why": "Cognitive psychology studies mental processes: perception, memory, attention, language, problem-solving, reasoning.",
    "opts": [
      "Only bones",
      "Mental processes (memory, attention, language, problem-solving…)",
      "Only family income",
      "Only bacteria"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-316",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "George Miller (1956) is famous for:",
    "why": "Miller’s famous paper: working memory capacity is about 7 ± 2 chunks.",
    "opts": [
      "Sick Role",
      "Magical number 7±2 working memory limit",
      "Oedipus complex ages",
      "Biopsychosocial model year"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-317",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Atkinson & Shiffrin’s multi-store model includes:",
    "why": "Multi-store model: sensory → short-term → long-term memory stores (1968).",
    "opts": [
      "Only dreams",
      "Sensory, short-term, and long-term stores",
      "Only id/ego/superego",
      "Only 8 Gardner types"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-318",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Ulric Neisser is known for:",
    "why": "Neisser helped define cognitive psychology; perception is active construction of reality — not urea chemistry!",
    "opts": [
      "Coining/promoting cognitive psychology; perception as active construction",
      "Founding behaviourism with Little Albert",
      "Discovering classical conditioning in dogs",
      "Proposing the Sick Role in 1951"
    ],
    "ans": 0
  },
  {
    "id": "medical-psychology-319",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Bartlett’s schema idea says memory is:",
    "why": "Memory is reconstructive and shaped by prior knowledge (schemas), not a perfect tape recording.",
    "opts": [
      "A perfect tape recorder",
      "Reconstructive and shaped by prior knowledge",
      "Impossible",
      "Only genetic"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-320",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Constructivism claims learners:",
    "why": "Learners actively build knowledge from experience and interaction — not empty vessels filled by lectures.",
    "opts": [
      "Are empty containers filled by lectures only",
      "Actively construct knowledge from experience & interaction",
      "Never use prior knowledge",
      "Learn only by punishment"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-321",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Bruner’s three modes of representation in order are:",
    "why": "Enactive (action) → Iconic (images) → Symbolic (language/symbols).",
    "opts": [
      "Symbolic → Iconic → Enactive",
      "Enactive → Iconic → Symbolic",
      "Only formal operational",
      "Oral → Anal → Phallic"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-322",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Vygotsky’s constructivism is especially:",
    "why": "Social constructivism: culture, language, MKO, and ZPD drive development.",
    "opts": [
      "Only biological stages with zero social input",
      "Social — culture, language, MKO, ZPD",
      "Only radical solipsism with no teachers",
      "Only operant boxes"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-323",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Sternberg’s successful intelligence has three components:",
    "why": "Three parts: analytical, creative, and practical thinking.",
    "opts": [
      "Oral, anal, phallic",
      "Analytical, creative, practical",
      "Id, ego, id again",
      "LAN, WAN, MAN"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-324",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Gardner proposed approximately how many multiple intelligences?",
    "why": "Gardner’s multiple intelligences theory proposes at least eight distinct intelligences.",
    "opts": [
      "2",
      "4",
      "At least 8",
      "20 exactly always"
    ],
    "ans": 2
  },
  {
    "id": "medical-psychology-325",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "An architect strongest in mental maps likely shows high:",
    "why": "Visual-spatial intelligence = accurate perception of space and mental maps.",
    "opts": [
      "Musical intelligence only",
      "Visual-spatial intelligence",
      "Only naturalistic",
      "Only punishment sensitivity"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-326",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Emotional intelligence (Mayer & Salovey) involves:",
    "why": "Mayer & Salovey: monitor emotions in self/others and use that info to guide thinking and action.",
    "opts": [
      "Only solving algebra",
      "Monitoring own/others’ emotions and using them to guide thinking/action",
      "Only muscle mass",
      "Only blood type"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-327",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Wechsler defined intelligence as capacity to:",
    "why": "Wechsler: global capacity to think rationally, act purposefully, and deal effectively with the environment.",
    "opts": [
      "Only memorize lists",
      "Think rationally, act purposefully, deal effectively with environment",
      "Only dream",
      "Only salivate to bells"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-328",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "A weakness of functionalism noted in your Group 2 slides is:",
    "why": "Criticisms include teleological fallacy and paying less attention to the structure of mind.",
    "opts": [
      "It only uses fMRI",
      "Teleological fallacy / may ignore structure of mind",
      "It never discusses adaptation",
      "It rejects all methods"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-329",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Gestalt therapy (Fritz Perls) emphasizes:",
    "why": "Fritz Perls: here-and-now awareness, personal responsibility, integrate conflicting parts.",
    "opts": [
      "Only childhood toilet training",
      "Here-and-now awareness and personal responsibility",
      "Only classical extinction curves",
      "Only NHIS forms"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-330",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "psychology studies three linked ideas:",
    "why": "mental processes, experiences, and behaviour.",
    "opts": [
      "Only bones, blood, bile",
      "Mental processes, experiences, and behaviour",
      "Only income, tax, GDP",
      "Only alkanes, alkenes, alkynes"
    ],
    "ans": 1
  },
  {
    "id": "medical-psychology-331",
    "course": "medical-psychology",
    "topic": "Medical Sociology",
    "type": "obj",
    "q": "Cognitive neuroscience grounds cognition in:",
    "why": "It links cognition to brain mechanisms (imaging, lesions, plasticity).",
    "opts": [
      "Only folklore",
      "Neural/brain mechanisms (imaging, lesions, plasticity)",
      "Only astrology",
      "Only reinforcement schedules"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-332",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "The rate-limiting enzyme of the TCA cycle is:",
    "why": "TCA rate-limit is mainly isocitrate dehydrogenase (also regulated strongly); it oxidatively decarboxylates isocitrate → α-KG.",
    "opts": [
      "Citrate Synthase",
      "Isocitrate Dehydrogenase",
      "α-Ketoglutarate DH",
      "Malate DH"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-333",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "The rate-limiting enzyme of the Pentose Phosphate Pathway (PPP) is:",
    "why": "PPP rate-limit = G6PD: first step makes NADPH. G6PD deficiency → low NADPH → RBC oxidative damage/hemolysis.",
    "opts": [
      "Transketolase",
      "Transaldolase",
      "Glucose-6-Phosphate Dehydrogenase (G6PD)",
      "6-Phosphogluconate DH"
    ],
    "ans": 2
  },
  {
    "id": "biochemistry-2-334",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Carbamoyl Phosphate Synthetase I (CPS-I) in the Urea Cycle absolutely requires which obligate allosteric activator?",
    "why": "Urea cycle rate-limit CPS-I needs obligate activator N-acetylglutamate (NAG). No NAG → CPS-I almost off.",
    "opts": [
      "ADP",
      "ATP",
      "N-acetylglutamate (NAG)",
      "Citrate"
    ],
    "ans": 2
  },
  {
    "id": "biochemistry-2-335",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Statin drugs (e.g. Atorvastatin) lower serum cholesterol by inhibiting which enzyme?",
    "why": "Statins competitively inhibit HMG-CoA Reductase, the rate-limiting enzyme of cholesterol synthesis. ACC is for fatty acid synthesis; CPT-1 is for FA entry into mitochondria; LPL clears triglycerides from lipoproteins.",
    "opts": [
      "Acetyl-CoA Carboxylase (ACC)",
      "CPT-1",
      "HMG-CoA Reductase",
      "Lipoprotein Lipase (LPL)"
    ],
    "ans": 2
  },
  {
    "id": "biochemistry-2-336",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "G6PD deficiency impairs the production of which essential reducing equivalent?",
    "why": "G6PD makes NADPH. Without it RBCs can’t keep glutathione reduced → oxidative stress → hemolytic anemia (favism, primaquine…).",
    "opts": [
      "NADH",
      "FADH₂",
      "NADPH",
      "ATP"
    ],
    "ans": 2
  },
  {
    "id": "biochemistry-2-337",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Transketolase in the non-oxidative branch of PPP requires which vitamin derivative coenzyme?",
    "why": "Transketolase in non-oxidative PPP needs thiamine pyrophosphate (TPP, vit B1).",
    "opts": [
      "Biotin (B7)",
      "Thiamine Pyrophosphate (TPP / B1)",
      "Pyridoxal Phosphate (PLP / B6)",
      "Niacin (B3)"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-338",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Which lipoprotein is responsible for Reverse Cholesterol Transport?",
    "why": "HDL does reverse cholesterol transport — picks cholesterol from tissues back toward liver (“good” cholesterol).",
    "opts": [
      "VLDL",
      "LDL",
      "HDL",
      "Chylomicrons"
    ],
    "ans": 2
  },
  {
    "id": "biochemistry-2-339",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Which enzyme of the TCA cycle is bound directly to the inner mitochondrial membrane (Complex II)?",
    "why": "Succinate dehydrogenase = TCA enzyme AND Complex II of ETC; membrane-bound, makes FADH₂.",
    "opts": [
      "Isocitrate DH",
      "Succinate Dehydrogenase",
      "Fumarase",
      "Citrate Synthase"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-340",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "How many NADH molecules are produced per turn of the TCA cycle?",
    "why": "Each TCA turn yields 3 NADH + 1 FADH₂ + 1 GTP (≈ATP).",
    "opts": [
      "1",
      "2",
      "3",
      "4"
    ],
    "ans": 2
  },
  {
    "id": "biochemistry-2-341",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "The transport carrier required to move long-chain fatty acyl-CoA into mitochondria for β-oxidation is:",
    "why": "Long-chain fatty acyl-CoA enters mitochondria via the carnitine shuttle (CPT-1 is rate-control point).",
    "opts": [
      "Citrate",
      "Carnitine",
      "Malate",
      "Oxaloacetate"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-342",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "What is the rate-limiting enzyme of Fatty Acid Synthesis?",
    "why": "ACC (biotin-dependent) makes malonyl-CoA — rate-limiting step of FA synthesis.",
    "opts": [
      "HMG-CoA Reductase",
      "Acetyl-CoA Carboxylase (ACC)",
      "Fatty Acid Synthase",
      "CPT-1"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-343",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Acetyl-CoA Carboxylase (ACC) requires which vitamin coenzyme for CO₂ fixation?",
    "why": "Biotin (B7) is right because it matches the standard definition/fact for this topic. Not Thiamine (B1) or Riboflavin (B2). Remember the keyword in the question and link it to this exact answer.",
    "opts": [
      "Thiamine (B1)",
      "Biotin (B7)",
      "Riboflavin (B2)",
      "Folic Acid (B9)"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-344",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "What molecule acts as an allosteric inhibitor of CPT-1 to prevent simultaneous fatty acid synthesis and oxidation?",
    "why": "Long-chain fatty acyl-CoA enters mitochondria via the carnitine shuttle (CPT-1 is rate-control point).",
    "opts": [
      "Citrate",
      "Acetyl-CoA",
      "Malonyl-CoA",
      "Succinyl-CoA"
    ],
    "ans": 2
  },
  {
    "id": "biochemistry-2-345",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Where in the hepatocyte do the FIRST TWO steps of the Urea Cycle take place?",
    "why": "Urea cycle first two steps (CPS-I, OTC) are in the mitochondrial matrix; the rest are cytosolic.",
    "opts": [
      "Cytosol",
      "Mitochondrial Matrix",
      "Endoplasmic Reticulum",
      "Golgi Apparatus"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-346",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Where in the hepatocyte do the LAST THREE steps of the Urea Cycle take place?",
    "why": "After citrulline export, the last three urea-cycle steps run in the cytosol.",
    "opts": [
      "Cytosol",
      "Mitochondrial Matrix",
      "Lysosomes",
      "Peroxisomes"
    ],
    "ans": 0
  },
  {
    "id": "biochemistry-2-347",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Which lipoprotein carries dietary (exogenous) triglycerides from the intestine to peripheral tissues?",
    "why": "Chylomicrons carry dietary (exogenous) triglycerides from intestine to tissues.",
    "opts": [
      "LDL",
      "VLDL",
      "Chylomicrons",
      "HDL"
    ],
    "ans": 2
  },
  {
    "id": "biochemistry-2-348",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Which apolipoprotein acts as an essential cofactor for Lipoprotein Lipase (LPL)?",
    "why": "Apo C-II activates lipoprotein lipase (LPL) so TG can be hydrolyzed from chylomicrons/VLDL.",
    "opts": [
      "Apo A-I",
      "Apo B-100",
      "Apo C-II",
      "Apo E"
    ],
    "ans": 2
  },
  {
    "id": "biochemistry-2-349",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Which apolipoprotein is the primary structural protein found on LDL particles?",
    "why": "Apo B-100 is the main structural protein of VLDL/LDL and the ligand for LDL receptor.",
    "opts": [
      "Apo A-I",
      "Apo B-100",
      "Apo B-48",
      "Apo E"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-350",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Which apolipoprotein is specific to Chylomicrons synthesized in intestinal enterocytes?",
    "why": "Apo B-48 is unique to chylomicrons made in intestinal cells (shorter than B-100).",
    "opts": [
      "Apo B-48",
      "Apo B-100",
      "Apo A-I",
      "Apo C-II"
    ],
    "ans": 0
  },
  {
    "id": "biochemistry-2-351",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "The final reaction of the Urea Cycle hydrolyzes Arginine into Urea and:",
    "why": "Arginase hydrolyzes arginine → urea + ornithine. Ornithine restarts the cycle.",
    "opts": [
      "Citrulline",
      "Aspartate",
      "Ornithine",
      "Fumarate"
    ],
    "ans": 2
  },
  {
    "id": "biochemistry-2-352",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Which amino acid donates the SECOND nitrogen atom to form Urea?",
    "why": "One N of urea comes from ammonia (via CPS-I); the second N is donated by aspartate.",
    "opts": [
      "Glutamate",
      "Alanine",
      "Aspartate",
      "Glutamine"
    ],
    "ans": 2
  },
  {
    "id": "biochemistry-2-353",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "What is the most common hereditary defect of the Urea Cycle (X-linked recessive)?",
    "why": "OTC deficiency is the most common urea-cycle disorder and is X-linked.",
    "opts": [
      "CPS-I deficiency",
      "Ornithine Transcarbamylase (OTC) deficiency",
      "Arginase deficiency",
      "G6PD deficiency"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-354",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Isocitrate Dehydrogenase is allosterically ACTIVATED by high cellular levels of:",
    "why": "High ADP means low energy → turns on ICDH to run TCA and make more ATP.",
    "opts": [
      "ATP",
      "NADH",
      "ADP",
      "Succinyl-CoA"
    ],
    "ans": 2
  },
  {
    "id": "biochemistry-2-355",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Isocitrate Dehydrogenase is allosterically INHIBITED by high cellular levels of:",
    "why": "High ATP/NADH means energy is plentiful → slow TCA at ICDH.",
    "opts": [
      "ADP",
      "AMP",
      "ATP and NADH",
      "CoA-SH"
    ],
    "ans": 2
  },
  {
    "id": "biochemistry-2-356",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "α-Ketoglutarate Dehydrogenase complex requires how many coenzymes?",
    "why": "α-KGDH complex is like PDH: needs 5 cofactors — TPP, lipoate, CoA, FAD, NAD⁺.",
    "opts": [
      "1",
      "3",
      "5 (TPP, Lipoate, FAD, NAD⁺, CoA)",
      "7"
    ],
    "ans": 2
  },
  {
    "id": "biochemistry-2-357",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Primary gastric protease active at pH ~2 is:",
    "why": "Pepsin is right because it matches the standard definition/fact for this topic. Not Trypsin or Chymotrypsin. Remember the keyword in the question and link it to this exact answer.",
    "opts": [
      "Trypsin",
      "Chymotrypsin",
      "Pepsin",
      "Elastase"
    ],
    "ans": 2
  },
  {
    "id": "biochemistry-2-358",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Trypsin preferentially cleaves at:",
    "why": "Trypsin cuts after Arg or Lys. Chymotrypsin prefers aromatic residues (Phe/Tyr/Trp).",
    "opts": [
      "Phe, Tyr, Trp",
      "Arg and Lys",
      "Ala, Gly, Ser",
      "Any proline"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-359",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Chymotrypsin preferentially cleaves at:",
    "why": "Chymotrypsin (from chymotrypsinogen) cleaves after bulky aromatics: Phe, Tyr, Trp.",
    "opts": [
      "Arg and Lys",
      "Phe, Tyr, Trp",
      "Only Met",
      "Only Gly"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-360",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Zymogens are:",
    "why": "Zymogens = inactive enzyme precursors (trypsinogen etc.) so the pancreas doesn’t digest itself.",
    "opts": [
      "Active vitamins",
      "Inactive enzyme precursors",
      "DNA fragments",
      "Ketone bodies"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-361",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Ubiquitin tags proteins for destruction by the:",
    "why": "Ubiquitin tags unwanted proteins; the 26S proteasome chews them into peptides for recycling.",
    "opts": [
      "Ribosome",
      "26S proteasome",
      "Golgi only",
      "Mitochondrial matrix only"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-362",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "The ONLY two purely ketogenic amino acids are:",
    "why": "Only Lys and Leu are purely ketogenic — they make ketone/acetyl-CoA stuff, NEVER net glucose.",
    "opts": [
      "Ala and Ser",
      "Lysine and Leucine",
      "Glu and Gln",
      "Gly and Pro"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-363",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Amino acid catabolism in mammals occurs mainly in the:",
    "why": "Most amino-acid breakdown for fuel happens in the liver; N goes toward urea.",
    "opts": [
      "Skin",
      "Liver",
      "Bone",
      "Lens of eye only"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-364",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "First step of AA degradation is usually:",
    "why": "First step of AA degradation is usually removing the amino group (deamination/transamination) leaving a carbon skeleton.",
    "opts": [
      "Glycolysis",
      "Deamination (remove amino group)",
      "DNA replication",
      "β-oxidation only"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-365",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Pepsin works WHEN/WHERE?",
    "why": "Stomach acid environment (~pH 2) is right because it matches the standard definition/fact for this topic. Not Small intestine at pH 8 or Blood plasma only. Remember the keyword in the question and link it to this exact answer.",
    "opts": [
      "Small intestine at pH 8",
      "Stomach acid environment (~pH 2)",
      "Blood plasma only",
      "Mitochondria only"
    ],
    "ans": 1
  },
  {
    "id": "biochemistry-2-366",
    "course": "biochemistry-2",
    "topic": "All topics",
    "type": "obj",
    "q": "Pancreatic proteases are secreted as zymogens to protect:",
    "why": "Zymogens = inactive enzyme precursors (trypsinogen etc.) so the pancreas doesn’t digest itself.",
    "opts": [
      "The pancreas from self-digestion",
      "DNA from UV",
      "Bones from calcium",
      "Only RBCs"
    ],
    "ans": 0
  },
  {
    "id": "professional-development-367",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "Fasting Plasma Glucose (FPG) diagnostic of diabetes is:",
    "why": "Diabetes diagnostic FPG ≥ 7.0 mmol/L (126 mg/dL). (Impaired fasting is lower; know the cut-off cold.)",
    "opts": [
      "≥ 5.6 mmol/L",
      "≥ 6.1 mmol/L",
      "≥ 7.0 mmol/L (126 mg/dL)",
      "≥ 11.1 mmol/L"
    ],
    "ans": 2
  },
  {
    "id": "professional-development-368",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "HbA1c diagnostic threshold for diabetes mellitus is:",
    "why": "HbA1c ≥ 6.5% (48 mmol/mol) diagnoses diabetes — reflects ~2–3 months average glucose.",
    "opts": [
      "≥ 5.7%",
      "≥ 6.0%",
      "≥ 6.5% (48 mmol/mol)",
      "≥ 7.0%"
    ],
    "ans": 2
  },
  {
    "id": "professional-development-369",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "First-line oral monotherapy for Type 2 Diabetes is:",
    "why": "Metformin is first-line oral therapy for T2DM: lowers hepatic gluconeogenesis, weight-neutral/loss, low hypo risk alone.",
    "opts": [
      "Glibenclamide",
      "Metformin",
      "Pioglitazone",
      "Sitagliptin"
    ],
    "ans": 1
  },
  {
    "id": "professional-development-370",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "Which antidiabetic drug class carries the HIGHEST risk of hypoglycemia?",
    "why": "Sulfonylureas force insulin release regardless of glucose → highest hypo risk among common orals.",
    "opts": [
      "Biguanides",
      "DPP-4 inhibitors",
      "Sulfonylureas",
      "SGLT-2 inhibitors"
    ],
    "ans": 2
  },
  {
    "id": "professional-development-371",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "Unopened insulin vials must be stored at what temperature?",
    "why": "Unopened insulin: refrigerate 2–8°C. Never freeze. In-use pens often room temp up to ~28 days (product-specific).",
    "opts": [
      "-2°C to 0°C",
      "2°C to 8°C (refrigerated)",
      "15°C to 25°C",
      "30°C to 35°C"
    ],
    "ans": 1
  },
  {
    "id": "professional-development-372",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "After opening/starting an insulin pen, how long can it be stored at room temperature?",
    "why": "Once in use, many insulin pens/vials are OK at room temperature up to about 28 days — check each product.",
    "opts": [
      "7 days",
      "14 days",
      "Up to 28 days",
      "60 days"
    ],
    "ans": 2
  },
  {
    "id": "professional-development-373",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "Which insulin type can be administered INTRAVENOUSLY (IV) in diabetic ketoacidosis (DKA)?",
    "why": "Only regular/soluble insulin is used IV in DKA protocols. Basal analogues (glargine) are not for IV DKA drips.",
    "opts": [
      "Insulin Lispro",
      "Regular / Soluble Insulin",
      "NPH Insulin",
      "Insulin Glargine"
    ],
    "ans": 1
  },
  {
    "id": "professional-development-374",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "The time window for IV Alteplase (rt-PA) administration in acute ischemic stroke is:",
    "why": "IV rt-PA (alteplase) for ischemic stroke: treat within 4.5 hours of last known well (after hemorrhage excluded).",
    "opts": [
      "1.5 hours",
      "3.0 hours",
      "Within 4.5 hours of onset",
      "6.0 hours"
    ],
    "ans": 2
  },
  {
    "id": "professional-development-375",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "Before administering rt-PA for acute stroke, what diagnostic test is MANDATORY?",
    "why": "Non-contrast CT first: must rule out intracranial bleed before giving thrombolysis.",
    "opts": [
      "ECG",
      "Non-contrast CT scan",
      "Chest X-ray",
      "Echocardiogram"
    ],
    "ans": 1
  },
  {
    "id": "professional-development-376",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "Which antidiabetic drug class is contraindicated in NYHA Class III/IV Heart Failure?",
    "why": "TZDs (pioglitazone etc.) cause fluid retention — contraindicated in symptomatic HF (NYHA III/IV).",
    "opts": [
      "Biguanides",
      "Thiazolidinediones (TZDs)",
      "DPP-4 Inhibitors",
      "GLP-1 Agonists"
    ],
    "ans": 1
  },
  {
    "id": "professional-development-377",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "In the Rule of 15 for hypoglycemia, how many grams of simple carbs are given initially?",
    "why": "Rule of 15: give ~15 g fast carbs, wait 15 min, recheck glucose; repeat if still low.",
    "opts": [
      "5 grams",
      "10 grams",
      "15 grams",
      "30 grams"
    ],
    "ans": 2
  },
  {
    "id": "professional-development-378",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "Hypoglycemia is defined as a blood glucose less than:",
    "why": "Hypoglycemia generally < 3.9 mmol/L (70 mg/dL). Treat promptly — brain needs glucose.",
    "opts": [
      "3.0 mmol/L",
      "3.9 mmol/L (70 mg/dL)",
      "4.5 mmol/L",
      "5.0 mmol/L"
    ],
    "ans": 1
  },
  {
    "id": "professional-development-379",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "Which DPP-4 inhibitor requires NO renal dose adjustment?",
    "why": "Linagliptin is the DPP-4 inhibitor that usually needs no renal dose adjustment (biliary elimination).",
    "opts": [
      "Sitagliptin",
      "Saxagliptin",
      "Linagliptin",
      "Alogliptin"
    ],
    "ans": 2
  },
  {
    "id": "professional-development-380",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "What common side effect is specifically linked to SGLT-2 inhibitors due to glucosuria?",
    "why": "SGLT2i dump glucose in urine → more genital yeast infections and UTIs. Also volume depletion risk.",
    "opts": [
      "Lactic acidosis",
      "Genital mycotic infections & UTIs",
      "Pancreatitis",
      "Cough"
    ],
    "ans": 1
  },
  {
    "id": "professional-development-381",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "Rotating insulin injection sites prevents which anatomical complication?",
    "why": "Injecting the same spot → fatty lumps (lipohypertrophy) → erratic absorption. Rotate sites.",
    "opts": [
      "Lipohypertrophy",
      "Lactic acidosis",
      "Hypokalemia",
      "Peripheral neuropathy"
    ],
    "ans": 0
  },
  {
    "id": "professional-development-382",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "Which GLP-1 receptor agonist is administered once weekly and promotes significant weight loss?",
    "why": "Semaglutide (GLP-1 RA) can be once-weekly; strong glucose lowering and weight loss.",
    "opts": [
      "Metformin",
      "Semaglutide",
      "Gliclazide",
      "Sitagliptin"
    ],
    "ans": 1
  },
  {
    "id": "professional-development-383",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "What is the primary action of Metformin on hepatic glucose production?",
    "why": "Metformin’s main effect: reduce liver glucose output (gluconeogenesis). It is not an insulin secretagogue.",
    "opts": [
      "Increases glycogen breakdown",
      "Inhibits hepatic gluconeogenesis",
      "Stimulates insulin secretion",
      "Inhibits DPP-4"
    ],
    "ans": 1
  },
  {
    "id": "professional-development-384",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "Random plasma glucose diagnostic of DM when accompanied by classic symptoms is:",
    "why": "Random glucose ≥ 11.1 mmol/L (200 mg/dL) WITH classic symptoms can diagnose DM.",
    "opts": [
      "≥ 7.0 mmol/L",
      "≥ 8.5 mmol/L",
      "≥ 11.1 mmol/L (200 mg/dL)",
      "≥ 15.0 mmol/L"
    ],
    "ans": 2
  },
  {
    "id": "professional-development-385",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "Which of these insulins has a peakless 24-hour basal action profile?",
    "why": "Insulin glargine = long-acting basal, relatively peakless ~24 h profile. NPH is cloudy and peaks.",
    "opts": [
      "Lispro",
      "Regular",
      "NPH",
      "Glargine"
    ],
    "ans": 3
  },
  {
    "id": "professional-development-386",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "What is the appearance of NPH (Isophane) insulin?",
    "why": "NPH/isophane looks cloudy; must gently roll (not hard-shake to foam) before drawing.",
    "opts": [
      "Crystal clear",
      "Cloudy suspension",
      "Pink solution",
      "Yellowish"
    ],
    "ans": 1
  },
  {
    "id": "professional-development-387",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "When administering NPH insulin, what action must be taken immediately before drawing up?",
    "why": "Roll NPH between palms to resuspend. Vigorous shaking makes bubbles and dosing errors.",
    "opts": [
      "Vaporize it",
      "Shake vigorously",
      "Gently roll the vial between palms",
      "Heat in warm water"
    ],
    "ans": 2
  },
  {
    "id": "professional-development-388",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "What standard dose of Aspirin is recommended daily for secondary prevention of ischemic stroke?",
    "why": "Secondary stroke prevention often uses low-dose aspirin ~75–100 mg daily (unless contraindicated).",
    "opts": [
      "300-600 mg",
      "75-100 mg",
      "10-25 mg",
      "1000 mg"
    ],
    "ans": 1
  },
  {
    "id": "professional-development-389",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "What secondary stroke prevention drug is indicated if the patient has Atrial Fibrillation?",
    "why": "AF stroke prevention needs anticoagulation (warfarin/DOAC), not antiplatelet alone, when indicated by risk scores.",
    "opts": [
      "Aspirin alone",
      "Clopidogrel alone",
      "Oral Anticoagulant (Warfarin/DOAC)",
      "Simvastatin 10mg"
    ],
    "ans": 2
  },
  {
    "id": "professional-development-390",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "What is the Rx symbol on a prescription legally known as?",
    "why": "Rx is the superscription. Inscription = drug names/doses. Subscription = pharmacist directions. Signatura = patient directions.",
    "opts": [
      "Inscription",
      "Subscription",
      "Superscription",
      "Signatura"
    ],
    "ans": 2
  },
  {
    "id": "professional-development-391",
    "course": "professional-development",
    "topic": "All topics",
    "type": "obj",
    "q": "Which of the following is NOT one of the 5 Rights of Medication Administration?",
    "why": "5 Rights: patient, drug, dose, route, time (sometimes documentation too). “Right price” is not one of them.",
    "opts": [
      "Right Patient",
      "Right Drug",
      "Right Price",
      "Right Dose"
    ],
    "ans": 2
  },
  {
    "id": "human-physiology-392",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "In which nephron segment is 100% of filtered glucose and amino acids reabsorbed under normal conditions?",
    "why": "PCT reabsorbs ~100% of filtered glucose and amino acids (plus lots of Na⁺/water) under normal conditions.",
    "opts": [
      "Loop of Henle",
      "Proximal Convoluted Tubule (PCT)",
      "Distal Convoluted Tubule (DCT)",
      "Collecting Duct"
    ],
    "ans": 1
  },
  {
    "id": "human-physiology-393",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "The descending limb of the loop of Henle is uniquely:",
    "why": "Thin descending limb: water out (permeable to water), not pumping solutes the same way — concentrates tubular fluid.",
    "opts": [
      "Permeable to water, impermeable to solutes",
      "Impermeable to water, permeable to Na⁺",
      "Permeable to glucose",
      "Impermeable to all substances"
    ],
    "ans": 0
  },
  {
    "id": "human-physiology-394",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "The thick ascending limb of the loop of Henle actively reabsorbs solutes via which transporter?",
    "why": "Thick ascending limb uses NKCC2 to reabsorb Na⁺-K⁺-2Cl⁻; impermeable to water → diluting segment. Loop diuretics hit NKCC2.",
    "opts": [
      "SGLT-2",
      "Na⁺/K⁺ ATPase",
      "NKCC2 (Na⁺-K⁺-2Cl⁻)",
      "Aquaporin-1"
    ],
    "ans": 2
  },
  {
    "id": "human-physiology-395",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "Renin is secreted by which specialized cells in the kidney in response to low BP?",
    "why": "JG cells release renin when BP/Na delivery is low → RAAS cascade → angiotensin II / aldosterone raise BP.",
    "opts": [
      "Podocytes",
      "Parietal cells",
      "Juxtaglomerular (JG) cells",
      "Principal cells"
    ],
    "ans": 2
  },
  {
    "id": "human-physiology-396",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "Aldosterone acts on the DCT and collecting duct to promote:",
    "why": "Aldosterone → principal cells reabsorb Na⁺ (and water follows) and secrete K⁺/H⁺. Saves salt, can drop K⁺.",
    "opts": [
      "Na⁺ excretion & K⁺ reabsorption",
      "Na⁺ reabsorption & K⁺/H⁺ secretion",
      "Water excretion",
      "Glucose secretion"
    ],
    "ans": 1
  },
  {
    "id": "human-physiology-397",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "Antidiuretic Hormone (ADH) promotes water reabsorption by inserting which water channels into collecting duct cells?",
    "why": "ADH inserts AQP2 water channels in collecting duct → water reabsorbed → concentrated urine.",
    "opts": [
      "Aquaporin-1",
      "Aquaporin-2",
      "NKCC2",
      "SGLT-1"
    ],
    "ans": 1
  },
  {
    "id": "human-physiology-398",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "The resting membrane potential of a typical neuron is maintained at approximately:",
    "why": "Typical neuron RMP ≈ −70 mV, kept by leak channels + Na⁺/K⁺ ATPase (3 Na⁺ out / 2 K⁺ in).",
    "opts": [
      "+30 mV",
      "-50 mV",
      "-70 mV",
      "-90 mV"
    ],
    "ans": 2
  },
  {
    "id": "human-physiology-399",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "The Depolarization phase of a neuronal action potential is caused by rapid influx of:",
    "why": "Depolarization of AP = rapid Na⁺ influx through voltage-gated Na channels → membrane goes toward +30 mV.",
    "opts": [
      "K⁺",
      "Ca²⁺",
      "Na⁺",
      "Cl⁻"
    ],
    "ans": 2
  },
  {
    "id": "human-physiology-400",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "The Repolarization phase of an action potential is driven by efflux of:",
    "why": "Repolarization = K⁺ efflux through voltage-gated K channels → membrane potential falls back down.",
    "opts": [
      "Na⁺",
      "K⁺",
      "Ca²⁺",
      "HCO₃⁻"
    ],
    "ans": 1
  },
  {
    "id": "human-physiology-401",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "The auditory ossicle attached directly to the tympanic membrane (eardrum) is the:",
    "why": "Ossicle order: Malleus (on eardrum) → Incus → Stapes (on oval window). Malleus = hammer on tympanic membrane.",
    "opts": [
      "Stapes (Stirrup)",
      "Incus (Anvil)",
      "Malleus (Hammer)",
      "Cochlea"
    ],
    "ans": 2
  },
  {
    "id": "human-physiology-402",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "The auditory ossicle that rests against the oval window of the inner ear is the:",
    "why": "Stapes footplate pushes the oval window, sending pressure waves into cochlear fluid.",
    "opts": [
      "Malleus",
      "Incus",
      "Stapes",
      "Pinna"
    ],
    "ans": 2
  },
  {
    "id": "human-physiology-403",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "Which inner ear structure contains the Organ of Corti for hearing?",
    "why": "Cochlea houses the Organ of Corti — hair cells that convert fluid waves into nerve signals for hearing.",
    "opts": [
      "Semicircular canals",
      "Vestibule",
      "Cochlea",
      "Eustachian tube"
    ],
    "ans": 2
  },
  {
    "id": "human-physiology-404",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "Which inner ear structures detect dynamic head rotation and maintain balance?",
    "why": "Semicircular canals detect rotational head movements (angular acceleration) for balance.",
    "opts": [
      "Cochlea",
      "Semicircular Canals",
      "Tympanic membrane",
      "Eustachian tube"
    ],
    "ans": 1
  },
  {
    "id": "human-physiology-405",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "Which cells in the stomach gastric glands produce HCl and Intrinsic Factor?",
    "why": "Intrinsic = inside the person (sleep, age, will to learn, intelligence, emotions).",
    "opts": [
      "Chief cells",
      "Parietal cells",
      "G cells",
      "Mucous neck cells"
    ],
    "ans": 1
  },
  {
    "id": "human-physiology-406",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "Intrinsic Factor is required for the absorption of which vitamin in the terminal ileum?",
    "why": "Intrinsic = inside the person (sleep, age, will to learn, intelligence, emotions).",
    "opts": [
      "Vitamin A",
      "Vitamin C",
      "Vitamin D",
      "Vitamin B12"
    ],
    "ans": 3
  },
  {
    "id": "human-physiology-407",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "Stomach Chief cells secrete which zymogen precursor of pepsin?",
    "why": "Chief cells secrete pepsinogen; acid (and pepsin) convert it to pepsin for protein digestion.",
    "opts": [
      "Trypsinogen",
      "Pepsinogen",
      "Procarboxypeptidase",
      "Gastrin"
    ],
    "ans": 1
  },
  {
    "id": "human-physiology-408",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "Deficiency of ADH causes which disorder characterized by polyuria and dilute urine?",
    "why": "Diabetes insipidus = ADH problem (or kidney response) → huge volumes of dilute urine + thirst — not sugar diabetes.",
    "opts": [
      "Diabetes Mellitus Type 1",
      "Diabetes Mellitus Type 2",
      "Diabetes Insipidus",
      "Cushing Syndrome"
    ],
    "ans": 2
  },
  {
    "id": "human-physiology-409",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "What is the normal Glomerular Filtration Rate (GFR) in an adult?",
    "why": "Normal adult GFR ≈ 125 mL/min (~180 L/day filtered). Most is reabsorbed; urine is ~1–2 L/day.",
    "opts": [
      "12.5 mL/min",
      "50 mL/min",
      "~125 mL/min (~180 L/day)",
      "500 mL/min"
    ],
    "ans": 2
  },
  {
    "id": "human-physiology-410",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "What causes polyuria and polydipsia in uncontrolled diabetes mellitus?",
    "why": "In uncontrolled DM, excess glucose stays in tubule → holds water osmotically → polyuria and polydipsia.",
    "opts": [
      "Lack of aldosterone",
      "Osmotic diuresis due to unreabsorbed tubular glucose",
      "Excess ADH",
      "High protein intake"
    ],
    "ans": 1
  },
  {
    "id": "human-physiology-411",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "Which branch of the autonomic nervous system is responsible for 'Rest and Digest' functions?",
    "why": "Parasympathetic = rest-and-digest. Sympathetic = fight-or-flight.",
    "opts": [
      "Sympathetic",
      "Parasympathetic",
      "Somatic",
      "Central"
    ],
    "ans": 1
  },
  {
    "id": "human-physiology-412",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "What neurotransmitter is released by postganglionic parasympathetic nerve endings?",
    "why": "Postganglionic parasympathetic fibers release ACh onto organs (muscarinic receptors).",
    "opts": [
      "Norepinephrine",
      "Epinephrine",
      "Acetylcholine (ACh)",
      "Dopamine"
    ],
    "ans": 2
  },
  {
    "id": "human-physiology-413",
    "course": "human-physiology",
    "topic": "All topics",
    "type": "obj",
    "q": "What neurotransmitter is released by postganglionic sympathetic nerve endings?",
    "why": "Most postganglionic sympathetic fibers release norepinephrine (exceptions exist, e.g. sweat glands use ACh).",
    "opts": [
      "Acetylcholine",
      "Norepinephrine",
      "Serotonin",
      "GABA"
    ],
    "ans": 1
  },
  {
    "id": "information-technology-414",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "1st Generation computers (1940–1956) used which core technological component?",
    "why": "1st gen computers used vacuum tubes — huge, hot, unreliable. Then transistors (2nd), ICs (3rd), microprocessors (4th).",
    "opts": [
      "Transistors",
      "Vacuum Tubes",
      "Integrated Circuits",
      "Microprocessors"
    ],
    "ans": 1
  },
  {
    "id": "information-technology-415",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "2nd Generation computers (1956–1963) replaced vacuum tubes with:",
    "why": "2nd generation swapped vacuum tubes for transistors → smaller, cooler, more reliable.",
    "opts": [
      "Integrated Circuits",
      "Transistors",
      "Microprocessors",
      "Vacuum Relays"
    ],
    "ans": 1
  },
  {
    "id": "information-technology-416",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "Which computer generation introduced Integrated Circuits (ICs)?",
    "why": "3rd generation = integrated circuits (many transistors on one chip).",
    "opts": [
      "1st Generation",
      "2nd Generation",
      "3rd Generation",
      "4th Generation"
    ],
    "ans": 2
  },
  {
    "id": "information-technology-417",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "4th Generation computers are defined by which technological breakthrough?",
    "why": "4th generation = microprocessors (CPU on a chip, VLSI/ULSI).",
    "opts": [
      "Vacuum Tubes",
      "Transistors",
      "Integrated Circuits",
      "Microprocessors (VLSI/ULSI)"
    ],
    "ans": 3
  },
  {
    "id": "information-technology-418",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "Which computer memory is volatile and cleared when system power is turned off?",
    "why": "RAM is volatile: contents vanish when power is cut. ROM/SSD keep data without power.",
    "opts": [
      "ROM",
      "RAM",
      "SSD",
      "Hard Disk"
    ],
    "ans": 1
  },
  {
    "id": "information-technology-419",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "The CPU component responsible for executing mathematical and logical comparisons is the:",
    "why": "ALU (Arithmetic Logic Unit) does the math and logic comparisons. Control Unit sequences instructions.",
    "opts": [
      "Control Unit (CU)",
      "Arithmetic Logic Unit (ALU)",
      "Register",
      "BIOS"
    ],
    "ans": 1
  },
  {
    "id": "information-technology-420",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "The CPU component that fetches, decodes, and manages execution of instructions is the:",
    "why": "Control Unit fetches, decodes, and directs execution of instructions; ALU does the actual arithmetic.",
    "opts": [
      "ALU",
      "Control Unit (CU)",
      "Cache",
      "RAM"
    ],
    "ans": 1
  },
  {
    "id": "information-technology-421",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "A computer network covering a single building, home, or office room is classified as a:",
    "why": "LAN = Local Area Network — one room/building. MAN = city. WAN = countries/world (like the internet backbone).",
    "opts": [
      "WAN",
      "MAN",
      "LAN",
      "PAN"
    ],
    "ans": 2
  },
  {
    "id": "information-technology-422",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "A computer network spanning an entire metropolitan city is classified as a:",
    "why": "MAN = Metropolitan Area Network — spans a city. Bigger than LAN, smaller than WAN.",
    "opts": [
      "LAN",
      "MAN",
      "WAN",
      "PAN"
    ],
    "ans": 1
  },
  {
    "id": "information-technology-423",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "In which network topology does every node connect to a central switch or hub?",
    "why": "Personalistic = active agent (witch, spirit, sorcerer) causes illness.",
    "opts": [
      "Bus Topology",
      "Ring Topology",
      "Star Topology",
      "Mesh Topology"
    ],
    "ans": 2
  },
  {
    "id": "information-technology-424",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "Which network topology offers maximum redundancy and fault tolerance by connecting every node to every other node?",
    "why": "Mesh topology: many interconnections → best fault tolerance/redundancy (expensive).",
    "opts": [
      "Star Topology",
      "Mesh Topology",
      "Bus Topology",
      "Ring Topology"
    ],
    "ans": 1
  },
  {
    "id": "information-technology-425",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "Standalone self-replicating malware that spreads automatically across networks WITHOUT requiring human execution is a:",
    "why": "Worms self-replicate across networks without needing a host file or user click. Viruses need a host file + execution.",
    "opts": [
      "Virus",
      "Trojan Horse",
      "Worm",
      "Ransomware"
    ],
    "ans": 2
  },
  {
    "id": "information-technology-426",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "Malware that attaches to legitimate clean files and requires human execution to replicate is a:",
    "why": "Virus attaches to legitimate files and needs the user to run/open something to spread.",
    "opts": [
      "Worm",
      "Virus",
      "Phishing site",
      "Spyware"
    ],
    "ans": 1
  },
  {
    "id": "information-technology-427",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "Malware disguised as legitimate useful software to trick users into installation is a:",
    "why": "Trojan pretends to be useful software so you install it — then it does damage or opens a backdoor.",
    "opts": [
      "Worm",
      "Trojan Horse",
      "Rootkit",
      "Keylogger"
    ],
    "ans": 1
  },
  {
    "id": "information-technology-428",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "How many bits make up 1 Byte?",
    "why": "1 byte = 8 bits. That’s the standard unit for a single character in many encodings.",
    "opts": [
      "4",
      "8",
      "16",
      "32"
    ],
    "ans": 1
  },
  {
    "id": "information-technology-429",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "How many Bytes make up 1 Kilobyte (KB) in binary notation?",
    "why": "In classic binary computing: 1 KB = 1024 bytes (2¹⁰), not 1000.",
    "opts": [
      "500",
      "1000",
      "1024",
      "2048"
    ],
    "ans": 2
  },
  {
    "id": "information-technology-430",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "Which software category directly manages hardware resources and provides a user interface?",
    "why": "System software/OS manages hardware and provides the interface; apps (Word, games) sit on top.",
    "opts": [
      "Application Software",
      "System Software / Operating System",
      "Utility Software",
      "Firmware only"
    ],
    "ans": 1
  },
  {
    "id": "information-technology-431",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "Domain Name System (DNS) is responsible for:",
    "why": "DNS translates human names (google.com) into numeric IP addresses machines route with.",
    "opts": [
      "Encrypting network traffic",
      "Translating human domain names (google.com) to IP addresses",
      "Formatting Web pages",
      "Filtering spam emails"
    ],
    "ans": 1
  },
  {
    "id": "information-technology-432",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "What does the 'S' in HTTPS stand for?",
    "why": "HTTPS: the S = Secure — HTTP traffic encrypted (TLS), harder to eavesdrop/tamper.",
    "opts": [
      "System",
      "Secure",
      "Standard",
      "Server"
    ],
    "ans": 1
  },
  {
    "id": "information-technology-433",
    "course": "information-technology",
    "topic": "All topics",
    "type": "obj",
    "q": "The 3 core tenets of computer security in the CIA Triad are:",
    "why": "CIA triad: Confidentiality (only authorized eyes), Integrity (not altered), Availability (usable when needed).",
    "opts": [
      "Control, Inspection, Access",
      "Confidentiality, Integrity, Availability",
      "Computers, Internet, Algorithms",
      "Code, Interface, Authentication"
    ],
    "ans": 1
  },
  {
    "id": "communication-skills-434",
    "course": "communication-skills",
    "topic": "All topics",
    "type": "obj",
    "q": "'Anowa' was written by which prominent Ghanaian playwright?",
    "why": "Correct: Ama Ata Aidoo. Lock the name/term exactly — literature and writing questions reward precise recall of characters, titles, and structure labels.",
    "opts": [
      "Efua Sutherland",
      "Ama Ata Aidoo",
      "Buchi Emecheta",
      "Wole Soyinka"
    ],
    "ans": 1
  },
  {
    "id": "communication-skills-435",
    "course": "communication-skills",
    "topic": "All topics",
    "type": "obj",
    "q": "In 'Anowa', what practice by Kofi Ako causes Anowa's deep moral repulsion?",
    "why": "Correct: He bought and traded enslaved human beings. Lock the name/term exactly — literature and writing questions reward precise recall of characters, titles, and structure labels.",
    "opts": [
      "He stole tribal gold",
      "He bought and traded enslaved human beings",
      "He lied to her father",
      "He bought European clothes"
    ],
    "ans": 1
  },
  {
    "id": "communication-skills-436",
    "course": "communication-skills",
    "topic": "All topics",
    "type": "obj",
    "q": "How does Kofi Ako die after being publicly exposed as impotent?",
    "why": "Shoots himself is right because it matches the standard definition/fact for this topic. Not Drowns in the river or Dies of fever. Remember the keyword in the question and link it to this exact answer.",
    "opts": [
      "Drowns in the river",
      "Dies of fever",
      "Shoots himself",
      "Poisoned by villagers"
    ],
    "ans": 2
  },
  {
    "id": "communication-skills-437",
    "course": "communication-skills",
    "topic": "All topics",
    "type": "obj",
    "q": "How does Anowa die at the end of the play?",
    "why": "Correct: Drowns herself in the river. Lock the name/term exactly — literature and writing questions reward precise recall of characters, titles, and structure labels.",
    "opts": [
      "Hangs herself",
      "Shoots herself",
      "Drowns herself in the river",
      "Starves"
    ],
    "ans": 2
  },
  {
    "id": "communication-skills-438",
    "course": "communication-skills",
    "topic": "All topics",
    "type": "obj",
    "q": "In 'Second Class Citizen', Adah Ofili's abusive husband is named:",
    "why": "Correct: Francis Obi. Lock the name/term exactly — literature and writing questions reward precise recall of characters, titles, and structure labels.",
    "opts": [
      "Kofi Ako",
      "Francis Obi",
      "Tunde",
      "Okonkwo"
    ],
    "ans": 1
  },
  {
    "id": "communication-skills-439",
    "course": "communication-skills",
    "topic": "All topics",
    "type": "obj",
    "q": "What cruel act does Francis commit against Adah's manuscript 'The Bride Price'?",
    "why": "Correct: Burns it to ashes. Lock the name/term exactly — literature and writing questions reward precise recall of characters, titles, and structure labels.",
    "opts": [
      "Publishes it under his name",
      "Burns it to ashes",
      "Loses it on a train",
      "Sells it to a landlord"
    ],
    "ans": 1
  },
  {
    "id": "communication-skills-440",
    "course": "communication-skills",
    "topic": "All topics",
    "type": "obj",
    "q": "The MEAL plan acronym for academic paragraph structure stands for:",
    "why": "Correct: Main idea, Evidence, Analysis, Link. Lock the name/term exactly — literature and writing questions reward precise recall of characters, titles, and structure labels.",
    "opts": [
      "Main idea, Evidence, Analysis, Link",
      "Topic, Example, Argument, Logic",
      "Message, Emotion, Action, Language",
      "Meaning, Exposition, Assertion, Summary"
    ],
    "ans": 0
  },
  {
    "id": "communication-skills-441",
    "course": "communication-skills",
    "topic": "All topics",
    "type": "obj",
    "q": "In APA 7th edition, how is an in-text citation for 3 or more authors formatted?",
    "why": "(Smith et al., 2020) is right because it matches the standard definition/fact for this topic. Not (Smith, Jones, & Taylor, 2020) or (Smith & others, 2020). Remember the keyword in the question and link it to this exact answer.",
    "opts": [
      "(Smith, Jones, & Taylor, 2020)",
      "(Smith et al., 2020)",
      "(Smith & others, 2020)",
      "(Smith et. al., 2020)"
    ],
    "ans": 1
  },
  {
    "id": "communication-skills-442",
    "course": "communication-skills",
    "topic": "All topics",
    "type": "obj",
    "q": "Where MUST the thesis statement ideally be located in an academic essay?",
    "why": "Final sentence of the introductory paragraph is right because it matches the standard definition/fact for this topic. Not First sentence of conclusion or Beginning of first body paragraph. Remember the keyword in the question and link it to this exact answer.",
    "opts": [
      "First sentence of conclusion",
      "Final sentence of the introductory paragraph",
      "Beginning of first body paragraph",
      "Title page"
    ],
    "ans": 1
  },
  {
    "id": "communication-skills-443",
    "course": "communication-skills",
    "topic": "All topics",
    "type": "obj",
    "q": "What role do the Old Man and Old Woman serve in 'Anowa'?",
    "why": "Correct: Greek Chorus / Societal commentary ('The Being-The-Mouth-That-Eats-Salt-And-Pepper'). Lock the name/term exactly — literature and writing questions reward precise recall of characters, titles, and structure labels.",
    "opts": [
      "Villains",
      "Greek Chorus / Societal commentary ('The Being-The-Mouth-That-Eats-Salt-And-Pepper')",
      "Anowa's aunt and uncle",
      "Priests"
    ],
    "ans": 1
  },
  {
    "id": "communication-skills-444",
    "course": "communication-skills",
    "topic": "All topics",
    "type": "obj",
    "q": "What job does Adah work in London to support her family while Francis studies?",
    "why": "Correct: Librarian. Lock the name/term exactly — literature and writing questions reward precise recall of characters, titles, and structure labels.",
    "opts": [
      "Teacher",
      "Nurse",
      "Librarian",
      "Secretary"
    ],
    "ans": 2
  },
  {
    "id": "communication-skills-445",
    "course": "communication-skills",
    "topic": "All topics",
    "type": "obj",
    "q": "What village is Anowa originally from?",
    "why": "Correct: Yebi. Lock the name/term exactly — literature and writing questions reward precise recall of characters, titles, and structure labels.",
    "opts": [
      "Cape Coast",
      "Yebi",
      "Elmina",
      "Kumasi"
    ],
    "ans": 1
  },
  {
    "id": "communication-skills-446",
    "course": "communication-skills",
    "topic": "All topics",
    "type": "obj",
    "q": "What did Anowa's father Osam suggest doing to Anowa when she was young?",
    "why": "Correct: Making her a priestess (Okomfo). Lock the name/term exactly — literature and writing questions reward precise recall of characters, titles, and structure labels.",
    "opts": [
      "Marrying her off immediately",
      "Making her a priestess (Okomfo)",
      "Sending her to Europe",
      "Making her a trader"
    ],
    "ans": 1
  },
  {
    "id": "communication-skills-447",
    "course": "communication-skills",
    "topic": "All topics",
    "type": "obj",
    "q": "In the communication model, what component refers to converting thoughts into a sendable message?",
    "why": "Encoding is right because it matches the standard definition/fact for this topic. Not Decoding or Feedback. Remember the keyword in the question and link it to this exact answer.",
    "opts": [
      "Decoding",
      "Encoding",
      "Feedback",
      "Noise"
    ],
    "ans": 1
  },
  {
    "id": "communication-skills-448",
    "course": "communication-skills",
    "topic": "All topics",
    "type": "obj",
    "q": "Any environmental or psychological interference that distorts a message is termed:",
    "why": "Noise is right because it matches the standard definition/fact for this topic. Not Feedback or Channel. Remember the keyword in the question and link it to this exact answer.",
    "opts": [
      "Feedback",
      "Channel",
      "Noise",
      "Decoding"
    ],
    "ans": 2
  },
  {
    "id": "communication-skills-449",
    "course": "communication-skills",
    "topic": "All topics",
    "type": "obj",
    "q": "What is the term for presenting someone else's written work or ideas as your own without citation?",
    "why": "Plagiarism is right because it matches the standard definition/fact for this topic. Not Paraphrasing or Synthesis. Remember the keyword in the question and link it to this exact answer.",
    "opts": [
      "Paraphrasing",
      "Synthesis",
      "Plagiarism",
      "Analysis"
    ],
    "ans": 2
  }
];
