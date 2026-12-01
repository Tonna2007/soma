/* Extra topic coverage for KSP209 — Pathophysiology (134 questions). */
(function () {
  const subject = (window.SUBJECTS || []).find((entry) => entry.id === "ksp209");
  if (!subject) return;
  subject.questions.push(
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "The Greek word aitiologia, from which 'etiology' is derived, means:",
      o: ["Study of tissue", "Cure of disease", "Giving a reason for", "Origin of fever"],
      a: 2,
      e: "Etiology comes from aitiologia, 'giving a reason for', and is the study of causation or origination. 'Study of tissue' describes histology, not etiology."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "applied",
      q: "Cystic fibrosis, sickle cell anaemia and familial hypercholesterolaemia are used in the lecture to show that:",
      o: ["Most diseases begin with dietary excess", "One faulty protein can affect health widely", "Infection always precedes genetic disease", "Disease is unrelated to molecular defects"],
      a: 1,
      e: "These conditions show how a genetic abnormality of a single amino acid, transporter or receptor protein can produce widespread effects on health. They are not explained by dietary excess."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "A diagnosis is best defined as a designation of the:",
      o: ["Nature or cause of a health problem", "Likely outcome of a treatment plan", "Severity of a patient's symptoms", "Site of a traumatic discontinuity"],
      a: 0,
      e: "A diagnosis designates the nature or cause of a health problem, such as bacterial pneumonia or haemorrhagic stroke. The site of a traumatic discontinuity describes a lesion."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "applied",
      q: "A patient's own account of when symptoms began and how they progressed is obtained through the:",
      o: ["Physical examination", "Laboratory report", "Radiologic study", "Clinical history"],
      a: 3,
      e: "The history records the person's account of symptoms, their progression and contributing factors; the physical examination looks for signs instead. Laboratory and radiologic tests confirm rather than narrate."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "Morphology refers to the:",
      o: ["Cause or origin of a disease process", "Form and structure of cells or tissues", "Speed at which a disease spreads", "Outcome of a patient after treatment"],
      a: 1,
      e: "Morphology is the fundamental structure or form of cells or tissues, covering gross and microscopic changes. The cause of disease is etiology."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "applied",
      q: "Thin translucent tissue sections examined under a microscope are most important in diagnosing cancer because they show:",
      o: ["The patient's immune response", "The causative organism's toxins", "The arrangement and form of cells", "The concentration of drugs in blood"],
      a: 2,
      e: "Histologic sections reveal the arrangement and form of cells, not just a shadow on an image, which is why they matter in cancer diagnosis. Toxin studies and drug levels are separate laboratory investigations."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "The ability of an agent to produce disease, determined by its speed of production, extent of tissue damage and toxin production, is called:",
      o: ["Infectivity", "Pathogenicity", "Virulence", "Immunogenicity"],
      a: 1,
      e: "Pathogenicity is the ability to produce disease, judged by speed, tissue damage and toxin production. Virulence instead measures the potency or dose needed to kill the host."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "The route by which a pathogenic organism infects the host is called its:",
      o: ["Toxigenicity", "Immunogenicity", "Virulence", "Portal of entry"],
      a: 3,
      e: "The portal of entry is the route of infection, such as direct contact, inhalation, ingestion or an insect bite. Toxigenicity is the capacity to produce toxins, not the route."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "calc",
      q: "In a population of 50,000, the prevalence of a condition is 4%. How many people are affected?",
      o: ["500", "1,250", "2,000", "5,000"],
      a: 2,
      e: "4% of 50,000 is 0.04 x 50,000 = 2,000. The 5,000 option is 10%, a common slip when the decimal is misplaced."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "core",
      q: "In the lecture, a pathogen's mechanism of action is described as its ability to:",
      o: ["Damage cells and upset metabolism", "Enter through a specific portal", "Resist antibiotics in the host", "Induce protective antibodies"],
      a: 0,
      e: "Mechanism of action covers direct cell damage, interference with cellular metabolism and accumulation of toxic products. The route of entry is a separate determinant, the portal of entry."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "applied",
      q: "Tachycardia in a patient who has lost blood is best interpreted as:",
      o: ["A subjective symptom of blood loss", "A complication of the treatment given", "A sign of the body's compensation", "A sequela of the haemorrhage"],
      a: 2,
      e: "The notes stress that signs may reflect the body's attempt to compensate, such as tachycardia with blood loss. It is observed objectively, so it is a sign rather than a symptom."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "applied",
      q: "A patient treated for pneumonia develops an adverse effect caused by the antibiotic. This adverse extension is a:",
      o: ["Sequela", "Complication", "Syndrome", "Lesion"],
      a: 1,
      e: "Complications are adverse extensions of a disease or outcomes arising from treatment. A sequela is a lesion or impairment that follows the disease itself, not a treatment effect."
    },
    {
      t: "Intro & disease concepts", s: "Lecture 1", d: "calc",
      q: "A community has 20,000 residents, of whom 600 currently have asthma. Using the prevalence formula a/(a+b), the prevalence is:",
      o: ["0.3%", "6.0%", "12.0%", "3.0%"],
      a: 3,
      e: "Prevalence is 600/20,000 = 0.03, or 3.0%. The 6.0% option comes from dividing by the 19,400 people without asthma instead of the whole population."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "core",
      q: "In the naming of the cell-cycle phases, the letter G in G1 and G2 stands for:",
      o: ["Growth", "Generation", "Gap", "Germinal"],
      a: 2,
      e: "G stands for gap: G1 is the first gap and G2 the second gap around S phase. Growth is a description of what happens there, not the meaning of the letter."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "core",
      q: "G1 phase begins immediately after:",
      o: ["Division of the parent cell", "Completion of DNA synthesis", "Alignment of chromosomes", "Breakdown of the nuclear envelope"],
      a: 0,
      e: "G1 begins immediately after division, when daughter cells grow, and is the gap between mitosis and S phase. Completion of DNA synthesis marks the start of G2, not G1."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "applied",
      q: "Which activity is characteristic of G1 phase?",
      o: ["Replication of all chromosomes", "Making RNA, proteins and organelles", "Separation of sister chromatids", "Reassembly of the nuclear envelope"],
      a: 1,
      e: "In G1 the cell makes mRNA, rRNA, tRNA, proteins and new organelles in preparation for S phase. Chromosome replication is the defining event of S phase."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "calc",
      q: "Interphase lasts 20 hours. If G1 occupies 25% of interphase and S phase 40%, how long is G2?",
      o: ["5 hours", "8 hours", "7 hours", "10 hours"],
      a: 2,
      e: "G1 is 5 h and S is 8 h, together 13 h; the remaining 7 h is G2. Choosing 8 h mistakes the S-phase figure for the answer."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "calc",
      q: "A cell's interphase lasts 15 hours and S phase occupies 40% of it. DNA synthesis therefore lasts:",
      o: ["3.75 hours", "9 hours", "7.5 hours", "6 hours"],
      a: 3,
      e: "40% of 15 h is 6 h. The 9-hour option is the 60% of interphase not spent in S phase."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "calc",
      q: "If G1 occupies half of a 24-hour interphase, G1 lasts:",
      o: ["6 hours", "12 hours", "8 hours", "18 hours"],
      a: 1,
      e: "Half of 24 h is 12 h. The 18-hour option would represent three-quarters of the interphase, not one-half."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "applied",
      q: "Which feature is characteristic of G2 phase?",
      o: ["The cell has half the normal DNA content", "Chromatids are pulled to opposite poles", "DNA is replicated for the first time", "The cell has twice the chromosome number"],
      a: 3,
      e: "By G2 the DNA has been replicated, so the cell has double the number of chromosomes and prepares for mitosis. Replication for the first time occurs in S, and chromatid separation occurs in anaphase."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "core",
      q: "G2 phase lies between:",
      o: ["S phase and mitosis", "Mitosis and G1", "G1 and S phase", "G0 and G1"],
      a: 0,
      e: "G2 is the pre-mitotic gap between the end of S phase and the start of mitosis. The gap between mitosis and S phase is G1."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "applied",
      q: "According to the lecture, S phase is completed as quickly as possible because:",
      o: ["Cyclin B is destroyed during synthesis", "The spindle begins to form prematurely", "Exposed bases can be damaged by drugs", "Chromosomes condense before replication finishes"],
      a: 2,
      e: "Unpaired bases exposed during synthesis can be destroyed by external agents such as drugs or mutagens like nicotine, so replication is hurried. Cyclin B destruction belongs to mitotic exit, not S phase."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "applied",
      q: "A quiescent G0 cell is stimulated by growth factors. The expected response is:",
      o: ["Immediate entry into mitosis", "Re-entry into G1 phase", "Permanent exit from the cycle", "Direct transition to anaphase"],
      a: 1,
      e: "Growth factor stimulation takes G0 cells back into G1, where they can grow and later enter S phase. Mitosis is not reached without passing through G1, S and G2."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "core",
      q: "A chromatid is best defined as:",
      o: ["The point where two chromosomes fuse", "A histone core with wrapped DNA", "One of two identical chromosome copies", "The membrane that encloses the nucleus"],
      a: 2,
      e: "A chromatid is one of the two identical sister parts of a duplicated chromosome, joined at the centromere. The histone core with DNA describes a nucleosome."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "core",
      q: "Which cells are said to enter G0 semi-permanently rather than permanently?",
      o: ["Liver and kidney cells", "Cardiac cells and neurons", "Epidermal stem cells", "Bone marrow precursors"],
      a: 0,
      e: "The lecture describes liver and kidney cells as entering G0 semi-permanently, while cardiac cells and neurons may stay quiescent indefinitely. Epidermal and marrow cells divide actively."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "applied",
      q: "During G1, rising cyclin D leads to activation of transcription proteins needed for:",
      o: ["Karyokinesis and cytokinesis", "Chromosome condensation and spindle formation", "Separation of sister chromatids", "DNA polymerase and dihydrofolate reductase"],
      a: 3,
      e: "Cyclin D rises in G1 and drives phosphorylation of transcription proteins for DNA polymerase, DHFR and other replication factors. Spindle formation and condensation are MPF-driven events of mitosis."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "core",
      q: "Which sequence correctly orders the phases of the cell cycle?",
      o: ["G1, G2, S, M", "G1, S, G2, M", "S, G1, G2, M", "G1, S, M, G2"],
      a: 1,
      e: "The cycle runs G1, then S, then G2, then M, with G0 as an exit from G1. Placing G2 before S wrongly puts the pre-mitotic gap before replication."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "core",
      q: "Interphase is best described as the portion of the cycle in which the cell:",
      o: ["Separates its chromatids", "Condenses its chromosomes", "Divides its cytoplasm", "Grows and replicates its DNA"],
      a: 3,
      e: "Interphase, made of G1, S and G2, is the growth portion in which DNA is replicated. Chromatid separation and cytoplasmic division are mitotic events."
    },
    {
      t: "Cell cycle", s: "Lecture 2", d: "calc",
      q: "G1 occupies 25% and S phase 35% of interphase. What percentage of interphase remains for G2?",
      o: ["40%", "50%", "25%", "60%"],
      a: 0,
      e: "G1 and S together take 60%, leaving 40% for G2. The 60% option is the combined G1 plus S figure, not the remainder."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "Cyclins are best described as proteins that:",
      o: ["Remain at a fixed level throughout the cycle", "Degrade DNA at the end of mitosis", "Vary in concentration through the cycle", "Form the centromere of each chromosome"],
      a: 2,
      e: "Cyclins are a family whose concentration varies during the cycle, and different cyclins act in different parts of it. Their levels are not fixed, which is what allows them to time CDK activity."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "A cyclin-dependent kinase is inactive until it:",
      o: ["Binds a cyclin", "Binds a CDK inhibitor", "Is exported from the nucleus", "Is cleaved by a caspase"],
      a: 0,
      e: "A CDK is inert until a cyclin binds and activates it; the pair then phosphorylates targets. Binding a CDKI inhibits rather than activates the kinase."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "Cyclin E partners which kinase?",
      o: ["CDK4", "CDK6", "CDK1", "CDK2"],
      a: 3,
      e: "Cyclin E partners CDK2, and the cyclin E/CDK2 complex completes Rb phosphorylation. Cyclin D, not cyclin E, partners CDK4 and CDK6."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "Which cyclin is described as an orphan cyclin because no CDK partner has been identified?",
      o: ["Cyclin A", "Cyclin F", "Cyclin D", "Cyclin E"],
      a: 1,
      e: "Cyclin F is the example of an orphan cyclin, though it is essential for the G2/M transition. Cyclins A, D and E all have identified CDK partners."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "Which group lists only positive regulators of the cell cycle?",
      o: ["Rb, p53 and the CDK inhibitor p21", "p16, p15 and the CIP inhibitor p27", "Cyclins, CDKs and polo kinases", "Rb, p27 and the CIP inhibitor p57"],
      a: 2,
      e: "Positive regulators include cyclins, CDKs and polo-like kinases, which drive the changes needed for division. Rb, p53 and the CDKIs are negative regulators."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "applied",
      q: "Which group contains only negative regulators of the cell cycle?",
      o: ["Rb, p53 and the CDKI p21", "Cyclin D, CDK4 and CDK6", "Cyclin B, CDK1 and MPF", "Cyclin A, CDK2 and E2F"],
      a: 0,
      e: "Rb, p53 and the CDKIs such as p21 are the negative regulators that brake progression. Cyclin-CDK complexes and E2F drive the cycle forward."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "applied",
      q: "After cyclin D/CDK4 partially phosphorylates Rb, the freed E2F promotes expression of:",
      o: ["p53 and mdm2", "p16 and p15", "Cyclin E, which binds CDK2", "Cyclin B, which binds CDK1"],
      a: 2,
      e: "Freed E2F activates cyclin E; cyclin E/CDK2 then completes Rb phosphorylation and releases E2F fully. Cyclin B/CDK1 acts later at the G2/M transition."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "applied",
      q: "In hereditary retinoblastoma, an affected child inherits one normal RB+ allele and one mutant RB- allele. Cancer develops when:",
      o: ["Both alleles are deleted before birth", "The normal allele mutates in a somatic cell", "The mutant allele is repaired in the germline", "Rb becomes permanently hypo-phosphorylated"],
      a: 1,
      e: "The child is heterozygous; a second hit that mutates the remaining normal allele in any cell removes functional Rb and can start the cancer. Repair of the mutant allele would restore protection, not cause disease."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "In most human cancers, Rb function is lost through:",
      o: ["Enhanced activity of the p16 inhibitor", "Complete absence of E2F transcription", "Excess cyclin-dependent kinase inhibitors", "Biallelic mutation or faulty phosphorylation"],
      a: 3,
      e: "Rb is inactivated either by mutations in both alleles or by abnormal regulation of its phosphorylation. Increased p16 or excess CDKIs would inhibit rather than promote cycling."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "The G1 restriction point decides whether a cell will:",
      o: ["Divide, delay division or enter G0", "Repair DNA or undergo necrosis", "Condense chromosomes or decondense them", "Complete cytokinesis or remain binucleate"],
      a: 0,
      e: "The G1 checkpoint decides whether the cell should divide, delay division or enter the resting G0 phase. DNA repair versus apoptosis is the p53 decision, not the restriction point's immediate choice."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "The CDK inhibitor p16 blocks progression because an inhibited CDK cannot:",
      o: ["Leave the nucleus", "Bind to E2F", "Bind cyclin D1", "Phosphorylate p53"],
      a: 2,
      e: "When CDK is inhibited by p16 it cannot bind cyclin D1, so the Rb phosphorylation sequence never starts. E2F is bound by Rb, not by CDK."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "At the end of G2, MPF is activated by a phosphatase that:",
      o: ["Adds an inhibitory phosphate to CDK1", "Removes an inhibitory phosphate from CDK1", "Degrades cyclin B in the nucleus", "Phosphorylates Rb at the restriction point"],
      a: 1,
      e: "MPF (cyclin B/CDK1) is activated when a phosphatase removes an inhibitory phosphate added earlier. Degrading cyclin B happens at mitotic exit and switches MPF off."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "core",
      q: "Which set of events is triggered by active MPF?",
      o: ["DNA replication, histone synthesis and G2 arrest", "Rb dephosphorylation, p21 induction and G1 arrest", "Cytokinesis, cleavage furrow formation and cell pinching", "Spindle formation, condensation and envelope breakdown"],
      a: 3,
      e: "MPF drives entry into mitosis: spindle formation, chromosome condensation and nuclear envelope breakdown. Cytokinesis follows mitosis and is driven by the actin/myosin ring, not by MPF."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "applied",
      q: "Cyclin B accumulates through G2 and is abruptly destroyed as cells exit mitosis. This explains why:",
      o: ["Entry into mitosis is a sharp switch", "S phase begins only after cytokinesis", "Rb stays hypo-phosphorylated in G1", "p53 is degraded after DNA damage"],
      a: 0,
      e: "The sudden loss of cyclin B switches MPF off, so mitotic entry and exit are abrupt rather than gradual. Rb status in G1 is set by cyclin D/CDK activity, not by cyclin B."
    },
    {
      t: "Cell cycle regulation", s: "Lecture 2", d: "applied",
      q: "If chromosomes are not all attached to the spindle, the APC causes the cell to:",
      o: ["Enter anaphase immediately", "Skip metaphase entirely", "Delay metaphase to anaphase", "Exit the cycle into G0"],
      a: 2,
      e: "The spindle checkpoint delays entry into anaphase until every chromosome is properly attached, preventing unequal distribution. It does not send the cell to G0 or skip a phase."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Cellular adaptations are best defined as:",
      o: ["Permanent genetic changes in response to stress", "Reversible changes in size, number or function", "Irreversible loss of cellular architecture", "Programmed activation of caspases"],
      a: 1,
      e: "Adaptations are reversible changes in size, number, phenotype, metabolic activity or function in response to the environment. Caspase activation describes apoptosis, which is cell death, not adaptation."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Physiologic adaptations are responses to:",
      o: ["Severe ischaemia and toxin exposure", "Persistent viral infection", "Irreversible membrane damage", "Normal hormonal or mediator drive"],
      a: 3,
      e: "Physiologic adaptations respond to normal stimulation by hormones or endogenous chemical mediators. Pathologic adaptations respond to stress that threatens injury."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Pathologic adaptations are best described as responses to stress that:",
      o: ["Let cells modulate structure to escape injury", "Always progress directly to necrosis", "Remove the offending stimulus completely from the tissue", "Require permanent genetic mutation"],
      a: 0,
      e: "Pathologic adaptations let cells modulate structure and function so they escape injury, even though the stress is abnormal. They are not the same as necrosis, which follows failed adaptation."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "A cell exposed to a persistent stress that exceeds its adaptive capacity will next undergo:",
      o: ["Metaplasia followed by hypertrophy", "Reversible, then irreversible injury", "Immediate return to normal homeostasis", "Hyperplasia without any injury"],
      a: 1,
      e: "When adaptation fails, reversible injury comes first; if the stress persists it becomes irreversible and ends in necrosis or apoptosis. Metaplasia and hyperplasia are adaptations, not the consequence of exhausted adaptation."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Hypertrophy is caused by increased functional demand or by:",
      o: ["Loss of endocrine stimulation", "Impaired protein degradation", "Hormonal stimulation", "Chronic acid reflux"],
      a: 2,
      e: "Hypertrophy results from increased functional demand or hormonal stimulation. Loss of endocrine stimulation causes atrophy, and acid reflux predisposes to metaplasia."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "applied",
      q: "Thickening of the left ventricular wall in long-standing hypertension is an example of:",
      o: ["Physiologic hyperplasia", "Pathologic atrophy", "Mesenchymal metaplasia", "Pathologic hypertrophy"],
      a: 3,
      e: "Cardiac muscle in left ventricular hypertension undergoes pathologic hypertrophy as it meets a higher workload. Cardiac cells cannot divide, so hyperplasia is not the mechanism."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Hyperplasia results from growth-factor-driven proliferation of mature cells and, in some cases, from:",
      o: ["Direct enlargement of existing cells", "More new cells from tissue stem cells", "Replacement of one cell type by another", "Accumulation of autophagic vacuoles"],
      a: 1,
      e: "Hyperplasia combines proliferation of mature cells with increased stem-cell output in some tissues. Enlargement of existing cells is hypertrophy, not hyperplasia."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "applied",
      q: "Growth of the female breast during pregnancy and puberty is an example of:",
      o: ["Pathologic hyperplasia", "Physiologic atrophy", "Pathologic hypertrophy", "Physiologic hyperplasia"],
      a: 3,
      e: "Breast growth at puberty and in pregnancy is hormone-driven physiologic hyperplasia. Pathologic hyperplasia reflects excessive or inappropriate hormone action, as in the prostate in old age."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "applied",
      q: "After a living-donor liver donation, the remaining liver grows back to its original size by:",
      o: ["Physiologic hyperplasia", "Pathologic hypertrophy", "Compensatory atrophy", "Mesenchymal metaplasia"],
      a: 0,
      e: "The remaining liver cells proliferate until the organ regrows, which the lecture gives as physiologic hyperplasia. Atrophy would shrink the organ, not restore it."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Which is a physiologic example of atrophy?",
      o: ["Denervation of a limb muscle", "Disuse during immobilisation", "Postpartum uterine involution", "Pressure from an enlarging mass"],
      a: 2,
      e: "The postpartum uterus and embryonic structures such as the notochord are physiologic examples of atrophy. Denervation, disuse and pressure are pathologic causes."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Which of the following is a pathologic cause of atrophy?",
      o: ["Loss of nutrition in cachexia", "Involution of the notochord", "Regression of the thyroglossal duct", "Involution of the uterus after delivery"],
      a: 0,
      e: "Loss of nutrition, as in marasmus or cachexia, is a pathologic cause of atrophy. The notochord, thyroglossal duct and postpartum uterus are physiologic examples."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Atrophy is accompanied microscopically by a reduction in cell organelles and an increase in:",
      o: ["Mitotic figures", "Nuclear hyperchromatism", "Basal polarity", "Autophagic vacuoles"],
      a: 3,
      e: "Shrinkage involves loss of mitochondria, myofilaments and ER, with more autophagic vacuoles as the cell digests its own components. Mitotic figures and hyperchromatism belong to dysplasia."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Epithelial metaplasia produces an epithelium that is:",
      o: ["Stronger and more specialised", "Stronger but less specialised", "Weaker but more specialised", "Weaker and less specialised"],
      a: 1,
      e: "The metaplastic epithelium is tougher and better able to survive the irritant, but it loses specialised functions such as mucus production or ciliary clearance. It is not more specialised."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "applied",
      q: "Bone formation in muscle after intramuscular haemorrhage, as in myositis ossificans, is an example of:",
      o: ["Squamous metaplasia", "Columnar metaplasia", "Epithelial dysplasia", "Mesenchymal metaplasia"],
      a: 3,
      e: "Mesenchymal metaplasia is the formation of cartilage, bone or adipose tissue in tissues that normally lack them, such as muscle in myositis ossificans. Squamous and columnar metaplasia are epithelial changes."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "If the predisposing influence persists, metaplastic epithelium may:",
      o: ["Initiate malignant transformation", "Regress to normal within hours", "Become permanently hypertrophied", "Lose its basement membrane immediately"],
      a: 0,
      e: "Persistent metaplasia can initiate malignant transformation, which is why it is a warning rather than a harmless change. Immediate basement-membrane loss describes invasive cancer, not metaplasia."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Dysplastic epithelial changes may disappear if:",
      o: ["The chronic irritant is removed", "The epithelium becomes metaplastic", "Mitotic activity increases further", "The basement membrane is crossed"],
      a: 0,
      e: "Dysplasia often follows chronic irritation and may regress when the stimulus is removed, although it can also progress to carcinoma in situ. Crossing the basement membrane indicates invasive cancer."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Which statement best distinguishes dysplasia from metaplasia?",
      o: ["Dysplasia is always reversible; metaplasia is not", "Metaplasia is orderly; dysplasia is disordered", "Metaplasia changes cell size; dysplasia changes cell number", "Dysplasia replaces one mature cell type with another"],
      a: 1,
      e: "Metaplasia is an orderly, reversible substitution of one differentiated cell type for another, while dysplasia is disorder within the epithelium. Both can be reversible, and neither is defined by cell size."
    },
    {
      t: "Cellular adaptation", s: "Lecture 3", d: "core",
      q: "Homeostasis is best defined as:",
      o: ["The irreversible loss of cell function", "The replacement of one cell type by another", "A steady state kept despite physiologic demand", "An increase in organ size without new cells"],
      a: 2,
      e: "Homeostasis is the steady state a cell maintains while handling ordinary physiologic demands. Loss of that steady state is injury, not homeostasis."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "The waterproofing protein in the dead outer layer of the epidermis is:",
      o: ["Keratin", "Sebum", "Mucus", "Lysozyme"],
      a: 0,
      e: "The epidermis has a dead outer layer of keratin, a waterproofing protein. Sebum is an oily secretion of sebaceous glands, while lysozyme is an antibacterial enzyme in tears and saliva."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "applied",
      q: "Sweat at pH 5.6 and gastric fluid at pH 1 protect the host mainly by:",
      o: ["Trapping microbes in fibrin clots", "Opsonising bacteria for phagocytosis", "Inducing an antiviral state in cells", "Lowering surface pH to inhibit microbes"],
      a: 3,
      e: "The acidity of sweat, sebaceous secretions, vagina and stomach is unfriendly to many microorganisms. Fibrin trapping and opsonisation are internal defences, not surface pH effects."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "Which surface mechanism expels microbe-laden mucus from the respiratory tract?",
      o: ["Cilia and the cough reflex", "Sebum and sweat glands", "Normal flora and lysozyme", "Complement and interferon"],
      a: 0,
      e: "Cilia and the cough reflex help expel mucus containing microbes. Normal flora compete for sites, whereas complement and interferon are internal defences."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "Which complement pathway is regarded as part of innate immunity?",
      o: ["The classical pathway", "Both classical and alternative", "Neither; complement is adaptive", "The alternative pathway"],
      a: 3,
      e: "Complement may be activated by the classical (adaptive) or alternative (innate) pathway. The classical pathway depends on antibody, so it is not the innate route."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "Interferons contribute to innate immunity by:",
      o: ["Cleaving peptidoglycan in bacterial walls", "Inducing an antiviral state in nearby cells", "Coating bacteria with complement fragments", "Trapping organisms in a fibrin mesh"],
      a: 1,
      e: "Interferons are produced by virus-infected cells and bind nearby cells to induce a general antiviral state. Peptidoglycan cleavage is the action of lysozyme."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "Acute phase reactants are produced mostly by the:",
      o: ["Spleen", "Liver", "Bone marrow", "Kidney"],
      a: 1,
      e: "Acute phase reactants are normal serum proteins made mostly by the liver in response to inflammation and cytokines. The spleen and bone marrow are not their main source."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "applied",
      q: "Which of the following is an acute phase reactant?",
      o: ["Immunoglobulin G", "Haemoglobin", "Creatine kinase", "Serum amyloid A"],
      a: 3,
      e: "Serum amyloid A is an acute phase reactant, along with C-reactive protein, mannose-binding protein, haptoglobin and fibrinogen. Immunoglobulin G is an antibody, not an acute phase reactant."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "The most important phagocytic cells are macrophages and:",
      o: ["Neutrophils", "Lymphocytes", "Eosinophils", "Mast cells"],
      a: 0,
      e: "Macrophages and segmented neutrophils are the most important phagocytes. Lymphocytes are mainly responsible for specific immune recognition, not phagocytosis."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "Phagocytosis is best classified as a form of:",
      o: ["Exocytosis", "Diffusion", "Endocytosis", "Filtration"],
      a: 2,
      e: "Phagocytosis is a form of endocytosis in which the cell membrane engulfs solid particles. Exocytosis is the opposite process, and diffusion and filtration do not involve engulfment."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "The clotting mechanism aids innate immunity by:",
      o: ["Dissolving bacterial cell walls", "Activating cytotoxic T cells", "Producing specific antibodies", "Entrapping organisms in fibrin"],
      a: 3,
      e: "The clotting mechanism entraps organisms in fibrin clots at the site of injury. Antibodies and cytotoxic T cells belong to adaptive immunity."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "Innate recognition detects carbohydrates not normally present on host cells, such as:",
      o: ["Glucose", "Mannose", "Glycogen", "Lactate"],
      a: 1,
      e: "Innate defences recognise carbohydrates such as mannose that are not normally displayed on host cells. Glucose and glycogen are normal host molecules."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "applied",
      q: "Which group lists chemical internal defences of innate immunity?",
      o: ["Keratin, mucus and cilia", "Sebum, sweat and gastric acid", "Complement, interferon and lysozyme", "B cells, plasma cells and memory cells"],
      a: 2,
      e: "Internal chemical defences include complement, interferons, acute phase proteins and lysozymes. Keratin, mucus, sweat and gastric acid are external barriers."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "calc",
      q: "NK cells make up 5–11% of the lymphocyte fraction. In a count of 4,000 lymphocytes/µL, the expected number of NK cells is:",
      o: ["20–44/µL", "500–1,100/µL", "200–440/µL", "2,000–4,000/µL"],
      a: 2,
      e: "Five to eleven per cent of 4,000 is 200 to 440 cells/µL. The 20–44 range would be 0.5–1.1%, and 2,000–4,000 would be 50–100%."
    },
    {
      t: "Innate & adaptive immunity", s: "Lecture 4/6", d: "core",
      q: "In the innate immune system, fever and inflammation are best classified as:",
      o: ["Physical surface barriers", "Biochemical internal barriers", "Adaptive immune responses", "Physiological responses"],
      a: 3,
      e: "Fever and inflammation are physiological responses of innate internal defence. Physical and biochemical barriers act at surfaces, while adaptive responses involve B and T cells."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "core",
      q: "The principal mediator released from mast cells that produces the immediate symptoms of a Type I reaction is:",
      o: ["Prostaglandin E2", "Leukotriene B4", "Histamine", "C5a"],
      a: 2,
      e: "Histamine released from mast cell granules causes immediate vasodilation, increased permeability and smooth-muscle contraction. Prostaglandins and leukotrienes are newly formed mediators that act later."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "applied",
      q: "A patient develops sneezing, watery eyes and nasal congestion minutes after inhaling pollen. This localised reaction is:",
      o: ["Type I hypersensitivity", "Type II hypersensitivity", "Type III hypersensitivity", "Type IV hypersensitivity"],
      a: 0,
      e: "Immediate allergic rhinitis is a localised Type I, IgE-mediated reaction. Type II and III are antibody or complex diseases, and Type IV is delayed."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "applied",
      q: "Autoimmune thrombocytopenia, in which autoantibodies destroy platelets, is an example of:",
      o: ["Type I hypersensitivity", "Type II hypersensitivity", "Type III hypersensitivity", "Type IV hypersensitivity"],
      a: 1,
      e: "Antibodies against platelet surface antigens cause their destruction, which is a Type II cytotoxic reaction. Type III would require circulating immune complex deposition."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "applied",
      q: "Serum sickness after injection of a foreign antitoxin is caused by:",
      o: ["IgE-mediated mast cell degranulation", "Antibody binding to cell surfaces", "Immune complex deposition", "T-cell-mediated cytotoxicity"],
      a: 2,
      e: "Serum sickness is a Type III reaction in which antigen–antibody complexes deposit in small vessels. IgE-mediated degranulation causes Type I, not serum sickness."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "core",
      q: "In Type III hypersensitivity, tissue injury is chiefly produced by:",
      o: ["Lysosomal enzymes from recruited neutrophils", "Histamine release from mast cells", "Perforin release by cytotoxic T lymphocytes", "Antibody blockade of hormone receptors"],
      a: 0,
      e: "Immune complexes activate complement and attract neutrophils, whose lysosomal enzymes damage the vessel wall. Histamine and perforin belong to Type I and Type IV mechanisms respectively."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "core",
      q: "Delayed-type hypersensitivity can be transferred from a sensitised person to a naive person by:",
      o: ["Serum containing IgG", "Sensitised T lymphocytes", "Serum containing IgE", "Washed red blood cells"],
      a: 1,
      e: "Type IV hypersensitivity is cell-mediated, so it is transferred by sensitised T lymphocytes rather than by serum antibody. IgG and IgE mediate Types II and I respectively."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "applied",
      q: "According to the autoimmunity lecture, autoimmune thyroiditis is primarily mediated by:",
      o: ["IgE (Type I)", "Immune complexes (Type III)", "T cells (Type IV)", "Antibodies to the TSH receptor (Type II)"],
      a: 2,
      e: "Autoimmune thyroiditis is listed as a T-cell-mediated (Type IV) autoimmune disease. TSH-receptor antibodies cause Graves' disease, which is Type II."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "core",
      q: "In Type IV hypersensitivity, sensitised T cells damage tissue mainly by:",
      o: ["Releasing histamine from mast cell granules", "Forming antigen–antibody complexes in vessels", "Activating complement attack on target cells", "Releasing cytokines that activate macrophages"],
      a: 3,
      e: "Sensitised T cells release cytokines that recruit and activate macrophages, producing delayed inflammation. Histamine, immune complexes and complement belong to other hypersensitivity types."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "core",
      q: "Type I hypersensitivity reactions typically develop within:",
      o: ["Minutes", "12 hours", "48 hours", "5 days"],
      a: 0,
      e: "Type I is immediate hypersensitivity, developing within minutes of antigen exposure. The 48–72 hour delay is characteristic of Type IV reactions."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "applied",
      q: "Within minutes of a penicillin injection, a patient develops urticaria, wheeze and hypotension. The mechanism is:",
      o: ["IgG-mediated red cell lysis", "IgE-mediated mast cell degranulation", "Immune complex deposition", "T-cell-mediated macrophage activation"],
      a: 1,
      e: "This is anaphylaxis, a systemic Type I reaction driven by IgE-coated mast cells releasing mediators. Red cell lysis is Type II and immune complexes are Type III."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "applied",
      q: "Caseating granuloma formation in tuberculosis is an example of:",
      o: ["Type I hypersensitivity", "Type II hypersensitivity", "Type III hypersensitivity", "Type IV hypersensitivity"],
      a: 3,
      e: "Granulomas in tuberculosis are produced by activated macrophages in a delayed, T-cell-mediated Type IV reaction. They are not caused by IgE or immune complexes."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "core",
      q: "Type IV reactions are delayed for 48–72 hours because they require:",
      o: ["Immediate degranulation of mast cells", "Recruitment of T cells and macrophages", "Formation of immune complexes in vessels", "Complement lysis of target cells"],
      a: 1,
      e: "Time is needed to recruit sensitised T cells and accumulate macrophages at the site. Mast cell degranulation is immediate and complement lysis is not the Type IV mechanism."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "core",
      q: "In Type II hypersensitivity, complement contributes to cell destruction by forming:",
      o: ["A membrane attack complex", "A circulating immune complex", "A phagolysosome", "A fibrin clot"],
      a: 0,
      e: "Complement activation on an antibody-coated cell assembles the membrane attack complex, causing lysis. A circulating immune complex is the trigger in Type III, not the lytic effector of Type II."
    },
    {
      t: "Hypersensitivity reactions", s: "Lecture 4/6", d: "core",
      q: "Which hypersensitivity types are complement-dependent?",
      o: ["Type I only", "Type IV only", "Types I and IV", "Types II and III"],
      a: 3,
      e: "Types II and III both depend on complement activation, producing lysis or neutrophil recruitment. Type I is IgE-mediated and Type IV is T-cell-mediated, so neither is complement-dependent."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "core",
      q: "The two main components of the inflammatory response are:",
      o: ["Vascular and cellular events", "Humoral and cell-mediated events", "Acute and chronic fibrosis", "Exudation and resolution"],
      a: 0,
      e: "Inflammation has vascular events (flow and permeability changes) and cellular events (leukocyte recruitment and phagocytosis). Humoral and cell-mediated responses describe adaptive immunity."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "core",
      q: "The earliest vascular change at the site of injury is:",
      o: ["Sustained vasodilation of arterioles", "Stasis of blood flow in the area", "Increased capillary permeability", "Transient vasoconstriction"],
      a: 3,
      e: "A brief vasoconstriction occurs first, followed by vasodilation and increased permeability. Stasis develops later as flow slows."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "applied",
      q: "Stasis of blood flow in an inflamed area promotes:",
      o: ["Immediate fibrosis", "Reduced capillary permeability", "Margination of leukocytes", "Antibody production"],
      a: 2,
      e: "Slowing and stasis bring leukocytes to the vessel periphery (margination), the first step in recruitment. Stasis does not reduce permeability or cause immediate fibrosis."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "core",
      q: "An inflammatory fluid that is protein-rich and contains cells is called:",
      o: ["A transudate", "A filtrate", "A secretion", "An exudate"],
      a: 3,
      e: "An exudate is protein-rich and cell-rich, reflecting increased vascular permeability. A transudate is low in protein and results from hydrostatic or osmotic imbalance."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "core",
      q: "Which inflammatory mediator is derived from plasma kininogen?",
      o: ["Bradykinin", "Histamine", "Prostaglandin E2", "Platelet-activating factor"],
      a: 0,
      e: "Bradykinin is generated from kininogen by the kinin system, a plasma-derived mediator system. Histamine, prostaglandins and PAF are cell-derived."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "core",
      q: "Platelet-activating factor (PAF) is classified as a:",
      o: ["Plasma-derived mediator", "Cell-derived mediator", "Complement component", "Acute phase protein"],
      a: 1,
      e: "PAF is a cell-derived mediator listed with vasoactive amines, eicosanoids, lysosomal contents and cytokines. It is not a plasma protein system."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "core",
      q: "The clotting system contributes to inflammation by:",
      o: ["Producing bradykinin from kininogen", "Generating plasmin to lyse the fibrin clot", "Forming fibrin that walls off the area", "Releasing histamine from mast cells"],
      a: 2,
      e: "Activation of clotting forms a fibrin mesh that walls off the inflamed area. Bradykinin comes from the kinin system and plasmin from the fibrinolytic system."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "core",
      q: "Which of the following is an eicosanoid mediator?",
      o: ["Histamine from mast cells", "Bradykinin from kininogen", "C5a complement fragment", "Leukotriene B4"],
      a: 3,
      e: "Leukotriene B4 is an eicosanoid derived from arachidonic acid. Histamine is a vasoactive amine, bradykinin a kinin and C5a a complement fragment."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "applied",
      q: "Aspirin and other NSAIDs reduce inflammation and pain by inhibiting:",
      o: ["Cyclo-oxygenase", "Phospholipase C", "Angiotensin-converting enzyme", "Monoamine oxidase"],
      a: 0,
      e: "NSAIDs inhibit cyclo-oxygenase and therefore prostaglandin synthesis, reducing pain and fever. They do not block phospholipase C or the renin–angiotensin system."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "core",
      q: "Persistent chronic inflammation commonly leads to:",
      o: ["Complete resolution without change", "Fibrosis and scarring", "Immediate vasoconstriction", "Loss of all leukocytes"],
      a: 1,
      e: "Chronic inflammation often causes tissue destruction with fibrosis and scarring. Complete resolution is more typical of acute inflammation."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "core",
      q: "Monocytes that leave the blood and enter inflamed tissue become:",
      o: ["Neutrophils", "Eosinophils", "Macrophages", "Mast cells"],
      a: 2,
      e: "Monocytes migrate into tissue and mature into macrophages, which phagocytose and secrete mediators. Neutrophils are a separate circulating lineage."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "applied",
      q: "A localised collection of pus within tissue is called:",
      o: ["An ulcer", "A granuloma", "A transudate", "An abscess"],
      a: 3,
      e: "An abscess is a localised pocket of pus formed by suppurative inflammation. An ulcer is a surface defect and a granuloma is a collection of activated macrophages."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "applied",
      q: "Complete restoration of normal tissue after acute inflammation is called:",
      o: ["Resolution", "Fibrosis", "Suppuration", "Organisation"],
      a: 0,
      e: "Resolution restores the tissue to normal once the injurious agent is removed. Fibrosis and organisation replace tissue with scar."
    },
    {
      t: "Inflammation", s: "Lecture 5", d: "core",
      q: "The main function of neutrophils in acute inflammation is:",
      o: ["Antibody production by plasma cells", "Phagocytosis and microbial killing", "Histamine storage in granules", "Collagen synthesis by fibroblasts"],
      a: 1,
      e: "Neutrophils are recruited early to phagocytose and kill organisms. Antibody production is a plasma cell function and collagen is made by fibroblasts."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "core",
      q: "Autoimmunity is now regarded as multifactorial, arising from the interplay of:",
      o: ["Genes, environmental triggers and aberrant regulation", "Thymic hyperplasia, complement deficiency and eosinophilia", "IgE excess, mast cell activation and histamine release", "B-cell deficiency, neutropenia and poor phagocytosis"],
      a: 0,
      e: "Autoimmunity reflects a complex interplay of genetic susceptibility, environmental triggers and aberrant immune regulation. The other options describe unrelated allergic, complement or immunodeficiency states."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "core",
      q: "Autoimmune diseases are classified as:",
      o: ["Acute or chronic only", "Systemic or organ-specific", "Infectious diseases or inherited disorders", "Benign or malignant"],
      a: 1,
      e: "Autoimmune diseases may be systemic or organ-specific. Acute/chronic and benign/malignant are classifications used for other disease groups."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "core",
      q: "Escape of autoreactive clones is thought to occur because:",
      o: ["The thymus deletes all self-reactive cells", "Autoantibodies are produced by the liver", "Thymic negative selection is incomplete", "Complement fails to opsonise self cells"],
      a: 2,
      e: "Negative selection in the thymus may not eliminate every self-reactive clone, and some self antigens are not presented there. Complete deletion would prevent escape, which contradicts the theory."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "applied",
      q: "HLA-B27, associated with ankylosing spondylitis, belongs to which MHC class?",
      o: ["Class II", "Class III", "Class IV", "Class I"],
      a: 3,
      e: "HLA-B27 is a class I MHC antigen, whereas HLA-DR and DQ molecules are class II. Class III genes encode complement components, not HLA-B27."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "applied",
      q: "HLA-DR2 is most strongly associated with which autoimmune disease?",
      o: ["Multiple sclerosis", "Rheumatoid arthritis", "Ankylosing spondylitis", "Type 1 diabetes mellitus"],
      a: 0,
      e: "HLA-DR2 is associated with multiple sclerosis. HLA-B27 marks ankylosing spondylitis, HLA-DR4 rheumatoid arthritis and DR3/DR4 type 1 diabetes."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "core",
      q: "Immunologically privileged sites protect themselves partly by expressing:",
      o: ["IgE and histamine", "TGF-beta and Fas ligand", "C3 and C5", "Perforin and granzyme enzymes"],
      a: 1,
      e: "Privileged sites such as the eye, brain and testis express inhibitory cytokines including TGF-beta and Fas ligand. Complement and perforin would promote, not suppress, immune damage."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "applied",
      q: "Autoimmune thrombocytopenia is caused by autoantibodies directed against:",
      o: ["Red blood cells", "Acetylcholine receptors", "Platelets", "Thyroid follicular cells"],
      a: 2,
      e: "Autoantibodies against platelets cause autoimmune thrombocytopenia, a Type II cytotoxic mechanism. Red cell antibodies cause autoimmune haemolytic anaemia."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "applied",
      q: "In autoimmune thyroiditis, tissue damage is primarily produced by:",
      o: ["IgE antibodies", "Immune complexes", "Complement alone", "T cells"],
      a: 3,
      e: "Autoimmune thyroiditis is a T-cell-mediated (Type IV) autoimmune disease. IgE, immune complexes and complement are not its primary effectors."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "core",
      q: "A biopsy from a suspected autoimmune lesion shows a dense lymphocytic infiltrate. This is regarded as:",
      o: ["Laboratory evidence of autoimmunity", "Proof of a bacterial infection", "Evidence of immunodeficiency", "A sign of immediate hypersensitivity"],
      a: 0,
      e: "Lymphocytic infiltration of the lesion is laboratory evidence of autoimmune reactivity, along with serum autoantibodies. A bacterial cause would show organisms and neutrophils, not a lymphocytic infiltrate."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "calc",
      q: "In a population of 50,000, how many people would be expected to have an autoimmune disease?",
      o: ["100", "1,000", "10,000", "25,000"],
      a: 1,
      e: "Autoimmune diseases affect about 2% of the population, so 2% of 50,000 is 1,000. One hundred would be 0.2% and 10,000 would be 20%."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "calc",
      q: "SLE has a female-to-male ratio of about 13:1. In a cohort of 280 patients, the expected number of males is:",
      o: ["13", "26", "20", "40"],
      a: 2,
      e: "With 13 females to every male there are 14 parts; 280 ÷ 14 = 20 males. Using 13 as the number of males ignores that the ratio describes 13 females per male."
    },
    {
      t: "Autoimmunity", s: "Lecture 7", d: "core",
      q: "Which statement about mechanisms of tissue damage in autoimmune disease is correct?",
      o: ["Every disease uses only one mechanism", "IgE autoantibodies are the commonest mechanism", "All damage is caused by T cells alone", "A disease may use more than one mechanism"],
      a: 3,
      e: "More than one effector mechanism can operate in a single autoimmune disease. IgE autoantibodies are rare, and damage is not confined to T cells."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "core",
      q: "Unlike normal cells, cancer cells continuously induce:",
      o: ["Apoptosis", "Contact inhibition", "Angiogenesis", "Terminal differentiation"],
      a: 2,
      e: "Cancer cells induce angiogenesis continuously to supply nutrients and oxygen. Normal cells form new vessels only when needed for repair or growth."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "Normal cells stop dividing when they touch neighbouring cells, whereas cancer cells show:",
      o: ["Increased apoptosis", "Loss of contact inhibition", "Stable chromosome number", "Normal nuclear shape"],
      a: 1,
      e: "Normal cells exhibit contact inhibition, but cancer cells continue to divide after contact. They also tend to have unstable chromosomes and abnormal nuclei."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "Which nuclear feature is typical of cancer cells?",
      o: ["A small, regular nucleus with dense DNA", "Absent nucleoli and pyknotic chromatin", "Irregular chromatin and enlarged nucleoli", "Uniformly round nuclei in every cell"],
      a: 2,
      e: "Cancer nuclei are often misshapen with irregular chromatin and enlarged nucleoli. A small regular nucleus with dense chromatin is more typical of a normal resting cell."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "applied",
      q: "Alcohol consumption increases the risk of cancers of the mouth, throat, oesophagus, larynx and:",
      o: ["Kidney, bladder and prostate gland", "Bone, cartilage and muscle tissue", "Skin, eye and brain tissue", "Liver, breast, colon and rectum"],
      a: 3,
      e: "Alcohol raises the risk of cancers of the mouth, throat, oesophagus, larynx, liver, breast, colon and rectum. Kidney, bone and skin cancers are not in that list."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "core",
      q: "Cancer risk rises with age mainly because:",
      o: ["Mutations accumulate and repair fails", "Angiogenesis stops as people get older", "Cell division ceases in old age", "Immunity becomes more specific with age"],
      a: 0,
      e: "Longer exposure allows mutations to accumulate while DNA repair becomes less effective. Cell division does not cease with age, and immunity does not become more specific."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "core",
      q: "Compared with sarcomas, carcinomas are:",
      o: ["Rarer and grow only by local expansion", "More common and spread via lymph or blood", "Always benign and encapsulated", "Derived from muscle, fat and bone"],
      a: 1,
      e: "Carcinomas arise from epithelium, are more common than sarcomas and spread via lymph nodes or blood. Sarcomas arise from mesenchymal tissue and are rarer."
    },
    {
      t: "Neoplasia", s: "Lecture 8", d: "core",
      q: "Cancer cells escape immune destruction because they can:",
      o: ["Present more tumour antigens", "Activate more cytotoxic T cells", "Evade or trick the immune system", "Lose all ability to divide"],
      a: 2,
      e: "Cancer cells can evade or even trick the immune system into protecting them. Increased antigen presentation and T-cell activation would make destruction more likely, not less."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "core",
      q: "Tumour staging is performed mainly to:",
      o: ["Describe extent and guide treatment", "Identify the tissue of origin of the tumour", "Measure the degree of anaplasia", "Determine the growth fraction"],
      a: 0,
      e: "Staging describes the extent of cancer and helps determine treatment options and prognosis. The degree of anaplasia is assessed by grading, not staging."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "applied",
      q: "Cells that show moderate differences from normal and behave more aggressively than Grade 1 are termed:",
      o: ["Well differentiated tissue", "Moderately differentiated tissue", "Poorly differentiated tissue", "Undifferentiated tissue"],
      a: 1,
      e: "Grade 2 is intermediate grade, with tumour cells moderately different from normal and more aggressive than Grade 1. Well differentiated is Grade 1 and undifferentiated is Grade 4."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "applied",
      q: "A tumour is assigned Grade 3. Which description best matches this grade?",
      o: ["Well differentiated", "Moderately differentiated", "Poorly differentiated", "Undifferentiated"],
      a: 2,
      e: "Grade 3 tumours are poorly differentiated, more aggressive and more likely to spread. Grade 4 is undifferentiated, while Grade 1 is well differentiated."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "core",
      q: "A staging report states that more regional lymph nodes are affected. Which category does this describe?",
      o: ["N0", "M1", "T4", "N3"],
      a: 3,
      e: "N3 means more regional lymph nodes are involved, while N0 means none. M1 records distant metastasis and T4 a larger primary tumour."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "calc",
      q: "A tumour staged T2 N1 M0 has:",
      o: ["No distant metastasis", "Spread to distant organs", "No primary tumour", "No regional node involvement"],
      a: 0,
      e: "M0 means no distant metastasis, while N1 shows regional node involvement. M1, not M0, would indicate distant spread."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "calc",
      q: "In a biopsy, 30 of 80 counted tumour cells are anaplastic. This corresponds to:",
      o: ["Grade I", "Grade II", "Grade III", "Grade IV"],
      a: 1,
      e: "30 of 80 cells is 37.5% anaplastic, which falls in the 25–50% range for Grade II. Grade I has less than 25% and Grade III 50–75%."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "calc",
      q: "A tumour in which 60% of cells are anaplastic is classified as:",
      o: ["Grade I", "Grade II", "Grade III", "Grade IV"],
      a: 2,
      e: "Grade III covers 50–75% anaplastic cells. Grade II covers 25–50%, so 60% exceeds Grade II."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "core",
      q: "Compared with carcinomas, sarcomas often:",
      o: ["Infiltrate and spread early via lymph nodes", "Arise from epithelial lining cells", "Occur more frequently than carcinomas", "Form a lump and push nearby structures"],
      a: 3,
      e: "Sarcomas often form a lump, grow like a root system and push against surrounding structures. Carcinomas arise from epithelium and spread through lymph nodes or blood."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "core",
      q: "Carcinomas typically spread through:",
      o: ["Lymph nodes and blood vessels", "Direct air diffusion only", "Cerebrospinal fluid only", "Bile ducts only"],
      a: 0,
      e: "Carcinomas infiltrate adjacent tissue and spread through lymph nodes or blood vessels. Spread by air or bile alone is not the typical route."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "calc",
      q: "Colorectal cancer is about 90% preventable. In 200 cases, the number potentially preventable is:",
      o: ["20", "180", "90", "150"],
      a: 1,
      e: "Ninety per cent of 200 is 180 cases. Twenty would represent only 10%, and 90 would be 45%."
    },
    {
      t: "Tumour behaviour & staging", s: "Lecture 8", d: "core",
      q: "Which factor increases the risk of breast cancer?",
      o: ["Low body weight and high fibre intake", "Regular physical activity and lean body mass", "Obesity and hormone replacement therapy", "Early first pregnancy"],
      a: 2,
      e: "Obesity, alcohol, hormone replacement therapy and ionising radiation increase breast cancer risk. Physical activity and low body weight are not risk factors."
    }
  );
})();
