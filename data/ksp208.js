/* KSP 208 — Pharmaceutical Microbiology (Dr. Dickson Ocansey)
   Question bank grounded in Units 1-6: introduction & history, taxonomy,
   diagnostics, culture media & methods, biochemical tests, pathogenicity,
   toxins, transmission, trematodes, cestodes and nematodes, protozoology
   and fungi. */
window.SUBJECTS = window.SUBJECTS || [];
window.SUBJECTS.push({
  id: "ksp208",
  code: "KSP 208",
  title: "Pharmaceutical Microbiology",
  lecturer: "Dr. Dickson Ocansey",
  blurb: "History, taxonomy, diagnostics, culture methods, biochemical tests, bacterial pathogenicity, toxins, helminths, protozoology and fungi.",
  accent: "#4338ca",
  accentSoft: "#ecebfb",
  topics: [
    "Introduction & scope",
    "History of microbiology",
    "Taxonomy & nomenclature",
    "Bacterial staining",
    "Specimen collection & microscopy",
    "Culture media",
    "Culture methods",
    "Biochemical tests",
    "Pathogenicity & virulence",
    "Toxins",
    "Transmission & host factors",
    "Trematodes",
    "Cestodes & nematodes",
    "Protozoology",
    "Fungi & mycotic infections"
  ],
  questions: [
    /* ---------- INTRODUCTION & SCOPE ---------- */
    {
      t: "Introduction & scope", s: "Unit 1", d: "core",
      q: "The term 'microbiology' is derived from the Greek words 'micros' and 'bios', which respectively mean:",
      o: ["Small and life", "Many and cells", "Tiny and disease", "Simple and organism"],
      a: 0,
      e: "Micros = small and bios = life. Microbiology is the branch of science concerned with the biology of microorganisms and their effects on other living organisms."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "core",
      q: "Which of the following groups is NOT included among the microorganisms studied in microbiology?",
      o: ["Bacteria", "Protozoa only", "Fungi", "Helminths"],
      a: 3,
      e: "The lecture lists bacteria, protozoa, algae, fungi and viruses as microorganisms. Helminths are multicellular eukaryotic parasites and are studied in parasitology."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "core",
      q: "The study of algae is known as:",
      o: ["Mycology", "Phycology", "Protozoology", "Virology"],
      a: 1,
      e: "Phycology is the study of algae. Mycology is the study of fungi, protozoology the study of protozoans and virology the study of viruses."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "A microbiologist studying the biology of fungi is practising:",
      o: ["Bacteriology", "Parasitology", "Mycology", "Nematology"],
      a: 2,
      e: "Mycology is the branch of pure microbiology concerned with fungi. Bacteriology deals with bacteria, parasitology with parasites and nematology with nematodes."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "Pharmaceutical microbiology is best described as the study of microorganisms that are:",
      o: ["Only those that cause disease in humans", "Pharmaceutical manufacture and contamination control", "Those used exclusively in genetic engineering research", "Those found only in hospital environments"],
      a: 1,
      e: "Pharmaceutical microbiology combines microbiology and pharmacy. It covers organisms used to make antibiotics, enzymes, vitamins and vaccines, as well as causative agents, diagnosis and — above all — preventing microbial contamination during manufacturing, storage and distribution."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "core",
      q: "The primary goal of pharmaceutical microbiology is to:",
      o: ["Develop new antibiotics for clinical use only", "Control contamination of pharmaceuticals", "Identify every microbe present in the environment", "Replace all chemical synthesis with fermentation"],
      a: 1,
      e: "The stated primary goal is to prevent and control microbial contamination during the manufacturing process, storage and distribution of pharmaceuticals."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "Which organism is correctly paired with the antibiotic it produces?",
      o: ["Penicillium notatum — penicillin", "Streptomyces venezuelae — erythromycin", "Streptomyces erythraeus — chloramphenicol", "Penicillium griseofulvum — tetracycline"],
      a: 0,
      e: "Penicillium notatum produces penicillin. Streptomyces venezuelae produces chloramphenicol, S. erythraeus produces erythromycin, and P. griseofulvum produces griseofulvin."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "Aureomycin (tetracycline) is obtained from:",
      o: ["Streptomyces aureofaciens", "Streptomyces venezuelae", "Penicillium notatum", "Clostridium butylicum"],
      a: 0,
      e: "Streptomyces aureofaciens is the source of aureomycin (tetracycline), as shown in the antibiotic production table."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "Riboflavin (vitamin B₂) is produced industrially by:",
      o: ["Pseudomonas denitrificans", "Clostridium butylicum", "Aspergillus niger", "Lactobacillus lactis"],
      a: 1,
      e: "Clostridium butylicum is used for riboflavin (B₂); Pseudomonas denitrificans produces cobalamin (B₁₂). Aspergillus niger produces gluconic acid and Lactobacillus lactis is used in cheese making."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "Vitamin B₁₂ (cobalamin) is produced using:",
      o: ["Clostridium butylicum", "Pseudomonas denitrificans", "Aspergillus niger", "Streptomyces lavendulae"],
      a: 1,
      e: "Pseudomonas denitrificans is the organism used for cobalamin (B₁₂) production. Vitamins A, C, D and E are obtained from algae."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "In the baking industry, the microorganism used for manufacturing bread is:",
      o: ["Lactobacillus lactis", "Yeast", "Aspergillus niger", "Rhizobium species"],
      a: 1,
      e: "Yeast is used in bread manufacture. Lactobacillus lactis is used for cheese, Aspergillus niger for gluconic acid, and Rhizobium for plant growth promotion."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "Gluconic acid is produced industrially by:",
      o: ["Aspergillus niger", "Penicillium notatum", "Pseudomonas denitrificans", "Streptomyces lavendulae"],
      a: 0,
      e: "Aspergillus niger is used in the production of gluconic acid, illustrating the use of microbes for acids and enzymes."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "core",
      q: "Which microbial group is used for the decomposition of industrial waste such as cyanide?",
      o: ["Actinomycetes and fungi", "Coliform bacteria only", "Pathogenic helminths only", "Algae only"],
      a: 0,
      e: "Actinomycetes, fungi and protozoa decompose waste material. Streptomyces lavendulae specifically degrades cyanide produced on an industrial scale."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "Cyanide used in metal extraction and electroplating is degraded by:",
      o: ["Streptomyces lavendulae", "Streptomyces erythraeus", "Rhizobium species", "Acetobacter species"],
      a: 0,
      e: "The lecture specifically names Streptomyces lavendulae as the organism that degrades cyanide."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "Which bacteria are cited as plant growth-promoting rhizospheric organisms?",
      o: ["Rhizobium, Pseudomonas and Acetobacter", "Staphylococcus and Streptococcus species", "Neisseria and Vibrio species only", "Clostridium and Bacteroides species only"],
      a: 0,
      e: "Rhizobium, Pseudomonas and Acetobacter species promote soil fertility, herbicidal and insect resistance, and improved plant product quality."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "Finished pharmaceutical products are routinely tested for the absence of all of the following EXCEPT:",
      o: ["Escherichia coli", "Salmonella species", "Pseudomonas aeruginosa only", "Mycobacterium tuberculosis"],
      a: 3,
      e: "The lecture lists E. coli, Salmonella, Pseudomonas aeruginosa and Staphylococcus aureus as the organisms tested for in raw materials and finished products. M. tuberculosis is not part of that panel."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "core",
      q: "Water used in pharmaceutical production is always tested for:",
      o: ["Total microbial count and E. coli", "Only viral contamination and spores", "Heavy metals content only", "Bacterial endotoxin only"],
      a: 0,
      e: "Water is always tested for total microbial count and the presence of E. coli."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "core",
      q: "The Bacterial Endotoxins Test (BET) is a quality-control test for:",
      o: ["Parenteral products and devices", "Oral solid tablets and capsules only", "Ointments and creams only", "Packaging material only"],
      a: 0,
      e: "BET is used for parenteral products and medical devices. The LAL test and gel-clot test are examples used to detect endotoxins."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "core",
      q: "The LAL test is used to detect:",
      o: ["Bacterial endotoxins", "Fungal spores and hyphae", "Viral particles", "Helminth eggs"],
      a: 0,
      e: "LAL (Limulus amoebocyte lysate) and the gel-clot test are used for detection of bacterial endotoxins."
    },

    /* ---------- HISTORY ---------- */
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "The history of microbiology is traditionally divided into which three stages?",
      o: ["Ancient, medieval and modern", "Discovery, transition and modern", "Pasteur, Koch and Fleming eras", "Descriptive, experimental and molecular"],
      a: 1,
      e: "The lecture divides the history into the discovery stage, the transition stage and modern microbiology."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "Who is regarded as the Father of Microbiology?",
      o: ["Louis Pasteur", "Robert Koch", "Leeuwenhoek", "Robert Hooke"],
      a: 2,
      e: "Antony van Leeuwenhoek constructed a microscope, first observed and correctly described microorganisms in 1675, and named bacteria and protozoa 'animalcules'. He is known as the Father of Microbiology."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "Robert Hooke is best remembered for:",
      o: ["First reporting cell structure", "Discovering penicillin by accident", "Proving the germ theory of disease", "Introducing agar for solid media"],
      a: 0,
      e: "Robert Hooke was the first to report on cell structure and the first to use a lens to observe the smallest unit of tissues — the cell."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "The first person to observe and correctly describe microorganisms was:",
      o: ["Robert Hooke", "Van Leeuwenhoek", "Francesco Redi", "Lazzaro Spallanzani"],
      a: 1,
      e: "Van Leeuwenhoek first observed and described microorganisms correctly in 1675, calling them animalcules."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "Roger Bacon, in the 13th century, is credited with describing that:",
      o: ["Living organisms cause diseases", "Microbes are tiny animalcules", "Agar is ideal for preparing solid media", "Air carries germs and spores"],
      a: 0,
      e: "Roger Bacon described that living organisms cause diseases. Fracastorius later (1546) described communicable diseases as being caused by living agents called germs."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "Fracastorius (1546) proposed that communicable diseases are caused by:",
      o: ["Miasma and foul air", "Living agents called germs", "Spontaneous generation of life", "Chemical toxins in water"],
      a: 1,
      e: "Fracastorius described communicable diseases as being caused by living agents called germs."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "Francesco Redi contributed to microbiology by showing that:",
      o: ["Maggots would not arise from decaying meat", "Tiny organisms arose spontaneously on mutton gravy", "Air carried germs to culture media", "Cotton plugs could seal culture tubes"],
      a: 0,
      e: "Redi showed maggots would not arise from decaying meat when access was prevented, opposing spontaneous generation. Needham proposed spontaneous generation from his mutton gravy."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "John Needham is remembered for proposing that:",
      o: ["Air carries germs into broth", "Tiny organisms arose spontaneously", "Disease is caused by specific germs", "Agar is an inert gelling agent"],
      a: 1,
      e: "Needham believed tiny organisms arose spontaneously on his mutton gravy, supporting spontaneous generation."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "Lazzaro Spallanzani demonstrated that:",
      o: ["Air carried germs to culture media", "Maggots arise from eggs laid by flies", "Bacteria cause anthrax in cattle", "Heat cannot kill all microorganisms"],
      a: 0,
      e: "Spallanzani demonstrated that air carried germs to the culture medium, providing evidence against spontaneous generation."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "The process of eliminating microorganisms by intermittent heating is known as:",
      o: ["Pasteurization", "Tyndallization", "Sterilization", "Autoclaving"],
      a: 1,
      e: "John Tyndall described how to eliminate or kill microorganisms by the process called tyndallization."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "Augustino Bassi demonstrated that muscardine, a silkworm disease, was due to:",
      o: ["A fungal infection", "A bacterial toxin", "A filterable virus", "A protozoan parasite"],
      a: 0,
      e: "Bassi showed that the silkworm disease muscardine was due to fungal infection."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "The use of cotton plugs for plugging culture tubes was first introduced by:",
      o: ["Louis Pasteur and Robert Koch", "G. Schroeder and T. von Dusch", "Ignaz Semmelweis and John Snow", "Julius Petri and Fanny Hesse"],
      a: 1,
      e: "Schroeder and von Dusch (1854) were the first to introduce cotton plugs for culture tubes. Semmelweis and Snow highlighted modes of disease transmission."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "Louis Pasteur is known as the Father of Modern/Medical Microbiology because he:",
      o: ["Discovered penicillin by chance", "Established that microbes cause disease", "First introduced agar as a solidifying agent", "Discovered animalcules with a lens"],
      a: 1,
      e: "Pasteur established the relationship between microbes and disease, contributed to the germ theory in 1864, and invented pasteurization."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "The Father of Antiseptic Surgery is:",
      o: ["Joseph Lister", "Robert Koch", "Edward Jenner", "Paul Ehrlich"],
      a: 0,
      e: "Lister concluded wound infections were due to microorganisms and sprayed carbolic acid mist in the operating theatre. He is the Father of Antiseptic Surgery."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "Lister attempted to destroy microorganisms in the operating theatre by spraying:",
      o: ["Carbolic acid", "Agar gel", "Penicillin mist", "Formaldehyde"],
      a: 0,
      e: "Lister sprayed a fine mist of carbolic acid into the air of the operating theatre."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "Robert Koch first linked a microbe to a particular disease by showing that anthrax is caused by:",
      o: ["Bacillus anthracis", "Mycobacterium tuberculosis", "Clostridium tetani", "Yersinia pestis"],
      a: 0,
      e: "Koch proved Bacillus anthracis was the causative agent of anthrax, and later showed tuberculosis is due to Mycobacterium tuberculosis."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "Which of the following is NOT one of Koch's postulates as presented in the lecture?",
      o: ["The same pathogen must be present in every case of the disease", "The pathogen must be grown in pure culture", "The pathogen must cause the same disease in a healthy animal host", "The pathogen must be visible under a light microscope"],
      a: 3,
      e: "Visibility under a light microscope is not a postulate. The fourth postulate is re-isolation of the same pathogen from the inoculated sick animal; the lecture adds that specific antibody should be detectable in serum."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "Robert Koch used gelatin to prepare solid media, but it was not ideal. Who first proposed the use of agar in culture media?",
      o: ["Fanne Eilshemius Hesse", "Julius Petri", "Louis Pasteur", "Alexander Fleming (1928)"],
      a: 0,
      e: "Fanny (Fanne Eilshemius) Hesse first proposed the use of agar in culture media; Julius Petri designed the Petri dish."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "Edward Jenner is credited with discovering:",
      o: ["Vaccination to prevent smallpox", "The first antibiotic substance", "The cause of anthrax in cattle", "Antiseptic surgery in operating theatres"],
      a: 0,
      e: "Jenner discovered the technique of vaccination to prevent smallpox."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "Alexander Fleming discovered:",
      o: ["Benzylpenicillin", "Streptomycin", "The tubercle bacillus", "Pasteurization"],
      a: 0,
      e: "Fleming discovered benzylpenicillin, described in the lecture as the world's first antibiotic substance that destroys many pathogenic bacteria."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "Paul Ehrlich is remembered for:",
      o: ["Treating syphilis with arsenic", "Discovering penicillin in 1928", "Introducing pure culture techniques", "Describing phagocytosis by white cells"],
      a: 0,
      e: "Ehrlich discovered the treatment of syphilis using arsenic, and studied toxins and antitoxins in a quantitative manner."
    },

    /* ---------- TAXONOMY & NOMENCLATURE ---------- */
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "Taxonomy is best defined as:",
      o: ["The science of biological classification", "The study of disease transmission", "The naming of newly discovered antibiotics", "The study of microbial growth rates"],
      a: 0,
      e: "Taxonomy is the science of biological classification, providing a way to identify organisms and place them in groups with similar characteristics."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "The three components of taxonomy are:",
      o: ["Classification, identification and naming", "Gram staining, culture and serology tests", "Kingdom, phylum, class and order", "Morphology, motility and biochemistry tests"],
      a: 0,
      e: "Taxonomy consists of classification (arranging into groups), identification (determining the identity of an isolate) and nomenclature (assigning names)."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "Classification based on morphology, biochemical activity, antibiogram and serotyping is termed:",
      o: ["Genotypic classification", "Phenotypic classification", "Phylogenetic classification", "Molecular classification"],
      a: 1,
      e: "Phenotypic classification uses observable characteristics such as microscopic and colony morphology, biochemical activity, antibiogram, serotyping and phage typing."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "The most precise method for classifying microorganisms is:",
      o: ["Colony morphology on agar", "Gram staining of a smear", "Genotypic classification", "Serotyping of isolates"],
      a: 2,
      e: "Genotypic classification, based on nucleotide composition, DNA hybridization and nucleic acid sequence analysis, is the most precise method."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "applied",
      q: "DNA hybridization and nucleic acid sequence analysis are examples of:",
      o: ["Phenotypic classification", "Genotypic classification", "Serological classification", "Phage typing"],
      a: 1,
      e: "These molecular methods determine nucleotide similarity between species and are therefore genotypic."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "In the five-kingdom system, organisms lacking a nucleus and membrane-bound organelles belong to:",
      o: ["Kingdom Protista", "Kingdom Fungi", "Kingdom Monera", "Kingdom Animalia"],
      a: 2,
      e: "Kingdom Prokaryote (Monera) lacks a nucleus and membrane-bound organelles and includes the bacteria."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "applied",
      q: "Which kingdom in the five-kingdom system contains mostly unicellular organisms that lack tissue organization and often have flagella?",
      o: ["Protista", "Fungi", "Plantae", "Animalia"],
      a: 0,
      e: "Kingdom Protista is mostly unicellular, lacks tissue organization and most have flagella during life."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "applied",
      q: "Yeasts and molds are classified in Kingdom:",
      o: ["Monera", "Protista", "Fungi", "Plantae"],
      a: 2,
      e: "Kingdom Fungi includes unicellular yeasts and multicellular molds, many of which are saprophytic."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "In the three-domain system, true bacteria are placed in the domain:",
      o: ["Archaea", "Eukarya", "Eubacteria", "Protista"],
      a: 2,
      e: "Domain Eubacteria (true bacteria) have peptidoglycan in the cell wall and are sensitive to antibiotics."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "applied",
      q: "Which statement best describes Domain Archaea?",
      o: ["Cell walls contain peptidoglycan and are antibiotic-sensitive", "Cell walls lack peptidoglycan and resist antibiotics", "They are all photosynthetic, multicellular organisms", "They are a subgroup of Kingdom Fungi and Protista"],
      a: 1,
      e: "Archaea (ancient bacteria) lack peptidoglycan in their cell walls, are resistant to antibiotics and live in extreme environments."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "Which sequence correctly shows the hierarchical levels of classification from broadest to narrowest?",
      o: ["Kingdom → Phylum → Class → Order → Family → Genus → Species", "Kingdom → Class → Phylum → Family → Order → Genus → Species", "Phylum → Kingdom → Class → Order → Family → Species → Genus", "Species → Genus → Family → Order → Class → Phylum → Kingdom"],
      a: 0,
      e: "The hierarchy is Kingdom, Phylum (Division), Class, Order, Family, Genus, Species."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "The basic unit of taxonomy is the:",
      o: ["Genus", "Family", "Species", "Strain"],
      a: 2,
      e: "Species is the basic unit of taxonomy, representing a specific recognised type of organism."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "Strains that differ in biochemical or physiological properties are called:",
      o: ["Morphovars", "Serovars", "Biovars", "Phagovars"],
      a: 2,
      e: "Biovars differ biochemically or physiologically; morphovars differ in morphology and serovars in antigenic properties."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "applied",
      q: "Two isolates of the same species differ only in their antigenic properties. They are best described as different:",
      o: ["Biovars", "Morphovars", "Serovars", "Species"],
      a: 2,
      e: "Serovars are strains that vary in antigenic properties. They remain the same species."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "Under the binomial system of nomenclature, a scientific name consists of:",
      o: ["Family and genus names", "Genus and species names", "Species and strain names", "Kingdom and phylum names"],
      a: 1,
      e: "The binomial system uses the genus name followed by the species name, e.g. Bacillus anthracis."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "applied",
      q: "Which of the following is correctly written according to binomial nomenclature?",
      o: ["bacillus anthracis", "Bacillus Anthracis", "Bacillus anthracis", "BACILLUS ANTHRACIS"],
      a: 2,
      e: "The genus is capitalised, the species name is lower case, and the whole name is italicised or underlined."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "Which statement about binomial nomenclature is FALSE?",
      o: ["The genus name may be abbreviated", "The species name may be abbreviated", "Names are italicised or underlined", "A species name is never used on its own"],
      a: 1,
      e: "The genus name may be abbreviated (e.g. B. anthracis) but the species name is never abbreviated. A genus name may stand alone; a species name never does."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "applied",
      q: "The trivial name 'tubercle bacillus' refers to:",
      o: ["Mycobacterium tuberculosis", "Neisseria meningitidis", "Streptococcus pyogenes", "Neisseria gonorrhoeae"],
      a: 0,
      e: "Tubercle bacillus is a common or descriptive (trivial) name for Mycobacterium tuberculosis."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "applied",
      q: "Meningococcus is the trivial name for:",
      o: ["Neisseria gonorrhoeae", "Neisseria meningitidis", "Streptococcus pyogenes", "Staphylococcus aureus"],
      a: 1,
      e: "Meningococcus = Neisseria meningitidis. Gonococcus = N. gonorrhoeae and Group A streptococcus = S. pyogenes."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "applied",
      q: "The term 'Group A streptococcus' refers to:",
      o: ["Streptococcus pneumoniae", "Streptococcus pyogenes", "Enterococcus faecalis", "Staphylococcus epidermidis"],
      a: 1,
      e: "Group A streptococcus is the trivial name for Streptococcus pyogenes."
    },

    /* ---------- BACTERIAL STAINING ---------- */
    {
      t: "Bacterial staining", s: "Unit 1", d: "core",
      q: "In the Gram stain, Gram-positive bacteria appear violet because they:",
      o: ["Retain crystal violet due to thick walls", "Retain safranin counterstain only", "Take up iodine but not the crystal violet", "Lack a cell wall and stain pink"],
      a: 0,
      e: "Gram-positive organisms retain crystal violet and stain purple/violet owing to their thick peptidoglycan cell wall."
    },
    {
      t: "Bacterial staining", s: "Unit 1", d: "core",
      q: "Gram-negative bacteria appear pink or red because they:",
      o: ["Retain crystal violet dye", "Retain safranin counterstain", "Lack peptidoglycan in the cell wall", "Are strongly acid-fast"],
      a: 1,
      e: "Gram-negative bacteria have a thin peptidoglycan wall, lose crystal violet during decolourisation and retain the safranin counterstain, appearing pink/red."
    },
    {
      t: "Bacterial staining", s: "Unit 1", d: "applied",
      q: "Which is a Gram-positive cocci?",
      o: ["Staphylococcus aureus", "Neisseria gonorrhoeae", "Escherichia coli", "Clostridium spp."],
      a: 0,
      e: "S. aureus is a Gram-positive coccus. Clostridium spp. are Gram-positive rods, whereas N. gonorrhoeae is a Gram-negative coccus and E. coli a Gram-negative rod."
    },
    {
      t: "Bacterial staining", s: "Unit 1", d: "applied",
      q: "Neisseria gonorrhoeae is classified as a:",
      o: ["Gram-positive coccus", "Gram-negative coccus", "Gram-positive rod", "Gram-negative rod"],
      a: 1,
      e: "N. gonorrhoeae is a Gram-negative coccus; E. coli is the example of a Gram-negative rod and Clostridium spp. of a Gram-positive rod."
    },
    {
      t: "Bacterial staining", s: "Unit 1", d: "applied",
      q: "Acid-fast organisms such as Mycobacterium tuberculosis appear how after Ziehl–Neelsen staining?",
      o: ["Violet", "Pinkish", "Bluish", "Colourless"],
      a: 1,
      e: "Acid-fast bacilli retain carbol fuchsin and appear pinkish/red after Ziehl–Neelsen staining; non-acid-fast organisms take the methylene blue counterstain and appear bluish."
    },
    {
      t: "Bacterial staining", s: "Unit 1", d: "core",
      q: "Acid-fast bacteria are resistant to disinfectants and retain carbol fuchsin because their cell walls contain:",
      o: ["High mycolic acid content", "Thick peptidoglycan", "Lipopolysaccharide layer only", "Cellulose and chitin"],
      a: 0,
      e: "The wax-like, nearly impermeable acid-fast cell wall has a high mycolic acid content, making the organism highly resistant to disinfectants."
    },
    {
      t: "Bacterial staining", s: "Unit 1", d: "core",
      q: "Which staining method is used to differentiate acid-fast from non-acid-fast bacteria?",
      o: ["Gram stain", "Ziehl–Neelsen stain", "Capsule stain", "Simple methylene blue stain"],
      a: 1,
      e: "Ziehl–Neelsen (and Kinyoun) staining differentiates acid-fast from non-acid-fast bacteria."
    },
    {
      t: "Bacterial staining", s: "Unit 1", d: "applied",
      q: "Staphylococcus aureus stained by the Ziehl–Neelsen method appears:",
      o: ["Pink", "Bluish", "Violet", "Green"],
      a: 1,
      e: "S. aureus is non-acid-fast, lacks mycolic acid, and therefore takes up the methylene blue counterstain, appearing bluish."
    },

    /* ---------- SPECIMEN COLLECTION & MICROSCOPY ---------- */
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "Diagnostic medical microbiology is primarily concerned with:",
      o: ["The etiologic diagnosis of infection", "Sterilising hospital equipment", "Producing vaccines", "Classifying all environmental microbes"],
      a: 0,
      e: "Diagnostic medical microbiology is concerned with the etiologic (causative) diagnosis of infection."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "The accuracy of a diagnostic test depends on all of the following EXCEPT:",
      o: ["Selection of the specimen", "Timing of collection", "Method of collection", "The patient's occupation"],
      a: 3,
      e: "Accurate results depend on selection, timing and method of specimen collection. Occupation is not listed as a determinant."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "Which guideline for specimen collection is correct?",
      o: ["Collect the specimen after antimicrobial therapy", "Adequate and representative of the infection", "Transport can be delayed if the specimen is refrigerated", "Contamination of the specimen is acceptable"],
      a: 1,
      e: "Specimens must be adequate and representative, collected aseptically with sterile equipment before antimicrobial therapy, and transported promptly in transport media."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "applied",
      q: "A sputum specimen is collected from a patient who started antibiotics two days ago. The main problem with this specimen is that:",
      o: ["It is too representative of normal flora", "Antibiotics may reduce pathogen recovery", "Sputum cannot be cultured in the laboratory", "It lacks the usual normal flora"],
      a: 1,
      e: "Specimens should be collected before antimicrobial therapy because antibiotics can suppress bacterial growth and cause a false-negative result."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "Which is an example of an UNSTAINED microscopical preparation?",
      o: ["Gram-stained smear", "Hanging drop preparation", "Ziehl–Neelsen smear", "Capsule stain with India ink"],
      a: 1,
      e: "Wet mounts (saline, iodine) and the hanging drop method are unstained preparations; Gram, Ziehl–Neelsen and capsule stains are stained preparations."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "A staining technique that uses a single dye to reveal morphology and arrangement is:",
      o: ["Simple staining", "Differential staining", "Special staining", "Negative staining"],
      a: 0,
      e: "Simple staining uses a single dye such as crystal violet or methylene blue to produce contrast and reveal bacterial morphology and arrangement."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "Capsule staining and flagellar staining are examples of:",
      o: ["Simple staining methods", "Differential staining methods", "Specific/special stains", "Unstained preparations"],
      a: 2,
      e: "Specific (special) stains reveal specific bacterial structures such as capsules or flagella."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "Which of the following is a differential stain?",
      o: ["Gram stain", "Crystal violet alone", "Capsule stain", "Hanging drop"],
      a: 0,
      e: "Gram and acid-fast stains use more than one stain to distinguish groups of microorganisms and are differential stains."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "applied",
      q: "Colony characteristics used to identify bacteria on a culture plate include all of the following EXCEPT:",
      o: ["Shape and size", "Elevation and edge", "Surface and transparency", "Antibiotic MIC"],
      a: 3,
      e: "The lecture lists shape, size, elevation, edge, surface, transparency and consistency. MIC is determined by susceptibility testing, not colony morphology."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "Which organism cannot be cultured in vitro?",
      o: ["Treponema pallidum", "Escherichia coli", "Staphylococcus aureus", "Vibrio cholerae"],
      a: 0,
      e: "Treponema pallidum cannot be cultured in vitro. M. leprae is uncultivable and mycobacteria generally grow very slowly."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "applied",
      q: "Obligate intracellular bacteria such as Chlamydia and Rickettsia are best grown in:",
      o: ["Cell culture", "Nutrient agar", "MacConkey agar", "Peptone water"],
      a: 0,
      e: "Obligate intracellular bacteria require cell culture; diagnosis also relies on molecular and serological methods."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "applied",
      q: "A bacterium grows extremely slowly in culture and is an obligate intracellular organism. Which approach is most appropriate for diagnosis?",
      o: ["Molecular and serological methods", "Simple staining of a smear only", "Lawn culture on blood agar", "Pour plate viable counts of samples"],
      a: 0,
      e: "For slow-growing, uncultivable or obligate intracellular bacteria, diagnosis relies on molecular and serological methods."
    },

    /* ---------- CULTURE MEDIA ---------- */
    {
      t: "Culture media", s: "Unit 2", d: "core",
      q: "Culture media are best defined as:",
      o: ["Organic or synthetic substances supporting growth", "Sterile water used to dilute clinical specimens", "Antibiotics added to kill contaminating organisms", "Solutions used only for staining bacteria on slides"],
      a: 0,
      e: "Culture media provide the biophysical and biochemical factors necessary for growth, a surface, moisture and an appropriate pH."
    },
    {
      t: "Culture media", s: "Unit 2", d: "core",
      q: "Which is NOT a component of culture media as described in the lecture?",
      o: ["Amino-nitrogen base", "Buffered salts", "Indicator dyes", "Antibiotic discs"],
      a: 3,
      e: "Media components include amino-nitrogen bases, supplemental growth factors, energy sources, buffered salts, mineral salts, selective agents, indicator dyes and gelling agents. Antibiotic discs are for susceptibility testing."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "Peptone and protein hydrolysates in culture media serve primarily as:",
      o: ["Amino-nitrogen and carbon sources", "Buffers that stabilise the medium pH", "Indicator dyes for pH change", "Gelling agents such as agar"],
      a: 0,
      e: "The amino-nitrogen base (peptone, protein hydrolysate) provides carbon sources for energy."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "Phosphates, acetates and citrates are included in media mainly to:",
      o: ["Prevent large changes in pH", "Provide iron for growth", "Solidify the medium with agar", "Indicate fermentation reactions"],
      a: 0,
      e: "Buffered salts such as phosphates, acetates and citrates prevent excessive changes in pH."
    },
    {
      t: "Culture media", s: "Unit 2", d: "core",
      q: "Phenol red, neutral red and bromocresol purple are examples of:",
      o: ["Selective agents", "Indicator dyes", "Gelling agents", "Energy sources"],
      a: 1,
      e: "These are indicator dyes that reveal pH changes following fermentation or decarboxylation."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "A medium is solidified with 1–3% agar. This concentration is typical of:",
      o: ["Liquid media", "Solid media", "Semi-solid media", "Transport media"],
      a: 1,
      e: "Solid media contain 1–3% agar; semi-solid media contain 0.2–0.5% agar."
    },
    {
      t: "Culture media", s: "Unit 2", d: "core",
      q: "Semi-solid media containing 0.2–0.5% agar are particularly useful for:",
      o: ["Demonstrating bacterial motility", "Producing vaccines against viruses", "Isolating viruses from cell cultures", "Determining antibiotic MIC"],
      a: 0,
      e: "Semi-solid media demonstrate bacterial motility and cultivate microaerophilic bacteria; examples include Stuart's and Amies media."
    },
    {
      t: "Culture media", s: "Unit 2", d: "core",
      q: "A major disadvantage of liquid media is that:",
      o: ["They cannot support growth of fastidious organisms", "Colonies do not form, so isolation is difficult", "They cannot be used for fermentation studies", "They cannot be used for blood culture"],
      a: 1,
      e: "Bacteria grow uniformly in broth, producing turbidity; no discrete colonies form, making identification and pure culture isolation difficult."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "Nutrient broth consists of:",
      o: ["Peptone, meat extract and NaCl", "Blood, serum and egg", "Lactose, bile salts and phenol red", "Glucose, lactose and sucrose"],
      a: 0,
      e: "Nutrient broth consists of peptone, meat extract and NaCl; nutrient agar is nutrient broth plus 2% agar."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "Nutrient agar is best described as:",
      o: ["Nutrient broth plus 2% agar", "Peptone water plus blood", "MacConkey agar without lactose", "A synthetic defined medium"],
      a: 0,
      e: "Nutrient agar is nutrient broth with 2% agar added; both are examples of simple (basal) media."
    },
    {
      t: "Culture media", s: "Unit 2", d: "core",
      q: "A medium prepared from pure chemical substances whose exact composition is known is called:",
      o: ["Complex (undefined) medium", "Synthetic (defined) medium", "Enriched (blood) medium", "Selective (inhibitory) medium"],
      a: 1,
      e: "Synthetic (defined) media are prepared from pure chemicals, so the exact composition is known. Peptone water is given as an example."
    },
    {
      t: "Culture media", s: "Unit 2", d: "core",
      q: "Blood agar and chocolate agar are classed as:",
      o: ["Enriched media", "Synthetic media", "Transport media", "Anaerobic media"],
      a: 0,
      e: "Enriched media are supplemented with proteins such as blood, serum or egg to promote fastidious organisms and to culture sterile body fluids such as blood and CSF."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "Hemolysis on blood agar is useful primarily for:",
      o: ["Primary identification of microorganisms", "Quantifying viable bacterial counts", "Transporting specimens to the laboratory", "Testing citrate utilisation by enteric bacteria"],
      a: 0,
      e: "Enriched media such as blood agar allow primary identification of microorganisms, for example by the pattern of hemolysis."
    },
    {
      t: "Culture media", s: "Unit 2", d: "core",
      q: "Selective media are made selective by all of the following EXCEPT:",
      o: ["Addition of antibiotics", "Addition of dyes or chemicals", "Alteration of pH", "Addition of blood or serum"],
      a: 3,
      e: "Selective media use antibiotics, dyes, chemicals or pH alteration to inhibit unwanted microbes. Blood/serum enrichment is not a selective mechanism."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "MacConkey's medium is selective for:",
      o: ["Gram-negative bacteria", "Gram-positive bacteria", "Mycobacterium tuberculosis", "Vibrio cholerae"],
      a: 0,
      e: "MacConkey's medium selects for Gram-negative bacteria. TCBS selects Vibrio cholerae and LJ medium for M. tuberculosis."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "TCBS agar is the selective medium for:",
      o: ["Salmonella typhi", "Vibrio cholerae", "Staphylococci", "Corynebacteria"],
      a: 1,
      e: "TCBS (thiosulfate-citrate-bile salts-sucrose) agar is selective for Vibrio cholerae."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "Löwenstein–Jensen (LJ) medium is used to isolate:",
      o: ["Mycobacterium tuberculosis", "Neisseria gonorrhoeae", "Vibrio cholerae serotype O1", "Streptococcus pyogenes"],
      a: 0,
      e: "LJ medium is the selective medium for Mycobacterium tuberculosis."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "Mannitol salt agar is selective for:",
      o: ["Gram-positive bacteria, mainly staphylococci", "Gram-negative enteric bacilli such as E. coli", "Vibrio cholerae in alkaline peptone water", "Mycobacteria such as M. tuberculosis"],
      a: 0,
      e: "Mannitol salt agar selects Gram-positive bacteria, particularly staphylococci, because of its high salt concentration."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "Wilson and Blair medium is used for isolation of:",
      o: ["Salmonella typhi", "Vibrio cholerae", "Mycobacterium tuberculosis", "Legionella pneumophila"],
      a: 0,
      e: "Wilson and Blair medium is selective for S. typhi. SSA is used for enteric pathogens including Salmonella and Shigella."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "Potassium tellurite medium is selective for:",
      o: ["Diphtheria bacilli", "Staphylococcus aureus", "Vibrio cholerae", "Salmonella typhi"],
      a: 0,
      e: "Potassium tellurite medium is used for diphtheria bacilli (Corynebacterium diphtheriae)."
    },
    {
      t: "Culture media", s: "Unit 2", d: "core",
      q: "Enrichment media are:",
      o: ["Liquid selective media that enrich small numbers", "Solid media that differentiate lactose fermenters", "Media used to transport specimens to the laboratory", "Media that contain no nutrients at all"],
      a: 0,
      e: "Enrichment media are liquid selective media that permit growth of desired bacteria present in low numbers while inhibiting unwanted bacteria."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "Selenite F broth is used for isolation of:",
      o: ["Salmonella and Shigella", "Vibrio cholerae serotype O1", "Staphylococcus aureus", "Clostridium botulinum"],
      a: 0,
      e: "Selenite F broth is an enrichment medium for Salmonella and Shigella. Alkaline peptone water enriches Vibrio cholerae."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "Alkaline peptone water is an enrichment medium for:",
      o: ["Vibrio cholerae", "Salmonella typhi", "Mycobacterium tuberculosis", "Streptococcus pyogenes"],
      a: 0,
      e: "Alkaline peptone water is used for enrichment and isolation of Vibrio cholerae."
    },
    {
      t: "Culture media", s: "Unit 2", d: "core",
      q: "Differential or indicator media are designed to:",
      o: ["Inhibit the growth of all but one species", "Differentiate bacteria by visible changes", "Transport specimens without drying them out", "Grow only anaerobic bacteria in jars"],
      a: 1,
      e: "Differential media allow more than one microorganism to grow but differentiate them by visible changes such as colony colour."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "On mannitol salt agar, mannitol fermentation is indicated by:",
      o: ["Yellow colonies", "Black colonies", "Pink colonies", "Green colonies"],
      a: 0,
      e: "Mannitol fermentation produces acid, changing the indicator and giving yellow colonies."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "On MacConkey's medium, pink colonies arise due to:",
      o: ["Lactose utilisation", "Urease production", "H₂S production", "Gelatin liquefaction"],
      a: 0,
      e: "Lactose utilisation produces acid, which turns the neutral red indicator pink in MacConkey's medium."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "Urease production on Christensen's urea medium is indicated by:",
      o: ["Bright pink colour", "Black colour in the medium", "Yellow colour", "Gas bubbles only"],
      a: 0,
      e: "Urease splits urea to ammonia, raising the pH and producing a bright pink colour on Christensen's medium."
    },
    {
      t: "Culture media", s: "Unit 2", d: "core",
      q: "Transport media are designed to:",
      o: ["Support massive growth of contaminants", "Maintain viability and prevent desiccation", "Differentiate lactose-fermenting bacteria", "Select for mycobacteria such as M. tuberculosis"],
      a: 1,
      e: "Transport media maintain viability, prevent desiccation and inhibit overgrowth of unwanted bacteria during transport to the laboratory."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "Cary Blair medium is used to transport:",
      o: ["Fecal samples", "Streptococci", "Blood cultures", "CSF"],
      a: 0,
      e: "Cary Blair medium transports fecal samples; Pike's medium is for streptococci and Amies medium is a general transport medium."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "Pike's medium is used for transport of:",
      o: ["Streptococci", "Vibrio cholerae", "Anaerobes", "Mycobacteria"],
      a: 0,
      e: "Pike's medium is the transport medium for streptococci."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "Robertson's cooked meat medium is used for isolation of:",
      o: ["Clostridium species", "Staphylococcus aureus", "E. coli", "Vibrio cholerae"],
      a: 0,
      e: "Robertson's cooked meat medium is an anaerobic medium used for isolation of Clostridium species."
    },
    {
      t: "Culture media", s: "Unit 2", d: "core",
      q: "Anaerobic media contain reducing substances such as:",
      o: ["Glucose, thioglycollate and cysteine", "Lactose, sucrose and phenol red indicator", "Bile salts, crystal violet and azide", "Blood, serum and egg yolk"],
      a: 0,
      e: "Anaerobic media contain reducing substances (glucose, thioglycollate, ascorbic acid, cysteine, iron filings) that lower the oxygen content."
    },
    {
      t: "Culture media", s: "Unit 2", d: "applied",
      q: "Sodium thioglycollate in thioglycollate medium serves to:",
      o: ["Maintain a low oxygen environment", "Provide lactose as a carbon source", "Inhibit Gram-positive bacteria", "Indicate the pH of the medium"],
      a: 0,
      e: "Sodium thioglycollate is a reducing agent that maintains low oxygen conditions, allowing anaerobes to grow."
    },

    /* ---------- CULTURE METHODS ---------- */
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "The streak plate method is used primarily to:",
      o: ["Obtain bacteria in pure culture", "Estimate viable counts in a sample", "Demonstrate bacterial motility", "Test for gelatin liquefaction"],
      a: 0,
      e: "Streak culture distributes the inoculum thinly over a plate with a loop to isolate bacteria in pure culture from clinical samples."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "Which of the following is NOT a type of streaking technique?",
      o: ["Quadrant streaking", "T-streaking", "Zig-zag streaking", "Stab streaking"],
      a: 3,
      e: "Streaking types include quadrant, T-, continuous, radiant and zig-zag streaking. Stab culture is a separate method."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "applied",
      q: "Lawn culture is particularly useful for:",
      o: ["Antibiotic sensitivity testing and vaccines", "Isolating single colonies from mixed cultures", "Estimating viable counts in urine samples", "Demonstrating gelatin liquefaction"],
      a: 0,
      e: "Lawn culture provides uniform surface growth and is used for antibiotic sensitivity testing, antigen/vaccine preparation and bacteriophage typing."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "A stroke culture is made in:",
      o: ["Tubes containing agar slope or slant", "Petri dishes flooded with suspension", "Cooked meat medium", "Gelatin stabbed with a straight wire"],
      a: 0,
      e: "Stroke culture is made on an agar slope/slant and provides pure growth for slide agglutination, biochemical and other diagnostic tests."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "applied",
      q: "A stab culture is prepared by:",
      o: ["Puncturing the medium with a straight wire", "Flooding the plate with a liquid suspension", "Streaking the surface with a loop", "Pouring molten agar over a specimen"],
      a: 0,
      e: "Stab culture is prepared by puncturing a suitable medium with a long straight wire; it is used for gelatin liquefaction, oxygen requirements and stock cultures."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "applied",
      q: "Which culture method is used for quantitative urine cultures and viable counts?",
      o: ["Pour plate method", "Streak plate method", "Lawn culture", "Stroke culture"],
      a: 0,
      e: "The pour plate method isolates organisms from liquid specimens and estimates viable bacterial counts, including quantitative urine cultures."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "applied",
      q: "Blood culture and sterility testing are carried out using:",
      o: ["Liquid culture", "Stab culture", "Lawn culture", "Pour plate culture"],
      a: 0,
      e: "Liquid culture is used for blood culture, sterility tests, biochemical examination and when large yields of bacteria are required."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "Specimens cultured for anaerobes include all of the following EXCEPT:",
      o: ["Abscesses", "Deep wounds", "Dead tissue", "Midstream urine"],
      a: 3,
      e: "Anaerobe specimens include abscesses, blood, CSF, bites, deep wounds and dead tissues. Midstream urine is not listed."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "Biochemical methods for bacterial identification are based on:",
      o: ["Enzymes and metabolic waste products", "Colony colour on agar alone", "Cell wall thickness and shape", "Motility in a stab culture medium only"],
      a: 0,
      e: "Biochemical methods characterise enzymes and metabolic waste; acidic or alkaline waste can be detected with a colorimetric pH indicator."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "Which set contains only enzyme-detection tests?",
      o: ["Catalase, coagulase, urease, oxidase", "TSI, Voges–Proskauer, citrate, glucose fermentation", "Gram stain, Ziehl–Neelsen, capsule stain", "Streak, lawn, stab"],
      a: 0,
      e: "Catalase, coagulase, urease, oxidase, indole and nitrate reduction are enzyme-detection tests. TSI, Voges–Proskauer, citrate and glucose fermentation assess carbohydrate metabolism."
    },

    /* ---------- BIOCHEMICAL TESTS ---------- */
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "In the catalase test, a positive result is indicated by:",
      o: ["Bubbles on adding hydrogen peroxide", "A pink colour change in the medium", "A black precipitate in the tube", "Coagulation of citrated plasma"],
      a: 0,
      e: "Catalase breaks down hydrogen peroxide to water and oxygen, producing visible bubbles."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "Which organism is catalase-positive?",
      o: ["Staphylococcus aureus", "Streptococcus pyogenes", "Enterococcus faecalis", "Lactococcus lactis"],
      a: 0,
      e: "Staphylococci, micrococci, Listeria, Corynebacterium and Enterobacteriaceae are catalase-positive; streptococci, E. faecalis and lactococci are catalase-negative."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "The coagulase test is used mainly to differentiate:",
      o: ["S. aureus from other staphylococci", "E. coli from Klebsiella pneumoniae", "Salmonella from Shigella flexneri", "Vibrio cholerae from Campylobacter jejuni"],
      a: 0,
      e: "Coagulase testing identifies coagulase-producing S. aureus and separates it from coagulase-negative staphylococci such as S. epidermidis."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "Coagulase produces a positive test by:",
      o: ["Converting fibrinogen to fibrin", "Splitting urea into ammonia and CO₂", "Oxidising cytochrome oxidase", "Hydrolysing tryptophan to indole"],
      a: 0,
      e: "Coagulase converts soluble fibrinogen to insoluble fibrin, causing plasma to clot."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "Bound coagulase differs from free coagulase in that bound coagulase:",
      o: ["Is wall-bound and reacts with fibrinogen", "Requires CRF to form an active complex", "Is produced only by beta-haemolytic streptococci", "Is an intracellular enzyme of staphylococci"],
      a: 0,
      e: "Bound coagulase is attached to the cell wall and reacts directly with fibrinogen; free coagulase forms a complex with CRF and reacts indirectly."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "Urease splits urea into:",
      o: ["Ammonia, carbon dioxide and water", "Indole, pyruvic acid and ammonia gas", "Nitrite and water", "Fibrin and water"],
      a: 0,
      e: "Urease splits urea into NH₃, CO₂ and H₂O, producing alkaline conditions."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "Which organism is urease-positive?",
      o: ["Proteus vulgaris", "Salmonella typhi", "Providencia", "Escherichia coli"],
      a: 0,
      e: "Proteus vulgaris, Helicobacter pylori, Klebsiella pneumoniae and Enterobacter are urease-positive. S. typhi and Providencia are negative."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "Which organism is urease-NEGATIVE?",
      o: ["Helicobacter pylori", "Klebsiella pneumoniae", "Proteus vulgaris", "Salmonella typhi"],
      a: 3,
      e: "Salmonella typhi and Providencia are urease-negative; the other options are urease-positive."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "The oxidase test detects the ability of microbes to produce:",
      o: ["Cytochrome oxidase", "Catalase enzyme", "Coagulase enzyme", "Tryptophanase enzyme"],
      a: 0,
      e: "Cytochrome oxidase catalyses oxidation of reduced cytochrome by O₂, forming H₂O and H₂O₂. Kovacs oxidase reagent is used."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "Which organism is oxidase-POSITIVE?",
      o: ["Pseudomonas aeruginosa", "Escherichia coli", "Salmonella typhi", "Klebsiella pneumoniae"],
      a: 0,
      e: "Pseudomonas, Neisseria, Vibrio, Campylobacter and Brucella are oxidase-positive; Enterobacteriaceae are oxidase-negative."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "Which group is uniformly oxidase-NEGATIVE?",
      o: ["Enterobacteriaceae", "Pseudomonadaceae", "Neisseriaceae family", "Vibrionaceae family"],
      a: 0,
      e: "Enterobacteriaceae are oxidase-negative. Pseudomonas, Neisseria, Vibrio and Campylobacter are oxidase-positive."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "The indole test determines the ability of a microbe to:",
      o: ["Split indole from tryptophan", "Reduce nitrate to nitrogen gas", "Ferment citrate", "Liquefy gelatin"],
      a: 0,
      e: "Tryptophanase hydrolyses tryptophan to indole, pyruvic acid and ammonia. Ehrlich's or Kovac's reagent is used."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "Which organism is indole-POSITIVE?",
      o: ["Escherichia coli", "Klebsiella pneumoniae", "Salmonella typhi", "Proteus mirabilis"],
      a: 0,
      e: "E. coli, Proteus vulgaris, Citrobacter and K. oxytoca are indole-positive. Salmonella, Klebsiella, Enterobacter and P. mirabilis are negative."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "Which organism is indole-NEGATIVE?",
      o: ["Proteus mirabilis", "Escherichia coli", "Proteus vulgaris", "Citrobacter freundii"],
      a: 0,
      e: "Proteus mirabilis is indole-negative, unlike P. vulgaris, E. coli and Citrobacter."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "Pseudomonas aeruginosa in the nitrate reduction test reduces nitrate to:",
      o: ["Nitrogen gas", "Nitrite only", "Ammonia", "Nitrate remains unchanged"],
      a: 0,
      e: "P. aeruginosa reduces nitrate to nitrogen gas, while E. coli reduces nitrate to nitrite. Acinetobacter baumannii is negative."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "The citrate utilisation test is positive for:",
      o: ["Klebsiella pneumoniae", "Escherichia coli", "Salmonella typhi and S. paratyphi", "Proteus mirabilis"],
      a: 0,
      e: "Klebsiella pneumoniae is citrate-positive; E. coli is citrate-negative."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "Triple Sugar Iron (TSI) agar contains which three sugars?",
      o: ["Glucose, lactose and sucrose", "Glucose, maltose and sucrose", "Lactose, sucrose and mannitol", "Glucose, lactose and mannitol"],
      a: 0,
      e: "TSI contains glucose, lactose and sucrose, plus ferrous sulfate, sodium thiosulphate, phenol red and peptone."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "A yellow slant and yellow butt on TSI agar indicates:",
      o: ["Lactose fermentation", "Non-lactose fermentation", "Non-fermentation", "H₂S production"],
      a: 0,
      e: "Yellow slant/yellow butt indicates lactose fermentation. Pink slant/yellow butt indicates non-lactose fermenters and pink slant/no colour change indicates non-fermenters."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "A pink slant with a yellow butt on TSI agar is typical of:",
      o: ["Non-lactose fermenters", "Lactose fermenters", "Non-fermenters", "Organisms producing only H₂S"],
      a: 0,
      e: "A pink slant with a yellow butt indicates non-lactose fermenters, which ferment glucose only."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "Black colour in TSI agar indicates:",
      o: ["H₂S production", "Gas production", "Lactose fermentation", "Citrate utilisation"],
      a: 0,
      e: "Black colour results from H₂S production; gas production appears as bubbles or cracks in the medium."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "The pH indicator used in TSI agar is:",
      o: ["Phenol red", "Methyl red", "Bromothymol blue", "Neutral red"],
      a: 0,
      e: "Phenol red is the pH indicator in TSI agar, changing colour with acid production from sugar fermentation."
    },

    /* ---------- PATHOGENICITY & VIRULENCE ---------- */
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "A parasite is best defined as an organism that:",
      o: ["Lives in or on a host and depends on it", "Always kills its host eventually", "Only lives in soil and water", "Cannot cause disease in humans or animals"],
      a: 0,
      e: "Parasites live on or within a host organism, are metabolically dependent on it, and cause disease."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "Infection is defined as:",
      o: ["A parasite growing within or on a host", "Any contact between a microbe and a host", "The presence of toxins in the blood", "A disease with clear clinical signs"],
      a: 0,
      e: "Infection is a parasite growing and multiplying within/on a host; it may or may not result in overt infectious disease."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "An organism that is part of normal flora and causes disease only when it gains access to other tissue sites or the host is immunocompromised is a:",
      o: ["Primary pathogen", "Opportunistic pathogen", "Commensal only", "Obligate intracellular parasite"],
      a: 1,
      e: "Opportunistic pathogens may be part of normal flora and cause disease when they gain access to other sites or the host is immunocompromised. Primary pathogens cause disease by direct interaction with a healthy host."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "Pathogenicity refers to:",
      o: ["The ability of a parasite to cause disease", "The degree of damage caused to host tissues", "The ability to survive outside a host", "The number of organisms in a host"],
      a: 0,
      e: "Pathogenicity is the ability of a parasite to cause disease. Virulence is the degree or intensity of pathogenicity."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "Virulence is best defined as:",
      o: ["The degree or intensity of pathogenicity", "The ability to cause disease in any host", "The presence of toxins only", "The mode of transmission between hosts"],
      a: 0,
      e: "Virulence is the degree or intensity of pathogenicity, determined by pathogen characteristics such as adherence, colonisation and invasion."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "Infections passed from animals to humans are termed:",
      o: ["Zoonoses", "Nosocomial infections", "Opportunistic infections", "Iatrogenic infections"],
      a: 0,
      e: "Zoonoses are infections passed from animal to human. A reservoir is the natural environmental location where a pathogen normally resides."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "The natural environmental location in which a pathogen normally resides is its:",
      o: ["Reservoir", "Vector", "Host", "Portal of entry"],
      a: 0,
      e: "A reservoir is the natural environmental location in which the pathogen normally resides; sources may be animate (humans, animals) or inanimate (water, soil, food)."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "Which of the following is an objective change in the body that can be directly observed?",
      o: ["A sign", "A symptom", "A syndrome", "A prodrome"],
      a: 0,
      e: "Signs are objective changes that can be directly observed; symptoms are subjective changes experienced by the patient. A syndrome is a set of characteristic signs and symptoms."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "The period after pathogen entry but before signs and symptoms appear is the:",
      o: ["Incubation period", "Prodromal stage", "Period of illness", "Convalescence"],
      a: 0,
      e: "Incubation is the period after pathogen entry before signs and symptoms appear. The prodromal stage is the onset of signs/symptoms, not clear enough for diagnosis."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "During which stage of an infectious disease are signs and symptoms most severe and more specific?",
      o: ["Incubation period", "Prodromal stage", "Period of illness", "Convalescence"],
      a: 2,
      e: "The period of illness is when the disease is most severe and signs and symptoms are more specific. Convalescence is when they begin to disappear."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "Toxigenicity refers to:",
      o: ["The ability to produce toxins", "Diseases caused by preformed toxin", "Toxins in the blood", "The ability to invade tissues"],
      a: 0,
      e: "Toxigenicity is the ability to produce toxins. Intoxication is disease resulting from a preformed toxin, and toxemia is toxins in the blood."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "A disease resulting from entry of a specific preformed toxin into the host is called:",
      o: ["Toxemia", "Intoxication", "Bacteremia with fever", "Septicemia"],
      a: 1,
      e: "Intoxication results from entry of a preformed toxin. Toxemia is the condition caused by toxins in the blood."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "The presence of viable bacteria in the blood is termed:",
      o: ["Bacteremia", "Septicemia", "Toxemia", "Viremia"],
      a: 0,
      e: "Bacteremia is the presence of viable bacteria in blood; septicemia is the presence of pathogens or their toxins in blood."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "Virulence factors determine the degree to which a pathogen causes:",
      o: ["Damage, invasion and infectivity", "Only the presence of fever", "Only adhesion to host cell surfaces", "Only the production of toxins"],
      a: 0,
      e: "Virulence factors determine the degree of damage, invasion and infectivity; virulence is determined in part by ability to survive outside the host."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "Adherence is mediated by special molecules called:",
      o: ["Adhesins", "Toxoids", "Opsonins", "Antitoxins"],
      a: 0,
      e: "Adhesins mediate adherence. Pili and fimbriae are adherence structures that bind complementary receptors on host cells."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "Pili and fimbriae promote infection by:",
      o: ["Binding complementary host cell receptors", "Producing endotoxin in the cell wall", "Digesting host proteins with secreted enzymes", "Preventing phagocytosis by neutrophils"],
      a: 0,
      e: "Pili and fimbriae are adhesion molecules on the bacterial surface that bind complementary receptors on host cells, allowing colonisation."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "Colonisation is best described as:",
      o: ["Microbial reproduction on or in the host", "Invasion of adjacent host tissues", "Presence of toxins in the blood", "Destruction of host cells and tissues"],
      a: 0,
      e: "Colonisation is a site of microbial reproduction on or within the host and does not necessarily result in tissue invasion or damage."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "Invasiveness refers to the ability of a pathogen to:",
      o: ["Spread to adjacent tissues", "Produce toxins and enzymes", "Adhere to host cells", "Survive for long outside the host"],
      a: 0,
      e: "Invasiveness is the ability to spread to adjacent tissues. Penetration may be active (lytic substances) or passive (wounds, bites)."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "Which is an example of PASSIVE penetration?",
      o: ["A skin wound allowing organism entry", "Degradation of host basement membrane by bacterial enzymes", "Disruption of host cell surface by toxins", "Active invasion through the intestinal lining"],
      a: 0,
      e: "Passive penetration occurs through skin lesions, insect bites or wounds. Active penetration uses lytic substances attacking the extracellular matrix and basement membranes."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "Which organism produces many virulence factors but is described as non-invasive?",
      o: ["Clostridium tetani", "Bacillus anthracis", "Yersinia pestis", "Streptococcus pyogenes"],
      a: 0,
      e: "Clostridium tetani produces several virulence factors but is non-invasive. B. anthracis and Y. pestis are highly invasive."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "Which organism is described as highly invasive and a cause of plague?",
      o: ["Yersinia pestis", "Clostridium tetani", "Staphylococcus epidermidis", "Vibrio cholerae"],
      a: 0,
      e: "Yersinia pestis (plague) produces many virulence factors and is highly invasive, similar to Bacillus anthracis."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "Which mechanism helps a pathogen resist host defences by preventing phagocytosis?",
      o: ["Capsule production", "Toxin production", "Adhesin expression", "Citrate utilisation"],
      a: 0,
      e: "Capsules prevent phagocytosis. Other evasion mechanisms include antigenic variation, decoy proteins, proteases and intracellular survival."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "A pathogen repeatedly changes its surface antigenic sites. This evasion strategy is called:",
      o: ["Antigenic variation", "Opsonisation by antibody", "Colonisation", "Toxigenicity"],
      a: 0,
      e: "Mutations that change antigenic sites or alter antigen expression (downregulation or phase variation) allow the pathogen to evade immune recognition."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "Production of decoy proteins by a pathogen serves to:",
      o: ["Bind neutralising antibodies", "Increase phagocytosis by macrophages", "Enhance complement-mediated lysis", "Promote the release of toxins"],
      a: 0,
      e: "Decoy proteins bind available neutralising antibodies, diverting the immune response away from the pathogen."
    },

    /* ---------- TOXINS ---------- */
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "Exotoxins are best characterised as:",
      o: ["Soluble, heat-labile proteins secreted by the cell", "Heat-stable lipopolysaccharides of the cell wall", "Intracellular structural components of the cell", "Non-immunogenic capsular polysaccharides"],
      a: 0,
      e: "Exotoxins are soluble, heat-labile proteins secreted into the surroundings; they are highly immunogenic and can be inactivated to toxoids."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "Exotoxin genes are usually located in:",
      o: ["Plasmids or prophage DNA", "Mitochondrial DNA", "Ribosomal RNA genes", "Capsular polysaccharide genes"],
      a: 0,
      e: "Exotoxins are usually synthesised by specific bacteria whose toxin genes are carried on plasmids or prophage DNA."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "Exotoxins can be chemically inactivated to form:",
      o: ["Toxoids", "Endotoxins", "Antitoxins", "Adhesins"],
      a: 0,
      e: "Chemically inactivated exotoxins form immunogenic toxoids, such as tetanus toxoid, which are used for immunisation."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "In AB exotoxins, the B subunit:",
      o: ["Binds to the target cell", "Produces the toxic effect", "Inactivates antibodies", "Forms the capsule"],
      a: 0,
      e: "The A subunit is responsible for the toxic effect; the B subunit binds the toxin to a specific target cell."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "Superantigens stimulate approximately what proportion of T cells?",
      o: ["1%", "10%", "30%", "100%"],
      a: 2,
      e: "Superantigens stimulate about 30% of T cells, causing overexpression and release of cytokines, and failure of multiple host organs."
    },
    {
      t: "Toxins", s: "Unit 3", d: "applied",
      q: "Which is an example of a superantigen?",
      o: ["Staphylococcal enterotoxin B", "Tetanus toxoid vaccine", "Cholera toxin of V. cholerae", "Diphtheria toxin of C. diphtheriae"],
      a: 0,
      e: "Staphylococcal enterotoxin B is the superantigen named in the lecture."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "Endotoxins are chemically:",
      o: ["Lipopolysaccharides of Gram-negative walls", "Heat-labile proteins with enzymatic action", "Polypeptide exotoxins of Gram-positive cocci", "Steroid compounds of fungal origin"],
      a: 0,
      e: "Endotoxins are heat-stable lipopolysaccharide components of Gram-negative cell walls, toxic in nanogram amounts and weakly immunogenic."
    },
    {
      t: "Toxins", s: "Unit 3", d: "applied",
      q: "Which statement about endotoxins is TRUE?",
      o: ["They are heat-stable and similar whatever the source", "They are heat-labile proteins of exotoxins", "They are highly immunogenic and form toxoids", "They are secreted actively by living Gram-positive cells"],
      a: 0,
      e: "Endotoxins are heat-stable, generally similar despite source, weakly immunogenic and cause general systemic effects."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "Systemic effects of endotoxins include all of the following EXCEPT:",
      o: ["Fever", "Weakness and diarrhoea", "Intestinal haemorrhage and fibrinolysis", "Flaccid paralysis"],
      a: 3,
      e: "Endotoxins cause fever, weakness, diarrhoea, inflammation, intestinal haemorrhage and fibrinolysis. Flaccid paralysis is characteristic of tetanospasmin's counterpart, botulinum toxin."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "Aflatoxin, a carcinogenic mycotoxin, is produced by:",
      o: ["Aspergillus flavus and A. parasiticus", "Stachybotrys chartarum", "Claviceps purpurea (ergot)", "Penicillium notatum and P. chrysogenum"],
      a: 0,
      e: "Aspergillus flavus and A. parasiticus produce carcinogenic aflatoxin, a common contaminant of food crops."
    },
    {
      t: "Toxins", s: "Unit 3", d: "applied",
      q: "Satratoxins, which damage tissues, are produced by:",
      o: ["Stachybotrys", "Aspergillus flavus", "Claviceps purpurea", "Streptomyces erythraeus"],
      a: 0,
      e: "Stachybotrys produces tissue-damaging satratoxins."
    },
    {
      t: "Toxins", s: "Unit 3", d: "applied",
      q: "Lysergic acid (LSD) is produced by:",
      o: ["Claviceps purpurea (ergot)", "Aspergillus parasiticus and A. flavus", "Stachybotrys chartarum", "Penicillium griseofulvum"],
      a: 0,
      e: "Claviceps purpurea (ergot) produces the hallucinogen lysergic acid (LSD)."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "Mycotoxins are best described as:",
      o: ["Secondary metabolites of fungi in food crops", "Primary metabolites of bacteria and yeasts", "Antibiotics used clinically against bacteria", "Protein exotoxins of Gram-positive bacteria"],
      a: 0,
      e: "Mycotoxins are secondary metabolites of fungi and common contaminants of food crops."
    },

    /* ---------- TRANSMISSION & HOST FACTORS ---------- */
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "Which of the following is NOT one of the five main modes of transmission?",
      o: ["Airborne", "Contact", "Vehicle", "Genetic"],
      a: 3,
      e: "The five main modes are airborne, contact, vehicle, vector-borne and vertical transmission."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "applied",
      q: "According to the lecture, pathogens transmitted by direct contact tend to be:",
      o: ["Less virulent", "Highly virulent", "Non-pathogenic", "Antibiotic-resistant"],
      a: 0,
      e: "The lecture states direct contact is associated with less virulent pathogens, while vector-borne pathogens are highly virulent in the human host but relatively benign in the vector."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "applied",
      q: "A pathogen that is highly virulent in humans but relatively benign in its vector is most likely transmitted by:",
      o: ["Vectors", "Direct contact", "Vertical transmission", "Fomites"],
      a: 0,
      e: "Vector-borne pathogens are described as highly virulent in the human host and relatively benign in the vector."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "Tropism refers to:",
      o: ["Requirement to contact appropriate host tissue", "The ability to produce powerful toxins", "The rate of bacterial growth in broth", "Resistance to antibiotics and disinfectants"],
      a: 0,
      e: "Tropism is the requirement for a pathogen to contact appropriate host tissue, determined by specific cell surface receptors."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "The infectious dose 50 (ID50) is the number of pathogens that:",
      o: ["Infect 50% of an experimental host group", "Kill 50% of the experimental animals", "Are killed by 50% of an antibiotic dose", "Cause disease within 50 days"],
      a: 0,
      e: "ID50 is the number of pathogens that will infect 50% of an experimental group of hosts in a specified time. LD50 is the dose that kills 50% of experimental animals."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "applied",
      q: "The lethal dose 50 (LD50) is:",
      o: ["The dose that kills 50% of experimental animals", "The dose that infects 50% of all hosts", "The dose that is lethal to all animals exposed", "The dose causing 50% antibiotic resistance"],
      a: 0,
      e: "LD50 is the dose that kills 50% of experimental animals within a specified period."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "Pathogens that grow and multiply within cells are called:",
      o: ["Intracellular pathogens", "Extracellular pathogens", "Facultative pathogens", "Opportunistic pathogens"],
      a: 0,
      e: "Intracellular pathogens grow and multiply within cells. Facultative intracellular pathogens can grow within or outside cells; obligate intracellular pathogens only grow inside cells."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "applied",
      q: "A pathogen that can grow both within and outside host cells is a:",
      o: ["Facultative intracellular pathogen", "Obligate intracellular pathogen", "Extracellular pathogen only", "Strictly extracellular non-pathogen"],
      a: 0,
      e: "Facultative intracellular pathogens grow within or outside cells; obligate intracellular pathogens grow only inside cells."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "Host susceptibility depends mainly on:",
      o: ["Host defence mechanisms and pathogen pathogenicity", "The patient's blood group and rhesus factor", "The mode of transmission and dose only", "The pathogen's Gram reaction and shape only"],
      a: 0,
      e: "The two main factors are host defence mechanisms and pathogen pathogenicity. Nutrition, genetic predisposition and stress also play a role."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "applied",
      q: "All of the following contribute to host susceptibility EXCEPT:",
      o: ["Nutritional status", "Genetic predisposition and age", "Stress and anxiety", "Bacterial colony colour"],
      a: 3,
      e: "Nutrition, genetic predisposition and stress modulate host susceptibility. Colony colour is a laboratory identification feature, not a host factor."
    },

    /* ---------- TREMATODES ---------- */
    {
      t: "Trematodes", s: "Unit 4", d: "core",
      q: "Helminths are best described as:",
      o: ["Eukaryotic multicellular parasites of living hosts", "Prokaryotic unicellular organisms such as bacteria", "Acellular viruses without metabolism", "Fungal secondary metabolites and spores"],
      a: 0,
      e: "Helminths are eukaryotic multicellular parasites that feed on living hosts, causing weakness and disease; they may lack a digestive system and have reduced locomotion."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "core",
      q: "Which two phyla contain the medically important helminths?",
      o: ["Platyhelminthes and Nemathelminthes", "Mollusca and Annelida phyla", "Protozoa and Cestoda classes", "Arthropoda and Nematomorpha phyla"],
      a: 0,
      e: "The two main groups are Platyhelminthes (flatworms: Cestoda and Trematoda) and Nemathelminthes (Nematoda with subclasses Adenophorea and Secernentea)."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "core",
      q: "Trematodes are commonly known as:",
      o: ["Flukes", "Tapeworms", "Roundworms", "Hookworms"],
      a: 0,
      e: "Trematodes are flukes; cestodes are tapeworms and nematodes are roundworms."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "core",
      q: "Which feature is characteristic of trematodes?",
      o: ["Flattened leaf-like body with two suckers", "Segmented body with a scolex and proglottids", "Cylindrical unsegmented body with a cuticle", "Body divided into proglottids and a scolex"],
      a: 0,
      e: "Trematodes are unsegmented, dorso-ventrally flattened, leaf-like worms with an oral and a ventral sucker. They are oviparous and have no cilia."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "The organs of attachment in trematodes are:",
      o: ["Two muscular cup-shaped suckers", "Four cupped suckers in a row", "A rostellum armed with hooks", "Cutting plates in the buccal capsule"],
      a: 0,
      e: "Trematodes attach by two strong muscular cup-shaped depressions: the oral and ventral (excretory) suckers."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "core",
      q: "The first larval stage of a trematode is the:",
      o: ["Miracidium", "Sporocyst", "Redia", "Cercaria"],
      a: 0,
      e: "Developmental stages are egg → miracidium (first larva) → sporocyst → redia → cercaria → metacercaria."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "Which is the infective stage of flukes, EXCEPT for schistosomes?",
      o: ["Metacercaria", "Miracidium", "Cercaria", "Redia"],
      a: 0,
      e: "Metacercaria is the infective stage of flukes except schistosomes, whose infective stage is the cercaria, which penetrates skin directly."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "The three most significant blood flukes are:",
      o: ["Schistosoma mansoni, S. japonicum and S. haematobium", "Fasciola hepatica, Clonorchis sinensis and Paragonimus westermani", "Taenia solium, T. saginata and Echinococcus", "Ancylostoma duodenale, Necator americanus and Strongyloides"],
      a: 0,
      e: "The most significant trematodes are the blood flukes S. mansoni, S. japonicum and S. haematobium."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "Paragonimus westermani is the:",
      o: ["Lung fluke", "Liver fluke", "Intestinal fluke", "Blood fluke"],
      a: 0,
      e: "Paragonimus westermani is the lung fluke. Fasciola hepatica and Clonorchis sinensis are liver flukes and Fasciolopsis buski is an intestinal fluke."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "Fasciolopsis buski is classified as an:",
      o: ["Intestinal fluke", "Lung fluke", "Blood fluke", "Tapeworm"],
      a: 0,
      e: "Fasciolopsis buski is the intestinal fluke; Fasciola hepatica and Clonorchis sinensis are liver flukes."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "core",
      q: "Schistosomiasis is also known as:",
      o: ["Bilharziasis", "Taeniasis", "Paragonimiasis", "Cysticercosis"],
      a: 0,
      e: "Schistosomiasis is also called bilharziasis/bilharzia, caused by digenetic blood trematodes."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "The egg of Schistosoma haematobium is characterised by:",
      o: ["A terminal spine", "A lateral spine", "A minute blunt projection", "A thick smooth wall with six hooks"],
      a: 0,
      e: "S. haematobium eggs are round at one end with a terminal spine. S. mansoni has a lateral spine and S. japonicum a minute blunt projection."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "A schistosome egg with a conspicuous lateral spine indicates infection with:",
      o: ["Schistosoma mansoni", "S. haematobium", "S. japonicum", "S. intercalatum"],
      a: 0,
      e: "S. mansoni eggs are large, rounded at both ends and have a conspicuous lateral spine. S. intercalatum has a curved or bent terminal spine."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "The egg of Schistosoma japonicum is described as:",
      o: ["Thin-shelled, no operculum, minute projection", "Thick-shelled with a conspicuous lateral spine", "Round with a long terminal spine", "Half the size of S. haematobium with a bent spine"],
      a: 0,
      e: "S. japonicum eggs have a thin shell, no operculum, a ciliated miracidium and a minute blunt projection on the outer surface."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "Adult Schistosoma haematobium worms live in venules of the:",
      o: ["Urinary bladder", "Small intestine", "Large intestine", "Liver"],
      a: 0,
      e: "S. haematobium lives in venules of the urinary bladder, S. japonicum in venules of the small intestine and S. mansoni in venules of the large intestine."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "Adult Schistosoma mansoni worms live in venules of the:",
      o: ["Large intestine", "Small intestine", "Urinary bladder", "Lung"],
      a: 0,
      e: "S. mansoni lives in venules of the large intestine; S. japonicum in small intestinal venules and S. haematobium in bladder venules."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "core",
      q: "The intermediate hosts for Schistosoma species are:",
      o: ["Freshwater snails", "Freshwater crabs", "Mosquitoes", "Fish"],
      a: 0,
      e: "The life cycle is similar in all species except for the use of different freshwater snails as intermediate hosts."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "core",
      q: "In schistosomes, the male worm is characterised by:",
      o: ["Elongated leaf-like body with folded margins", "A segmented strobila with proglottids", "Four cupped suckers on the scolex", "A single terminal oral sucker only"],
      a: 0,
      e: "The male has an elongated leaf-like shape with its margin folded to form a 'schist' in which the female is carried."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "Katayama syndrome is a clinical manifestation of:",
      o: ["Schistosomiasis", "Paragonimiasis", "Taeniasis", "Hookworm infection"],
      a: 0,
      e: "Katayama syndrome comprises fever, malaise, cough, diarrhoea and high blood eosinophilia in schistosomiasis."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "The most practical method for diagnosing schistosomiasis is:",
      o: ["Microscopy of eggs in stool or urine", "Blood culture for schistosomes", "Colony morphology on MacConkey agar", "Gram staining of sputum smears"],
      a: 0,
      e: "Microscopic identification of eggs in stool or urine is the most practical diagnostic method; stool is examined for S. mansoni/S. japonicum and urine for S. haematobium."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "For suspected Schistosoma haematobium infection, urine should preferably be collected:",
      o: ["Between noon and 3 PM", "Early morning", "At midnight", "After a fatty meal at night"],
      a: 0,
      e: "The recommended time for urine collection for S. haematobium eggs is between noon and 3 PM, with centrifugation and examination of sediment."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "The Kato–Katz technique is used to:",
      o: ["Quantify schistosome eggs in faeces", "Culture schistosomes in vitro", "Detect antibodies in urine samples", "Stain acid-fast bacilli in sputum"],
      a: 0,
      e: "Kato–Katz (20–50 mg faecal material) is used for field surveys to quantify egg output; the formalin-ethyl acetate technique enhances egg detection."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "Praziquantel for schistosomiasis is given at:",
      o: ["60 mg/kg orally in two divided doses", "100 mg/kg as a single oral dose", "10 mg/kg daily for three days", "400 mg as a single oral dose"],
      a: 0,
      e: "The lecture gives praziquantel 60 mg/kg body weight orally in two doses 6 hours apart, with a 60–80% cure rate for a single course."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "core",
      q: "Which of the following is NOT a prevention/control measure for schistosomiasis?",
      o: ["Reducing miracidia shed into fresh water", "Destroying snails", "Providing safe water", "Promoting wading in slow-moving streams"],
      a: 3,
      e: "Control includes reducing miracidia, snail destruction, safe water, mass chemotherapy, health education, latrines and free-flowing water. Wading would increase exposure."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "Paragonimus westermani infection results from eating:",
      o: ["Raw or undercooked crabs and crayfish", "Raw beef containing cysticerci", "Contaminated water containing miracidia", "Unwashed vegetables containing eggs"],
      a: 0,
      e: "The secondary intermediate hosts are freshwater crabs and crayfish; infection follows ingestion of metacercariae in raw or undercooked crustaceans."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "core",
      q: "The primary intermediate host of Paragonimus westermani is:",
      o: ["A snail", "A crab", "A crayfish", "A fish"],
      a: 0,
      e: "The primary intermediate host is a snail; the secondary intermediate hosts are freshwater crabs and crayfish."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "The most useful specimen for laboratory diagnosis of paragonimiasis is:",
      o: ["Sputum", "Urine", "Blood", "CSF"],
      a: 0,
      e: "Eggs are found in sputum, aspirates of pleural fluid and occasionally faeces."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "Which symptom is typical of paragonimiasis?",
      o: ["Haemoptysis", "Haematuria", "Painless jaundice", "Flaccid paralysis"],
      a: 0,
      e: "Paragonimiasis causes fever, coughing, haemoptysis and diarrhoea; the lung fluke damages lung tissue."
    },

    /* ---------- CESTODES & NEMATODES ---------- */
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "core",
      q: "Cestodes are commonly known as:",
      o: ["Tapeworms", "Flukes", "Roundworms", "Threadworms"],
      a: 0,
      e: "Cestodes are tapeworms; trematodes are flukes and nematodes are roundworms."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "core",
      q: "Humans are the definitive hosts for which two Taenia species?",
      o: ["T. solium (pork) and T. saginata (beef)", "T. solium and Echinococcus granulosus", "T. saginata and Hymenolepis nana", "T. solium and Diphyllobothrium latum"],
      a: 0,
      e: "Humans are definitive hosts for T. solium (pork tapeworm) and T. saginata (beef tapeworm)."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "core",
      q: "The parts of an adult tapeworm include all of the following EXCEPT:",
      o: ["Scolex", "Neck", "Proglottids", "Operculum"],
      a: 3,
      e: "An adult tapeworm consists of a scolex ('head'), a neck (region of growth and proliferation) and proglottids. An operculum is a feature of some trematode eggs."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "core",
      q: "The entire series of proglottids and neck in a tapeworm is called the:",
      o: ["Strobila", "Scolex", "Rostellum", "Cysticercus"],
      a: 0,
      e: "The entire series of proglottids and neck is known as the strobila."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "The larval stage of Taenia species is called a:",
      o: ["Cysticercus", "Metacercaria", "Miracidium", "Filariform larva"],
      a: 0,
      e: "Taenia larvae are cysticerci (singular cysticercus). They encyst in muscles, CNS and other tissues of the intermediate host."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "core",
      q: "The scolex of Taenia is described as:",
      o: ["Knob-like with four cupped suckers", "Leaf-like with two muscular suckers", "Cylindrical with cutting plates", "A rounded cyst containing hooklets"],
      a: 0,
      e: "The scolex is knob-like with four cupped suckers, two ventrolateral and two dorsolateral."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "Taenia eggs are characterised by:",
      o: ["A thick striated wall and six hooklets", "A lateral spine on the shell", "A terminal spine at one pole", "A thin smooth shell with a miracidium"],
      a: 0,
      e: "Taenia eggs are spherical (31–43 µm), with a thick striated outer membrane and an embryo with six lancet-shaped hooklets."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "core",
      q: "Why is speciation of Taenia impossible from eggs alone?",
      o: ["The eggs of the two species look identical", "The eggs are too small to be seen", "Eggs are only produced by T. solium", "The eggs are not shed in faeces"],
      a: 0,
      e: "T. solium and T. saginata eggs are morphologically identical; species determination requires gravid proglottids or the scolex."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "A gravid proglottid with 15–20 lateral branches is most likely:",
      o: ["Taenia saginata", "Taenia solium", "Paragonimus westermani", "Schistosoma mansoni"],
      a: 0,
      e: "T. saginata has 15–20 lateral arms/branches; T. solium has 7–13, usually about 9."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "A gravid proglottid with 7–13 lateral branches is most likely:",
      o: ["Taenia solium", "Taenia saginata", "Fasciolopsis buski", "Hymenolepis nana"],
      a: 0,
      e: "T. solium gravid proglottids have 7–13 lateral branches, usually about 9; T. saginata has 15–20."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "Cysticercosis occurs when a human ingests:",
      o: ["Taenia solium eggs", "Taenia saginata cysticerci in beef", "Schistosome cercariae", "Hookworm filariform larvae"],
      a: 0,
      e: "Cysticercosis develops when humans ingest T. solium eggs, including autoinfection from their own faeces; the larvae encyst in tissues including the brain."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "Neurocysticercosis may present with:",
      o: ["Epilepsy and neurological signs", "Haematuria and bladder fibrosis", "Bloody diarrhoea and cramps", "Iron deficiency anaemia and pallor"],
      a: 0,
      e: "Larvae encysting in the brain can cause epilepsy, hydrocephalus, meningitis and cranial nerve damage."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "The treatment of choice for Taenia infection is:",
      o: ["Niclosamide or praziquantel", "Praziquantel alone at 60 mg/kg", "Albendazole 400 mg once", "Ferrous sulphate"],
      a: 0,
      e: "The drug of choice is niclosamide or praziquantel."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "core",
      q: "Hookworm infection in humans is caused mainly by:",
      o: ["A. duodenale and Necator americanus", "Taenia solium and T. saginata", "Schistosoma mansoni and S. haematobium", "Paragonimus westermani"],
      a: 0,
      e: "Hookworms are intestinal, blood-feeding roundworms; the two main human species are Ancylostoma duodenale and Necator americanus."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "Which is a characteristic of hookworm eggs?",
      o: ["Oval, colourless, thin transparent shell", "Spherical with a thick striated wall", "Round with a small terminal spine", "Operculated and fully embryonated"],
      a: 0,
      e: "Hookworm eggs are oval/elliptical (about 60 × 40 µm), colourless, not bile-stained, with a thin transparent hyaline shell membrane."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "core",
      q: "The infective stage of hookworm is:",
      o: ["Third-stage filariform larva (L3)", "Egg", "First-stage rhabditiform larva (L1)", "Adult worm"],
      a: 0,
      e: "L3, the filariform larva, is non-feeding and infective; L1 and L2 are rhabditiform and non-infective."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "core",
      q: "How does hookworm infect its host?",
      o: ["Larvae penetrate the skin of bare feet", "Eggs are ingested in contaminated water", "Cercariae penetrate the skin directly", "Metacercariae are eaten in crabs"],
      a: 0,
      e: "The host is infected by larvae, not eggs, and the usual route is skin penetration, especially of bare-footed walkers."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "After skin penetration, hookworm larvae travel to the lungs and then:",
      o: ["Up the trachea, are swallowed and reach the intestine", "Directly to the large intestine via the blood", "To the bladder, where they mature into adults", "Encyst in skeletal muscle and wait"],
      a: 0,
      e: "Larvae travel in the circulation to the lungs, enter alveoli, ascend the trachea, are coughed up and swallowed, then mature in the small intestine."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "Hookworm causes which combination of effects?",
      o: ["Intestinal inflammation and anaemia", "Haematuria and bladder fibrosis", "Jaundice, cirrhosis and liver failure", "Epilepsy, hydrocephalus and meningitis"],
      a: 0,
      e: "Blood-feeding hookworms cause intestinal inflammation plus progressive iron deficiency anaemia and protein deficiency."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "Which findings suggest a heavy hookworm infection?",
      o: ["Eosinophilia and iron deficiency anaemia", "Neutrophilia and marked thrombocytosis", "Hyperglycaemia and ketosis in urine", "Proteinuria and haematuria"],
      a: 0,
      e: "Blood analysis shows eosinophilia (about 1350–3828 cells/µL), and chronic blood loss leads to iron deficiency anaemia."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "The standard microscopic technique used for hookworm diagnosis is:",
      o: ["Kato–Katz", "Gram stain", "Ziehl–Neelsen", "Hanging drop"],
      a: 0,
      e: "Microscopic stool examination with the Kato–Katz technique is standard; PCR assays are under development for molecular diagnosis."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "Hookworm rhabditiform larvae can be distinguished from Strongyloides rhabditiform larvae by:",
      o: ["A long buccal cavity, not a short one", "A terminal spine on the tail", "The presence of six hooklets", "Being bile-stained in faeces"],
      a: 0,
      e: "Hookworm rhabditiform larvae have long buccal cavities, whereas Strongyloides rhabditiform larvae have short buccal cavities."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "The recommended dose of albendazole for hookworm is:",
      o: ["400 mg once on an empty stomach", "100 mg twice daily for 3 days", "11 mg/kg/day for 3 days", "60 mg/kg in two doses"],
      a: 0,
      e: "Albendazole 400 mg once on an empty stomach; mebendazole 100 mg twice daily for 3 days; pyrantel pamoate 11 mg/kg/day for 3 days."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "A hookworm patient with anaemia should also receive:",
      o: ["Ferrous sulphate 200 mg three times daily", "Vitamin B₁₂ injections only", "Folic acid 5 mg once weekly", "No additional treatment is needed"],
      a: 0,
      e: "Ferrous sulphate 200 mg three times daily is given alongside anthelmintic treatment and continued until haemoglobin returns to normal, which may take up to 3 months."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "core",
      q: "Hookworm infection can be treated with local cryotherapy when the hookworm is:",
      o: ["Still in the skin", "In the lungs", "In the small intestine", "In the blood"],
      a: 0,
      e: "Local cryotherapy is effective while the hookworm is still in the skin, before it migrates."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "Which preventive measure is most directly relevant to hookworm?",
      o: ["Avoid walking barefoot in infected areas", "Avoid eating raw or undercooked pork", "Boil crab and crayfish thoroughly", "Avoid swimming in fresh water lakes"],
      a: 0,
      e: "Hookworm larvae penetrate bare feet; avoiding barefoot walking, safe sanitation and mass deworming are key preventive measures."
    }
  ]
});
