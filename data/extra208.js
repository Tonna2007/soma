/* Extra topic coverage for KSP208 — Pharmaceutical Microbiology (148 questions). */
(function () {
  const subject = (window.SUBJECTS || []).find((entry) => entry.id === "ksp208");
  if (!subject) return;
  subject.questions.push(
    {
      t: "Introduction & scope", s: "Unit 1", d: "core",
      q: "Which of the following is a pure rather than an applied branch of microbiology?",
      o: ["Virology", "Food microbiology", "Water microbiology", "Medical microbiology"],
      a: 0,
      e: "Virology is one of the pure branches listed in the lecture, alongside bacteriology, mycology and phycology. Food, water and medical microbiology are applied branches."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "core",
      q: "Nematology is the branch of microbiology that deals with:",
      o: ["Fungi", "Nematodes", "Algae", "Protozoa"],
      a: 1,
      e: "Nematology is the study of nematodes (roundworms). Mycology, phycology and protozoology deal with fungi, algae and protozoa respectively."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "Lactobacillus lactis is used industrially in the manufacture of:",
      o: ["Bread", "Gluconic acid", "Cheese", "Riboflavin"],
      a: 2,
      e: "Lactobacillus lactis is the organism used for cheese in the dairy industry. Bread uses yeast, gluconic acid comes from Aspergillus niger and riboflavin from Clostridium butylicum."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "Vitamins A, C, D and E used in pharmaceutical preparations are obtained from:",
      o: ["Yeasts", "Actinomycetes", "Protozoa", "Algae"],
      a: 3,
      e: "The lecture states that vitamins A, C, D and E are obtained from algae. Riboflavin and cobalamin are the vitamins produced by bacteria."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "core",
      q: "Cellular microbiology and molecular microbiology are examples of:",
      o: ["Applied microbiology", "Pure microbiology", "Medical microbiology", "Industrial microbiology"],
      a: 1,
      e: "Cellular and molecular microbiology appear in the lecture's list of pure microbiological disciplines. Medical and industrial microbiology are applied fields."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "In genetic engineering, microorganisms are used to manufacture:",
      o: ["Hormones and interferon", "Plastics and resins", "Surgical dressings", "Packing materials"],
      a: 0,
      e: "Genetic engineering uses microbes to make hormones, vaccines, antibiotics and interferon. Plastics, dressings and packing materials are not microbial products."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "core",
      q: "Which statement best reflects the scope of microbiology?",
      o: ["All microbes cause human disease", "Microbes are used only in genetics", "Microbes may be useful or harmful", "Microbes cannot be used industrially"],
      a: 2,
      e: "Microbiology covers organisms used to make antibiotics, vitamins and vaccines as well as causative agents of disease. The other options deny either the harmful or the beneficial side."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "core",
      q: "Which pair consists of products obtained with the help of microorganisms?",
      o: ["Aspirin and paracetamol", "Agar and gelatin", "Sodium chloride and talc", "Penicillin and riboflavin"],
      a: 3,
      e: "Penicillin comes from Penicillium notatum and riboflavin from Clostridium butylicum. Aspirin is chemically synthesised, agar is from seaweed and gelatin is animal protein."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "core",
      q: "Microbiology is primarily concerned with:",
      o: ["The chemistry of drug molecules", "The biology of microbes and their effects", "The classification of human diseases", "The design of pharmaceutical factories"],
      a: 1,
      e: "Microbiology is the branch concerned with the biology of microorganisms and their effects on other living organisms. Drug chemistry and disease classification belong to other disciplines."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "applied",
      q: "A scientist whose work focuses on malaria parasites is practising:",
      o: ["Phycology", "Virology", "Parasitology", "Nematology"],
      a: 2,
      e: "Parasitology is the study of parasites, including the malaria parasite. Phycology, virology and nematology deal with algae, viruses and nematodes."
    },
    {
      t: "Introduction & scope", s: "Unit 1", d: "calc",
      q: "A 0.1 mL sample of a 10^-2 dilution of pharmaceutical water yields 30 colonies on a plate. The total microbial count of the original water is:",
      o: ["3.0 x 10^4 CFU/mL", "3.0 x 10^3 CFU/mL", "3.0 x 10^2 CFU/mL", "3.0 x 10^5 CFU/mL"],
      a: 0,
      e: "Count per mL = 30 colonies / 0.1 mL x 100 (dilution factor) = 3.0 x 10^4 CFU/mL. Omitting the dilution factor gives the tempting but wrong 3.0 x 10^2."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "Aristotle's contribution to the discovery stage of microbiology was that he:",
      o: ["Constructed the first microscope", "Described living and non-living organisms", "Proved that bacteria cause disease", "Introduced agar into culture media"],
      a: 1,
      e: "Aristotle described living and non-living organisms and their differentiation. The microscope was constructed by Leeuwenhoek, and Koch established bacteria as causes of disease."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "Ignaz Semmelweis and John Snow are remembered in the transition stage for:",
      o: ["Discovering penicillin", "Introducing pure culture technique", "Showing awareness of disease transmission", "Describing phagocytosis"],
      a: 2,
      e: "Semmelweis and Snow showed a growing awareness of how disease is transmitted. Penicillin and pure culture belong to the modern stage."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "Which stage of the history of microbiology was devoted to exploring the microbial world and discovering microorganisms?",
      o: ["Transition stage", "Modern stage", "Molecular stage", "Discovery stage"],
      a: 3,
      e: "The discovery stage was the period in which the microbial world was explored and microorganisms were discovered. The transition and modern stages came later."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "The disagreement between John Needham and Lazzaro Spallanzani concerned:",
      o: ["Spontaneous generation of life", "The value of vaccination", "The cause of anthrax", "The use of agar in media"],
      a: 0,
      e: "Needham argued that tiny organisms arose spontaneously, while Spallanzani's work supported the opposing view that air carried germs. Vaccination, anthrax and agar are unrelated to this dispute."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "Louis Pasteur contributed to the germ theory of disease in which year?",
      o: ["1546", "1675", "1864", "1854"],
      a: 2,
      e: "Pasteur contributed to the germ theory of disease in 1864. 1546 is Fracastorius, 1675 is Leeuwenhoek and 1854 is the cotton-plug work of Schroeder and von Dusch."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "Which group of scientists belongs to the modern stage of microbiology?",
      o: ["Redi, Needham and Spallanzani", "Pasteur, Koch and Fleming", "Hooke, Leeuwenhoek and Aristotle", "Fracastorius, Bacon and Bassi"],
      a: 1,
      e: "Pasteur, Koch and Fleming all belong to modern microbiology. Redi, Needham, Spallanzani and Bassi are transition-stage workers, while Hooke and Leeuwenhoek are discovery-stage figures."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "applied",
      q: "Which scientist does NOT belong to the modern stage?",
      o: ["Louis Pasteur", "Robert Koch", "Paul Ehrlich", "John Needham"],
      a: 3,
      e: "Needham belongs to the transition stage, where spontaneous generation was debated. Pasteur, Koch and Ehrlich are all modern-stage scientists."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "core",
      q: "Which of these scientists is placed in the transition stage?",
      o: ["John Tyndall", "Robert Hooke", "Edward Jenner", "Anton van Leeuwenhoek"],
      a: 0,
      e: "Tyndall, who described tyndallisation, is a transition-stage scientist. Hooke and Leeuwenhoek are discovery-stage figures, while Jenner is modern."
    },
    {
      t: "History of microbiology", s: "Unit 1", d: "calc",
      q: "Leeuwenhoek's description of microorganisms in 1675 and Fleming's discovery of penicillin in 1928 are how many years apart?",
      o: ["243 years", "253 years", "263 years", "233 years"],
      a: 1,
      e: "1928 minus 1675 = 253 years. 1675 is Leeuwenhoek's description of animalcules and 1928 Fleming's discovery of penicillin."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "Kingdom Plantae is described as:",
      o: ["Unicellular and heterotrophic", "Multicellular and saprophytic", "Multicellular and photosynthetic", "Unicellular and photosynthetic"],
      a: 2,
      e: "Kingdom Plantae is multicellular and photosynthetic. Heterotrophy describes Animalia and saprophytic nutrition is typical of many fungi."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "Kingdom Animalia consists of multicellular organisms that:",
      o: ["Ingest food through a mouth", "Photosynthesise their own food", "Absorb nutrients from dead matter", "Lack membrane-bound organelles"],
      a: 0,
      e: "Kingdom Animalia contains multicellular heterotrophs that ingest food through a mouth or oral cavity. Photosynthesis is a feature of Plantae and saprophytic absorption of Fungi."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "applied",
      q: "Which kingdoms make up Domain Eukarya?",
      o: ["Eubacteria, Archaea and Protista", "Protista, Fungi, Plantae and Animalia", "Monera, Protista and Fungi", "Archaea, Fungi and Plantae"],
      a: 1,
      e: "Domain Eukarya contains all eukaryotes: Protista, Fungi, Plantae and Animalia. Eubacteria and Archaea are separate prokaryotic domains."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "A taxon is best defined as:",
      o: ["A population of identical cells", "A strain maintained in culture", "The study of naming organisms", "A group or level of classification"],
      a: 3,
      e: "A taxon is a group or level of classification, such as a family or genus. Naming is nomenclature, and identification determines the identity of an isolate."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "Botanists refer to the taxonomic level 'phylum' as:",
      o: ["Division", "Order", "Class", "Family"],
      a: 0,
      e: "Phylum is called division by botanists. Order, class and family are lower levels in the hierarchy."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "Identification, as a component of taxonomy, is the process of:",
      o: ["Assigning a formal name to a new species", "Arranging organisms into groups", "Determining the identity of an isolate", "Comparing DNA base composition"],
      a: 2,
      e: "Identification determines the specific identity of an isolate and places a new strain in a previously described group. Assigning names is nomenclature and grouping is classification."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "applied",
      q: "Gonococcus is the trivial name for:",
      o: ["Neisseria meningitidis", "Neisseria gonorrhoeae", "Streptococcus pyogenes", "Staphylococcus aureus"],
      a: 1,
      e: "Gonococcus is the trivial name for Neisseria gonorrhoeae. Meningococcus refers to N. meningitidis and Group A streptococcus to S. pyogenes."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "core",
      q: "Strains that vary in morphology are called:",
      o: ["Biovars", "Serovars", "Phagovars", "Morphovars"],
      a: 3,
      e: "Morphovars vary in morphology, biovars in biochemical properties and serovars in antigenic properties. Phagovars differ in susceptibility to bacteriophages."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "applied",
      q: "Phage typing is classified as which type of classification?",
      o: ["Phenotypic classification", "Genotypic classification", "Phylogenetic classification", "Molecular classification"],
      a: 0,
      e: "Phage typing is a phenotypic method, along with morphology, biochemistry, antibiogram and serotyping. Genotypic classification uses DNA hybridisation and sequence analysis."
    },
    {
      t: "Taxonomy & nomenclature", s: "Unit 1", d: "calc",
      q: "A species is divided into 4 biovars, and each biovar into 3 serovars. How many serovars are recognised in total?",
      o: ["4", "7", "12", "24"],
      a: 2,
      e: "4 biovars multiplied by 3 serovars per biovar gives 12 serovars. Adding the two numbers (7) is the tempting error."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "core",
      q: "The reagents of the Gram stain are applied in which order?",
      o: ["Crystal violet, iodine, alcohol-acetone, safranin", "Iodine, crystal violet, safranin, alcohol-acetone", "Safranin, iodine, crystal violet, alcohol-acetone", "Crystal violet, safranin, iodine, alcohol-acetone"],
      a: 0,
      e: "Crystal violet is the primary stain, iodine the mordant, alcohol-acetone the decolouriser and safranin the counterstain. Applying safranin before decolourisation would mask the differentiation."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "core",
      q: "In the Gram stain, the mordant that fixes the dye in the cell is:",
      o: ["Safranin", "Iodine", "Acetone-alcohol", "Crystal violet"],
      a: 1,
      e: "Iodine is the mordant that fixes crystal violet in the cell. Safranin is the counterstain and alcohol-acetone the decolouriser."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "core",
      q: "The decolourising agent used in the Gram stain is:",
      o: ["Iodine solution", "Safranin", "Alcohol or acetone", "Carbol fuchsin"],
      a: 2,
      e: "Alcohol or acetone decolourises Gram-negative cells, which then take safranin. Iodine is the mordant and carbol fuchsin belongs to the Ziehl-Neelsen method."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "applied",
      q: "If the alcohol-acetone step is omitted from a Gram stain, Gram-negative bacteria will appear:",
      o: ["Colourless", "Pink", "Blue", "Purple"],
      a: 3,
      e: "Without decolourisation both cell types retain crystal violet, so Gram-negative organisms appear purple and are falsely reported as Gram-positive."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "core",
      q: "Teichoic acid is a cell wall component characteristically found in:",
      o: ["Gram-negative bacteria", "Gram-positive bacteria", "Fungal cell walls", "Acid-fast bacilli"],
      a: 1,
      e: "Teichoic acid is present in Gram-positive walls and absent from Gram-negative walls. Mycolic acid is characteristic of acid-fast organisms."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "core",
      q: "Which component is abundant in Gram-negative but virtually absent in Gram-positive cell walls?",
      o: ["Teichoic acid", "Peptidoglycan", "Lipopolysaccharide", "Mycolic acid"],
      a: 2,
      e: "Lipopolysaccharide is abundant in the Gram-negative outer membrane and virtually absent from Gram-positive cells. Teichoic acid shows the opposite pattern."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "applied",
      q: "The space between the outer membrane and the cytoplasmic membrane, present in Gram-negative bacteria, is the:",
      o: ["Capsular space", "Nuclear space", "Septal space", "Periplasmic space"],
      a: 3,
      e: "The periplasmic space lies between the outer and cytoplasmic membranes and is present in Gram-negative bacteria but absent in Gram-positive cells."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "core",
      q: "The primary stain used in Ziehl-Neelsen staining is:",
      o: ["Carbol fuchsin", "Methylene blue", "Crystal violet", "Malachite green"],
      a: 0,
      e: "Carbol fuchsin is the primary stain of the Ziehl-Neelsen method. Methylene blue is the counterstain, while crystal violet and malachite green belong to other stains."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "core",
      q: "In the Ziehl-Neelsen method, the mordant is:",
      o: ["Iodine", "Acid-alcohol", "Heat", "Copper sulphate"],
      a: 2,
      e: "Heat acts as the mordant, driving carbol fuchsin into the waxy wall. Acid-alcohol is the decolouriser, not the mordant."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "core",
      q: "Acid-alcohol is used in the Ziehl-Neelsen stain to:",
      o: ["Fix the smear to the slide", "Counterstain the background", "Intensify the carbol fuchsin", "Decolourise non-acid-fast cells"],
      a: 3,
      e: "Acid-alcohol removes carbol fuchsin from non-acid-fast cells, leaving acid-fast bacilli pink. It neither fixes the smear nor counterstains."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "applied",
      q: "After Ziehl-Neelsen staining, a non-acid-fast organism appears blue because it:",
      o: ["Takes up methylene blue", "Retains carbol fuchsin", "Lacks a cell wall", "Contains mycolic acid"],
      a: 0,
      e: "Non-acid-fast cells lose carbol fuchsin during decolourisation and take up the methylene blue counterstain. Only acid-fast cells retain carbol fuchsin."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "core",
      q: "A mordant is used in a staining procedure in order to:",
      o: ["Decolourise the background", "Fix and intensify the dye", "Counterstain the cells", "Dissolve the cell wall"],
      a: 1,
      e: "The mordant fixes the dye in the cell and intensifies the reaction, as iodine does in the Gram stain and heat in the Ziehl-Neelsen stain. Decolourising and counterstaining are separate steps."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "core",
      q: "The primary stain used in the Schaeffer-Fulton endospore stain is:",
      o: ["Safranin", "Carbol fuchsin", "Crystal violet", "Malachite green"],
      a: 3,
      e: "Malachite green, driven in with heat, is the primary stain of the Schaeffer-Fulton method. Safranin is the counterstain."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "core",
      q: "In a Schaeffer-Fulton preparation, endospores appear ____ and vegetative cells appear ____.",
      o: ["Green; red", "Red; green", "Blue; pink", "Colourless; purple"],
      a: 0,
      e: "Endospores retain malachite green and appear green, while decolourised vegetative cells take safranin and appear red. The reverse colouring is the common error."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "applied",
      q: "Heat is applied during endospore staining in order to:",
      o: ["Fix the cells to the slide", "Decolourise vegetative cells", "Drive the dye through the spore coat", "Precipitate the counterstain"],
      a: 2,
      e: "Heat drives malachite green through the tough, resistant spore coat. Vegetative cells are decolourised later with water, not by the heating step."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "core",
      q: "In a capsule stain such as Anthony's method, the capsule is seen as:",
      o: ["A dark blue ring", "A green oval inside the cell", "A red streak behind the cell", "A clear halo around the cell"],
      a: 3,
      e: "The capsule does not take up the stain and appears as a clear halo around the stained cell. Anthony's method is a special stain rather than a negative stain."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "applied",
      q: "In negative staining, the dye stains the:",
      o: ["Capsule", "Cell wall", "Cytoplasm", "Background"],
      a: 3,
      e: "In negative staining the dye colours the background, so the capsule appears as a clear halo. The cell and its capsule are not stained."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "core",
      q: "Flagella require a special stain with a mordant because they are:",
      o: ["Acid-fast in nature", "Too thin to be resolved directly", "Stained by safranin only", "Present only in Gram-positive cells"],
      a: 1,
      e: "Flagella lie below the resolving power of the light microscope, so a mordant builds up their apparent thickness before staining. They are not acid-fast structures."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "applied",
      q: "Giemsa stain is most useful for demonstrating:",
      o: ["Acid-fast bacilli in sputum", "Endospores in soil", "Blood protozoa such as Plasmodium", "Capsules of Klebsiella"],
      a: 2,
      e: "Giemsa stain is used on blood films and demonstrates protozoa such as Plasmodium. Acid-fast bacilli and endospores need Ziehl-Neelsen and Schaeffer-Fulton stains."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "applied",
      q: "A sputum smear is being examined for Mycobacterium tuberculosis. The most appropriate stain is:",
      o: ["Ziehl-Neelsen stain", "Gram stain", "Schaeffer-Fulton stain", "Negative staining"],
      a: 0,
      e: "Mycobacterium tuberculosis is acid-fast and is demonstrated by Ziehl-Neelsen staining. A Gram stain does not reliably show it, and the other methods demonstrate spores or capsules."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "calc",
      q: "In a Schaeffer-Fulton preparation, 18 of 120 cells contain green endospores. The percentage of sporulating cells is:",
      o: ["6%", "12%", "18%", "15%"],
      a: 3,
      e: "18 divided by 120 multiplied by 100 = 15%. Reporting 18% mistakes the absolute count for a percentage."
    },
    {
      t: "Bacterial staining", s: "Unit 2", d: "calc",
      q: "A Ziehl-Neelsen smear of sputum shows 24 acid-fast bacilli among 300 bacilli counted. The percentage of acid-fast bacilli is:",
      o: ["2.4%", "8%", "12%", "24%"],
      a: 1,
      e: "24 divided by 300 multiplied by 100 = 8%. The count of 24 is the numerator, not the percentage."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "The techniques used to characterise an infectious agent depend on the clinical syndrome and on the:",
      o: ["Cost of the test", "Type of microbial agent", "Age of the patient", "Ward of admission"],
      a: 1,
      e: "The lecture states that the techniques depend on the clinical syndrome and the type of microbial agent being considered. Administrative and patient factors are not listed."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "The quantity of material collected must be adequate mainly because it:",
      o: ["Prevents contamination of the sample", "Removes the need for transport media", "Sterilises the specimen", "Provides enough material for all tests"],
      a: 3,
      e: "An adequate quantity allows microscopy, culture and repeat testing to be performed. Quantity neither sterilises a specimen nor removes the need for transport media."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "applied",
      q: "A sputum specimen that is mostly saliva is unsatisfactory because it is:",
      o: ["Not representative of the infectious process", "Too bulky to process", "Collected too late in the illness", "Contaminated with anaerobes"],
      a: 0,
      e: "A saliva-rich sputum sample does not represent material from the site of infection. Its bulk or timing is not the reason it is rejected."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "applied",
      q: "A specimen is collected with non-sterile equipment. The main consequence is:",
      o: ["Loss of specimen volume", "Failure of the transport medium", "Contamination with extraneous organisms", "Reduced antibiotic activity"],
      a: 2,
      e: "Non-sterile equipment introduces extraneous organisms that contaminate the culture. Aseptic precautions and sterile equipment are required for this reason."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "applied",
      q: "A specimen is left at room temperature for several hours before culture. The main risk is:",
      o: ["Spontaneous sterilisation of the sample", "Overgrowth of contaminants", "Loss of staining properties", "Change in colony colour"],
      a: 1,
      e: "Delay allows contaminants to overgrow and fastidious organisms to die, so prompt transport in transport media is required. A specimen does not sterilise itself."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "Microscopical methods in diagnostic microbiology are divided into:",
      o: ["Stained and unstained preparations", "Gram and acid-fast preparations", "Wet and hanging preparations", "Simple and special preparations"],
      a: 0,
      e: "Microscopical methods are divided into stained and unstained preparations. Gram and acid-fast are types of stained preparation, and wet mounts are unstained."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "A saline wet mount is used mainly to:",
      o: ["Demonstrate acid-fast bacilli", "Show endospore position", "Measure cell wall thickness", "Observe living organisms and their motility"],
      a: 3,
      e: "A saline or iodine wet mount shows living organisms and their movement. Acid-fastness and spore position need specific stained preparations."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "The hanging drop preparation is used to demonstrate:",
      o: ["Capsule formation", "Acid-fastness", "Bacterial motility", "Sporulation"],
      a: 2,
      e: "The hanging drop method is used to demonstrate bacterial motility. Capsules, acid-fastness and spores require special stained methods."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "Stained preparations are classified into which three groups?",
      o: ["Simple, differential and special", "Simple, Gram and capsule", "Primary, mordant and counterstain", "Wet, hanging and stained"],
      a: 0,
      e: "Stained preparations are simple, differential or special. Primary, mordant and counterstain are steps of a procedure, not categories."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "Which dyes are used for simple staining?",
      o: ["Carbol fuchsin and malachite green", "Crystal violet and methylene blue", "Safranin and iodine", "India ink and copper sulphate"],
      a: 1,
      e: "Crystal violet and methylene blue are the simple stains named in the lecture. Carbol fuchsin and malachite green are used in special methods and India ink in negative staining."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "applied",
      q: "Which stain is correctly matched with its category?",
      o: ["Simple - capsule stain", "Special - methylene blue", "Differential - India ink", "Differential - Gram stain"],
      a: 3,
      e: "The Gram stain is differential because it uses more than one dye to separate groups. Capsule staining is special, methylene blue is a simple stain and India ink is used for negative staining."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "applied",
      q: "Mycobacterium leprae is difficult to diagnose by culture because it is:",
      o: ["A strict anaerobe", "Gram-positive", "Uncultivable in vitro", "An obligate aerobe"],
      a: 2,
      e: "M. leprae is described in the lecture as uncultivable, so diagnosis depends on other methods. It is not merely a strict anaerobe, and being Gram-positive does not prevent culture."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "Anaerobes and fastidious bacteria may need several days to weeks in culture mainly because they:",
      o: ["Are always uncultivable", "Grow slowly and need special conditions", "Require cell culture only", "Are killed by incubation"],
      a: 1,
      e: "Such organisms grow slowly and require special conditions, so incubation is prolonged. They are not all uncultivable, and cell culture applies specifically to obligate intracellular bacteria."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "Some bacterial colonies produce pigment during growth. This is useful because pigment:",
      o: ["Aids identification of the species", "Proves the organism is pathogenic", "Indicates antibiotic resistance", "Shows the medium is selective"],
      a: 0,
      e: "Pigment is one of the colony characteristics used in identification. It does not by itself prove pathogenicity or resistance."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "core",
      q: "Microscopy of a stained smear provides information on bacterial:",
      o: ["Antibiotic sensitivity", "Biochemical profile", "Oxygen requirement", "Morphology and arrangement"],
      a: 3,
      e: "A stained smear shows morphology and arrangement, which are morphological identification criteria. Sensitivity, biochemistry and oxygen requirements need culture-based tests."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "applied",
      q: "Because mycobacteria grow very slowly, culture of Mycobacterium tuberculosis may require:",
      o: ["24 hours", "48 hours", "Several weeks", "5 days"],
      a: 2,
      e: "Mycobacteria grow very slowly, so cultures are incubated for several weeks. Twenty-four to forty-eight hours is typical of rapid growers such as E. coli."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "calc",
      q: "A smear is examined with a 10x ocular lens and a 100x oil-immersion objective. The total magnification is:",
      o: ["1000x", "100x", "110x", "10,000x"],
      a: 0,
      e: "Total magnification = 10 x 100 = 1000x. Adding the two values to give 110x is the common error."
    },
    {
      t: "Specimen collection & microscopy", s: "Unit 2", d: "calc",
      q: "A 0.001 mL loopful of urine is cultured and yields 50 colonies. The colony count per mL is:",
      o: ["5 x 10^3 CFU/mL", "5 x 10^4 CFU/mL", "5 x 10^5 CFU/mL", "50 CFU/mL"],
      a: 1,
      e: "50 colonies divided by 0.001 mL = 5 x 10^4 CFU/mL. Dividing by 0.01 instead gives the tempting 5 x 10^3."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "In the lawn culture method, the plate surface is inoculated by:",
      o: ["Flooding it with a liquid suspension", "Streaking it with a loop in quadrants", "Puncturing it with a straight wire", "Pouring molten agar over the sample"],
      a: 0,
      e: "Lawn culture is prepared by flooding the plate surface with a liquid suspension, giving uniform growth. Quadrant streaking and stabbing are separate culture methods."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "applied",
      q: "A stroke culture on an agar slope is most suitable for:",
      o: ["Estimating viable counts in urine", "Preparing a uniform bacterial lawn", "Slide agglutination testing", "Gelatin liquefaction"],
      a: 2,
      e: "Stroke culture gives pure growth for slide agglutination and biochemical tests. Viable counts need pour plates, lawns give uniform growth and gelatin liquefaction is shown by stab culture."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "Stab cultures are usually prepared in:",
      o: ["Blood agar slopes", "Gelatin or glucose agar", "Selenite F broth", "MacConkey agar plates"],
      a: 1,
      e: "Stab culture is made by puncturing gelatin or glucose agar with a long straight wire. Slopes are used for stroke cultures and broths for liquid cultures."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "applied",
      q: "Which property of a bacterium is demonstrated by a stab culture?",
      o: ["Its lactose fermentation", "Its antigenic structure", "Its viable count", "Its oxygen requirements"],
      a: 3,
      e: "Stab culture is used for gelatin liquefaction, oxygen requirements and stock maintenance. Lactose fermentation is read in TSI or sugar broths."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "A lawn culture is characterised by:",
      o: ["Discrete colonies within the agar", "A single line of growth on a slope", "Uniform surface growth over the plate", "Turbidity throughout a broth"],
      a: 2,
      e: "Lawn culture gives uniform surface growth after flooding. Discrete colonies come from streak or pour plates, and turbidity occurs in liquid media."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "Growth in a pour plate appears as:",
      o: ["Discrete colonies in the agar", "A uniform lawn on the surface", "A pellicle on the broth", "A single streak line"],
      a: 0,
      e: "Pour plates yield discrete colonies that can be counted and studied. A lawn, a pellicle and a streak line belong to other culture methods."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "The pour plate method is used to isolate microorganisms from:",
      o: ["Dry swabs only", "Agar slopes", "Stock cultures", "Liquid specimens"],
      a: 3,
      e: "Pour plates isolate organisms from liquid specimens, estimate viable counts and separate pure from mixed cultures."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "A liquid culture is inoculated by:",
      o: ["Puncturing the medium with a wire", "Touching it with a charged loop", "Flooding the plate surface", "Streaking the surface in quadrants"],
      a: 1,
      e: "Liquid media are inoculated by touching with a charged loop. Stabbing and streaking apply to solid media."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "applied",
      q: "Liquid culture is preferred when:",
      o: ["Discrete colonies are required", "Large yields of bacteria are required", "Colony characteristics must be studied", "A uniform lawn is needed for phage typing"],
      a: 1,
      e: "Liquid culture is used for blood culture, sterility tests, biochemical examination and large yields. Discrete colonies, colony study and lawns need solid media."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "Which procedure is carried out using liquid culture?",
      o: ["Gelatin liquefaction testing", "Colony morphology studies", "Bacteriophage typing", "Biochemical examination"],
      a: 3,
      e: "Liquid culture is used for blood culture, sterility tests, biochemical examination and large yields. Gelatin liquefaction uses stab culture and phage typing uses a lawn."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "Anaerobic culture methods are used to:",
      o: ["Grow anaerobic organisms", "Demonstrate bacterial motility", "Estimate viable counts", "Obtain a uniform lawn"],
      a: 0,
      e: "Anaerobic culture grows anaerobes from specimens such as abscesses, blood, CSF, bites, deep wounds and dead tissue."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "Which is an indication for culturing bacteria?",
      o: ["Determining the host's ID50", "Measuring antibody titres", "Preparing vaccines and antigens", "Testing disinfectant colour"],
      a: 2,
      e: "Culture is indicated to prepare bacterial products such as vaccines, toxoids and antigens, as well as to isolate pure cultures and test sensitivity."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "Some bacteria produce pigment during growth on a medium. This is useful because the pigment:",
      o: ["Sterilises the medium", "Aids identification", "Increases colony size", "Prevents contamination"],
      a: 1,
      e: "Pigment production is a growth characteristic that helps identify a species. It does not sterilise the medium or increase colony size."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "applied",
      q: "Which of the following is NOT a culture method?",
      o: ["Gram staining", "Streak culture", "Lawn culture", "Stab culture"],
      a: 0,
      e: "The culture methods are streak, lawn, stroke, stab, pour plate, liquid and anaerobic culture. Gram staining is a staining technique, not a culture method."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "The inoculum in a streak culture is spread over the plate with a:",
      o: ["Straight wire", "Glass spreader", "Wire loop", "Cotton swab"],
      a: 2,
      e: "Streak culture distributes the inoculum thinly with a loop. A straight wire is used for stab culture."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "Stock cultures are best maintained in:",
      o: ["Streak plates", "Stab cultures", "Lawn cultures", "Pour plates"],
      a: 1,
      e: "Maintenance of stock cultures is one of the stated uses of stab culture, along with gelatin liquefaction and oxygen requirements."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "core",
      q: "Fastidious or anaerobic bacteria in culture may take how long to grow?",
      o: ["A few hours", "One day at most", "Several days to weeks", "Several minutes"],
      a: 2,
      e: "The lecture notes that anaerobes or fastidious bacteria may take several days or weeks; mycobacteria also grow very slowly."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "applied",
      q: "Which use is NOT associated with stab culture?",
      o: ["Demonstrating gelatin liquefaction", "Testing antibiotic sensitivity", "Showing oxygen requirements", "Maintaining stock cultures"],
      a: 1,
      e: "Stab culture is used for gelatin liquefaction, oxygen requirements and stock maintenance. Antibiotic sensitivity testing uses a lawn culture."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "calc",
      q: "A pour plate inoculated with 1.0 mL of a 10⁻⁴ dilution yields 50 colonies. The viable count per mL of the original sample is:",
      o: ["5 × 10³", "5 × 10⁴", "5 × 10⁶", "5 × 10⁵"],
      a: 3,
      e: "Count = 50 ÷ (1.0 × 10⁻⁴) = 5 × 10⁵ CFU/mL. Multiplying by the dilution instead of dividing gives the tempting 5 × 10³."
    },
    {
      t: "Culture methods", s: "Unit 2", d: "calc",
      q: "A pour plate inoculated with 0.1 mL of a 10⁻³ dilution yields 40 colonies. The count per mL of the original sample is:",
      o: ["4 × 10⁵", "4 × 10⁴", "4 × 10⁶", "4 × 10³"],
      a: 0,
      e: "40 ÷ (0.1 × 10⁻³) = 4 × 10⁵ CFU/mL. Ignoring the 0.1 mL volume gives the tempting 4 × 10⁴."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "Which of the following is NOT a recognised method of performing the catalase test?",
      o: ["Slide method", "Tube method", "Direct plate method", "Citrate slant method"],
      a: 3,
      e: "Catalase can be tested by slide, tube and direct plate methods. A citrate slant is used for the citrate utilisation test, not catalase."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "In the lecture, the Voges–Proskauer test is grouped under:",
      o: ["Carbohydrate metabolism", "Enzyme detection", "Nitrate reduction", "Transport media"],
      a: 0,
      e: "Voges–Proskauer is listed with glucose fermentation, TSI and citrate utilisation under carbohydrate metabolism. Catalase, coagulase, urease, oxidase and indole are enzyme-detection tests."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "The reagent used in the oxidase test is:",
      o: ["Ehrlich's reagent", "Carbol fuchsin", "Kovac's oxidase reagent", "Phenol red"],
      a: 2,
      e: "Kovac's oxidase reagent detects cytochrome oxidase. Ehrlich's reagent is for indole and carbol fuchsin for acid-fast staining."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "Indole production is detected using:",
      o: ["Kovac's oxidase reagent", "Ehrlich's or Kovac's reagent", "Gram's iodine", "Benedict's reagent"],
      a: 1,
      e: "Ehrlich's or Kovac's reagent detects indole after tryptophanase action. Kovac's oxidase reagent is a different reagent used for the oxidase test."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "The nitrate reduction test determines a microbe's ability to:",
      o: ["Oxidise nitrite to nitrate", "Reduce nitrate to nitrite or nitrogen", "Split urea into ammonia and CO₂", "Ferment citrate to an alkaline product"],
      a: 1,
      e: "Nitrate reduction is the conversion of nitrate to nitrite or free nitrogen gas. Urease splits urea and citrate utilisation is a separate test."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "Which organism is glucose-fermentation negative?",
      o: ["Escherichia coli", "Neisseria gonorrhoeae", "Enterobacter aerogenes", "Alcaligenes faecalis"],
      a: 3,
      e: "Enterobacteria and N. gonorrhoeae ferment glucose, whereas Alcaligenes faecalis is glucose-negative."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "core",
      q: "In TSI agar, hydrogen sulphide is produced from:",
      o: ["Sodium thiosulphate", "Ferrous sulphate", "Glucose", "Peptone"],
      a: 0,
      e: "Sodium thiosulphate is the sulphur source reduced to H₂S, which reacts with ferrous sulphate to blacken the medium. Ferrous sulphate is the detector, not the substrate."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "Gas production in TSI agar is shown by:",
      o: ["Blackening of the butt due to H₂S", "A pink slant", "Bubbles or cracks in the medium", "A yellow slant"],
      a: 2,
      e: "Gas appears as bubbles or cracks. Blackening indicates H₂S, while colour changes indicate sugar fermentation."
    },
    {
      t: "Biochemical tests", s: "Unit 2", d: "applied",
      q: "Which Klebsiella species is indole-positive?",
      o: ["Klebsiella pneumoniae", "Klebsiella oxytoca", "Klebsiella aerogenes", "Klebsiella ozaenae"],
      a: 1,
      e: "K. oxytoca is indole-positive, while K. pneumoniae and the other klebsiellae listed are indole-negative."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "A primary pathogen is one that:",
      o: ["Only infects immunocompromised hosts", "Is always part of the normal flora", "Causes disease by direct host interaction", "Causes disease only after antibiotics"],
      a: 2,
      e: "A primary pathogen causes disease by direct interaction with a healthy host. Opportunists usually need a compromised host or a breach in the normal flora."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "A set of characteristic signs and symptoms is called a:",
      o: ["Syndrome", "Sign", "Symptom", "Prodrome"],
      a: 0,
      e: "A disease syndrome is the characteristic set of signs and symptoms. A sign is objective and a symptom subjective, while a prodrome is an early stage."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "The prodromal stage of an infectious disease is the period when:",
      o: ["No pathogen has entered the host", "Signs and symptoms are disappearing", "The disease is most severe and specific", "Signs begin but are not diagnostic"],
      a: 3,
      e: "The prodromal stage is the onset of signs and symptoms that are not clear enough for diagnosis. The period of illness is the most severe and specific stage."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "core",
      q: "Septicemia is defined as the presence in the blood of:",
      o: ["Viable bacteria only", "Pathogens or their toxins", "Neutralising antibodies", "Red cell fragments"],
      a: 1,
      e: "Septicemia is the presence of pathogens or their toxins in blood. Bacteremia refers specifically to viable bacteria in the blood."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "Active penetration of host tissues involves:",
      o: ["Entry through a skin wound", "An insect bite breaking the skin", "Lytic substances attacking host tissue", "A surgical incision through the skin"],
      a: 2,
      e: "Active penetration uses lytic substances that attack the extracellular matrix and basement membranes. Wounds, bites and incisions are passive routes."
    },
    {
      t: "Pathogenicity & virulence", s: "Unit 3", d: "applied",
      q: "Some intracellular pathogens spread from cell to cell by:",
      o: ["Using host actin", "Forming a capsule", "Producing decoy proteins", "Lengthening their O-chains"],
      a: 0,
      e: "The lecture notes that some pathogens eject themselves from cell to cell using host actin. Capsules, decoy proteins and long O-chains are separate immune-evasion mechanisms."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "Most exotoxin-producing bacteria are:",
      o: ["Gram-positive", "Gram-negative", "Acid-fast", "Obligate anaerobes"],
      a: 1,
      e: "The lecture states that most exotoxin producers are Gram-negative. Acid-fastness and anaerobiosis are unrelated to this grouping."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "Which statement about exotoxins is made in the lecture?",
      o: ["They are heat-stable lipopolysaccharides", "They are weakly immunogenic", "They are similar whatever their source", "They are among the most lethal substances"],
      a: 3,
      e: "Exotoxins are among the most lethal substances known. Heat stability, weak immunogenicity and similarity despite source describe endotoxins."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "Exotoxins stimulate the host to produce:",
      o: ["Endotoxins", "Capsular polysaccharides", "Neutralising antibodies", "Adhesins"],
      a: 2,
      e: "Being highly immunogenic, exotoxins stimulate neutralising antibodies called antitoxins."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "An AB exotoxin is composed of:",
      o: ["Two subunits", "Three subunits", "A single polypeptide chain", "A polysaccharide and a lipid"],
      a: 0,
      e: "AB exotoxins have two subunits: A for the toxic effect and B for binding the target cell."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "Which of the following is NOT a type of exotoxin listed in the lecture?",
      o: ["AB exotoxins", "Endotoxins", "Specific host site exotoxins", "Membrane-disrupting exotoxins"],
      a: 1,
      e: "The listed exotoxin types are AB exotoxins, specific host site exotoxins, membrane-disrupting exotoxins and superantigens. Endotoxins are a separate group."
    },
    {
      t: "Toxins", s: "Unit 3", d: "applied",
      q: "Superantigens cause failure of multiple host organs because they:",
      o: ["Block transmission at neuromuscular junctions", "Degrade host fibrin", "Stimulate T cells to release cytokines", "Form pores in host membranes"],
      a: 2,
      e: "Superantigens stimulate about 30% of T cells, which overexpress and release cytokines, causing multi-organ failure. Fibrin degradation is an endotoxin effect."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "Endotoxins are toxic in amounts measured in:",
      o: ["Micrograms", "Milligrams", "Grams", "Nanograms"],
      a: 3,
      e: "Endotoxin is toxic in nanogram amounts, making it far more potent by mass than the units listed."
    },
    {
      t: "Toxins", s: "Unit 3", d: "applied",
      q: "Compared with exotoxins, endotoxins are:",
      o: ["Weakly immunogenic", "Heat-labile proteins", "Converted to toxoids", "Highly immunogenic"],
      a: 0,
      e: "Endotoxins are weakly immunogenic and are not converted to toxoids. Exotoxins are highly immunogenic proteins that form toxoids."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "Fibrinolysis, an effect of endotoxin, is the:",
      o: ["Clotting of plasma", "Enzymatic breakdown of fibrin", "Lysis of red blood cells", "Digestion of collagen"],
      a: 1,
      e: "Fibrinolysis is the enzymatic breakdown of fibrin. Plasma clotting is produced by coagulase, not endotoxin."
    },
    {
      t: "Toxins", s: "Unit 3", d: "calc",
      q: "Endotoxin is toxic at about 1 nanogram per kg body weight. The minimum toxic dose for a 60 kg adult is:",
      o: ["6 ng", "600 ng", "60 ng", "0.6 ng"],
      a: 2,
      e: "1 ng/kg × 60 kg = 60 ng. Dividing instead of multiplying gives the tempting 0.6 ng."
    },
    {
      t: "Toxins", s: "Unit 3", d: "calc",
      q: "Superantigens stimulate about 30% of T cells. In a patient with 2 × 10¹¹ T cells, the number stimulated is:",
      o: ["6 × 10⁹", "2 × 10¹⁰", "3 × 10¹¹", "6 × 10¹⁰"],
      a: 3,
      e: "30% of 2 × 10¹¹ = 0.3 × 2 × 10¹¹ = 6 × 10¹⁰. Using 3% instead of 30% gives the tempting 6 × 10⁹."
    },
    {
      t: "Toxins", s: "Unit 3", d: "applied",
      q: "A patient has a localised wound infection but develops damage in a distant organ. The best explanation is that:",
      o: ["Exotoxins circulate to distant tissues", "The bacteria have formed a thick capsule", "The bacteria are non-invasive", "Endotoxin acts only at the wound"],
      a: 0,
      e: "Exotoxins often travel from the site of infection to other tissues where they exert their effects. A capsule aids immune evasion, not distant damage."
    },
    {
      t: "Toxins", s: "Unit 3", d: "applied",
      q: "Which mycotoxin is correctly paired with its effect?",
      o: ["Aflatoxin — hallucinogen", "Lysergic acid — hallucinogen", "Satratoxin — carcinogen", "Aflatoxin — tissue damage"],
      a: 1,
      e: "Lysergic acid from ergot is a hallucinogen. Aflatoxin is carcinogenic and satratoxins damage tissues."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "All of the following are properties of endotoxins EXCEPT:",
      o: ["Heat stability", "Weak immunogenicity", "Conversion to toxoids", "Toxicity in nanogram amounts"],
      a: 2,
      e: "Endotoxins are heat-stable, weakly immunogenic and toxic in nanogram amounts, but unlike exotoxins they are not converted to toxoids."
    },
    {
      t: "Toxins", s: "Unit 3", d: "core",
      q: "A toxin is best defined as:",
      o: ["Any product of bacterial metabolism", "A host antibody against bacteria", "The capsule surrounding a bacterium", "A specific substance damaging host tissue"],
      a: 3,
      e: "A toxin is a specific substance that damages the host, distinct from general metabolic waste or host antibodies."
    },
    {
      t: "Toxins", s: "Unit 3", d: "applied",
      q: "Tetanus toxoid is suitable for immunisation because it is:",
      o: ["Immunogenic but non-toxic", "Toxic but not immunogenic", "A live attenuated organism", "An antitoxin antibody"],
      a: 0,
      e: "Chemical inactivation converts the exotoxin into an immunogenic toxoid that has lost its toxicity. It is neither a live organism nor an antibody."
    },
    {
      t: "Toxins", s: "Unit 3", d: "applied",
      q: "Which of the following is an example of a mycotoxin?",
      o: ["Tetanus toxin", "Cholera toxin", "Diphtheria toxin", "Aflatoxin"],
      a: 3,
      e: "Aflatoxin is a fungal secondary metabolite (mycotoxin), whereas the other three are bacterial exotoxins."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "In the host–parasite relationship, the host is:",
      o: ["The organism that causes disease", "The organism that is always killed", "The environment where pathogens normally live", "The larger organism that supports the parasite"],
      a: 3,
      e: "The host is the larger organism that supports the survival and growth of the smaller organism. The parasite is the smaller disease-causing partner."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "A pathogen is best defined as:",
      o: ["A parasitic organism causing infectious disease", "Any microorganism living on the skin", "A toxin produced by bacteria", "A virus that infects bacteria"],
      a: 0,
      e: "A pathogen is any parasitic organism that causes infectious disease, not merely any commensal microorganism."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "Which is an animate source of pathogens?",
      o: ["Contaminated water", "Contaminated soil", "Other humans and animals", "Contaminated food"],
      a: 2,
      e: "Other humans and animals are animate sources. Water, soil and food are inanimate sources."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "Which is an inanimate source of pathogens?",
      o: ["An infected animal", "Contaminated water", "A human carrier", "A biting insect"],
      a: 1,
      e: "Water is an inanimate source. Infected animals, human carriers and biting insects are animate."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "To survive within a host, a pathogen requires all of the following EXCEPT:",
      o: ["A high oxygen concentration", "A suitable environment", "A source of nutrients", "Protection from harmful elements"],
      a: 0,
      e: "The lecture lists a suitable environment, nutrients and protection from harmful elements. Oxygen level is not a general requirement, and anaerobes grow without it."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "Virulence factors allow a pathogen to:",
      o: ["Grow only outside the host", "Avoid producing toxins", "Remain non-pathogenic in the host", "Outcompete host cells and resist attack"],
      a: 3,
      e: "Virulence factors let the pathogen outcompete host cells and resist host defences. They do not make it non-pathogenic."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "Infection of immune system cells by a pathogen serves to:",
      o: ["Increase antibody production", "Diminish immune function", "Prevent antigenic variation", "Promote phagocytosis"],
      a: 1,
      e: "Infection of immune system cells diminishes their function, helping the pathogen evade host defences."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "applied",
      q: "Which of the following is NOT listed as a portal of entry for pathogens?",
      o: ["Skin", "Respiratory tract", "Hair follicles", "Conjunctiva of the eye"],
      a: 2,
      e: "Portals listed are the skin, respiratory, gastrointestinal and urogenital systems and the conjunctiva of the eye. Hair follicles are not listed."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "applied",
      q: "In addition to vector-borne and sexual contact, the lecture lists which route of entry?",
      o: ["Inhalation of dust", "Ingestion of food", "Skin abrasion", "Blood transfusion"],
      a: 3,
      e: "The lecture adds blood transfusion and organ transplant to vector-borne and sexual contact as entry routes. Inhalation, ingestion and abrasions describe other portals."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "applied",
      q: "Spread of bacteria to deeper tissues involves:",
      o: ["Production of spreading enzymes", "Loss of pili and fimbriae", "Formation of spores", "Reduction of invasiveness"],
      a: 0,
      e: "Deeper spread involves specific products and enzymes that promote spreading. Loss of adherence structures or reduced invasiveness would hinder spread."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "applied",
      q: "Which genus spans the spectrum of virulence factors and invasiveness?",
      o: ["Clostridium", "Yersinia", "Streptococcus", "Bacillus"],
      a: 2,
      e: "Streptococcus spp. span the spectrum. C. tetani is non-invasive, while B. anthracis and Y. pestis are highly invasive."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "Extracellular pathogens grow:",
      o: ["Only inside host cells", "Outside cells in blood and fluids", "Inside the cell nucleus", "Only within red blood cells"],
      a: 1,
      e: "Extracellular pathogens grow outside cells in blood and tissue fluids. Intracellular pathogens grow within cells."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "An obligate intracellular pathogen:",
      o: ["Grows only when inside cells", "Grows within or outside cells", "Grows only in blood plasma", "Cannot cause disease"],
      a: 0,
      e: "Obligate intracellular pathogens grow only inside cells, unlike facultative intracellular pathogens, which grow within or outside cells."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "applied",
      q: "Which statement about the infectious dose 50 (ID50) is correct?",
      o: ["It is identical for all pathogens", "It is the dose that kills 50% of animals", "It varies between pathogens", "It measures antibiotic resistance"],
      a: 2,
      e: "ID50 varies with the pathogen and with the host. The dose that kills 50% of animals is the LD50."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "applied",
      q: "A pathogen with a greater ability to survive outside the host is generally:",
      o: ["Less virulent", "Non-pathogenic", "Unable to colonise", "More virulent"],
      a: 3,
      e: "Greater survival outside the host is correlated with greater virulence, whereas direct-contact pathogens tend to be less virulent."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "calc",
      q: "The ID50 of a strain is 200 organisms. An exposure to 1,000 organisms represents how many ID50 doses?",
      o: ["2", "5", "20", "50"],
      a: 1,
      e: "1,000 ÷ 200 = 5 ID50 doses. Subtracting the ID50 gives the tempting 800, which is not a dose count."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "calc",
      q: "Handwashing reduces an inoculum from 10,000 to 100 organisms. The percentage reduction is:",
      o: ["99%", "90%", "9%", "99.9%"],
      a: 0,
      e: "Reduction = (10,000 − 100)/10,000 × 100 = 99%. A tenfold fall gives 90%, so 99% is correct for a hundredfold fall."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "Infectious disease may be caused by viruses, bacteria, fungi, protozoa and:",
      o: ["Algae", "Archaea", "Helminths", "Pollen"],
      a: 2,
      e: "The lecture lists viruses, bacteria, fungi, protozoa and helminths as causes of infectious disease."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "To cause disease, a pathogen must:",
      o: ["Contact a host only", "Contact a host and survive within it", "Survive outside the host only", "Produce endotoxin"],
      a: 1,
      e: "Contact alone is insufficient. The pathogen must also survive within the host, which requires a suitable environment, nutrients and protection."
    },
    {
      t: "Transmission & host factors", s: "Unit 3", d: "core",
      q: "The first step in the disease process is:",
      o: ["Toxin production", "Invasion of deeper tissues", "Evasion of the immune system", "Entrance and attachment"],
      a: 3,
      e: "Entrance and attachment is the first step. Invasion, immune evasion and toxin production follow colonisation."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "calc",
      q: "A 50 kg patient is prescribed praziquantel 60 mg/kg orally in two divided doses. How much is given per dose?",
      o: ["1,500 mg", "3,000 mg", "750 mg", "6,000 mg"],
      a: 0,
      e: "Total dose = 60 × 50 = 3,000 mg, given as two doses 6 hours apart, so each dose is 1,500 mg. Giving the full 3,000 mg at once is the tempting error."
    },
    {
      t: "Trematodes", s: "Unit 4", d: "applied",
      q: "Which schistosome egg is half the size of Schistosoma haematobium eggs and has a curved terminal spine?",
      o: ["S. mansoni", "S. japonicum", "S. intercalatum", "S. mekongi"],
      a: 2,
      e: "S. intercalatum eggs are half the size of S. haematobium eggs and have a curved or bent terminal spine. S. mansoni has a lateral spine."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "core",
      q: "In taeniasis, which stage is more likely to cause disease?",
      o: ["The larval stage", "The adult tapeworm", "The egg shell", "The gravid proglottid"],
      a: 0,
      e: "Taenia larvae encysting in tissues are more likely to cause disease than adult tapeworms, which are often asymptomatic."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "applied",
      q: "Adult Taenia infection is usually asymptomatic except for:",
      o: ["Bloody diarrhoea and high fever", "Passing gravid segments in the stool", "Haematuria and bladder pain", "Epilepsy and hydrocephalus"],
      a: 1,
      e: "Adult taeniasis is asymptomatic apart from passing gravid segments and the wriggling of proglottids from the anus. Epilepsy and hydrocephalus indicate neurocysticercosis."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "core",
      q: "Microscopic diagnosis of taeniasis is not possible during the first 3 months because:",
      o: ["Eggs are not yet calcified", "The eggs are too small to see", "Adult tapeworms have not yet developed", "Proglottids are not yet infective"],
      a: 2,
      e: "Eggs and proglottids cannot be found until adult tapeworms develop, which takes about 3 months after infection."
    },
    {
      t: "Cestodes & nematodes", s: "Unit 4", d: "calc",
      q: "A 60 kg patient is given pyrantel pamoate 11 mg/kg/day for 3 days. The daily dose is:",
      o: ["110 mg", "66 mg", "6,600 mg", "660 mg"],
      a: 3,
      e: "11 mg/kg × 60 kg = 660 mg per day. Dividing the weight by the dose gives the tempting 66 mg."
    }
  );
})();
