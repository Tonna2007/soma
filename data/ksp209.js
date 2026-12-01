/* KSP 209 — Pathophysiology (Prof. Rajesh K. Sharma)
   Question bank grounded in Lectures 1-8 and the autoimmunity deck:
   intro, cell cycle, cell injury, immunity, hypersensitivity, inflammation,
   immunopathology, autoimmunity and neoplasia. */
window.SUBJECTS = window.SUBJECTS || [];
window.SUBJECTS.push({
  id: "ksp209",
  code: "KSP 209",
  title: "Pathophysiology",
  lecturer: "Prof. Rajesh K. Sharma",
  blurb: "Disease concepts, cell cycle, cell injury, immunity, hypersensitivity, inflammation, autoimmunity and neoplasia.",
  accent: "#b91c1c",
  accentSoft: "#fbeaea",
  topics: [
    "Intro & disease concepts",
    "Cell cycle",
    "Cell cycle regulation",
    "Cellular adaptation",
    "Cell injury & death",
    "Innate & adaptive immunity",
    "Hypersensitivity reactions",
    "Inflammation",
    "Autoimmunity",
    "Autoimmune diseases",
    "Neoplasia",
    "Tumour behaviour & staging"
  ],
  questions: [
    /* ---------- INTRO & DISEASE CONCEPTS ---------- */
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "The word 'pathology' is derived from the Greek 'pathos' and 'logia', which mean:",
      o: ["Suffering and study of", "Disease and cure", "Tissue and examination", "Cause and effect"],
      a: 0,
      e: "Pathos means feeling or suffering and logia means the study of. Pathology is the branch of medical science concerning the cause, origin and nature of disease."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "Pathophysiology is best defined as:",
      o: ["The anatomy of diseased organs", "The physiology of altered health", "The classification of drugs", "The study of disease prevalence rates"],
      a: 1,
      e: "Pathophysiology combines pathology and physiology to study the disordered physiological processes associated with injury or disease — how the body reacts to injury or fights disease."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "applied",
      q: "A laboratory that diagnoses disease by analysing blood, urine and tissues using biochemistry, microbiology and PCR is practising:",
      o: ["Clinical pathology", "Pathogenesis", "Etiology", "Morphology"],
      a: 0,
      e: "Clinical pathology is concerned with diagnosis based on laboratory analysis of body fluids and tissues using biochemistry, clinical microbiology, haematology, immunology and molecular pathology."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "The term 'disease' literally means:",
      o: ["Without ease", "Without cause", "With fever", "Abnormal tissue"],
      a: 0,
      e: "Disease means 'without ease' (uneasiness) — any condition that impairs normal body functioning and is associated with dysfunction of homeostatic processes."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "Pathogenesis refers to:",
      o: ["The number of existing cases in a population", "The mechanism by which a disease develops", "The study of the causes of disease", "The signs observed by a clinician"],
      a: 1,
      e: "Pathogenesis (pathos = disease, genesis = creation) is the biological mechanism leading to the disease state, including its origin, development and whether it is acute, chronic or recurrent."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "The ability of a pathogen to invade and multiply in the host is termed:",
      o: ["Infectivity", "Virulence", "Immunogenicity", "Toxigenicity"],
      a: 0,
      e: "Infectivity is the ability to invade and multiply. Pathogenicity is the ability to produce disease and virulence is the potency of the pathogen."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "Virulence is best measured in terms of the:",
      o: ["The number of organisms needed to kill the host", "The speed of replication inside the host", "The route by which the organism enters the host", "The strength of the antibody response induced"],
      a: 0,
      e: "Virulence is the potency of a pathogen measured by the number of microorganisms or amount of toxin required to kill the host."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "applied",
      q: "Hemolysin and leucocidin, produced by streptococci and staphylococci, are factors related to:",
      o: ["Toxigenicity", "Immunogenicity", "Portal of entry", "Infectivity"],
      a: 0,
      e: "Toxigenicity is an important determinant of virulence; hemolysin destroys erythrocytes and leucocidin destroys leucocytes. Both are exotoxins of streptococci and staphylococci."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "The natural history of disease has four stages. Which sequence is correct?",
      o: ["Susceptibility → subclinical → clinical → outcome", "Subclinical → susceptibility → clinical → death", "Clinical → subclinical → susceptibility → recovery", "Susceptibility → clinical → subclinical → recovery"],
      a: 0,
      e: "The four stages are susceptibility, subclinical disease, clinical disease, and recovery, disability or death, describing the course without intervention."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "applied",
      q: "Prevalence is calculated as:",
      o: ["Number of new cases ÷ the population at risk", "All existing cases ÷ the total population", "Deaths ÷ total number of cases in a year", "New cases ÷ the duration of illness"],
      a: 1,
      e: "Prevalence is the total number of cases of a risk factor in the population at a given time divided by the number of individuals in the population (a/(a+b))."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "Which of the following is an etiologic factor for disease?",
      o: ["Tachycardia at rest", "Radiation exposure", "Complete recovery", "A syndrome"],
      a: 1,
      e: "Etiologic factors include biological agents, physical forces (trauma, burns, radiation), chemical agents and nutritional excesses or deficits."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "A symptom is best defined as:",
      o: ["An objective change observed by another person", "A subjective complaint reported by the patient", "A laboratory abnormality", "A permanent disability"],
      a: 1,
      e: "A symptom is a subjective complaint noted by the person with the disorder, e.g. pain, difficulty in breathing or dizziness."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "applied",
      q: "An elevated temperature and a swollen extremity are examples of:",
      o: ["Symptoms", "Signs", "Sequelae", "Complications"],
      a: 1,
      e: "Signs are objective changes observed by someone other than the patient, such as fever, swelling or changes in pupil size."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "A compilation of signs and symptoms characteristic of a specific disease state is called a:",
      o: ["Sequelae", "Complication", "Syndrome", "Lesion"],
      a: 2,
      e: "A syndrome is a compilation of signs and symptoms characteristic of a specific disease state, e.g. chronic fatigue syndrome."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "A lesion or impairment that follows or is caused by a disease is a:",
      o: ["Complication", "Sequela", "Syndrome", "Sign"],
      a: 1,
      e: "Sequelae are lesions or impairments that follow or are caused by a disease. Complications are adverse extensions of a disease or outcomes from treatment."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "The three possible outcomes of disease are:",
      o: ["Full recovery, recovery with disability, or death", "Cure, remission, relapse, or chronic carriage", "Acute, chronic, subacute, or recurrent disease", "Subclinical, clinical, terminal, or a carrier state"],
      a: 0,
      e: "The outcome may be complete recovery, recovery with disability, or death."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "applied",
      q: "A pathologic or traumatic discontinuity of a body organ or tissue is called a:",
      o: ["Syndrome", "Lesion", "Sequela", "Diagnosis"],
      a: 1,
      e: "A lesion represents a pathologic or traumatic discontinuity of a body organ or tissue; lesions may be imaged or sampled by biopsy."
    },

    /* ---------- CELL CYCLE ---------- */
    {
      t: "Cell cycle", s: "Lecture 2", d: "core",
      q: "Chromatin is best described as:",
      o: ["DNA tightly coiled around proteins", "A pair of centromeres", "The membrane surrounding the nucleus", "The site of spindle formation"],
      a: 0,
      e: "Chromatin is the granular material visible in the nucleus, consisting of DNA tightly coiled around proteins."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "core",
      q: "The centromere is the region where:",
      o: ["DNA synthesis begins at the origin", "Sister chromatids are held together", "Histones are synthesised and packaged", "The nuclear envelope reassembles"],
      a: 1,
      e: "The centromere is the area where the two identical sister chromatids of a duplicated chromosome are attached to each other."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "core",
      q: "Interphase consists of which phases?",
      o: ["G1, S and G2", "G0, M and C", "S, M and C", "G1, M and G2"],
      a: 0,
      e: "Interphase comprises G1 (growth), S (DNA synthesis) and G2 (second growth phase), all preceding mitosis."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "core",
      q: "DNA replication occurs during which phase?",
      o: ["G1", "S", "G2", "M"],
      a: 1,
      e: "S phase is the synthesis phase, during which the DNA molecule duplicates and all chromosomes are replicated."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "applied",
      q: "A cell that has temporarily or permanently left the cell cycle and is quiescent is said to be in:",
      o: ["G0", "G1", "G2", "Prophase"],
      a: 0,
      e: "G0 is the quiescent state outside the active cell cycle. Differentiated cells such as neurons and muscle cells commonly remain in G0."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "core",
      q: "Which phase is the shortest phase of the cell cycle?",
      o: ["G1", "S", "G2", "M"],
      a: 3,
      e: "M phase is the shortest phase; it involves karyokinesis (nuclear division) followed by cytokinesis (cytoplasmic division)."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "core",
      q: "Karyokinesis refers to:",
      o: ["Division of the cytoplasm", "Division of the nucleus", "Duplication of DNA", "Formation of the spindle"],
      a: 1,
      e: "Karyokinesis is nuclear division; cytokinesis is division of the cytoplasm."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "applied",
      q: "During which sub-stage of mitosis do chromosomes condense and the nuclear membrane disintegrate?",
      o: ["Prophase", "Metaphase", "Anaphase", "Telophase"],
      a: 0,
      e: "In prophase chromosomes coil and condense, the nuclear membrane disintegrates, and spindle fibres form."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "applied",
      q: "Chromosomes aligning at the metaphase plate and attaching to spindle fibres at their centromeres describes:",
      o: ["Prophase", "Metaphase", "Anaphase", "Telophase"],
      a: 1,
      e: "In metaphase chromosomes condense further, attach to spindles at the centromere and align at the equator (metaphase plate)."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "applied",
      q: "Sister chromatids separate at the centromere and move to opposite poles during:",
      o: ["Anaphase", "Prophase", "Metaphase", "Telophase"],
      a: 0,
      e: "Anaphase is characterised by separation of sister chromatids and their movement to opposite spindle poles."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "applied",
      q: "Reformation of the nuclear envelope and disassembly of the spindle occur during:",
      o: ["Metaphase", "Anaphase", "Telophase", "G2"],
      a: 2,
      e: "In telophase the chromosomes uncoil, the nuclear envelope reforms and the spindle disassembles as the cell divides into two."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "core",
      q: "Cytokinesis is driven by:",
      o: ["A contractile ring of actin and myosin", "Topoisomerase unwinding the DNA double helix", "The p53–mdm2 feedback complex", "Cyclin D binding to CDK4 and CDK6"],
      a: 0,
      e: "Cytokinesis involves a belt-like actin/myosin contractile ring that constricts to form a cleavage furrow, dividing the cytoplasm."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "core",
      q: "A nucleosome consists of:",
      o: ["147 base pairs of DNA around eight histones", "Two centromeres joined together at the kinetochore", "A single strand of DNA with no histone core", "A pair of sister chromatids joined at the centromere"],
      a: 0,
      e: "The nucleosome is the basic unit of DNA packaging: about 147 bp of DNA wrapped around a core of eight histone proteins."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "core",
      q: "Maturation-promoting factor (MPF) is composed of:",
      o: ["Cyclin D and CDK4", "Cyclin B and CDK1", "Cyclin E and CDK2", "p53 and mdm2"],
      a: 1,
      e: "MPF is the cyclin B/CDK1 complex. It drives the G2/M transition and triggers spindle formation, chromosome condensation and nuclear envelope breakdown."
    },

    /* ---------- CELL CYCLE REGULATION ---------- */
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "The function of a cyclin-dependent kinase (CDK) is to:",
      o: ["Degrade nuclear DNA during mitosis", "Add phosphate groups to target proteins", "Form the nuclear envelope during telophase", "Bind directly to centromeric DNA"],
      a: 1,
      e: "Once activated by a cyclin, a CDK phosphorylates target molecules, changing their shape or activity and driving the cell cycle forward."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "Which cyclin/CDK complex is active in S phase and inhibited by p21 CIP?",
      o: ["Cyclin D/CDK4", "Cyclin A/CDK2", "Cyclin B/CDK1", "Cyclin E/CDK6"],
      a: 1,
      e: "Cyclin A/CDK2 is active in S phase and required for progression through it; it is inhibited by the CIP family member p21."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "The G1/S cyclins listed in the lecture are:",
      o: ["Cyclin A, D and E", "Cyclin B only", "Cyclin B and CDK1", "p16 and p21"],
      a: 0,
      e: "Cyclin A, D and E are the G1/S cyclins that control the G1/S transition."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "applied",
      q: "Cyclin D/CDK4 and cyclin D/CDK6 act on Rb by:",
      o: ["Fully degrading it in the proteasome", "Partially phosphorylating it to free E2F", "Keeping it permanently active in the G1 phase", "Converting it into a p53-like protein"],
      a: 1,
      e: "Cyclin D/CDK4,6 partially phosphorylate Rb, reducing its E2F binding and initiating progression from G1 toward S phase."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "In its active, hypo-phosphorylated form, Rb protein:",
      o: ["Activates E2F transcription factors", "Represses E2F and blocks S-phase entry", "Phosphorylates p53 at the G2 checkpoint", "Binds DNA polymerase at replication forks"],
      a: 1,
      e: "Active hypo-phosphorylated Rb represses E2F, preventing transcription of genes needed for S-phase entry."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "applied",
      q: "Loss-of-function mutations in both alleles of the RB gene are classically associated with:",
      o: ["Hereditary retinoblastoma", "Cystic fibrosis", "Sickle cell anaemia", "Chronic fatigue syndrome only"],
      a: 0,
      e: "Biallelic loss of function of RB is classically associated with hereditary retinoblastoma; Rb is a tumour suppressor."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "p53 is normally kept inactive by:",
      o: ["mdm2", "p21", "E2F", "APC"],
      a: 0,
      e: "In a normal cell p53 is kept inactive by mdm2. DNA damage causes the p53–mdm2 complex to dissociate, activating p53."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "applied",
      q: "Once activated by DNA damage, p53 can induce:",
      o: ["Immediate mitosis without DNA repair", "Cell-cycle arrest for repair, or apoptosis", "Permanent G0 arrest with no repair", "Chromatin condensation without cell-cycle arrest"],
      a: 1,
      e: "Activated p53 triggers cell-cycle arrest, allowing DNA repair, or apoptosis to eliminate the damaged cell."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "p53 stimulates transcription of p21, which:",
      o: ["Binds and inhibits G1/S-CDK and S-CDK", "Directly repairs damaged DNA", "Forms the mitotic spindle at metaphase", "Activates cyclin B/CDK1 at mitosis"],
      a: 0,
      e: "p21 is a CDKI that binds and inhibits G1/S-CDK and S-CDK complexes, helping block entry into S phase until damage is addressed."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "The Ink4 family of CDK inhibitors includes:",
      o: ["p16, p15, p18 and p19", "p21, p27 and p57", "p53, Rb and E2F", "Cyclin D and CDK4"],
      a: 0,
      e: "The Ink4 family (p16, p15, p18, p19) interacts with CDK4/CDK6. The CIP family (p21, p27, p57) interacts with cyclin E/CDK2 complexes."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "applied",
      q: "The CIP family of CDK inhibitors includes:",
      o: ["p16, p15 and p18", "p21, p27 and p57", "Cyclin A, D and E", "Rb and p53"],
      a: 1,
      e: "The CIP family comprises p21, p27 and p57, which inhibit cyclin E1/CDK2 and related complexes."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "The G1 checkpoint (restriction point) is mainly controlled by:",
      o: ["CKI-p16", "Cyclin B/CDK1", "APC", "Topoisomerase"],
      a: 0,
      e: "The G1 restriction point is mainly controlled by CKI-p16, which restricts progression when conditions are unfavourable."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "applied",
      q: "If DNA damage is detected at the G2 checkpoint, the cell:",
      o: ["Proceeds to mitosis regardless of damage", "Arrests in G2 until the DNA is repaired", "Degrades cyclin D immediately in G2", "Reforms the nuclear envelope too early"],
      a: 1,
      e: "Damage prevents activation of MPF, arresting the cycle in G2 until repair is complete, so defective DNA is not passed to daughter cells."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "The metaphase (spindle) checkpoint is regulated by:",
      o: ["The anaphase-promoting complex (APC)", "p53 and its downstream target p21", "The CKI-p16 inhibitor of CDK4 and CDK6", "Cyclin A/CDK2 at the G2 transition"],
      a: 0,
      e: "The APC regulates the metaphase checkpoint, confirming chromosomes are properly attached to the spindle before anaphase begins."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "applied",
      q: "Why are topoisomerase inhibitors useful as anticancer drugs?",
      o: ["They stabilise the nuclear envelope", "They block DNA unwinding during replication", "They activate p53 directly inside tumour cells", "They increase cyclin D concentration"],
      a: 1,
      e: "Topoisomerase unwinds and rewinds DNA during replication; blocking it interferes with the division of rapidly proliferating tumour cells."
    },

    /* ---------- CELLULAR ADAPTATION ---------- */
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Hypertrophy is defined as:",
      o: ["An increase in cell number per organ", "An increase in cell size without new cells", "A decrease in cell size and number", "Replacement of one mature cell type by another"],
      a: 1,
      e: "Hypertrophy is an increase in the size of cells; the organ has no new cells, just larger ones."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "applied",
      q: "Enlargement of the uterus during pregnancy is an example of:",
      o: ["Physiologic hypertrophy", "Pathologic hyperplasia", "Pathologic atrophy", "Dysplasia of the cervix"],
      a: 0,
      e: "Uterine enlargement in pregnancy is the classic example of physiologic hypertrophy, driven by hormonal stimulation."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Hyperplasia can only occur in tissues whose cells:",
      o: ["Are capable of dividing", "Are permanently in G0", "Have undergone metaplasia", "Lack hormone receptors"],
      a: 0,
      e: "Hyperplasia is an increase in cell number and can occur only in tissues containing cells capable of dividing."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "applied",
      q: "Prostate enlargement in old age is an example of:",
      o: ["Physiologic hyperplasia", "Pathologic hyperplasia", "Physiologic atrophy", "Mesenchymal metaplasia"],
      a: 1,
      e: "Prostate hyperplasia in old age is driven by excessive or inappropriate hormonal action, making it a pathologic hyperplasia."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Atrophy involves:",
      o: ["Increased cell size and number", "Decreased cell size and number", "Decreased size but increased number", "No change in size but decreased number"],
      a: 1,
      e: "Atrophy is a reduction in organ or tissue size due to a decrease in both cell size and cell number."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "applied",
      q: "At the cellular level, atrophy results from:",
      o: ["Increased protein synthesis and decreased degradation", "Decreased protein synthesis and increased degradation", "Increased mitochondrial number and ATP output", "Increased DNA synthesis and cell division"],
      a: 1,
      e: "Atrophy results from decreased protein synthesis together with increased protein degradation, shrinking the cell."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Metaplasia is best defined as:",
      o: ["An irreversible increase in cell number", "One differentiated cell type replaced by another", "Nuclear fragmentation and chromatin clumping", "Loss of basal cell polarity in the epithelium"],
      a: 1,
      e: "Metaplasia is a reversible change in which one differentiated cell type (epithelial or mesenchymal) is replaced by another."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "applied",
      q: "Barrett oesophagus, in which squamous epithelium is replaced by intestinal-like columnar cells, is an example of:",
      o: ["Squamous metaplasia", "Columnar metaplasia", "Mesenchymal metaplasia", "Dysplasia only"],
      a: 1,
      e: "Barrett oesophagus is the classic example of columnar metaplasia in response to chronic acid reflux."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "applied",
      q: "Deficiency of which vitamin can induce squamous metaplasia in the respiratory epithelium?",
      o: ["Vitamin C (ascorbic acid)", "Vitamin D (cholecalciferol)", "Vitamin A (retinoic acid)", "Vitamin K (phylloquinone)"],
      a: 2,
      e: "Vitamin A (retinoic acid) deficiency can induce squamous metaplasia in respiratory epithelium."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Dysplasia is also referred to as:",
      o: ["Atypical hyperplasia", "Reversible hypertrophy", "Simple atrophy", "Caseous change"],
      a: 0,
      e: "Dysplasia means disordered cellular development and is also called atypical hyperplasia."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "applied",
      q: "Which feature is characteristic of dysplasia?",
      o: ["Decreased nucleocytoplasmic ratio", "Loss of basal polarity and cell crowding", "Decreased mitotic activity and cell turnover", "Uniform, orderly layering of epithelial cells"],
      a: 1,
      e: "Dysplasia shows disorderly arrangement, loss of basal polarity, increased nucleocytoplasmic ratio and increased mitotic activity."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Which of the following is a reversible adaptive response to stress?",
      o: ["Necrosis", "Apoptosis", "Metaplasia", "Fibrinoid necrosis"],
      a: 2,
      e: "Metaplasia is a reversible adaptive replacement of one differentiated cell type by another. Necrosis and apoptosis are forms of cell death."
    },

    /* ---------- CELL INJURY & DEATH ---------- */
    {
      t: "Cell injury & death", s: "Lecture 3", d: "core",
      q: "Cell injury occurs when:",
      o: ["Cells adapt successfully to stress", "Stress exceeds the cell's capacity to adapt", "Cells divide normally without DNA damage", "Cells respond normally to physiologic hormones"],
      a: 1,
      e: "Cell injury occurs when cells can no longer adapt to severe stress or are exposed to inherently damaging agents."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "core",
      q: "The most common cause of cell injury is:",
      o: ["Genetic defects", "Hypoxia", "Nutritional imbalance", "Infectious agents"],
      a: 1,
      e: "Hypoxia — from ischaemia, inadequate blood oxygenation or reduced oxygen-carrying capacity — is the most common cause of cell injury."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "Down syndrome and sickle cell anaemia are examples of cell injury due to:",
      o: ["Chemical agents", "Genetic defects", "Physical agents", "Immunologic reactions"],
      a: 1,
      e: "Down syndrome and sickle cell anaemia are classic examples of genetic defects causing cell injury."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "An anaphylactic reaction to a foreign protein is classified under which cause of cell injury?",
      o: ["Immunologic reactions", "Nutritional imbalance", "Physical agents", "Chemical agents"],
      a: 0,
      e: "Anaphylaxis to a foreign protein, or drug reactions to self antigens, is classified as an immunologic reaction."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "core",
      q: "Reversible injury differs from irreversible injury because in reversible injury:",
      o: ["Removing the stress restores function", "The cell always undergoes apoptosis anyway", "The plasma membrane ruptures immediately", "ATP production is permanently lost"],
      a: 0,
      e: "In reversible injury, removing the damaging stimulus restores the cell fully; irreversible injury cannot recover."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "Ischaemia reduces oxidative phosphorylation in mitochondria, causing:",
      o: ["Increased ATP", "ATP depletion", "Increased protein synthesis", "Nuclear fragmentation only"],
      a: 1,
      e: "Ischaemia decreases oxidative phosphorylation, causing ATP depletion — a key early mechanism of cell injury."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "Failure of the Na⁺/K⁺ pump due to ATP depletion causes:",
      o: ["Efflux of Ca²⁺, Na⁺ and intracellular water", "Influx of Ca²⁺, H₂O and Na⁺, efflux of K⁺", "Increased protein synthesis and ATP storage", "Decreased anaerobic glycolysis and acidosis"],
      a: 1,
      e: "Failure of the Na⁺ pump causes influx of Ca²⁺, water and Na⁺ with efflux of K⁺, leading to cellular swelling."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "Increased anaerobic glycolysis during ATP depletion leads to:",
      o: ["Increased glycogen and increased intracellular pH", "Less glycogen, more lactic acid, lower pH", "Increased protein synthesis and cell repair", "No change in pH or glycogen content"],
      a: 1,
      e: "Anaerobic glycolysis depletes glycogen and increases lactic acid, lowering pH and causing clumping of nuclear chromatin."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "core",
      q: "Opening of the mitochondrial permeability transition (MPT) pore causes:",
      o: ["Increased ATP production by the mitochondrion", "Loss of mitochondrial membrane potential", "Immediate DNA repair by nuclear enzymes", "Increased protein synthesis in the cytosol"],
      a: 1,
      e: "Opening of the MPT pore causes loss of mitochondrial membrane potential, failure of oxidative phosphorylation and progressive ATP depletion."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "Leakage of cytochrome c from damaged mitochondria into the cytosol activates:",
      o: ["DNA replication", "Apoptotic pathways", "The Na⁺ pump", "Glycogen synthesis"],
      a: 1,
      e: "Cytochrome c and other pro-apoptotic proteins released from mitochondria activate apoptotic pathways in the cytosol."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "Increased cytosolic calcium contributes to cell injury by:",
      o: ["Activating caspases and damaging mitochondria", "Decreasing ROS production and ATP demand", "Restoring ATP levels via glycolysis", "Stabilising the plasma membrane lipid bilayer"],
      a: 0,
      e: "Elevated cytosolic Ca²⁺ directly activates caspases and increases mitochondrial permeability, promoting apoptosis."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "core",
      q: "Oxidative stress refers to:",
      o: ["A deficiency of oxygen in the tissues", "An excess of reactive oxygen species", "Increased ATP production by mitochondria", "Normal mitochondrial function and repair"],
      a: 1,
      e: "Oxidative stress is an excess of free radicals (ROS), resulting from increased production or decreased scavenging."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "Which is NOT a pathologic effect of oxygen-derived free radicals?",
      o: ["Lipid peroxidation of membranes", "Protein breakdown and misfolding", "DNA damage and mutation", "Immediate cell division"],
      a: 3,
      e: "ROS cause lipid peroxidation, protein damage and DNA mutations — not cell division."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "core",
      q: "Cellular swelling (hydropic change) is caused by:",
      o: ["Excess DNA synthesis and mitosis", "Failure of ATP-dependent ion pumps", "Excess apoptosis of epithelial cells", "Increased oxidative phosphorylation"],
      a: 1,
      e: "Cellular swelling occurs when cells cannot maintain ionic and fluid homeostasis because energy-dependent ion pumps fail."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "Fatty change (steatosis) is seen mainly in cells that depend heavily on fat metabolism, such as:",
      o: ["Neurons and stratified skin cells", "Hepatocytes and myocardial cells", "Bone cells and osteocytes", "Red blood cells and platelets"],
      a: 1,
      e: "Fatty change is seen mainly in hepatocytes and myocardial cells, which rely heavily on fat metabolism."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "core",
      q: "Nuclear shrinkage with increased basophilia describes:",
      o: ["Karyolysis", "Pyknosis", "Karyorrhexis", "Myelin figures"],
      a: 1,
      e: "Pyknosis is nuclear shrinkage with increased basophilia, one of the three nuclear changes of necrosis."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "Complete dissolution of the cell nucleus is called:",
      o: ["Pyknosis", "Karyorrhexis", "Karyolysis", "Fibrinoid change"],
      a: 2,
      e: "Karyolysis is complete dissolution of the nucleus. Pyknosis is shrinkage and karyorrhexis is fragmentation."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "Fragmentation and dissolution of the nucleus into pieces is called:",
      o: ["Karyolysis", "Karyorrhexis", "Pyknosis", "Dysplasia"],
      a: 1,
      e: "Karyorrhexis is fragmentation and dissolution of the nucleus. The usual sequence is pyknosis → karyorrhexis → karyolysis."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "Which pattern of necrosis preserves tissue architecture and is typical of infarcts in solid organs except the brain?",
      o: ["Liquefactive necrosis", "Caseous necrosis", "Coagulative necrosis", "Fat necrosis"],
      a: 2,
      e: "Coagulative necrosis preserves basic tissue architecture for several days and is the classic infarct pattern, except in the brain."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "Which necrosis pattern occurs in the brain and produces a liquid, pus-like mass?",
      o: ["Coagulative necrosis of tissue", "Liquefactive necrosis", "Gangrenous necrosis", "Fibrinoid necrosis"],
      a: 1,
      e: "Liquefactive necrosis transforms tissue into a liquid viscous mass, classically in the brain and in abscesses."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "A limb with coagulative necrosis and superimposed bacterial infection shows:",
      o: ["Caseous necrosis of the lung", "Gangrenous (wet gangrene) necrosis", "Fat necrosis of the pancreas", "Fibrinoid necrosis of vessel walls"],
      a: 1,
      e: "Gangrenous necrosis (wet gangrene) is coagulative necrosis with superimposed bacterial infection, classically in a limb."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "Cheese-like, friable white necrotic tissue with a surrounding granuloma is characteristic of:",
      o: ["Caseous necrosis", "Liquefactive necrosis", "Fat necrosis", "Coagulative necrosis"],
      a: 0,
      e: "Caseous necrosis, encountered in tuberculosis, has a cheese-like appearance and a granulomatous border."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "Necrosis in acute pancreatitis caused by activated pancreatic lipases is:",
      o: ["Fat necrosis", "Fibrinoid necrosis", "Gangrenous necrosis", "Karyolysis"],
      a: 0,
      e: "Fat necrosis results from released pancreatic lipases destroying fat in and around the pancreas, typical of acute pancreatitis."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "Necrosis of blood vessel walls caused by deposited antigen–antibody complexes, appearing bright pink on H&E, is:",
      o: ["Fibrinoid necrosis", "Caseous necrosis", "Coagulative necrosis", "Liquefactive necrosis"],
      a: 0,
      e: "Fibrinoid necrosis occurs when immune complexes and leaked fibrin deposit in vessel walls, producing a bright pink amorphous appearance."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "core",
      q: "Unlike necrosis, apoptosis:",
      o: ["Always triggers inflammation", "Does not elicit an inflammatory reaction", "Only occurs in pathologic conditions", "Causes immediate rupture of the membrane"],
      a: 1,
      e: "Apoptotic cell death does not elicit an inflammatory reaction; the plasma membrane remains intact, unlike in necrosis."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "Which is a physiologic function of apoptosis?",
      o: ["Removal of excess cells in embryogenesis", "Promoting uncontrolled cell growth", "Causing tissue swelling and inflammation", "Triggering a neutrophil inflammatory cascade"],
      a: 0,
      e: "Apoptosis removes excess cells during embryogenesis and maintains normal cell turnover."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "core",
      q: "Apoptosis is executed by a family of enzymes called:",
      o: ["Kinases", "Caspases", "Lipases", "Topoisomerases"],
      a: 1,
      e: "Apoptosis is executed by caspases, activated through either the intrinsic or extrinsic pathway."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "The mitochondrial (intrinsic) pathway of apoptosis is triggered by:",
      o: ["Receptor–ligand interactions such as Fas and TNF", "Loss of survival signals, DNA damage and ER stress", "Increased Na⁺/K⁺ pump activity in the membrane", "Increased glycogen synthesis and storage"],
      a: 1,
      e: "The intrinsic pathway is triggered by loss of survival signals, DNA damage and ER stress from misfolded proteins."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "The death receptor (extrinsic) pathway of apoptosis is responsible for:",
      o: ["Elimination of self-reactive lymphocytes", "Fatty change in hepatocytes after injury", "Formation of the mitochondrial MPT pore", "Hyperplasia of the target organ tissues"],
      a: 0,
      e: "The extrinsic pathway, via receptors such as Fas and the TNF receptor, eliminates self-reactive lymphocytes and mediates killing by cytotoxic T lymphocytes."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "core",
      q: "Cytoplasmic blebs that pinch off during apoptosis and are engulfed by phagocytes are called:",
      o: ["Myelin figures", "Apoptotic bodies", "Infarcts", "Granulomas"],
      a: 1,
      e: "Cytoplasmic blebs pinch off into apoptotic bodies, which display ligands recognised by phagocyte receptors."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "In necrosis, the cell typically:",
      o: ["Shrinks", "Swells", "Stays exactly the same size", "Divides into equal halves"],
      a: 1,
      e: "Necrotic cells swell, whereas apoptotic cells shrink."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "core",
      q: "Which process is invariably pathologic and represents the culmination of irreversible injury?",
      o: ["Apoptosis", "Necrosis", "Hypertrophy", "Metaplasia"],
      a: 1,
      e: "Necrosis is always pathologic and represents the end result of irreversible cell injury; apoptosis may be physiologic or pathologic."
    },
    {
      t: "Cell injury & death", s: "Lecture 3", d: "applied",
      q: "The correct order of nuclear changes in necrosis is:",
      o: ["Karyolysis → pyknosis → karyorrhexis", "Pyknosis → karyorrhexis → karyolysis", "Karyorrhexis → karyolysis → pyknosis", "All three occur simultaneously"],
      a: 1,
      e: "The sequence is pyknosis (shrinkage) → karyorrhexis (fragmentation) → karyolysis (dissolution)."
    },

    /* ---------- INNATE & ADAPTIVE IMMUNITY ---------- */
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "Which statement best distinguishes innate from adaptive immunity?",
      o: ["Innate is highly specific and has memory; adaptive is non-specific and slow", "Innate is immediate and non-specific; adaptive is specific and slower", "Both are immediate, non-specific and lack immunological memory", "Innate is acquired after infection; adaptive is present at birth"],
      a: 1,
      e: "Innate immunity is immediate and non-specific with no memory; adaptive immunity is slower, highly specific and creates long-lived immunological memory."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "Which cells are key effectors of innate immunity?",
      o: ["Macrophages, neutrophils, dendritic cells and NK cells", "B cells and T cells only, with no phagocytes or NK cells", "Plasma cells and antibody-secreting B cells only", "Memory B cells and recirculating T cells"],
      a: 0,
      e: "Innate immunity relies on macrophages, neutrophils, dendritic cells, natural killer cells and other phagocytes. B and T cells mediate adaptive immunity."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "applied",
      q: "Lysozyme in tears and saliva contributes to innate immunity by:",
      o: ["Cleaving peptidoglycan in bacterial cell walls", "Producing antibodies against bacterial antigens", "Activating T cells in lymph nodes", "Forming long-lived memory B cells"],
      a: 0,
      e: "Lysozyme is a hydrolytic enzyme that cleaves the peptidoglycan layer of bacterial cell walls, providing a biochemical barrier."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "applied",
      q: "Normal flora contribute to host defence by:",
      o: ["Outcompeting pathogens for sites and nutrients", "Producing secretory IgA against gut pathogens", "Activating complement directly in the gut", "Forming granulomas in the gut wall"],
      a: 0,
      e: "Normal flora outcompete pathogens for attachment sites on epithelial surfaces and for necessary nutrients."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "Which are the cardinal signs of inflammation?",
      o: ["Heat, pain, redness and loss of function", "Fever, chills, sweating and fatigue", "Redness, pallor, numbness and paralysis of limbs", "Swelling, bruising, itching and scaling"],
      a: 0,
      e: "Inflammation has four cardinal signs — heat, pain, redness and loss of function — resulting from increased blood flow, capillary permeability and leukocyte migration. Swelling is also classically included, and Virchow added loss of function."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "applied",
      q: "The first cells to migrate to an area of acute inflammation are usually:",
      o: ["Neutrophils, followed by macrophages", "Macrophages, followed by neutrophils", "Lymphocytes, followed by eosinophils", "Plasma cells only"],
      a: 0,
      e: "Neutrophils migrate early, followed by macrophages. Chemotaxis draws leukocytes from capillaries to the site of injury."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "The correct sequence of phagocytosis is:",
      o: ["Adherence → engulfment → digestion", "Digestion → adherence → engulfment", "Engulfment → adherence → digestion", "Opsonisation → exocytosis → lysis"],
      a: 0,
      e: "Phagocytosis involves adherence (binding of the organism to the phagocyte), engulfment (formation of a phagosome) and digestion (lysosomal fusion and killing)."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "Opsonisation enhances phagocytosis by:",
      o: ["Coating particles with IgG or complement", "Dissolving bacterial cell walls directly", "Blocking chemotaxis of neutrophils", "Preventing complement activation entirely"],
      a: 0,
      e: "Opsonins such as IgG and complement components coat the organism, allowing phagocytes to recognise and engulf it more efficiently."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "C-reactive protein (CRP) is an acute phase reactant that:",
      o: ["Rises within 4–6 hours of infection or trauma", "Falls rapidly at the onset of infection or trauma", "Is produced only by circulating lymphocytes", "Inhibits the classical complement pathway"],
      a: 0,
      e: "CRP is normally at trace levels but rises 100–1000 fold within 4–6 hours of infection or trauma, enhancing opsonisation, agglutination, precipitation and classical complement activation."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "applied",
      q: "Which cytokines produced by macrophages and monocytes at an inflammatory site stimulate acute phase protein production by the liver?",
      o: ["IL-1, IL-6 and TNF-α", "IL-4, IL-5 and IL-10", "IFN-γ and TGF-β only", "Histamine and prostaglandins"],
      a: 0,
      e: "IL-1, IL-6 and TNF-α produced at the inflammatory site activate the liver to produce acute phase reactants."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "B lymphocytes mature in the:",
      o: ["Bone marrow", "Thymus", "Spleen", "Lymph node cortex"],
      a: 0,
      e: "B lymphocytes mature in the bone marrow and mediate humoral immunity by producing antibodies. T lymphocytes mature in the thymus."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "T lymphocytes recognise antigen:",
      o: ["Directly as free unprocessed antigen via the BCR", "Presented on other cells in association with MHC", "Only after it is processed and converted to a toxin", "Only when the antigen is coated with complement"],
      a: 1,
      e: "T cells recognise antigens presented on the surface of other cells within an MHC complex. B cells recognise free, unprocessed antigens directly via their B cell receptors."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "applied",
      q: "The main function of plasma cells is to:",
      o: ["Secrete antibodies", "Kill infected cells directly", "Present antigen to T cells", "Produce perforin"],
      a: 0,
      e: "B cells transform into plasma cells that secrete antibodies to bind and neutralise pathogens, producing humoral immunity."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "NK cells are best described as:",
      o: ["Large granular lymphocytes that kill infected cells", "Antibody-secreting plasma cells of spleen and lymph nodes", "Antigen-presenting dendritic cells of tissue", "Precursors of neutrophils and macrophages"],
      a: 0,
      e: "NK cells are large granular lymphocytes (5–11% of lymphocytes) that attack virally infected cells and some tumour cells, killing via perforins that induce apoptosis."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "NK cells kill target cells by releasing:",
      o: ["Perforins, which induce apoptosis", "Antibodies and complement proteins", "Histamine and other vasoactive amines", "Complement C3 and C5 fragments"],
      a: 0,
      e: "NK cells destroy infected cells through release of perforins, which induce apoptosis."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "applied",
      q: "The killer inhibition receptor on NK cells:",
      o: ["Inhibits the killer activation signal", "Directly kills the target cell", "Binds antibodies and triggers lysis", "Stimulates cytokine release from T cells"],
      a: 0,
      e: "Activation of the killer activation receptor initiates cytokine release, while activation of the killer inhibition receptor inhibits that action, allowing NK cells to spare normal cells."
    },

    /* ---------- HYPERSENSITIVITY REACTIONS ---------- */
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "core",
      q: "Type I hypersensitivity is mediated by:",
      o: ["IgE bound to mast cells and basophils", "IgG and complement-mediated cell lysis", "Immune complexes in small vessels", "T lymphocytes and macrophages"],
      a: 0,
      e: "Type I (immediate) hypersensitivity is mediated by IgE bound to mast cells and basophils; antigen cross-linking triggers histamine release."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "applied",
      q: "Which is a classic example of Type I hypersensitivity?",
      o: ["Anaphylaxis after a bee sting", "Haemolytic disease of the newborn", "Serum sickness", "Tuberculin reaction"],
      a: 0,
      e: "Anaphylaxis is an immediate Type I reaction. HDN is Type II, serum sickness Type III and the tuberculin reaction Type IV."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "core",
      q: "Type II hypersensitivity is caused by:",
      o: ["IgE binding to mast cells and basophils", "IgG or IgM against cell-surface antigens", "Immune complex deposition in small vessels", "T-cell-mediated direct cytotoxicity"],
      a: 1,
      e: "Type II (antibody-mediated) hypersensitivity involves IgG/IgM antibodies against cell-surface or matrix antigens, leading to complement lysis, phagocytosis or cellular dysfunction."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "applied",
      q: "Autoimmune haemolytic anaemia is an example of which hypersensitivity type?",
      o: ["Type I", "Type II", "Type III", "Type IV"],
      a: 1,
      e: "AIHA is Type II: autoantibodies against red cell antigens cause complement-mediated destruction or macrophage removal."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "applied",
      q: "Myasthenia gravis is classified as which type of hypersensitivity?",
      o: ["Type I", "Type II", "Type III", "Type IV"],
      a: 1,
      e: "Myasthenia gravis is Type II: antibodies against the acetylcholine receptor block ACh binding and destroy receptors."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "applied",
      q: "Graves' disease is caused by antibodies that:",
      o: ["Block acetylcholine receptors at the NMJ", "Stimulate the TSH receptor on thyroid cells", "Deposit in the glomerular basement membrane", "Destroy pancreatic β cells directly"],
      a: 1,
      e: "Graves' disease is a Type II reaction in which autoantibodies against the TSH receptor activate it, producing excess thyroid hormone."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "core",
      q: "Type III hypersensitivity is caused by:",
      o: ["IgE-mediated mast cell degranulation", "Deposition of antigen–antibody complexes", "Antibodies against cell-surface antigens", "Direct T-cell killing of target cells"],
      a: 1,
      e: "Type III hypersensitivity results from deposition of antigen–antibody immune complexes in tissues, activating complement and attracting neutrophils."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "applied",
      q: "Systemic lupus erythematosus and rheumatoid arthritis are primarily examples of:",
      o: ["Type I hypersensitivity", "Type II hypersensitivity", "Type III hypersensitivity", "Type IV hypersensitivity"],
      a: 2,
      e: "SLE and RA are Type III (immune complex) diseases, although T-cell mechanisms also contribute to RA."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "applied",
      q: "Post-streptococcal glomerulonephritis is an example of:",
      o: ["Type I hypersensitivity", "Type II hypersensitivity", "Type III hypersensitivity", "Type IV hypersensitivity"],
      a: 2,
      e: "PSGN is a Type III immune complex disease: streptococcal antigen–antibody complexes deposit in glomeruli and activate complement."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "core",
      q: "Type IV hypersensitivity is mediated by:",
      o: ["IgE antibodies and mast cells", "IgG antibodies and complement", "Immune complexes and neutrophils", "T lymphocytes and macrophages"],
      a: 3,
      e: "Type IV (cell-mediated) hypersensitivity is mediated by T lymphocytes and macrophages, producing a delayed reaction."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "applied",
      q: "The tuberculin (Mantoux) reaction is an example of:",
      o: ["Type I hypersensitivity", "Type II hypersensitivity", "Type III hypersensitivity", "Type IV hypersensitivity"],
      a: 3,
      e: "The tuberculin reaction is a Type IV delayed hypersensitivity reaction, peaking at 48–72 hours."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "applied",
      q: "Contact dermatitis after exposure to nickel is classified as:",
      o: ["Type I", "Type II", "Type III", "Type IV"],
      a: 3,
      e: "Contact dermatitis is a Type IV T-cell-mediated delayed hypersensitivity reaction."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "core",
      q: "Which hypersensitivity reaction is typically delayed by 48–72 hours?",
      o: ["Type I", "Type II", "Type III", "Type IV"],
      a: 3,
      e: "Type IV reactions are delayed, typically peaking at 48–72 hours, because they require T-cell recruitment and macrophage activation."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "applied",
      q: "Haemolytic disease of the newborn is an example of:",
      o: ["Type I hypersensitivity", "Type II hypersensitivity", "Type III hypersensitivity", "Type IV hypersensitivity"],
      a: 1,
      e: "HDN is Type II: maternal IgG antibodies cross the placenta and destroy fetal red cells bearing the target antigen."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "applied",
      q: "Acute rheumatic fever is classified as Type II because:",
      o: ["Streptococcal antigens cross-react with heart tissue", "IgE binds to mast cells in the heart valves", "Immune complexes deposit in the pericardial space", "T cells directly lyse cardiac myocytes"],
      a: 0,
      e: "In acute rheumatic fever, streptococcal cell-wall antigens cross-react with cardiac muscle antigens (molecular mimicry), producing arthritis, myocarditis and late valve scarring."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "core",
      q: "Which type of hypersensitivity is described as rare in the autoimmunity lecture, with a possible example of milk allergy in Jersey cattle?",
      o: ["Type I (IgE-mediated)", "Type II (antibody-mediated)", "Type III (immune complex)", "Type IV (cell-mediated)"],
      a: 0,
      e: "IgE autoantibodies (Type I) are rare; the lecture gives a possible example of milk allergy in Jersey cattle with an IgE response to α-casein."
    },

    /* ---------- INFLAMMATION ---------- */
    {
      t: "Inflammation", s: "Lecture 5", d: "core",
      q: "Inflammation is best described as:",
      o: ["A specific antibody response to a single antigen", "A non-specific reaction to injury or invasion", "A form of programmed cell death in tissue", "A type of cellular adaptation to stress"],
      a: 1,
      e: "Inflammation is the overall non-specific reaction of the body to injury or invasion, starting immediately with infection or trauma."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "applied",
      q: "Redness and heat in acute inflammation are mainly due to:",
      o: ["Increased blood and plasma flow to the area", "Decreased capillary permeability and oedema", "Reduced leukocyte migration into tissue", "Fibroblast proliferation and fibrosis only"],
      a: 0,
      e: "Vasodilation increases blood and plasma flow, producing redness and heat. Increased capillary permeability produces swelling."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "applied",
      q: "Increased capillary permeability in inflammation is mediated by:",
      o: ["Endothelial retraction induced by histamine", "Decreased blood flow in the postcapillary venules", "Platelet aggregation along the vessel wall", "Fibrosis of the vessel wall over time"],
      a: 0,
      e: "Histamine and prostaglandins cause endothelial cells to retract, increasing capillary permeability and allowing plasma proteins and fluid into the tissue."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "core",
      q: "Chemotaxis is:",
      o: ["Directed migration toward a chemical stimulus", "The production of specific antibodies by plasma cells", "The swelling of cells due to water influx", "The death of neutrophils after phagocytosis"],
      a: 0,
      e: "Chemotaxis is directed leukocyte migration toward the site of injury in response to chemical stimuli such as C5a, IL-8 and LTB4."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "applied",
      q: "Which of the following is a chemoattractant for leukocytes?",
      o: ["C5a", "C3b", "IgG", "Albumin"],
      a: 0,
      e: "Chemoattractants include soluble bacterial products, complement component C5a, chemokines such as IL-8, and leukotriene B4 (LTB4)."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "core",
      q: "Margination in leukocyte recruitment refers to:",
      o: ["Leukocytes moving to the vessel periphery", "Leukocytes squeezing between endothelial cells", "Leukocytes releasing lysosomal enzymes", "Leukocytes adhering firmly to the endothelium"],
      a: 0,
      e: "Margination is the movement of leukocytes to the vessel periphery. It is followed by rolling, adhesion, transmigration (diapedesis) and chemotaxis."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "core",
      q: "Rolling of leukocytes along the endothelium is mediated by:",
      o: ["Selectins", "Integrins", "PECAM-1", "Fibrin"],
      a: 0,
      e: "Selectins mediate rolling. Firm adhesion involves integrins binding ICAM-1, and transmigration involves PECAM-1."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "applied",
      q: "Firm adhesion of leukocytes to endothelial cells is mediated by:",
      o: ["Integrins binding ICAM-1", "Selectins only, without integrins", "Histamine receptors on endothelium", "Perforin and granzymes"],
      a: 0,
      e: "Firm adhesion is mediated by integrins on leukocytes binding ICAM-1 on endothelial cells."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "applied",
      q: "Diapedesis (transmigration) of leukocytes through the vessel wall involves:",
      o: ["PECAM-1", "Selectins", "C5a", "IgE"],
      a: 0,
      e: "Transmigration through interendothelial junctions involves PECAM-1 (CD31)."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "applied",
      q: "Which mediator is preformed and stored in mast cell granules, causing immediate vasodilation and increased permeability?",
      o: ["Histamine", "Prostaglandin E₂", "Leukotriene B₄", "IL-6"],
      a: 0,
      e: "Histamine is preformed in mast cell granules and causes immediate vasodilation and increased vascular permeability."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "core",
      q: "Chronic inflammation is characterised by the presence of:",
      o: ["Neutrophils only, with no mononuclear cells", "Lymphocytes, plasma cells and macrophages", "Eosinophils and mast cells only", "Red blood cells and platelets"],
      a: 1,
      e: "Chronic inflammation involves lymphocytes, plasma cells and macrophages, often with tissue destruction and repair. Neutrophils dominate acute inflammation."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "applied",
      q: "A granuloma is:",
      o: ["A collection of activated macrophages", "A type of liquefactive necrosis with pus", "A neutrophil-rich purulent exudate", "A blood clot within a vessel"],
      a: 0,
      e: "Granulomatous inflammation is a pattern of chronic inflammation featuring collections of activated macrophages, often with multinucleated giant cells."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "core",
      q: "Which systemic effect is commonly produced by inflammation?",
      o: ["Fever and an acute phase response", "Hypothermia and bradycardia", "Reduced leukocyte count", "Decreased liver protein synthesis"],
      a: 0,
      e: "Systemic effects of inflammation include fever, acute phase reactant production by the liver, leukocytosis and, in severe cases, sepsis."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "applied",
      q: "A patient with acute inflammation has a raised white cell count with many neutrophils. This is an example of:",
      o: ["Leukocytosis", "Leukopenia", "Anaemia", "Thrombocytopenia"],
      a: 0,
      e: "Acute inflammation typically produces leukocytosis with a neutrophil predominance."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "applied",
      q: "Which mediator is derived from arachidonic acid and promotes pain and fever?",
      o: ["Prostaglandin E₂ (PGE₂)", "Histamine from mast cells", "C5a complement fragment", "Perforin from NK cells"],
      a: 0,
      e: "Prostaglandin E₂ is an arachidonic acid metabolite that promotes vasodilation, pain and fever. This is why NSAIDs, which inhibit prostaglandin synthesis, are anti-inflammatory and antipyretic."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "core",
      q: "Swelling (tumour) in inflammation is mainly due to:",
      o: ["Increased vascular permeability with exudation", "Cellular hypertrophy of the affected tissue cells", "Reduced blood flow in the affected area", "Fibrosis of the perivascular interstitium"],
      a: 0,
      e: "Increased vascular permeability allows exudation of protein-rich fluid into the interstitium, producing swelling."
    },

    /* ---------- AUTOIMMUNITY ---------- */
    {
      t: "Autoimmunity", s: "Lecture 7", d: "core",
      q: "Autoimmunity results from:",
      o: ["Breakdown of self-tolerance in B or T cells", "A failure to produce cytokines and antibodies", "Excess production of IgE antibodies only", "Loss of normal flora and mucosal immunity"],
      a: 0,
      e: "Autoimmunity results from failure or breakdown of the mechanisms normally responsible for maintaining self-tolerance in B cells, T cells or both."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "core",
      q: "Ehrlich described autoimmunity as:",
      o: ["Horror autotoxicus", "Anaphylaxis", "Immunological surveillance", "Clonal deletion"],
      a: 0,
      e: "Ehrlich termed the immune reaction against self 'horror autotoxicus' — the horror of self-toxicity."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "core",
      q: "Autoimmune diseases affect approximately what proportion of the population?",
      o: ["0.02%", "2%", "20%", "50%"],
      a: 1,
      e: "Autoimmune diseases affect about 2% of the population and are classified as systemic or organ-specific."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "applied",
      q: "A patient with symptoms of more than one autoimmune disease is described as having:",
      o: ["Overlap or undifferentiated syndrome", "A primary antibody immune deficiency", "A single organ-specific autoimmune disease", "A systemic anaphylactic reaction"],
      a: 0,
      e: "Overlap or undifferentiated collagen vascular syndrome describes the presence of symptoms of more than one autoimmune disease. Conversely, serologic markers may be present without clinical manifestations."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "core",
      q: "Which proposed mechanism of autoimmunity involves a clone of altered lymphocytes that recognises the host as foreign?",
      o: ["Forbidden clone", "Altered antigen", "Sequestered antigen", "Immunologic deficiency"],
      a: 0,
      e: "The forbidden clone theory proposes that a clone of changed or altered lymphocytes, lacking foreign surface antigens, escapes destruction and may recognise host tissue as foreign."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "applied",
      q: "In the 'altered antigen' theory of autoimmunity, self antigens are:",
      o: ["Altered to create a new antigenic determinant", "Hidden in immunologically privileged sites", "Deleted from the thymus during development", "Replaced by cross-reacting foreign antigens"],
      a: 0,
      e: "Altered antigen theory proposes that surface antigens are altered chemically, biologically or physically, creating new antigenic determinants seen as foreign."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "core",
      q: "The 'sequestered antigen' theory proposes that autoimmunity follows:",
      o: ["Exposure of hidden antigens after damage", "Mutation of lymphocyte clones in the thymus", "Loss of regulatory T cells only", "Molecular mimicry by microbial antigens"],
      a: 0,
      e: "Sequestered (hidden) antigens in sites such as the CNS, testes and eye are exposed by organ damage, encounter antigen-sensitive cells and trigger autoimmunity."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "applied",
      q: "Which of the following is an immunologically privileged site?",
      o: ["Testis", "Liver", "Skin", "Spleen"],
      a: 0,
      e: "Immunologically privileged sites include the brain, eye, testis, uterus (fetus) and hamster cheek pouch. They lack normal immune surveillance and lymphatic drainage and express inhibitory cytokines such as TGF-β and Fas ligand."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "applied",
      q: "Ankylosing spondylitis is most strongly associated with:",
      o: ["HLA-B27", "HLA-DR2", "HLA-DR3", "HLA-DR4"],
      a: 0,
      e: "Ankylosing spondylitis is associated with HLA-B27. SLE is associated with DR2/DR3, RA with DR4, type 1 DM with DR3/DR4 and MS with DR2."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "applied",
      q: "Rheumatoid arthritis is associated with which HLA antigen?",
      o: ["HLA-B27", "HLA-DR2", "HLA-DR4", "HLA-DQB1"],
      a: 2,
      e: "RA is associated with HLA-DR4. Type 1 diabetes is associated with HLA-DR3 and DR4, and SLE with HLA-DR2 and DR3."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "applied",
      q: "Type 1 diabetes mellitus is associated with:",
      o: ["HLA-DR3 and DR4", "HLA-B27 only", "HLA-DR2 only", "HLA-DQB1 resistance"],
      a: 0,
      e: "Type 1 DM is associated with HLA-DR3 and DR4; the true susceptibility genes lie in the HLA-DQ region."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "core",
      q: "Abnormal expression of class II antigens in autoimmunity is exemplified by their appearance on:",
      o: ["Thyroid and salivary epithelial cells", "Red blood cells and their precursors", "Neurons and other CNS cells", "Platelets and vascular endothelial cells"],
      a: 0,
      e: "Class II antigens begin to be expressed on cells that normally do not bear them, such as epithelial cells of the thyroid and salivary glands, allowing them to present self antigen."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "applied",
      q: "Which sex is more commonly affected by autoimmune diseases such as lupus, and which hormone promotes autoimmunity?",
      o: ["Men; testosterone", "Women; oestrogen", "Men; oestrogen", "Women; progesterone"],
      a: 1,
      e: "Most autoimmune diseases, such as lupus, primarily affect women; oestrogen promotes autoimmunity."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "applied",
      q: "Autoimmune polyendocrine syndrome type I (APECED) is caused by a defect in:",
      o: ["AIRE and central tolerance", "Foxp3, causing absent Tregs", "HLA-DR4 class II allele", "RAG1 recombination enzyme"],
      a: 0,
      e: "APECED is due to defects in AIRE-induced apoptosis in central tolerance. IPEX is due to Foxp3 mutation with absent Tregs."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "applied",
      q: "IPEX syndrome is caused by a mutation in:",
      o: ["AIRE", "Foxp3", "HLA-B27", "CD25"],
      a: 1,
      e: "IPEX (immune dysregulation, polyendocrinopathy, enteropathy, X-linked) is due to a Foxp3 mutation leading to absence of regulatory T cells."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "core",
      q: "Which laboratory finding supports the diagnosis of an autoimmune disease?",
      o: ["Relevant autoantibodies in serum", "Absence of lymphocytes in the lesion", "Low cytokine production in vitro", "Positive blood culture for bacteria"],
      a: 0,
      e: "Laboratory evidence includes autoantibodies in serum, T-cell reactivity to self antigen, lymphocytic infiltrate in the lesion, cytokine production by helper T cells, transplacental transmission and transfer of disease by autoantibodies."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "applied",
      q: "Which clinical finding supports an autoimmune aetiology?",
      o: ["Improvement with immunosuppressive agents", "Cure after a course of antibiotics", "Isolation of a bacterium from blood cultures", "Absence of any other autoimmune disease"],
      a: 0,
      e: "Clinical evidence includes association with another autoimmune disease, improved response to immunosuppressive agents and a family history."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "core",
      q: "Treatment of autoimmune disease is mainly based on:",
      o: ["Immunosuppressive drugs and targeted antibodies", "Broad-spectrum antibiotics and antivirals", "Antihistamines alone, without immunosuppression", "Vaccination against the triggering infection"],
      a: 0,
      e: "Treatment relies on immunosuppressive drugs and antibodies directed against the T-cell receptor, cytokines or adhesion molecules."
    },

    /* ---------- AUTOIMMUNE DISEASES ---------- */
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "core",
      q: "Myasthenia gravis is caused by autoantibodies against:",
      o: ["The acetylcholine receptor", "The TSH receptor", "Red blood cell surface antigens", "Intrinsic factor"],
      a: 0,
      e: "About 80–90% of patients with myasthenia gravis have autoantibodies to the acetylcholine receptor. The antibodies block ACh binding and destroy receptors."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Which muscles are especially affected in myasthenia gravis?",
      o: ["Extraocular muscles", "Cardiac muscle", "Smooth muscle of the gut", "Diaphragm only"],
      a: 0,
      e: "The extraocular (eye bulb) muscles are especially affected; weakness worsens with repetitive movement and can become life-threatening when respiratory muscles are involved."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Antibodies in myasthenia gravis are detected by:",
      o: ["Radioimmunoassay (RIA)", "Gram stain of sputum", "Kato–Katz stool smear", "Coagulase test on plasma"],
      a: 0,
      e: "Acetylcholine receptor antibodies are detected by radioimmunoassay (RIA). Anticholinesterase agents are used therapeutically."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "core",
      q: "Myasthenia gravis is treated with:",
      o: ["Anticholinesterase agents", "Insulin and oral hypoglycaemics", "Radioiodine ablation", "Praziquantel and albendazole"],
      a: 0,
      e: "Anticholinesterase agents increase acetylcholine available at the neuromuscular junction, improving muscle strength."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Autoimmune haemolytic anaemia involves autoantibodies against:",
      o: ["Red blood cell antigens", "Platelet glycoprotein IIb/IIIa", "Acetylcholine receptors", "Thyroid follicular cells"],
      a: 0,
      e: "AIHA is caused by autoantibodies against RBC antigens. Destruction occurs by complement-mediated intravascular haemolysis or macrophage removal in the spleen and liver."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "In AIHA, antibody-coated red cells are mainly removed by macrophages in the:",
      o: ["Spleen and liver", "Lungs and kidneys", "Brain and spinal cord", "Bone marrow only"],
      a: 0,
      e: "Antibody-coated RBCs are removed by macrophages in the spleen and liver, or destroyed by complement-mediated intravascular haemolysis."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Graves' disease is caused by autoantibodies against the:",
      o: ["TSH receptor", "Acetylcholine receptor", "Intrinsic factor", "Glomerular basement membrane"],
      a: 0,
      e: "Graves' disease is caused by autoantibodies against the TSH receptor, which activate it and cause excess thyroid hormone production."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "The female-to-male ratio in Graves' disease is approximately:",
      o: ["1:1", "2:1", "7:1", "13:1"],
      a: 2,
      e: "Graves' disease has a female-to-male ratio of about 7:1, usually affecting ages 30–40. SLE has a ratio of about 13:1."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Which clinical feature is characteristic of Graves' disease?",
      o: ["Exophthalmos with a diffusely enlarged goitre", "Butterfly rash and diffuse glomerulonephritis", "Dry eyes, dry mouth and keratoconjunctivitis", "Epilepsy and hydrocephalus in adults"],
      a: 0,
      e: "Graves' disease causes thyrotoxicosis with a diffusely enlarged soft goitre and exophthalmos, along with nervousness, weight loss, heat intolerance, sweating and tachycardia."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Which antibody is most significant in Graves' disease?",
      o: ["TRAb (TSH receptor antibody)", "Anti-intrinsic factor antibody", "Anti-GAD antibody", "Rheumatoid factor"],
      a: 0,
      e: "The most significant antibody is TRAb (TSH receptor antibody); TSAb/TSI are also present. Antibody assay is used when the diagnosis is unclear."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Typical thyroid function tests in Graves' disease show:",
      o: ["↑ total and free T3/T4 with ↓ TSH", "↓ T3/T4 with an elevated TSH level", "Normal T3/T4 with normal TSH", "↑ TSH only, with normal T4"],
      a: 0,
      e: "Graves' disease shows increased total and free T3/T4 with suppressed TSH due to TSH-receptor stimulation."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "core",
      q: "Treatment options for Graves' disease include:",
      o: ["Antithyroid drugs, radioiodine and surgery", "Insulin, steroids and immunosuppressants", "Praziquantel and albendazole drug therapy", "Ferrous sulphate and cryotherapy"],
      a: 0,
      e: "Graves' disease is treated with antithyroid drugs, radioiodine (β particles) or surgery."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "core",
      q: "Type 1 diabetes mellitus results from:",
      o: ["Autoimmune destruction of pancreatic β cells", "Insulin resistance in the peripheral tissues", "Antibodies against the TSH receptor", "Destruction of gastric parietal cells"],
      a: 0,
      e: "Type 1 DM is caused by autoimmune destruction of pancreatic β cells, with autoantibodies initially and later a cytotoxic T-cell response."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "The only definitively identified viral link to type 1 diabetes mellitus is:",
      o: ["Congenital rubella", "Mumps virus", "Coxsackie B4 virus", "Cytomegalovirus"],
      a: 0,
      e: "Congenital rubella is the only definitively identified viral link. Mumps, rubella, CMV and Coxsackie B4 associations are inconclusive."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Molecular mimicry in type 1 diabetes involves similarity between Coxsackie viral protein P2-C and:",
      o: ["Glutamic acid decarboxylase (GAD)", "Proinsulin and insulin", "Thyroglobulin and thyroid peroxidase", "Intrinsic factor and parietal cells"],
      a: 0,
      e: "Similarity between Coxsackie viral protein P2-C and glutamic acid decarboxylase (GAD) is proposed to trigger anti-GAD antibodies through molecular mimicry."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "The histological lesion of type 1 diabetes is:",
      o: ["Insulitis with β-cell destruction", "Pannus formation in the joint", "Granuloma formation in the islet", "Butterfly rash across both cheeks"],
      a: 0,
      e: "Type 1 DM shows insulitis — lymphocytic infiltration with CD4, CD8 and macrophages — progressing to fibrosis and destruction of most β cells."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Which immunosuppressive drugs have been tried in type 1 diabetes?",
      o: ["Azathioprine, cyclosporine A and prednisone", "Paracetamol and ibuprofen for symptom relief", "Penicillin and gentamicin for infection", "Praziquantel and niclosamide for parasites"],
      a: 0,
      e: "Azathioprine, cyclosporine A and prednisone have been tried, but all are potentially toxic. Insulin remains the standard treatment."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "SLE is most common in which group?",
      o: ["Women of childbearing age", "Men over 60 years of age", "Children under 5 years of age", "Pregnant women only"],
      a: 0,
      e: "SLE affects about 1 in 2000 people, with onset usually at 20–40 years and a female-to-male ratio of about 13:1."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "The most dangerous organ involvement in SLE is:",
      o: ["Glomerulonephritis", "Photosensitive rash", "Joint pain", "Hair loss"],
      a: 0,
      e: "Glomerulonephritis is the most dangerous manifestation, with subendothelial immune deposits and basement-membrane thickening leading to renal failure and death."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "The characteristic rash of SLE across the nose and cheeks is called:",
      o: ["Butterfly (malar) rash", "Erythema nodosum lesion", "Psoriatic plaque lesion", "Target lesion on skin"],
      a: 0,
      e: "The butterfly (malar) rash across the nose and cheeks is characteristic; a photosensitive erythematous rash also occurs."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "The most widely used screening test for SLE is:",
      o: ["Antinuclear antibody (ANA) testing", "Rheumatoid factor (RF) blood testing", "Anti-GAD antibody testing", "TSH assay for thyroid function"],
      a: 0,
      e: "ANA screening, especially FANA, is the most widely used test. It is sensitive but not specific: >99% of SLE patients are positive, but 5% of healthy people and 10–30% of the elderly are also positive."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Which autoantibodies are characteristic of SLE?",
      o: ["Antibodies to DNA, histones, ribosomes and snRNP", "Antibodies to the TSH receptor on thyroid cells", "Antibodies to gastric intrinsic factor", "Antibodies to acetylcholine receptors"],
      a: 0,
      e: "SLE features autoantibodies to nuclear components including DNA, histones, ribosomes and snRNP. Immune complexes activate complement and deposit in small blood vessels."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Joint involvement in SLE most commonly affects:",
      o: ["Small joints of the hands and wrists", "Only the hips and glenohumeral joints", "The spine only, with sacroiliitis", "The temporomandibular joint only"],
      a: 0,
      e: "Joint involvement of the small joints of the hands, wrists and knees occurs in more than 90% of SLE patients."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Rheumatoid arthritis is a systemic autoimmune disorder primarily affecting the:",
      o: ["Synovial membrane of many joints", "Thyroid gland and orbit", "Lacrimal and salivary gland tissue", "Gastric mucosa and antrum"],
      a: 0,
      e: "RA is a systemic autoimmune disorder of the synovial membrane of multiple joints, potentially causing deformity and disability."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Which HLA antigens are found in about 70% of patients with rheumatoid arthritis?",
      o: ["HLA-DR1 and DR4", "HLA-B27 and B35", "HLA-DR2 and DR3", "HLA-DQ2 and DQ8"],
      a: 0,
      e: "HLA-DR1 and DR4 are present in about 70% of RA patients."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Which criterion is part of the 1987 American College of Rheumatology criteria for rheumatoid arthritis?",
      o: ["Morning stiffness lasting at least 1 hour", "Butterfly malar rash across both cheeks", "Exophthalmos with a diffuse goitre", "Dry eyes and dry mouth with sicca symptoms"],
      a: 0,
      e: "The 1987 ACR criteria include morning stiffness ≥1 hour, soft-tissue swelling of ≥3 joints, proximal IP/MCP/wrist swelling, symmetric arthritis, subcutaneous nodules, positive RF and radiographic erosion."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Pannus in rheumatoid arthritis is:",
      o: ["Organised mass of fibroblasts and macrophages", "A granuloma in the lung apex with giant cells", "An immune complex deposit in the glomerulus", "A thyroid nodule with fibrous tissue"],
      a: 0,
      e: "The pannus is an organised mass of fibroblasts, macrophages, mast cells and stellate cells that invades the joint space, destroying cartilage and bone."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Rheumatoid factor (RF) is:",
      o: ["A 19S antibody against the Fc portion of IgG", "An antibody against the TSH receptor", "An antibody against intrinsic factor", "An antibody against glutamic acid decarboxylase"],
      a: 0,
      e: "RF is a 19S antibody against the Fc portion of IgG. It is not specific for RA and also occurs in SLE, scleroderma, Sjögren's syndrome and B-cell lymphoproliferative disorders."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Which cytokines drive the pathogenesis of rheumatoid arthritis?",
      o: ["TNF-α, IFN-γ and IL-1", "IL-4 and IL-10 only", "Histamine and prostaglandins", "IgE and IL-5"],
      a: 0,
      e: "CD4 T cells produce TNF-α, IFN-γ and IL-1, which activate B cells, endothelium and macrophages, leading to immune complex formation and pannus development."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "core",
      q: "Sjögren syndrome is characterised by:",
      o: ["Dry eyes and dry mouth (xerostomia)", "Exophthalmos and a diffusely enlarged goitre", "Haematuria and hypertension with oedema", "Epilepsy and hydrocephalus in children"],
      a: 0,
      e: "Sjögren syndrome is an immune-mediated destruction of the lacrimal and salivary glands causing dry eyes (keratoconjunctivitis sicca) and dry mouth. The primary form is called sicca syndrome."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "Primary Sjögren syndrome is also known as:",
      o: ["Sicca syndrome", "Horror autotoxicus", "Pannus syndrome", "Katayama syndrome"],
      a: 0,
      e: "The primary form of Sjögren syndrome is sicca syndrome; the secondary form is associated with another autoimmune disease."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "core",
      q: "Pernicious anaemia is caused by:",
      o: ["Cessation of intrinsic factor secretion", "Autoantibodies against red blood cells", "Antibodies against the TSH receptor in Graves' disease", "Iron deficiency and poor absorption"],
      a: 0,
      e: "Pernicious anaemia is a chronic disorder in which intrinsic factor secretion ceases because of gastric mucosal atrophy, impairing vitamin B₁₂ absorption."
    },
    {
      t: "Autoimmune diseases", s: "Lecture 7", d: "applied",
      q: "The characteristic gastric pathology in pernicious anaemia is:",
      o: ["Atrophy of the acid-secreting portion", "Antral destruction with fundal sparing", "Hypertrophic gastritis of the body", "A chronic gastric ulcer"],
      a: 0,
      e: "Gastric atrophy affects the acid- and pepsin-secreting portion while sparing the antrum. Gastric epithelial atypia may occur, and 2–3% develop gastric carcinoma."
    },

    /* ---------- NEOPLASIA ---------- */
    {
      t: "Neoplasia", s: "Lecture 8", d: "core",
      q: "Neoplasia literally means:",
      o: ["New growth", "Cell death", "Inflammation", "Abnormal repair"],
      a: 0,
      e: "Neoplasia means 'new growth'. A neoplasm is a tumour or cancer, and cancer is uncontrolled proliferation of cells with varying fidelity to their precursors."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "core",
      q: "A benign tumour is best described as:",
      o: ["A compact mass that stays at its origin", "A growth that always metastasises", "A growth that invades surrounding tissue", "A growth that spreads to distant organs"],
      a: 0,
      e: "Benign tumours form a compact mass and remain at the site of origin. Malignant tumours grow uncontrollably, invade surrounding tissue and spread to distant sites."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "core",
      q: "Which of the following is NOT one of the three major types of carcinogens in the lecture?",
      o: ["Chemical carcinogens", "Physical (radiation) carcinogens", "Infectious pathogens (viral)", "Nutritional antioxidants"],
      a: 3,
      e: "The three major carcinogen types are chemical, physical (radiation) and infectious (viral) agents. Antioxidants are not carcinogens."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "Which virus is associated with cancer according to the lecture?",
      o: ["Epstein–Barr virus", "Influenza A virus", "Rabies virus strain", "Human rotavirus"],
      a: 0,
      e: "Cancer-associated viruses listed include human T-cell leukaemia virus, DNA viruses, human papillomavirus, Epstein–Barr virus and hepatitis B virus."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "Which lifestyle factor is described as the primary cause of lung cancer?",
      o: ["Tobacco use", "Alcohol consumption", "Physical inactivity", "High salt intake"],
      a: 0,
      e: "Tobacco use is a primary cause of lung cancer and also increases the risk of other cancers."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "Chronic ulcerative colitis increases cancer risk through which mechanism?",
      o: ["Chronic inflammation", "Direct radiation exposure", "Viral transformation", " Hormonal imbalance"],
      a: 0,
      e: "Chronic inflammation, as in ulcerative colitis, increases the risk of cancer."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "core",
      q: "Cancer development requires genetic alterations in:",
      o: ["More than one gene", "Exactly one gene", "Only mitochondrial DNA", "Only RNA"],
      a: 0,
      e: "Cancer requires alterations in more than one gene, typically involving oncogenes and tumour-suppressor genes, with progression from normal to benign to malignant."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "core",
      q: "The two gene classes central to cancer development are:",
      o: ["Oncogenes and tumour-suppressor genes", "Ribosomal genes and histone protein genes", "Insulin and glucagon genes", "MHC and T-cell receptor genes"],
      a: 0,
      e: "Cancer involves alterations in oncogenes (which promote growth) and tumour-suppressor genes (which restrain growth)."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "core",
      q: "Carcinoma in situ is characterised by:",
      o: ["Cancer confined by the basement membrane", "Distant metastasis to the liver and bone", "Invasion of blood and lymph vessels", "Invasion of regional lymph nodes"],
      a: 0,
      e: "Early cancers that do not penetrate the basement membrane are carcinoma in situ. Once the basement membrane is breached, the tumour is invasive."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "core",
      q: "Which is NOT a route of metastatic spread?",
      o: ["Lymphatic spread", "Haematogenous spread", "Spread along body cavities and natural passages", "Direct diffusion through the air"],
      a: 3,
      e: "Metastatic routes are lymphatic, haematogenous, and spread along body cavities and natural passages. Direct extension is local invasion, not metastasis."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "core",
      q: "Benign tumours are named by adding which suffix to the cell of origin?",
      o: ["-oma", "-carcinoma", "-sarcoma", "-blastoma"],
      a: 0,
      e: "Benign tumours generally add the suffix -oma to the cell of origin, e.g. lipoma, fibroma, chondroma, osteoma and papilloma."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "A benign tumour of glandular epithelium is called:",
      o: ["Adenoma", "Adenocarcinoma", "Sarcoma", "Papilloma"],
      a: 0,
      e: "Glandular epithelium gives adenoma when benign and adenocarcinoma when malignant. Squamous epithelium gives papilloma when benign and carcinoma when malignant."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "A malignant tumour arising from mesenchymal tissue is called a:",
      o: ["Sarcoma", "Carcinoma", "Adenoma", "Papilloma"],
      a: 0,
      e: "Malignant mesenchymal tumours are sarcomas; malignant epithelial tumours are carcinomas."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "A malignant tumour of the stomach is best termed:",
      o: ["Gastric adenocarcinoma", "Benign gastric lipoma", "Gastric sarcoma of the wall", "Gastric papilloma of the mucosa"],
      a: 0,
      e: "The stomach is lined by glandular epithelium, so a malignant tumour is a gastric adenocarcinoma."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "Which tumour is benign?",
      o: ["Lipoma", "Liposarcoma", "Osteosarcoma", "Leiomyosarcoma"],
      a: 0,
      e: "Lipoma is a benign tumour of adipose tissue. Liposarcoma, osteosarcoma and leiomyosarcoma are malignant."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "A tumour of immature tissue or nervous tissue, usually malignant, is called a:",
      o: ["Blastoma", "Carcinoma", "Papilloma", "Hamartoma"],
      a: 0,
      e: "Blastomas are tumours of immature or nervous tissue, mostly malignant, e.g. medulloblastoma, retinoblastoma and nephroblastoma."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "Which of the following tumours has an '-oma' suffix but is malignant?",
      o: ["Hepatoma", "Lipoma", "Fibroma", "Chondroma"],
      a: 0,
      e: "Hepatoma (hepatocellular carcinoma), melanoma, lymphoma and leukaemia are malignant despite their names. Lipoma, fibroma and chondroma are benign."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "A teratoma is a tumour that:",
      o: ["Contains mature or immature cells of several germ layers", "Arises from a single germ layer with divergent differentiation", "Is a benign malformation of indigenous tissue at the site", "Arises only from mature glandular epithelial cells"],
      a: 0,
      e: "Teratomas contain mature or immature cells from more than one germ layer. Mixed tumours show divergent differentiation within one germ layer."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "A hamartoma is best described as:",
      o: ["A benign malformation of local tissues", "A malignant tumour of immature tissue", "A tumour containing all three germ layers", "A malignant epithelial tumour of the skin"],
      a: 0,
      e: "A hamartoma is a tumour-like malformation with a haphazard arrangement of tissues indigenous to the site; it is totally benign."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "A mixed tumour of the salivary gland shows:",
      o: ["Divergent differentiation in one germ layer", "Tissues from all three embryonic germ layers", "Malignant transformation of cartilage only", "Arising from neural crest melanocytes"],
      a: 0,
      e: "Mixed tumours show divergent differentiation within a single germ layer; the pleomorphic adenoma of the salivary gland is the classic example."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "Which benign/malignant pair for adipose tissue is correct?",
      o: ["Lipoma / liposarcoma", "Lipoma / carcinoma", "Adenoma / liposarcoma", "Liposarcoma / lipoma"],
      a: 0,
      e: "Adipose tissue gives lipoma when benign and liposarcoma when malignant."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "A malignant tumour of smooth muscle is called:",
      o: ["Leiomyosarcoma", "Rhabdomyosarcoma", "Osteosarcoma", "Chondrosarcoma"],
      a: 0,
      e: "Smooth muscle: leiomyoma/leiomyosarcoma. Skeletal muscle: rhabdomyoma/rhabdomyosarcoma."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "Which malignant tumour arises from mesothelium?",
      o: ["Mesothelioma", "Adenocarcinoma", "Meningioma", "Neuroblastoma"],
      a: 0,
      e: "Mesothelium gives mesothelioma; the benign counterpart is not named. Meningioma arises from meninges and neuroblastoma from nerve cells."
    },

    /* ---------- TUMOUR BEHAVIOUR & STAGING ---------- */
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "core",
      q: "Which two properties are unique to malignant cancer cells?",
      o: ["Local invasion and distant metastasis", "Rapid growth and anaerobic metabolism", "Antigen expression and cytokine production", "Contact inhibition and apoptosis"],
      a: 0,
      e: "The ability to invade locally and the capacity to metastasise to distant sites are the two unique properties of malignant cancer cells."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "applied",
      q: "Tumour growth depends on all of the following EXCEPT:",
      o: ["Rate of cell production and growth fraction", "Rate of cell loss", "Degree of differentiation", "Blood group of the patient"],
      a: 3,
      e: "Enlargement depends on the rate of cell production, growth fraction, rate of cell loss and degree of differentiation. Blood group is irrelevant."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "core",
      q: "Poorly differentiated malignant tumours generally:",
      o: ["Grow more aggressively", "Grow much more slowly", "Never metastasise at all", "Remain fully encapsulated"],
      a: 0,
      e: "Poorly differentiated tumours grow more aggressively. Growth rate is directly proportionate to the degree of differentiation in the lecture's wording."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "applied",
      q: "Cancer stem cells are characterised by:",
      o: ["Self-renewal and asymmetric replication", "Loss of all proliferative capacity", "Inability to form tumours in mice", "Exclusive differentiation into one cell type"],
      a: 0,
      e: "Cancer stem cells (tumour-initiating cells) show self-renewal, asymmetric replication and transdifferentiation (plasticity)."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "applied",
      q: "Which gross feature is typical of a malignant tumour?",
      o: ["Irregular, poorly circumscribed margins", "A smooth, encapsulated and spherical mass", "A fluid-filled cyst with a thin wall", "A well-defined stalk on a pedicle"],
      a: 0,
      e: "Malignant tumours are irregular and poorly circumscribed and extend into adjacent tissue. Benign tumours are often spherical or ovoid and well demarcated."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "core",
      q: "Tumour grading is based on:",
      o: ["Degree of anaplasia and rate of growth", "Tumour size and node involvement", "Presence of distant metastases", "The patient's age, sex and family history"],
      a: 0,
      e: "Grading is based on the degree of anaplasia and the rate of growth. Staging uses size, node involvement and metastases (TNM)."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "applied",
      q: "A Grade I tumour is described as:",
      o: ["Well differentiated with less than 25% anaplastic cells", "Moderately differentiated with about 25–50% anaplastic cells", "Poorly differentiated with 50–75% anaplastic cells", "Undifferentiated with more than 75% anaplastic cells"],
      a: 0,
      e: "Grade I is well differentiated (<25% anaplastic cells); Grade II 25–50%, Grade III 50–75%, and Grade IV >75% (poorly differentiated/anaplastic)."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "applied",
      q: "A Grade IV tumour is best described as:",
      o: ["Well differentiated with slow growth", "Moderately differentiated with moderate growth", "Poorly differentiated or undifferentiated", "Benign and non-invasive in behaviour"],
      a: 2,
      e: "Grade IV tumours are poorly differentiated or undifferentiated and are the most aggressive, with the highest chance of spread."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "core",
      q: "The TNM staging system stands for:",
      o: ["Tumour, Node, Metastasis", "Tissue, Necrosis, Malignancy", "Tumour, Necrosis, Mutation", "Time, Node, Mortality"],
      a: 0,
      e: "TNM stands for Tumour (size/local growth), Node (regional lymph node involvement) and Metastasis (distant spread)."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "applied",
      q: "In TNM staging, T4 indicates:",
      o: ["A small, confined tumour", "A larger or more advanced tumour", "No evidence of tumour on imaging", "Carcinoma in situ of the mucosa"],
      a: 1,
      e: "T1 indicates a small tumour and T4 a larger or more advanced tumour. T0 is no evidence and Tis is carcinoma in situ."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "applied",
      q: "In TNM staging, N0 means:",
      o: ["No cancer cells in the lymph nodes", "More regional lymph nodes are affected", "No distant organ metastasis", "The tumour cannot be assessed"],
      a: 0,
      e: "N0 means regional lymph nodes are not involved; N1–N4 indicate progressive involvement. NX means cannot be assessed."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "applied",
      q: "M1 in TNM staging indicates:",
      o: ["The cancer has spread to distant sites", "No distant spread to other organs", "No regional lymph node involvement", "Carcinoma in situ at the primary site"],
      a: 0,
      e: "M1 indicates distant metastasis; M0 indicates no distant spread and MX means cannot be assessed."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "core",
      q: "TNM staging is most applicable to:",
      o: ["Solid tumours", "Leukaemias only", "Lymphomas only", "Benign tumours"],
      a: 0,
      e: "TNM staging is used for solid tumours and is less applicable to lymphomas and leukaemias."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "applied",
      q: "Which cancer is described as the number one cancer killer of both men and women?",
      o: ["Lung cancer", "Breast cancer", "Colorectal cancer", "Prostate cancer"],
      a: 0,
      e: "Lung cancer is the number one cancer killer of men and women, and is mostly cigarette-related."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "applied",
      q: "Which cancer is the second leading cause of cancer deaths in women?",
      o: ["Breast cancer", "Lung cancer", "Ovarian cancer", "Cervical cancer"],
      a: 0,
      e: "Breast cancer is the second leading cause of cancer deaths in women. Risk factors include obesity, alcohol, hormone replacement therapy and ionising radiation."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "applied",
      q: "Colorectal cancer is described as:",
      o: ["Third most common cancer in men and women", "The most common cancer overall in adults", "Entirely hereditary with no sporadic cases", "A cancer of the small intestine only"],
      a: 0,
      e: "Colorectal cancer is the third most common cancer in men and women and is 90% preventable. Risk factors include age over 50, obesity, family history, high-fat/low-fibre diet, smoking, alcohol, inactivity and IBD."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "applied",
      q: "The ABCD warning signs apply to which cancer?",
      o: ["Malignant melanoma of the skin", "Breast cancer in women over 50", "Prostate cancer in older men", "Acute leukaemia in children"],
      a: 0,
      e: "ABCD — Asymmetry, Border irregularity, Colour non-uniform, Diameter greater than a pea — is used for malignant melanoma, the deadliest skin cancer."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "applied",
      q: "Which are the four main types of leukaemia?",
      o: ["ALL, AML, CLL and CML", "ALL, CLL, Hodgkin and non-Hodgkin", "AML, CML, myeloma and lymphoma", "Acute, chronic, benign and malignant leukaemia"],
      a: 0,
      e: "The four types are acute lymphoblastic leukaemia (ALL), acute myeloid leukaemia (AML), chronic lymphocytic leukaemia (CLL) and chronic myeloid leukaemia (CML)."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "applied",
      q: "Which warning sign is part of the seven warning signs of cancer?",
      o: ["A sore that does not heal", "A headache that resolves with paracetamol", "A seasonal allergy", "A single episode of indigestion"],
      a: 0,
      e: "The seven warning signs include change in bowel/bladder habits, a sore that does not heal, unusual bleeding/discharge, thickening or lump, indigestion/difficulty swallowing, obvious change in a wart or mole, and nagging cough or hoarseness."
    }
  ]
});
