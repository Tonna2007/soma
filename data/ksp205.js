/* KSP 205 — Biochemistry III (Mr. Otabil)
   Grounded in the nucleic acid structure, nucleotide metabolism, DNA
   replication, genetic code, transcription, translation and
   post-translational modification lectures, plus the RNA splicing
   segment of the transcription lecture. */
window.SUBJECTS = window.SUBJECTS || [];
window.SUBJECTS.push({
  id: "ksp205",
  code: "KSP 205",
  title: "Biochemistry III",
  lecturer: "Mr. Otabil",
  blurb: "Nucleic acid structure, nucleotide metabolism, replication, the genetic code, transcription, translation, post-translational control and RNA splicing.",
  accent: "#0f766e",
  accentSoft: "#e6f4f1",
  topics: [
    "Nucleic acid structure",
    "Nucleotide metabolism",
    "DNA replication",
    "The genetic code",
    "Transcription",
    "Translation",
    "Post-translational modification",
    "RNA splicing"
  ],
  questions: [
    /* ---------- NUCLEIC ACID STRUCTURE ---------- */
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "The genome of an organism includes all of the following EXCEPT:",
      o: ["Chromosomal DNA", "Plasmid DNA in prokaryotes and yeast", "Organellar DNA in mitochondria and chloroplasts", "The polysaccharide component of the cell wall"],
      a: 3,
      e: "The genome includes chromosomal DNA, plasmid DNA and organellar DNA. The hereditary basis of every organism is its genome, a long sequence of DNA (or RNA) providing the complete set of hereditary information."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "Approximately how many protein-coding genes does the human genome contain?",
      o: ["About 500", "About 5,000", "25,000 to 30,000", "50,000 to 60,000"],
      a: 2,
      e: "Humans have roughly 25,000–30,000 protein-coding genes. Mycoplasma has about 500, while rice has 50,000–60,000."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "Alternative forms of the same gene are called:",
      o: ["Alleles", "Codons", "Genomes", "Plasmids"],
      a: 0,
      e: "Alleles are alternative forms of a gene. A gene is the functional unit of heredity, a DNA sequence that encodes a single type of RNA and often a polypeptide."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "Which purine bases are found in DNA?",
      o: ["Cytosine and thymine", "Adenine and guanine", "Adenine and thymine", "Guanine and cytosine"],
      a: 1,
      e: "Purines are adenine (A) and guanine (G); they have a double-ring structure. Pyrimidines are cytosine (C) and thymine (T) in DNA, with uracil (U) replacing thymine in RNA."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "A nucleotide consists of:",
      o: ["A nitrogenous base and a pentose sugar only", "A base, a sugar and a single phosphate group", "Two bases joined to each other by hydrogen bonds", "A sugar and two phosphate groups only"],
      a: 1,
      e: "A nucleotide = base + sugar + phosphate. A nucleoside = base + sugar (no phosphate). The sugar–phosphate backbone is linked by phosphodiester bonds."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "The phosphodiester bond in DNA connects:",
      o: ["The 5′ carbon of one sugar to the 3′ carbon of the next", "The 1′ carbon of one sugar to its attached base", "Two bases on opposite strands of the helix", "The 2′ carbon of one sugar to the 4′ carbon of the next"],
      a: 0,
      e: "A phosphodiester linkage joins the 5′ carbon of one deoxyribose to the 3′ carbon of the adjacent deoxyribose. Bases attach to the 1′ carbon."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "applied",
      q: "Which chemical difference distinguishes RNA from DNA?",
      o: ["RNA contains deoxyribose; DNA contains ribose", "RNA has a hydroxyl group at its 2′ carbon", "RNA contains thymine instead of uracil", "RNA lacks a sugar–phosphate backbone"],
      a: 1,
      e: "Ribose in RNA has an OH group at the 2′ carbon, whereas deoxyribose in DNA has only a hydrogen there. RNA uses uracil in place of thymine."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "Chargaff's rule states that in double-stranded DNA:",
      o: ["A + T always equals G + C", "The amount of T equals A, and C equals G", "The amount of purines equals twice the pyrimidines", "All four bases are present in equal amounts"],
      a: 1,
      e: "Chargaff's rule: T = A and C = G, so total pyrimidines (T + C) equal total purines (A + G). However, A + T is not necessarily equal to G + C; the ratio varies between organisms."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "calc",
      q: "Thymine makes up 13% of the bases in a double-stranded DNA molecule. What percentage is cytosine?",
      o: ["13%", "26%", "37%", "74%"],
      a: 2,
      e: "If T = 13%, then A = 13% (Chargaff), leaving 74% for G + C. Since G = C, each is 74/2 = 37%."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "applied",
      q: "The DNA of coliphage φX174 contains 25% A, 33% T, 24% G and 18% C. Which conclusion is correct?",
      o: ["The DNA is double-stranded because A + T = 58%", "The DNA is single-stranded because A ≠ T and G ≠ C", "The ratios show that the DNA obeys Chargaff's rule exactly", "The genetic material must therefore be RNA"],
      a: 1,
      e: "Chargaff's rule is not obeyed (A ≠ T and G ≠ C), which is characteristic of single-stranded DNA. The lecture uses φX174 to show that not all DNA is double-stranded."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "Watson and Crick proposed the double-helix structure of DNA in:",
      o: ["1944", "1953", "1961", "1977"],
      a: 1,
      e: "Watson and Crick published the double-helix structure in Nature in 1953 and shared the Nobel Prize with Maurice Wilkins in 1962."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "A hereditary molecule must be able to do all of the following EXCEPT:",
      o: ["Store hereditary information", "Be replicated before cell division", "Mutate at a low frequency", "Synthesise its own glucose"],
      a: 3,
      e: "The three requirements for a hereditary molecule are the ability to store information, the ability to be replicated and the ability to mutate."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "In the DNA double helix, the two strands are described as antiparallel. This means:",
      o: ["The bases face outward into the surrounding solvent", "The two backbones run in opposite directions", "The strands are identical in sequence", "One strand is RNA and the other is DNA"],
      a: 1,
      e: "The two sugar–phosphate backbones are oriented in opposite directions (one 5′→3′, the other 3′→5′), which is why the strands are antiparallel."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "Most DNA–protein associations occur in the:",
      o: ["Major groove", "Minor groove", "Phosphate backbone", "Hydrogen bonds between base pairs"],
      a: 0,
      e: "The double helix has major and minor grooves; most DNA–protein associations occur in the major groove because its base edges are more accessible."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "Which statement about the dimensions of B-DNA is correct?",
      o: ["Bases are 0.34 nm apart, 10 bp per turn, 2 nm diameter", "Bases are 3.4 nm apart, with 20 bp per turn", "The helix makes a complete turn every 0.34 nm", "The diameter is 18 Å, and the helix has 12 bp per turn"],
      a: 0,
      e: "In B-DNA, stacked bases are 0.34 nm apart, a complete turn occurs every 3.4 nm with 10 bp per turn, and the helix diameter is 2 nm (20 Å)."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "applied",
      q: "DNA containing many G–C pairs is more stable than DNA containing many A–T pairs because:",
      o: ["G–C pairs have three hydrogen bonds, not two", "G–C pairs are less hydrophobic than A–T pairs", "G–C pairs have no hydrogen bonds at all", "G–C pairs are smaller and more compact"],
      a: 0,
      e: "G–C base pairs are held by three hydrogen bonds while A–T pairs have two, so GC-rich DNA requires a higher temperature to melt and is more stable."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "DNA melting (denaturation) refers to:",
      o: ["Breakdown of the sugar–phosphate backbone", "Separation of the two strands by heat", "Loss of phosphate groups from the 5′ end", "Conversion of B-DNA into Z-DNA"],
      a: 1,
      e: "Heat causes the hydrogen bonds between base pairs to break, separating the two strands. DNAs with higher G + C content require higher temperatures to melt."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "applied",
      q: "Which form of DNA is left-handed and is associated with high salt concentration, methylation of cytosine and torsional stress?",
      o: ["A-DNA", "B-DNA", "Z-DNA", "H-DNA"],
      a: 2,
      e: "Z-DNA is left-handed, has 12 bp per turn and a pitch of 44 Å, and is seen with high salt, C methylation or torsional stress. It may act as a switch regulating gene expression."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "applied",
      q: "A-DNA is observed in which of the following contexts?",
      o: ["At the active site of DNA polymerase", "Only in the DNA of viruses", "In mitochondria during active replication", "In single-stranded DNA and RNA"],
      a: 0,
      e: "A-DNA is a right-handed helix that is wider and flatter than B-DNA (11 bp per turn, 23 Å diameter). It is observed at the active site of DNA polymerase and in Gram-positive bacteria undergoing sporulation."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "Polynucleotides absorb maximally at which wavelength?",
      o: ["260 nm in the ultraviolet region", "589 nm in the visible region", "340 nm in the ultraviolet region", "700 nm in the infrared region"],
      a: 0,
      e: "Nucleic acids absorb maximally at 260 nm due to the purine and pyrimidine bases. Heat or alkaline denaturation produces a hyperchromic shift at 260 nm."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "applied",
      q: "Which dye is used to make nucleic acids visible under UV light?",
      o: ["Crystal violet stain", "Propidium iodide", "Safranin", "Iodine"],
      a: 1,
      e: "DAPI, ethidium bromide and propidium iodide are nucleic acid stains used for fluorescence microscopy. Crystal violet and safranin are bacterial stains; iodine is used in Gram staining."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "Transfer RNA (tRNA) and ribosomal RNA (rRNA) together account for approximately what proportion of total RNA in a dividing eukaryotic cell?",
      o: ["About 5%", "About 25%", "About 50%", "About 95%"],
      a: 3,
      e: "rRNA and tRNA make up about 95% of total RNA, while mRNA is only about 5%. The two reasons are that rRNA/tRNA are more stable and their genes are transcribed far more heavily."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "applied",
      q: "In RNA, uracil pairs with adenine using two hydrogen bonds. Uracil is also capable of pairing with:",
      o: ["Guanine during RNA folding", "Cytosine during transcription", "Thymine during translation", "Phosphate groups"],
      a: 0,
      e: "U can pair with G during RNA folding (not during transcription); the U–G pair has two weaker hydrogen bonds. This ability helps RNA form complex structures."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "An RNA molecule that can catalyse biological reactions is called a:",
      o: ["Ribozyme", "Ribosome", "Primosome", "Spliceosome"],
      a: 0,
      e: "RNA can catalyse biological reactions; such catalytic RNAs are called ribozymes. Ribosomes, primosomes and spliceosomes are larger complexes."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "applied",
      q: "RNA is less stable than DNA mainly because:",
      o: ["It is usually single-stranded inside the cell", "Its 2′-OH can cleave phosphodiester bonds", "It contains uracil instead of thymine", "It is much shorter than DNA in the cell"],
      a: 1,
      e: "The 2′-OH of ribose can facilitate a reaction that cleaves phosphodiester bonds, making RNA labile. The same 2′-OH also contributes to RNA's three-dimensional structure."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "Double-stranded RNA adopts which type of helix?",
      o: ["B-type", "A-type", "Z-type", "No helix"],
      a: 1,
      e: "The 2′-OH of ribose causes dsRNA to adopt an A-type helix. A B-type helix would create a clash between the 2′-OH and the sugar–phosphate backbone."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "applied",
      q: "In RNA, the sugar ring adopts a C3′-endo conformation. This is associated with incorporation by:",
      o: ["RNA polymerase", "DNA polymerase", "Telomerase", "DNA ligase"],
      a: 0,
      e: "Sugar puckering influences incorporation: the 3′-endo conformation is incorporated by RNA polymerase, while the 2′-endo conformation is typical of B-DNA and is incorporated by DNA polymerase."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "A hairpin in RNA is formed when:",
      o: ["Complementary sequences close together base-pair", "Two separate RNA molecules pair with each other", "A protein binds the major groove of the double helix", "The RNA is chemically methylated at certain bases"],
      a: 0,
      e: "When complementary sequences are close together in the linear sequence, the RNA folds back to form a hairpin: the double-stranded portion is the stem and the unpaired bases form the loop."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "A G–U base pair in RNA is described as a wobble pair and is stabilised by:",
      o: ["One hydrogen bond", "Two hydrogen bonds", "Three hydrogen bonds", "A covalent bond"],
      a: 1,
      e: "The G–U wobble pair is a common non-canonical base pair stabilised by two hydrogen bonds. Non-canonical pairs may cause distortions that are important for RNA function."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "applied",
      q: "The A-minor motif in RNA tertiary structure involves:",
      o: ["An adenosine inserted into the minor groove of a helix", "A magnesium ion binding in the major groove of a helix", "Two helices stacking end to end in the same axis", "An mRNA codon pairing with the tRNA anticodon"],
      a: 0,
      e: "In the A-minor motif, an unpaired adenosine from one part of the RNA inserts into the minor groove of a helix elsewhere and hydrogen bonds with 2′-OH groups flanking the groove."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "application",
      q: "RNA folding requires magnesium ions mainly because they:",
      o: ["Hydrolyse the RNA backbone at random positions", "Neutralise the negative charge of the backbone", "Add methyl groups to the bases", "Provide energy by hydrolysing ATP"],
      a: 1,
      e: "The dense negative charge of the phosphodiester backbone causes electrostatic repulsion. RNA binds cations, most often Mg²⁺, to neutralise these charges and allow compaction."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "Which class of RNA is the intermediary that carries the information for protein synthesis?",
      o: ["mRNA", "tRNA", "rRNA", "snRNA"],
      a: 0,
      e: "Messenger RNA (mRNA) is the intermediary RNA transcript necessary for protein synthesis. tRNA delivers amino acids and rRNA forms the ribosome."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "core",
      q: "Small nuclear RNAs (snRNAs) are components of which structure?",
      o: ["Ribosome", "Spliceosome", "Proteasome", "Nucleosome core particle"],
      a: 1,
      e: "snRNAs unite with protein subunits to form the spliceosome, which removes introns from eukaryotic mRNAs. snoRNAs instead guide chemical modification of rRNA and tRNA."
    },
    {
      t: "Nucleic acid structure", s: "Topic 1", d: "applied",
      q: "Which RNAs help protect genome integrity by preventing transposable elements from spreading?",
      o: ["mRNA and tRNA", "siRNAs and piRNAs", "snRNAs and snoRNAs", "Ribozymes"],
      a: 1,
      e: "siRNAs and piRNAs help protect plant and animal genomes. siRNAs inhibit virus production and restrain transposable elements in plants; piRNAs perform the same function in animals."
    },

    /* ---------- NUCLEOTIDE METABOLISM ---------- */
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "Which nucleotide is used as the energy source for protein synthesis?",
      o: ["ATP", "GTP", "UTP", "CTP"],
      a: 1,
      e: "ATP is the most commonly used energy source, but GTP is used in protein synthesis. UTP activates glucose for glycogen synthesis and CTP is used in glycerolipid synthesis."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "CTP is an energy source in which metabolic process?",
      o: ["Glycogen synthesis from glucose", "Protein synthesis on the cytosolic ribosome", "Lipid metabolism (glycerolipid synthesis)", "DNA replication at the fork"],
      a: 2,
      e: "CTP provides energy for lipid metabolism, specifically glycerolipid synthesis. UTP is used for glycogen synthesis, GTP for protein synthesis."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "applied",
      q: "AMP forms part of the structure of which coenzymes?",
      o: ["NAD and coenzyme A", "FAD and biotin", "Thiamine pyrophosphate and pyridoxal phosphate", "Tetrahydrofolate and cobalamin"],
      a: 0,
      e: "AMP is part of the structure of coenzymes such as NAD and coenzyme A. Nucleotides therefore serve as cofactor components as well as nucleic acid precursors."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "The sugar ribose used in nucleotide synthesis is a product of:",
      o: ["Glycolysis in the cytosol", "The pentose phosphate pathway", "The citric acid cycle in mitochondria", "β-Oxidation of fatty acids"],
      a: 1,
      e: "Ribose is a product of the pentose phosphate pathway. Deoxyribose is not synthesised as such; it is produced by ribonucleotide reductase acting on ribonucleotide diphosphates."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "Deoxyribose is produced by the action of which enzyme?",
      o: ["DNA polymerase", "Ribonucleotide reductase", "Nucleoside diphosphate kinase", "Phosphoribosyl transferase"],
      a: 1,
      e: "Ribonucleotide reductase reduces ribonucleotide diphosphates to deoxyribonucleotide diphosphates (dADP, dGDP, dCDP, dUDP). Nucleoside diphosphate kinase then phosphorylates them to dNTPs."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "A nucleoside consists of:",
      o: ["A base and a phosphate", "A base and a sugar", "A sugar and two phosphates", "Three phosphates and a base"],
      a: 1,
      e: "A nucleoside is a base plus a sugar. Adding one or more phosphate groups produces a nucleotide (NMP, NDP or NTP)."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "How many ring atoms does a purine ring contain?",
      o: ["Six", "Seven", "Nine", "Ten"],
      a: 2,
      e: "Purines are two fused nitrogen-containing rings with a total of nine ring atoms. Pyrimidines have only a six-membered nitrogen-containing ring."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "applied",
      q: "In the salvage pathway, bases are converted to nucleoside monophosphates by phosphoribosyl transferase in the presence of:",
      o: ["ATP, the universal energy currency of the cell", "PRPP (5-phospho-α-D-ribosyl-1-pyrophosphate)", "NADPH, the reducing coenzyme", "Pyrophosphate, released during the reaction"],
      a: 1,
      e: "Phosphoribosyl transferase attaches a base to PRPP to form a nucleoside monophosphate. This is the salvage route, recycling bases rather than making them de novo."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "applied",
      q: "Nucleotides with three phosphate groups are called:",
      o: ["Nucleoside monophosphates", "Nucleoside diphosphates", "Nucleoside triphosphates", "Nucleosidases"],
      a: 2,
      e: "NMP, NDP and NTP denote one, two and three phosphates respectively. ATP is a nucleoside triphosphate."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "In dietary nucleic acid digestion, nucleoside monophosphates are dephosphorylated by:",
      o: ["Nucleases", "5′-nucleotidase", "Nucleosidases", "Xanthine oxidase"],
      a: 1,
      e: "Nucleases and phosphodiesterases digest nucleic acids to nucleotides; 5′-nucleotidase removes the phosphate to give a nucleoside; nucleosidases then release the base and ribose."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "applied",
      q: "What happens to most of the purine and pyrimidine bases ingested in the diet?",
      o: ["They are incorporated directly into cellular DNA", "They are excreted", "They are stored in the liver as ferritin", "They are converted entirely to ATP"],
      a: 1,
      e: "Very little of the nucleic acid ingested becomes incorporated into cellular nucleic acids; most of the ingested bases are excreted. Salvage pathways mainly recycle cellular constituents."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "Which part of a nucleotide can be used as a source of metabolic energy after catabolism?",
      o: ["The nitrogenous base", "The phosphate group", "The ribose sugar", "The purine ring"],
      a: 2,
      e: "The ribose liberated during nucleoside catabolism can be catabolised for energy. It is the only portion of the nucleotide used as an energy source."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "applied",
      q: "In purine catabolism, guanine is converted to xanthine by:",
      o: ["Guanine deaminase", "Xanthine oxidase", "AMP deaminase", "Purine nucleoside phosphorylase"],
      a: 0,
      e: "GMP → guanosine (5′-nucleotidase) → guanine + ribose-1-phosphate (purine nucleoside phosphorylase) → xanthine (guanine deaminase) → uric acid (xanthine oxidase)."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "applied",
      q: "The final product of purine catabolism in humans, which is excreted, is:",
      o: ["Urea", "Uric acid", "Allantoin", "β-Alanine"],
      a: 1,
      e: "Xanthine oxidase oxidises xanthine to uric acid, and animals excrete uric acid. Its accumulation causes hyperuricaemia and gout."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "applied",
      q: "Which enzyme converts hypoxanthine to xanthine?",
      o: ["Xanthine oxidase", "Adenosine deaminase", "IMP dehydrogenase", "HGPRT"],
      a: 0,
      e: "Xanthine oxidase converts hypoxanthine to xanthine and then xanthine to uric acid. Both steps require this enzyme."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "applied",
      q: "A genetic deficiency of adenosine deaminase causes:",
      o: ["Lesch–Nyhan syndrome, with self-mutilation and gout", "Severe combined immunodeficiency syndrome (SCID)", "Orotic aciduria with cloudy urine", "Gout from uric acid accumulation"],
      a: 1,
      e: "Adenosine deaminase deficiency causes SCID because B and T lymphocytes cannot proliferate and produce antibodies. Accumulated dATP inhibits ribonucleotide reductase. ADA deficiency is a target for gene therapy."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "applied",
      q: "In ADA deficiency, the accumulation of which metabolite inhibits ribonucleotide reductase?",
      o: ["dATP", "dGTP", "Uric acid", "PRPP"],
      a: 0,
      e: "Deoxyadenosine is converted to dAMP and then dATP. High dATP binds the activity site of ribonucleotide reductase and turns the enzyme off, blocking deoxynucleotide biosynthesis."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "Catabolism of cytosine and uracil produces β-alanine, which is converted to:",
      o: ["Malonyl-CoA, a fatty acid precursor", "Succinyl-CoA, from thymine catabolism", "Uric acid, from purine catabolism", "Methylmalonyl-CoA, from propionate"],
      a: 0,
      e: "Cytosine and uracil → β-alanine → malonic semialdehyde → malonyl-CoA, a precursor for fatty acid biosynthesis. Thymine instead yields β-aminoisobutyrate and eventually succinyl-CoA."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "applied",
      q: "Hyperuricaemia leading to gout may be caused by all of the following EXCEPT:",
      o: ["Overactive PRPP synthetase insensitive to feedback inhibition", "A PRPP amidotransferase resistant to feedback inhibition", "Deficiency of HGPRT", "Overactivity of xanthine oxidase deficiency"],
      a: 3,
      e: "Gout results from increased de novo purine biosynthesis or reduced salvage: elevated PRPP synthetase, feedback-resistant PRPP amidotransferase, or HGPRT deficiency. Xanthine oxidase deficiency would reduce uric acid formation, not increase it."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "applied",
      q: "Lesch–Nyhan syndrome is caused by:",
      o: ["Complete deficiency of HGPRT", "Partial deficiency of HGPRT", "Deficiency of adenosine deaminase", "Deficiency of orotate phosphoribosyl transferase"],
      a: 0,
      e: "Lesch–Nyhan syndrome results from severe (complete) HGPRT deficiency. It causes excessive uric acid production, gouty arthritis, mental retardation and aggressive, self-directed behaviour such as biting the fingertips or lips."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "applied",
      q: "Orotic aciduria is caused by deficiency of which enzymes?",
      o: ["Orotate phosphoribosyl transferase and OMP decarboxylase", "HGPRT and PRPP synthetase, in purine salvage", "Adenosine deaminase and purine nucleoside phosphorylase", "Xanthine oxidase and guanine deaminase, in purine catabolism"],
      a: 0,
      e: "Orotic aciduria is a rare pyrimidine biosynthesis disorder caused by deficiency of orotate phosphoribosyl transferase and OMP decarboxylase. It presents with megaloblastic anaemia resistant to usual treatment and cloudy urine that deposits needle-shaped crystals."
    },
    {
      t: "Nucleotide metabolism", s: "Topic 2", d: "core",
      q: "Gene therapy is best defined as:",
      o: ["Treating a bacterial infection with antibiotics", "Repairing a genetic defect with a functioning gene", "Removing a diseased organ by surgery", "Using radiation to kill mutant cells in a solid tumour"],
      a: 1,
      e: "Gene therapy attempts to repair a genetic deficiency by introducing a functioning gene. ADA deficiency is the classic example discussed in the lecture."
    },

    /* ---------- DNA REPLICATION ---------- */
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "Which scientist first isolated DNA polymerase from E. coli in 1959?",
      o: ["Arthur Kornberg", "John Cairns", "Meselson and Stahl", "Watson and Crick"],
      a: 0,
      e: "Arthur Kornberg isolated DNA polymerase I from E. coli in 1959. It was the first DNA-synthesising enzyme isolated."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "DNA polymerase adds dNTPs to which end of the growing nucleotide chain?",
      o: ["The 3′ end, using single-stranded DNA as a template", "The 5′ end, using double-stranded DNA as a template", "Either end, without a template", "The 1′ carbon of the sugar"],
      a: 0,
      e: "DNA polymerase adds dNTPs to the 3′ end of a growing chain, using single-stranded DNA as the template. The free 3′-OH is the site of elongation."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "During addition of each nucleotide to a growing DNA chain, the energy comes from cleavage of the triphosphate bond and:",
      o: ["Hydrolysis of pyrophosphate to two phosphates", "Oxidation of NADH at the membrane", "Phosphorylation of ADP to ATP", "Hydrolysis of ATP to AMP and inorganic phosphate"],
      a: 0,
      e: "Each addition releases pyrophosphate (PPi); hydrolysis of PPi to two Pi makes the polymerisation favourable. DNA synthesis is therefore driven by high-energy triphosphate bonds plus PPi hydrolysis."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "Which enzyme activity of DNA polymerase I removes mismatched bases?",
      o: ["5′→3′ polymerase activity", "3′→5′ exonuclease activity", "5′→3′ exonuclease activity", "Ligase activity"],
      a: 1,
      e: "The 3′→5′ exonuclease activity is the proofreading function that excises erroneously inserted mismatched bases. The 5′→3′ exonuclease removes RNA primers or damaged DNA; the polymerase activity extends the chain."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "The Klenow fragment of DNA polymerase I is the:",
      o: ["68 kD fragment with polymerase and 3′→5′ exonuclease", "35 kD fragment with only 5′→3′ exonuclease activity in vitro", "130 kD subunit encoded by the dnaE gene", "The β clamp protein of pol III"],
      a: 0,
      e: "Proteolytic cleavage yields a large 68 kD Klenow fragment (polymerase plus proofreading 3′→5′ exonuclease, used in vitro) and a small 35 kD fragment carrying 5′→3′ exonuclease activity."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "Which unique ability is provided by the small fragment of DNA polymerase I?",
      o: ["Starting replication at a nick in DNA", "Synthesising short RNA primers", "Joining Okazaki fragments together", "Unwinding the double helix at the fork"],
      a: 0,
      e: "The 35 kD small fragment has 5′→3′ exonuclease activity, giving DNA pol I the unique ability to begin replication in vitro at a nick (a broken phosphodiester bond). No other DNA polymerase has this ability."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "Why is DNA polymerase I NOT the enzyme responsible for the majority of DNA synthesis?",
      o: ["It is too fast, too rare and too processive", "It is slow, abundant and falls off after 20–50 bases", "It cannot use dNTPs as substrates", "It has no exonuclease activity, so it cannot proofread"],
      a: 1,
      e: "DNA pol I synthesises only about 20 nucleotides per second, is very abundant (~400 molecules/cell) and falls off after incorporating 20–50 nucleotides. DNA pol III is the replicase at the fork."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "The replicase activity of DNA polymerase III resides in a subunit encoded by which gene?",
      o: ["dnaQ", "dnaE", "dnaA", "dnaB"],
      a: 1,
      e: "The 130 kD synthetic subunit of DNA pol III is encoded by dnaE. The ε subunit, which provides 3′→5′ proofreading, is encoded by dnaQ."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "The ε subunit of DNA polymerase III is responsible for:",
      o: ["5′→3′ exonuclease activity that removes primers", "3′→5′ exonuclease proofreading of new DNA", "Primer synthesis by primase", "Clamp loading onto DNA"],
      a: 1,
      e: "The ε subunit (dnaQ) provides 3′→5′ exonuclease proofreading and controls replication fidelity in vivo. Mutants lacking it have higher mutation rates."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "The leading strand is synthesised:",
      o: ["Continuously toward the replication fork", "Discontinuously away from the replication fork", "Only after the lagging strand is complete", "In the 3′→5′ direction of the helix"],
      a: 0,
      e: "The leading strand uses the template oriented so synthesis can proceed continuously toward the fork. The lagging strand is made in short Okazaki fragments in the opposite direction."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "Okazaki fragments in bacteria are typically:",
      o: ["8–12 nucleotides long", "100–200 nucleotides long", "1,000–2,000 nucleotides long", "10,000–20,000 nucleotides long"],
      a: 2,
      e: "Okazaki fragments are 1,000–2,000 nucleotides long in bacteria and 100–200 nucleotides long in eukaryotes. Primer length is 8–12 nucleotides."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "Which enzyme synthesises the RNA primer needed to start DNA synthesis?",
      o: ["Primase, a type of RNA polymerase", "DNA polymerase I, which fills gaps", "DNA ligase, which seals nicks", "Helicase, which unwinds the duplex"],
      a: 0,
      e: "Primase is a type of RNA polymerase that synthesises a short (~8–12 nucleotide) RNA primer complementary to the template. DNA polymerase III can extend a chain but cannot start one."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "How many primers are required on the leading strand compared with the lagging strand?",
      o: ["One on the leading strand; one per Okazaki fragment on the lagging strand", "One primer per Okazaki fragment on both the leading and lagging strands", "No primer is needed on the leading strand, only on the lagging strand", "Two primers are needed for each Okazaki fragment on both strands of the fork"],
      a: 0,
      e: "Only one initial primer is needed for the continuous leading strand, whereas every Okazaki fragment on the lagging strand requires its own primer."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "DNA polymerase I removes RNA primers using its:",
      o: ["5′→3′ exonuclease, then polymerase to fill the gap", "3′→5′ exonuclease activity only, which proofreads errors", "Ligase activity that seals the nick", "Helicase activity that unwinds the duplex"],
      a: 0,
      e: "DNA pol I removes RNA primers with its 5′→3′ exonuclease activity and fills the gaps with its 5′→3′ polymerase activity. DNA ligase then seals the remaining nick."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "DNA ligase joins DNA fragments by catalysing:",
      o: ["Hydrogen bonds between complementary base pairs in DNA", "A phosphodiester bond between 5′-phosphate and 3′-OH", "A peptide bond between two amino acids", "A glycosidic bond between sugar and base"],
      a: 1,
      e: "DNA ligase forms a phosphodiester bond between the 5′-phosphate end of one fragment and the adjacent 3′-OH of another, sealing the nick between Okazaki fragments."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "The overall error rate of DNA replication is less than one error per:",
      o: ["10³ nucleotides", "10⁵ nucleotides", "10⁸ nucleotides", "10¹⁰ nucleotides"],
      a: 3,
      e: "Overall there is less than one error per 10¹⁰ nucleotides inserted; the actual bacterial rate is about 10⁻⁸ to 10⁻¹⁰, roughly one error per genome per 1,000 replication cycles."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "A mismatched base pair is most commonly caused by:",
      o: ["Tautomerisation of a base to a rare imino form", "A deficiency of DNA ligase during DNA replication", "Loss of the β clamp from pol III", "Excess magnesium in the buffer"],
      a: 0,
      e: "Each base can exist as tautomers. The keto form is normal, but rare imino or enol forms pair with the wrong base—e.g. imino C pairs with A instead of G. Proofreading usually removes the mismatch."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "Why must RNA primers be removed and replaced with DNA?",
      o: ["Primase lacks proofreading, so primers are error-prone", "RNA primers cannot bind to the template", "RNA is too long to fit in Okazaki fragments", "RNA primers block DNA ligase at every nick permanently"],
      a: 0,
      e: "Primase lacks a proofreading function, so RNA primers are more likely to contain errors than DNA. Maintaining high fidelity requires their removal and replacement by DNA polymerase I."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "A frameshift mutation occurs when:",
      o: ["An extra nucleotide is inserted or omitted", "A purine replaces another purine", "Two bases are swapped", "A codon is duplicated exactly three times in a row"],
      a: 0,
      e: "Frameshifts result from insertion or omission of a nucleotide, shifting the reading frame. Substitutions occur when the wrong nucleotide is incorporated without changing the number of bases."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "The β clamp of DNA polymerase III:",
      o: ["Encircles DNA and keeps pol III attached", "Synthesises the RNA primer at the origin", "Removes RNA primers after synthesis", "Relaxes supercoiled DNA ahead of the fork"],
      a: 0,
      e: "The β clamp encircles DNA and tethers pol III, converting it from a distributive enzyme (adds ~10 nucleotides before falling off) to a processive enzyme that adds tens of thousands."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "Approximately how long does E. coli take to replicate its 5-million-bp chromosome?",
      o: ["About 4 minutes", "About 40 minutes", "About 4 hours", "About 40 seconds"],
      a: 1,
      e: "E. coli needs about 40 minutes and replicates at about 2,000 nucleotides per second overall. With two forks, each fork moves at about 1,000 bp per second."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "In E. coli, replication begins at a fixed origin called:",
      o: ["oriC", "ter", "ARS", "DnaA box"],
      a: 0,
      e: "E. coli replication begins at the fixed origin oriC and proceeds bidirectionally until the forks meet. DnaA binds the DnaA box within oriC to initiate assembly."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "During replisome assembly in E. coli, which protein binds first to the 13-bp DnaA box repeated five times in oriC?",
      o: ["DnaA", "DnaB helicase", "Primase", "DNA pol III"],
      a: 0,
      e: "DnaA binds first, unwinding the AT-rich region; more DnaA coats the single-stranded region, then DnaB helicase binds and begins unzipping. DnaA is required for assembly but is not part of the replication machinery."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "Which enzyme relieves supercoiling generated ahead of the replication fork?",
      o: ["Topoisomerase, such as DNA gyrase", "Helicase, which separates the strands", "Ligase, which seals the nicks", "Primase, which makes RNA primers"],
      a: 0,
      e: "Topoisomerases create or relax supercoiling. DNA gyrase is a topoisomerase that breaks one or both DNA strands, allowing rotation to a relaxed state, then rejoins them. Helicases separate the strands."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "Single-strand-binding (SSB) proteins function to:",
      o: ["Prevent single-stranded DNA from re-annealing", "Synthesise RNA primers at the fork", "Join the Okazaki fragments into one continuous strand", "Proofread the newly synthesised DNA"],
      a: 0,
      e: "SSB proteins bind single-stranded DNA and prevent the two strands from re-annealing while the helicase unwinds the helix."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "Termination of bacterial replication involves ter sites of about 23 bp that are recognised by:",
      o: ["A unidirectional contrahelicase such as Tus", "DNA ligase, which seals the nick", "Primase, which makes the primer", "The β clamp of DNA polymerase III holoenzyme"],
      a: 0,
      e: "Ter sites are recognised by unidirectional contrahelicases—Tus in E. coli, RTP in B. subtilis—which prevent the replication fork from proceeding by antagonising DnaB helicase."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "In eukaryotic replication, which polymerase elongates the leading strand?",
      o: ["DNA polymerase ε", "DNA polymerase δ", "DNA polymerase α", "DNA polymerase β"],
      a: 0,
      e: "DNA pol α/primase initiates both strands; DNA pol ε elongates the leading strand and DNA pol δ elongates the lagging strand. The switch from α to ε or δ is the polymerase switch."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "The initiator DNA (iDNA) synthesised by pol α/primase consists of:",
      o: ["10 RNA bases followed by 20–30 DNA bases", "Only DNA, with no RNA at all", "About 1,000 bases of RNA before the switch", "A protein primer instead of RNA"],
      a: 0,
      e: "Pol α/primase synthesises iDNA—a short strand of about 10 RNA bases followed by 20–30 DNA bases—before the polymerase switch to pol ε or δ."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "Telomerase is a ribonucleoprotein containing:",
      o: ["An RNA template plus a reverse transcriptase", "Two DNA strands plus a helicase", "Only protein subunits, without any RNA component", "Primase and DNA ligase enzymes"],
      a: 0,
      e: "Telomerase has TERC (telomerase RNA component), which serves as the template for telomeric repeats, and TERT (telomerase reverse transcriptase), which provides polymerase function."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "Human chromosomes end in about 10–15 kb of tandem repeats of which sequence?",
      o: ["TTAGGG", "TTGGGG", "AAUCCC", "CAGCTG"],
      a: 0,
      e: "Human telomeres consist of about 10–15 kb of TTAGGG repeats. Tetrahymena has TTGGGG repeats. TERC's 3′-AAUCCC-5′ RNA acts as the template for the human repeat."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "The end replication problem arises because:",
      o: ["The lagging strand needs a primer at its end, so removal leaves a gap", "DNA polymerase cannot add nucleotides to a free 3′ end at all", "Telomerase removes the chromosome ends during each cycle", "Leading-strand synthesis halts as soon as it reaches the centromere of the chromosome"],
      a: 0,
      e: "The lagging strand needs primers; after the final primer is removed, the end cannot be replaced, leaving a single-stranded tip. Without telomerase, chromosomes would shorten each cycle."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "Which complex protects telomeres from being mistaken for double-strand breaks?",
      o: ["Shelterin", "Spliceosome", "Replisome", "Proteasome"],
      a: 0,
      e: "Shelterin—TRF1, TRF2, Rap1, TIN2, TPP1 and POT1—forms a protective cap that sequesters the 3′ overhang and regulates telomere length. Without it, chromosome ends would be treated as double-strand breaks."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "Werner syndrome is caused by a mutation in:",
      o: ["WRN, a helicase gene linked to the telomere cap", "TERC, the telomerase RNA component gene", "DKC1, the dyskerin pseudouridine synthase gene in humans", "TINF2, a gene for a shelterin subunit"],
      a: 0,
      e: "Werner syndrome results from a mutation in WRN, which encodes a helicase associated with telomere-cap proteins such as TRF2. It causes premature ageing, cataracts, osteoporosis and cardiovascular disease."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "Most cancer cells differ from normal somatic cells in that they:",
      o: ["Have telomerase activity", "Have no telomeres", "Cannot divide in culture", "Have longer Okazaki fragments"],
      a: 0,
      e: "Most cancerous cells have telomerase activity, which may explain their ability to grow indefinitely in culture. Telomerase inhibition is therefore an anticancer drug strategy."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "core",
      q: "The Meselson–Stahl experiment demonstrated that DNA replication is:",
      o: ["Conservative", "Semiconservative", "Dispersive", "Bidirectional only"],
      a: 1,
      e: "After transferring 15N-labelled E. coli to 14N medium, the first generation gave one intermediate band and the second gave intermediate plus light bands—exactly as predicted by semiconservative replication."
    },
    {
      t: "DNA replication", s: "Topic 3", d: "applied",
      q: "In conservative replication, the daughter DNA molecules would consist of:",
      o: ["One parental strand and one new strand in each molecule", "One intact parental helix and one wholly new helix", "Segments of parental and new DNA mixed on each strand", "Only RNA, with no DNA at all"],
      a: 1,
      e: "Conservative replication conserves the parent double helix intact and produces a second, entirely newly synthesised double helix. Semiconservative gives each daughter one old and one new strand; dispersive mixes segments on each strand."
    },

    /* ---------- GENETIC CODE ---------- */
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "The nucleotide sequence of mRNA (5′→3′) corresponds to the amino acid sequence of a protein:",
      o: ["From C-terminus to N-terminus", "From N-terminus to C-terminus", "In reverse alphabetical order", "Only for the first amino acid"],
      a: 1,
      e: "There is a linear correspondence between the nucleotide sequence and the amino acid sequence: mRNA 5′→3′ corresponds to protein N-terminus→C-terminus."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "Why must a codon be at least three nucleotides long?",
      o: ["Two bases give only 16 combinations, far too few", "One base gives 64 combinations, far more than the 20 needed", "Three bases give exactly 20 combinations", "Because there are three types of RNA in cells"],
      a: 0,
      e: "One-base codons give 4 combinations and two-base codons give 16—both fewer than the 20 amino acids. Three-base codons give 4³ = 64, more than enough."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "How many codons exist in the genetic code?",
      o: ["20", "32", "61", "64"],
      a: 3,
      e: "There are 4³ = 64 codons. Three are stop codons (UAA, UAG, UGA) and 61 specify amino acids."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "The genetic code is described as degenerate. This means:",
      o: ["Some amino acids have more than one codon", "Some codons specify more than one amino acid", "The code is different in every organism", "Stop codons also specify amino acids"],
      a: 0,
      e: "Degeneracy means multiple codons can specify the same amino acid. Codons encoding the same amino acid are synonymous. Only methionine and tryptophan have a single codon."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "applied",
      q: "Which two amino acids are each specified by only one codon?",
      o: ["Methionine and tryptophan", "Leucine and serine only", "Arginine and leucine only", "Glycine and alanine only"],
      a: 0,
      e: "Almost all amino acids have more than one codon; the only exceptions are methionine (AUG) and tryptophan (UGG). Leucine, for example, has six codons."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "A non-overlapping genetic code means that:",
      o: ["Consecutive amino acids come from consecutive codons", "Codons share bases with their adjacent codons", "Codons are separated by spacer nucleotides in the mRNA", "Only one codon exists in each gene"],
      a: 0,
      e: "In a non-overlapping code, consecutive amino acids are specified by consecutive codons. A single nucleotide mutation then alters only one codon and one amino acid, not three."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "applied",
      q: "If the genetic code were overlapping, a single nucleotide mutation would alter:",
      o: ["One codon and one amino acid would change", "Three codons and three amino acids", "No amino acids at all", "All codons in the gene at once"],
      a: 1,
      e: "In an overlapping code, a base shared by adjacent codons belongs to three codons, so one mutation would affect three amino acids. In 1961 it was shown that the code is non-overlapping."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "The genetic code is continuous. This means:",
      o: ["Codons sit side by side with no gaps", "Codons are separated by short pause nucleotides", "Each gene contains only one codon in total", "Translation can restart at any point"],
      a: 0,
      e: "A continuous code has codons side by side with no gaps. Consequently, a single insertion or deletion shifts the reading frame from that point to the end of the open reading frame."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "applied",
      q: "Marshall Nirenberg and Heinrich Matthaei produced poly(U) mRNA and observed the formation of polyphenylalanine. This indicated that:",
      o: ["UUU codes for phenylalanine", "UAA is a stop codon", "The code is overlapping", "Phenylalanine is the first amino acid of all proteins"],
      a: 0,
      e: "In 1961, poly(U) directed synthesis of polyphenylalanine, indicating that UUU specifies phenylalanine. This was a landmark in cracking the genetic code."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "applied",
      q: "Polynucleotide phosphorylase was useful in cracking the genetic code because it:",
      o: ["Needs no template and adds bases at random", "Requires a DNA template and makes a DNA copy", "Proofreads every codon it makes", "Only synthesises tRNA in the cell"],
      a: 0,
      e: "Polynucleotide phosphorylase synthesises single-stranded RNA without a DNA template and incorporates nucleotides at random, allowing synthetic mRNAs such as poly(U) to be made."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "Which codon is known as the amber codon?",
      o: ["UAG", "UGA", "UAA", "AUG"],
      a: 0,
      e: "UAG was the first stop codon deciphered and was named amber. UGA is opal and UAA is ochre."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "core",
      q: "Stop codons are also called nonsense codons because they:",
      o: ["Specify no amino acid", "Specify two amino acids at once", "Are not translated at all", "Occur only in mitochondria"],
      a: 0,
      e: "Stop codons designate no amino acid and terminate translation, hence 'nonsense'. They are recognised by release factors rather than tRNAs."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "applied",
      q: "Sydney Brenner discovered stop codons by studying:",
      o: ["Mutations in the T4 head protein gene", "Bacterial ribosomes and their RNA components", "Human haemoglobin variants", "Yeast tRNA and its anticodons"],
      a: 0,
      e: "Brenner (1965) found that T4 head-protein mutants produced shorter polypeptides. He deduced that each affected codon could mutate to UAG by a single change, identifying UAG as a stop codon."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "applied",
      q: "The genetic code is nearly universal, with exceptions found mainly in:",
      o: ["Mitochondrial genomes", "Bacterial plasmids", "Human nuclear genes", "Ribosomal RNA gene clusters"],
      a: 0,
      e: "The code is nearly universal, but a small number of codons have different meanings in mitochondrial genomes."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "applied",
      q: "Codon bias refers to the fact that:",
      o: ["Synonymous codons are not used equally in a genome", "All synonymous codons are used at an identical frequency", "Some amino acids have no codons at all", "The code differs between different tissues"],
      a: 0,
      e: "Synonymous codons are not utilised equally: some have abundant tRNAs and others do not. An ORF rich in codons with abundant tRNAs is translated rapidly; rare codons slow translation."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "applied",
      q: "For proline, which codons are preferred in humans?",
      o: ["CCU, CCA and CCC", "CCG only", "CUU, CUC and CUA", "UCC, UCA and UCG"],
      a: 0,
      e: "CCU, CCA and CCC are preferred in humans, while CCG is preferred in prokaryotes—an example of codon bias."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "applied",
      q: "A mutation changes CUC to CUG. The result is:",
      o: ["No change, because both codons specify leucine", "A change from leucine to isoleucine in the chain", "A frameshift from that point onwards", "Premature termination of translation"],
      a: 0,
      e: "CUC and CUG are synonymous codons for leucine, so the polypeptide is unchanged. By contrast, CUU→AUU changes leucine to isoleucine."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "applied",
      q: "The third base of a codon has less effect on codon meaning. This contributes to:",
      o: ["Degeneracy and protection from mutations", "Overlapping of adjacent codons in the mRNA", "Discontinuous coding of the gene", "Loss of universality of the code"],
      a: 0,
      e: "Third-base degeneracy means many point mutations at the third position are silent. Degeneracy minimises the detrimental effects of point mutations."
    },
    {
      t: "The genetic code", s: "Topic 4", d: "applied",
      q: "The genetic code can be viewed as 16 blocks, each defined by:",
      o: ["The first two nucleotides of the codon", "The last two nucleotides of each codon", "The amino acid's molecular weight", "The tRNA anticodon loop"],
      a: 0,
      e: "Each block contains four entries defined by the first two nucleotides; the third base varies. This organisation shows that chemically similar amino acids tend to have related codons."
    },

    /* ---------- TRANSCRIPTION ---------- */
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "Transcription is the process of:",
      o: ["Copying DNA information into a strand of RNA", "Converting an RNA message into protein", "Replicating the DNA before each cell division", "Removing introns from the DNA"],
      a: 0,
      e: "Transcription copies genetic information into RNA using DNA as a template. Translation then converts the information in protein-encoding RNA into an amino acid chain."
    },
    {
      t: "Transcription", s: "Topic 5", d: "applied",
      q: "In eukaryotes, transcription and translation are:",
      o: ["Coupled in the cytoplasm of the cell", "Transcription in the nucleus; translation in the cytoplasm", "Both processes confined to the nucleus of the cell", "Both processes are confined to the mitochondria of the cell"],
      a: 1,
      e: "In eukaryotes the nuclear membrane separates the two processes: transcription occurs in the nucleus and translation in the cytoplasm. In prokaryotes the processes can co-occur."
    },
    {
      t: "Transcription", s: "Topic 5", d: "applied",
      q: "Before eukaryotic mRNA is exported to the cytoplasm, it undergoes processing that includes:",
      o: ["Intron removal, a 5′ cap and a 3′ poly(A) tail", "Addition of introns and removal of exons from the RNA", "Conversion of uracil to thymine in the RNA", "Attachment of the mRNA to the ribosome"],
      a: 0,
      e: "Eukaryotic RNAs undergo extensive processing: intron removal (splicing), addition of a 5′ cap, and a 3′ tail of adenine nucleotides on mRNA."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "During transcription, RNA is synthesised in which direction?",
      o: ["5′ to 3′, reading the template 3′ to 5′", "3′ to 5′, reading the template 5′ to 3′", "Both directions simultaneously", "Randomly"],
      a: 0,
      e: "RNA grows 5′→3′ with nucleotides added at the 3′ tip. Because nucleic acid strands are antiparallel, the template strand is read 3′→5′."
    },
    {
      t: "Transcription", s: "Topic 5", d: "applied",
      q: "The nucleotide sequence of an RNA transcript is the same as which DNA strand?",
      o: ["The template strand it was copied from", "The coding strand, with U replacing T", "Both strands at the same time", "Neither strand of the gene"],
      a: 1,
      e: "The RNA sequence matches the nontemplate (coding) strand, with uracil replacing thymine. It is complementary to the template strand."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "A promoter is best described as:",
      o: ["Regulatory DNA upstream of the initiation site", "The protein-encoding region at the 3′ end of a gene", "The 3′ untranslated region of the mRNA", "The site where translation begins on mRNA"],
      a: 0,
      e: "A promoter is a regulatory DNA sequence upstream of the initiation site. RNA polymerase binds it to begin transcription at the correct place. It is also called the 5′ regulatory region."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "By convention, the first DNA base that is transcribed is numbered:",
      o: ["−1", "0", "+1", "+10"],
      a: 2,
      e: "The first transcribed base is +1 and is the initiation site. Upstream positions are negative (−) and downstream positions positive (+)."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "The −10 consensus sequence in bacterial promoters is:",
      o: ["TTGACA", "TATAAT", "ATGCAT", "GGGCGG"],
      a: 1,
      e: "The −10 element is TATAAT, also called the Pribnow box or TATA box. The −35 element is TTGACA; the UP element lies about 20 bp upstream of −35."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "The −35 consensus sequence in bacterial promoters is:",
      o: ["TTGACA", "TATAAT", "TATAAA", "CAATAT"],
      a: 0,
      e: "The −35 consensus sequence is TTGACA. Together with the −10 Pribnow box and the UP element it defines the bacterial promoter."
    },
    {
      t: "Transcription", s: "Topic 5", d: "applied",
      q: "The UP element of a bacterial promoter:",
      o: ["Boosts transcription of highly expressed rRNA promoters", "Terminates transcription near the end of the bacterial gene", "Splices introns out of the pre-mRNA transcript", "Encodes the ATG start codon of the gene"],
      a: 0,
      e: "The UP element is a ~20-bp region upstream of the −35 element. It increases transcription well over an order of magnitude for highly expressed promoters, such as those of rRNA genes."
    },
    {
      t: "Transcription", s: "Topic 5", d: "applied",
      q: "The 5′ untranslated region (5′ UTR) is the sequence between:",
      o: ["The initiation site and the ATG start codon", "Two exons joined by splicing", "The stop codon and the poly(A) tail at the end", "The promoter and the −35 element"],
      a: 0,
      e: "The protein-coding part of a gene usually begins at ATG, while transcription begins well upstream. The intervening sequence is the 5′ UTR."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "The three stages of transcription are:",
      o: ["Initiation, elongation and termination", "Capping, splicing and polyadenylation of mRNA", "Denaturation, annealing and extension", "Replication, recombination and repair"],
      a: 0,
      e: "Transcription proceeds through initiation (starting at the right place), elongation (transcribing the gene) and termination (stopping at the other end)."
    },
    {
      t: "Transcription", s: "Topic 5", d: "applied",
      q: "Which two mechanisms terminate transcription in bacteria?",
      o: ["Intrinsic (Rho-independent) and Rho-dependent", "Cap-dependent and poly(A) tail-dependent", "Splicing and 5′ capping of the RNA", "Primase-dependent and DNA ligase-dependent termination"],
      a: 0,
      e: "Bacterial termination occurs by two major mechanisms: intrinsic (Rho-independent) termination and Rho-dependent termination."
    },
    {
      t: "Transcription", s: "Topic 5", d: "applied",
      q: "The 3′ untranslated region (3′ UTR) of a transcript is created because:",
      o: ["Transcription continues past the coding segment", "The start codon is skipped entirely", "Introns are retained in the mRNA", "The transcript is spliced in the reverse order entirely"],
      a: 0,
      e: "Transcription continues beyond the coding segment, creating a 3′ UTR at the end of the transcript before termination signals are recognised."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "Introns and exons in eukaryotic genes were discovered by:",
      o: ["Roberts and Sharp in 1977", "Watson and Crick in 1953", "Nirenberg and Matthaei in 1961", "Meselson and Stahl in 1958"],
      a: 0,
      e: "Richard Roberts and Phillip Sharp discovered in 1977 that eukaryotic genes have exons (protein-encoding pieces) and introns (intervening pieces)."
    },
    {
      t: "Transcription", s: "Topic 5", d: "applied",
      q: "According to the GU–AG rule, introns begin with GU at the 5′ end and end with AG at the 3′ end. These sites are called:",
      o: ["Splice donor and splice acceptor sites", "Promoter and enhancer binding sites in DNA", "Start and stop codons of the ORF", "Capping and polyadenylation sites"],
      a: 0,
      e: "GU at the 5′ end is the splice donor site and AG at the 3′ end is the splice acceptor site. Minor introns follow an AU–AC rule instead."
    },
    {
      t: "Transcription", s: "Topic 5", d: "applied",
      q: "The branch point A in pre-mRNA splicing is located:",
      o: ["15–45 A residues upstream of the 3′ splice site", "At the 5′ cap of the transcript", "At the +1 transcription initiation site of the gene", "Immediately after the stop codon of the mRNA"],
      a: 0,
      e: "The branch point A is an invariant site comprising 15–45 A residues upstream of the 3′ splice site. It is part of the splicing consensus."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "The spliceosome is composed of:",
      o: ["Five snRNPs and over 100 proteins", "One protein and one RNA molecule only", "DNA polymerase and a primase", "Ribosomal subunits and rRNA"],
      a: 0,
      e: "Five small nuclear ribonucleoproteins (snRNPs) plus more than 100 additional proteins form the spliceosome, which removes introns and joins exons. It interacts with the CTD of RNA pol II."
    },
    {
      t: "Transcription", s: "Topic 5", d: "applied",
      q: "Alternative splicing allows a single gene to produce multiple proteins. In humans, what proportion of intron-containing genes undergo alternative splicing?",
      o: ["About 5%", "About 25%", "About 50%", "About 95%"],
      a: 3,
      e: "About 95% of human intron-containing genes undergo alternative splicing to encode two or more protein isoforms. This helps explain a proteome of >100,000 proteins from ~21,000 genes."
    },
    {
      t: "Transcription", s: "Topic 5", d: "applied",
      q: "Which type of alternative splicing is the most common?",
      o: ["Exon skipping", "Alternative 3′ splice sites", "Alternative 5′ splice sites", "Mutually exclusive exons"],
      a: 0,
      e: "Exon skipping—where an exon is either included or excluded from the mature mRNA—is the most common form of alternative splicing."
    },
    {
      t: "Transcription", s: "Topic 5", d: "applied",
      q: "Constitutive exons are:",
      o: ["Exons always spliced into the mature mRNA", "Exons included only in certain tissues", "Introns that are retained in the mRNA", "Exons that are always skipped by the spliceosome"],
      a: 0,
      e: "Constitutive exons are always spliced into the mature mRNA. Alternative exons tend to have weaker splice-site sequences with lower affinity for spliceosome components."
    },
    {
      t: "Transcription", s: "Topic 5", d: "applied",
      q: "The FGFR2 gene is an example of which alternative splicing pattern?",
      o: ["Mutually exclusive exons", "Exon skipping", "Intron retention", "Alternative polyadenylation"],
      a: 0,
      e: "FGFR2 illustrates mutually exclusive exons, where only one of several exons is included in the mature mRNA."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "The pulse-chase experiment with radioactive uracil demonstrated that:",
      o: ["mRNA moves from the nucleus to the cytoplasm", "DNA replicates semiconservatively in the nucleus", "Ribosomes synthesise DNA from RNA", "tRNA is made in the cytoplasm of the cell"],
      a: 0,
      e: "Cells were briefly labelled with radioactive uracil (pulse) and then grown in non-radioactive uracil (chase); tracking the labelled RNA showed that mRNA moves into the cytoplasm."
    },
    {
      t: "Transcription", s: "Topic 5", d: "core",
      q: "Which enzyme unwinds DNA ahead of RNA polymerase during transcription?",
      o: ["The RNA polymerase itself", "DNA ligase, which seals nicks", "DNA polymerase III", "Primase, which makes primers"],
      a: 0,
      e: "As RNA polymerase moves along the gene, it unwinds the DNA double helix ahead of it and rewinds the DNA already transcribed, maintaining a transcription bubble."
    },
    {
      t: "Transcription", s: "Topic 5", d: "applied",
      q: "In a transcription bubble, the energy for adding a nucleotide comes from:",
      o: ["Splitting a triphosphate, releasing pyrophosphate", "ATP hydrolysis by a helicase ahead of the replication fork", "Oxidation of NADH at the membrane", "The proton gradient across the membrane"],
      a: 0,
      e: "Addition of each rNTP releases pyrophosphate (PPi, inorganic diphosphate) from the triphosphate, providing the energy for chain elongation."
    },
    {
      t: "Transcription", s: "Topic 5", d: "applied",
      q: "Which statement about template strand use is correct?",
      o: ["Both DNA strands may be templates, but only one strand is used per gene", "Both strands are templates for every gene in the cell", "Only the coding strand is ever used as a template", "The template strand is always the same throughout the entire chromosome"],
      a: 0,
      e: "Either strand can serve as a template, but within any one gene only one strand is used. This is why transcripts can come from opposite strands of the chromosome."
    },

    /* ---------- TRANSLATION ---------- */
    {
      t: "Translation", s: "Topic 6", d: "core",
      q: "Transfer RNA (tRNA) functions as:",
      o: ["An adapter linking a codon to its amino acid", "The catalytic RNA component of the large ribosome subunit", "The template used during transcription", "A component of the spliceosome"],
      a: 0,
      e: "tRNA molecules are adapters that translate the 3-nucleotide codon in mRNA into the corresponding amino acid. Crick's 1958 adapter hypothesis predicted this role."
    },
    {
      t: "Translation", s: "Topic 6", d: "core",
      q: "The tRNA cloverleaf structure consists of:",
      o: ["Four stems and three single-stranded loops", "Three double-helical stems and four loops in total", "One double-helical stem and one loop", "No defined secondary structure at all"],
      a: 0,
      e: "tRNA has a cloverleaf shape with four double-helical stems and three single-stranded loops. The anticodon loop carries the triplet anticodon."
    },
    {
      t: "Translation", s: "Topic 6", d: "applied",
      q: "Codons in mRNA are read in which direction, and how are anticodons written?",
      o: ["Codons 5′→3′; anticodons 3′→5′", "Codons 3′→5′; anticodons 5′→3′", "Both 5′→3′", "Both 3′→5′"],
      a: 0,
      e: "mRNA codons are read 5′→3′, while anticodons are oriented and written 3′→5′. The anticodon is complementary to the codon."
    },
    {
      t: "Translation", s: "Topic 6", d: "core",
      q: "How many types of aminoacyl-tRNA synthetases exist in cells?",
      o: ["4", "20, one for each amino acid", "61, one for each sense codon", "64"],
      a: 1,
      e: "There are 20 different aminoacyl-tRNA synthetases, one for each amino acid. Each has one binding site for its amino acid and another for its cognate tRNA."
    },
    {
      t: "Translation", s: "Topic 6", d: "applied",
      q: "An amino acid is attached to its tRNA at:",
      o: ["The free 3′ end of the tRNA", "The anticodon loop of the tRNA", "The 5′ cap of the mRNA", "The D loop of the tRNA"],
      a: 0,
      e: "Amino acids attach to the free 3′ end of tRNA, producing a charged tRNA. Aminoacyl-tRNA synthetases catalyse this reaction."
    },
    {
      t: "Translation", s: "Topic 6", d: "core",
      q: "Ribosomes are composed of:",
      o: ["Several rRNAs plus many proteins", "DNA and several structural proteins", "Only rRNA, with no protein", "Only protein, with no RNA"],
      a: 0,
      e: "Ribosomes contain several types of rRNA plus many proteins. They are general machines that can translate mRNA from any protein-coding gene."
    },
    {
      t: "Translation", s: "Topic 6", d: "applied",
      q: "The first amino acid in a newly synthesised polypeptide is methionine in:",
      o: ["Most prokaryotes and all eukaryotes", "Only eukaryotes", "Only prokaryotes", "Neither prokaryotes nor eukaryotes at all"],
      a: 0,
      e: "In most prokaryotes and all eukaryotes, the first amino acid is methionine, coded by the initiation codon AUG. Bacteria use a formylated methionine (fMet) for initiation."
    },
    {
      t: "Translation", s: "Topic 6", d: "core",
      q: "In bacteria, the initiator tRNA used at AUG initiation codons is:",
      o: ["tRNAfMet", "tRNAMet", "tRNAiMet", "tRNAAla"],
      a: 0,
      e: "Bacteria have two methionine tRNAs: tRNAMet for internal AUG codons and tRNAfMet for initiation. The initiator methionine is formylated to fMet."
    },
    {
      t: "Translation", s: "Topic 6", d: "applied",
      q: "The Shine–Dalgarno sequence is:",
      o: ["A site that base-pairs with 16S rRNA", "The 5′ cap of eukaryotic mRNA", "A stop codon at the end of the open reading frame", "The anticodon loop of tRNA"],
      a: 0,
      e: "The Shine–Dalgarno sequence (ribosome-binding site) base-pairs with the 3′ end of 16S rRNA in the 30S subunit, positioning the initiator codon in the P site."
    },
    {
      t: "Translation", s: "Topic 6", d: "applied",
      q: "Which initiation factor keeps the 30S ribosomal subunit dissociated from the 50S subunit?",
      o: ["IF3", "IF1", "IF2", "EF-Tu"],
      a: 0,
      e: "IF3 keeps the 30S and 50S subunits apart. IF1 and IF2 ensure that only the initiator tRNA enters the P site. The 30S subunit, mRNA and initiator tRNA form the initiation complex."
    },
    {
      t: "Translation", s: "Topic 6", d: "applied",
      q: "In eukaryotes, translation initiation begins with:",
      o: ["40S binding to the 5′ cap, then scanning for AUG", "Binding of the 50S subunit to the Shine–Dalgarno sequence", "Binding of fMet-tRNA to the A site first", "Recognition of a stop codon by RF1"],
      a: 0,
      e: "The 40S subunit binds the 5′ cap (m7G), then scans the 5′ UTR 5′→3′ until it encounters the first AUG codon. This differs from bacterial Shine–Dalgarno positioning."
    },
    {
      t: "Translation", s: "Topic 6", d: "applied",
      q: "During elongation, EF-Tu associates with aminoacyl-tRNA to form:",
      o: ["A ternary complex of tRNA, amino acid and EF-Tu", "The 70S initiation complex formed at the start codon", "A release factor complex at the stop codon", "The spliceosome on the pre-mRNA"],
      a: 0,
      e: "EF-Tu forms a ternary complex with aminoacyl-tRNA and GTP, delivering the charged tRNA to the A site. EF-G then assists translocation."
    },
    {
      t: "Translation", s: "Topic 6", d: "core",
      q: "Translation terminates when:",
      o: ["A stop codon in the A site binds release factors", "The ribosome reaches the 5′ cap of the mRNA first", "EF-Tu hydrolyses GTP at the A site", "The P site becomes empty after translocation"],
      a: 0,
      e: "Stop codons (UGA, UAA or UAG) are recognised by release factors (RF1, RF2, RF3 in bacteria), not tRNAs. RF1 and RF2 mimic tRNA structure and activate hydrolysis of the polypeptide from peptidyl-tRNA."
    },
    {
      t: "Translation", s: "Topic 6", d: "applied",
      q: "In bacteria, RF1 recognises which stop codons?",
      o: ["UAA or UAG", "UAA or UGA", "UAG or UGA", "Only UGA"],
      a: 0,
      e: "RF1 recognises UAA or UAG; RF2 recognises UAA or UGA. Both activate release of the completed polypeptide."
    },
    {
      t: "Translation", s: "Topic 6", d: "core",
      q: "The peptide bond is formed between:",
      o: ["The amino group of one amino acid and the carboxyl of another", "The R groups of two adjacent amino acids in the chain", "Two carboxyl groups side by side", "The α carbon of one residue and the R group of the next residue"],
      a: 0,
      e: "A peptide bond links the amino (NH₂) end of one amino acid to the carboxyl (COOH) end of another, with loss of one water molecule. The chain has an amino end and a carboxyl end."
    },
    {
      t: "Translation", s: "Topic 6", d: "applied",
      q: "Which level of protein structure is being described: 'local regions of a polypeptide fold into specific shapes such as α-helices and β-pleated sheets'?",
      o: ["Primary", "Secondary", "Tertiary", "Quaternary"],
      a: 1,
      e: "Secondary structure refers to local folding stabilised by hydrogen bonds, electrostatic forces and van der Waals forces. Primary is the linear amino acid sequence; tertiary is overall folding; quaternary is multi-subunit assembly."
    },
    {
      t: "Translation", s: "Topic 6", d: "applied",
      q: "Haemoglobin, composed of two copies each of two different polypeptides, is an example of:",
      o: ["A heterotetramer with quaternary structure", "A homodimer with secondary structure", "A single polypeptide with tertiary structure only", "A primary structure"],
      a: 0,
      e: "Haemoglobin is a heterotetramer—four subunits made of two copies each of two different polypeptides—held together by weak bonds, illustrating quaternary structure."
    },
    {
      t: "Translation", s: "Topic 6", d: "applied",
      q: "Which statement about the genetic code and translation is correct?",
      o: ["tRNA can translate mRNA of any gene; ribosomes are general", "Each tRNA is specific to one gene and its mRNA", "Each ribosome translates only one mRNA molecule before being destroyed", "Translation requires DNA directly at the ribosome"],
      a: 0,
      e: "tRNA and ribosomes are general adapters/machines: tRNA can translate mRNA of any gene and ribosomes can translate any protein-coding mRNA. Specificity lies in the codon–anticodon interaction."
    },

    /* ---------- POST-TRANSLATIONAL MODIFICATION ---------- */
    {
      t: "Post-translational modification", s: "Topic 7", d: "core",
      q: "Post-translational modification refers to:",
      o: ["Folding and chemical changes after synthesis", "Changes to the DNA after replication is complete", "Removal of introns from the pre-mRNA", "Addition of the 5′ cap to the mRNA"],
      a: 0,
      e: "Post-translational events are the folding and modifications that take place after protein synthesis. They greatly increase protein diversity and function."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "core",
      q: "A protein folded into its correct functional conformation is said to be in its:",
      o: ["Native conformation", "Nonnative conformation", "Primary conformation", "Denatured state"],
      a: 0,
      e: "The native conformation is the correctly folded state. An unfolded or misfolded protein is in a nonnative conformation."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "applied",
      q: "Chaperones assist protein folding by:",
      o: ["Binding hydrophobic patches on misfolded proteins", "Adding phosphate groups to serine residues", "Cleaving signal peptides from new proteins", "Transporting folded proteins through nuclear pores"],
      a: 0,
      e: "Chaperones bind hydrophobic regions of misfolded or incompletely folded proteins, arresting folding or promoting unfolding, then release them for spontaneous refolding. Multiple ATP-driven rounds occur."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "applied",
      q: "Chaperones that are upregulated by heat shock and other stresses are classified as:",
      o: ["Stress proteins or heat shock proteins", "Ribosomal proteins of the large subunit", "Histones bound to DNA", "Cyclins that control the cell cycle"],
      a: 0,
      e: "Some chaperones are expressed all the time; others are upregulated by heat shock and other stresses that increase protein misfolding, and are classed as stress or heat shock proteins."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "applied",
      q: "Approximately how many different post-translational modifications of amino acid side chains are possible?",
      o: ["Fewer than 10", "About 50", "More than 200", "Exactly 20"],
      a: 2,
      e: "More than 200 modifications of amino acid side chains are possible after translation. Two common examples are phosphorylation and ubiquitination."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "applied",
      q: "Which amino acid side chains are common nucleophiles in post-translational modification reactions?",
      o: ["Ser/Thr/Tyr hydroxyls, Lys/Arg/His amines, Cys thiol", "Only the hydrocarbon side chains of Ala, Val and Leu", "Only the aromatic rings of Phe and Trp", "Only the side chain of glycine"],
      a: 0,
      e: "Modification often targets nucleophilic functional groups: Ser/Thr/Tyr hydroxyls, Lys/Arg/His amines, Cys thiol, and Asp/Glu carboxylates."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "core",
      q: "Which five general types of post-translational modification are described?",
      o: ["Chemical groups, complex molecules, polypeptides, amino acid modification, cleavage", "Only phosphorylation and glycosylation of protein side chains in vivo", "Only acetylation and methylation of histone tails in chromatin in vivo", "Only proteolytic cleavage and disulphide bond formation in the ER lumen of living cells"],
      a: 0,
      e: "The five types are: addition of chemical groups (phosphorylation, methylation, acetylation, hydroxylation), addition of complex molecules (glycosylation, lipidation), addition of polypeptides (ubiquitination, sumoylation), modification of amino acids (deamination, disulphide bonds), and cleavage of peptide bonds (proteolysis)."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "core",
      q: "In the 'writers, erasers, readers' model of protein modification, erasers are:",
      o: ["Enzymes that remove chemical modifications", "Enzymes that add modifications", "Structural proteins that bind modifications", "Proteases that degrade proteins"],
      a: 0,
      e: "Writers are enzymes that add modifications; erasers are enzymes that remove them; readers are structural proteins that bind the modifications. A single protein complex can act as more than one."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "applied",
      q: "Kinases add phosphate groups from ATP to which amino acids?",
      o: ["Serine, threonine and tyrosine", "Leucine, isoleucine and valine", "Glycine and proline", "Lysine and arginine"],
      a: 0,
      e: "Kinases phosphorylate the hydroxyl groups of serine, threonine and tyrosine; phosphatases remove the phosphate groups. Phosphorylation changes protein conformation and acts as a reversible switch."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "applied",
      q: "Approximately what proportion of human proteins is estimated to be regulated by phosphorylation?",
      o: ["More than 30%", "Less than 1%", "About 5%", "Exactly 50%"],
      a: 0,
      e: "It is estimated that more than 30% of human proteins are regulated by phosphorylation. Abnormal phosphorylation is a cause or consequence of many human diseases."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "applied",
      q: "Ubiquitination targets proteins for degradation by:",
      o: ["The 26S proteasome in the cytosol", "The spliceosome in the cell nucleus", "The ribosome during translation", "DNA polymerase at the fork"],
      a: 0,
      e: "Ubiquitination tags proteins for degradation by the 26S proteasome, a multiprotein protease. Ubiquitin is attached to the ε-amine of lysine residues."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "core",
      q: "Ubiquitin contains how many amino acids and is found in which organisms?",
      o: ["76 amino acids; only eukaryotes", "20 amino acids; all organisms, including bacteria", "76 amino acids; bacteria only", "100 amino acids; only plants"],
      a: 0,
      e: "Ubiquitin is a 76-amino-acid protein found only in eukaryotes. It can be attached as a monomer or as polyubiquitin chains."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "applied",
      q: "Which proteins are targeted for destruction by ubiquitination?",
      o: ["Short-lived proteins and damaged or mutated proteins", "Only membrane proteins at the cell surface and in organelles", "Only mitochondrial proteins in the matrix", "Only histones in the nucleus"],
      a: 0,
      e: "Two broad classes are targeted: short-lived proteins such as cell cycle regulators, and proteins that have become damaged or mutated. Monoubiquitination can also localise proteins or regulate complex formation."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "applied",
      q: "A newly synthesised membrane protein has a signal sequence at its amino-terminal end that:",
      o: ["Directs the protein to ER membrane channels for cleavage", "Directs the protein to the nucleus through the nuclear pores", "Prevents the protein from folding at all", "Adds a phosphate group to the protein"],
      a: 0,
      e: "A 15–25 amino acid signal sequence at the amino terminus directs membrane/organelle proteins to ER membrane channels, where it is cleaved by a peptidase. From the ER the protein is directed to its final destination."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "applied",
      q: "Nuclear localisation sequences (NLSs) are:",
      o: ["Amino acid sequences that direct proteins into the nucleus", "RNA sequences that direct splicing of exons", "Signal sequences cleaved in the ER lumen", "Sequences that target proteins to the proteasome for destruction"],
      a: 0,
      e: "NLSs are amino acid sequences embedded in proteins destined for the nucleus (such as RNA and DNA polymerases and transcription factors). Cytoplasmic receptors recognise them and transport the protein through nuclear pores."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "applied",
      q: "If a nuclear localisation sequence is attached to a protein that normally resides in the cytoplasm, the protein will:",
      o: ["Be directed to the nucleus", "Be degraded immediately", "Remain in the cytoplasm", "Be secreted from the cell by exocytosis"],
      a: 0,
      e: "A protein not normally found in the nucleus will be directed to the nucleus if an NLS is attached. This illustrates that targeting information is both necessary and sufficient."
    },
    {
      t: "Post-translational modification", s: "Topic 7", d: "core",
      q: "Protein folding often begins co-translationally. The term co-translational means:",
      o: ["While the protein is still being synthesised", "After synthesis is completely finished in the cell", "Before transcription has even begun", "Only inside the nucleus"],
      a: 0,
      e: "Co-translational events occur while the protein is being synthesised; post-translational events occur after synthesis. Folding, modification and targeting can be either."
    }
  ]
});
