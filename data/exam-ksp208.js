/* KSP 208 mid-semester paper, rebuilt section by section from the sitting. */
window.KSP208_PAPER = {
  meta: {
    institution: "KAAF UNIVERSITY COLLEGE",
    faculty: "Pharmacy",
    session: "Regular",
    assessment: "Mid-Semester Examination",
    academicYear: "2025 / 2026",
    level: "200",
    course: "Pharmaceutical Microbiology",
    code: "KSP 208",
    marks: 40,
    duration: "1 hour",
    cardTitle: "Mid-Semester Paper",
    tag: "KSP 208",
    emoji: "🦠",
    blurb: "Section A: 30 MCQs · Section B: 10 marks",
    footer: "All the best!"
  },
  parts: [
    {
      id: "a",
      title: "SECTION A",
      instruction: "Answer all questions. Each question carries 1 mark.",
      marks: 30,
      kind: "mcq",
      items: [
        {
          prompt: "The first person to observe and describe microorganisms with a simple microscope was",
          options: ["Robert Koch", "Antonie van Leeuwenhoek", "Louis Pasteur", "Fracastorius"],
          correct: 1,
          why: "Leeuwenhoek (1675) ground his own lenses and described 'animalcules' in water, saliva and faeces."
        },
        {
          prompt: "The experiment that finally refuted spontaneous generation used a swan-neck flask and was performed by",
          options: ["Louis Pasteur in 1864", "Robert Koch in 1881", "John Tyndall in 1876", "Francesco Redi in 1668"],
          correct: 0,
          why: "Pasteur (1864) showed that air could enter the swan-neck flask but dust and microbes could not, so broth stayed sterile."
        },
        {
          prompt: "Fracastorius (1546) is remembered in microbiology for first suggesting that",
          options: [
            "disease is caused by invisible living 'contagious seeds'",
            "bacteria have a cell wall",
            "hand washing prevents puerperal fever",
            "microbes can be stained with dyes"
          ],
          correct: 0,
          why: "His idea of contagium vivum was the earliest statement of infectious disease transmission."
        },
        {
          prompt: "The person who first proposed agar as a solidifying agent for culture media was",
          options: ["Richard Petri", "Walther Hesse", "Fanny Eilshemius Hesse", "Julius Richard Petri"],
          correct: 2,
          why: "Fanny Hesse suggested agar (from her kitchen experience in the Dutch East Indies); Petri later designed the dish."
        },
        {
          prompt: "Which of the following is NOT one of Koch's postulates?",
          options: [
            "The same pathogen must be present in every case of the disease",
            "The pathogen must be isolated and grown in pure culture",
            "The pathogen must be visible under a light microscope",
            "The pathogen from pure culture must cause the same disease in a healthy host"
          ],
          correct: 2,
          why: "Koch's postulates require presence, isolation in pure culture, reproduction of disease and re-isolation, plus a detectable antibody response. Microscopic visibility is not a postulate."
        },
        {
          prompt: "Which sequence gives the taxonomic ranks from broadest to narrowest?",
          options: [
            "Kingdom → Phylum → Class → Order → Family → Genus → Species",
            "Kingdom → Class → Phylum → Family → Order → Genus → Species",
            "Phylum → Kingdom → Order → Class → Family → Species → Genus",
            "Domain → Phylum → Family → Class → Order → Genus → Species"
          ],
          correct: 0,
          why: "Broad divisions divide into smaller ones: Kingdom, Phylum, Class, Order, Family, Genus, Species."
        },
        {
          prompt: "Which method belongs to genotypic, rather than phenotypic, classification?",
          options: ["Colony morphology", "Antibiogram", "Nucleic acid sequence analysis", "Phage typing"],
          correct: 2,
          why: "Genotypic classification uses DNA hybridisation and nucleotide sequencing; the other three are phenotypic."
        },
        {
          prompt: "A biovar is best defined as a strain that differs from other strains of the same species by its",
          options: ["antigenic properties", "biochemical or physiological behaviour", "colony colour only", "phage sensitivity"],
          correct: 1,
          why: "Biovars differ biochemically or physiologically; serovars differ antigenically; morphovars differ in morphology."
        },
        {
          prompt: "A serovar is a strain that differs from others of the same species in its",
          options: ["biochemical reactions", "antigenic properties", "growth temperature", "oxygen requirement"],
          correct: 1,
          why: "Serovars (serotypes) are distinguished by antigenic differences, e.g. Salmonella serovars."
        },
        {
          prompt: "Gram-positive bacteria appear violet after Gram staining because",
          options: [
            "their thick peptidoglycan layer retains the crystal violet–iodine complex",
            "their outer membrane traps safranin",
            "they lack a cell wall",
            "iodine stains the cytoplasm violet"
          ],
          correct: 0,
          why: "The thick peptidoglycan retains crystal violet–iodine; alcohol does not wash it out, so they stay violet."
        },
        {
          prompt: "In Ziehl-Neelsen staining, acid-fast bacilli such as Mycobacterium tuberculosis appear",
          options: ["bluish", "green", "pinkish-red", "colourless"],
          correct: 2,
          why: "Acid-fast organisms retain carbol fuchsin and appear pinkish-red; non-acid-fast cells take the blue counterstain."
        },
        {
          prompt: "The characteristic arrangement of Staphylococcus in a smear is",
          options: ["chains", "grape-like clusters", "pairs", "Chinese-letter groups"],
          correct: 1,
          why: "Staphylococci divide in several planes and stay attached, forming grape-like clusters; streptococci form chains."
        },
        {
          prompt: "Which organism is a Gram-negative coccus?",
          options: ["Staphylococcus aureus", "Streptococcus pyogenes", "Neisseria gonorrhoeae", "Clostridium tetani"],
          correct: 2,
          why: "Neisseria gonorrhoeae is a Gram-negative coccus; staphylococci and streptococci are Gram-positive."
        },
        {
          prompt: "ID50 is the number of pathogens that",
          options: [
            "kills 50% of experimental animals",
            "infects 50% of an experimental group of hosts in a specified time",
            "is needed to produce a visible colony",
            "survives 50% of host defences"
          ],
          correct: 1,
          why: "Infectious dose 50 is the number of pathogens that will infect 50% of an experimental group of hosts in a specified time."
        },
        {
          prompt: "LD50 is defined as the dose that",
          options: [
            "infects 50% of hosts",
            "kills 50% of experimental animals within a specified period",
            "causes 50% of cells to lyse in culture",
            "produces 50% neutralising antibody"
          ],
          correct: 1,
          why: "Lethal dose 50 is the dose that kills 50% of experimental animals within a specified period."
        },
        {
          prompt: "Which property belongs to endotoxin rather than exotoxin?",
          options: ["Heat-labile protein", "Converted to toxoid", "Heat-stable lipopolysaccharide", "Secreted by living cells"],
          correct: 2,
          why: "Endotoxin is heat-stable LPS from the Gram-negative outer membrane; exotoxins are heat-labile proteins."
        },
        {
          prompt: "Exotoxins are chemically inactivated to form",
          options: ["endotoxins", "toxoids", "superantigens", "capsules"],
          correct: 1,
          why: "Chemically inactivated exotoxins (e.g. tetanus toxoid) remain immunogenic and are used as vaccines."
        },
        {
          prompt: "Superantigens are dangerous mainly because they",
          options: [
            "lyse red blood cells",
            "stimulate about 30% of T cells and release large amounts of cytokines",
            "block the bacterial cell wall",
            "destroy host DNA directly"
          ],
          correct: 1,
          why: "Superantigens (e.g. staphylococcal enterotoxin B) overstimulate ~30% of T cells, causing cytokine release and multi-organ failure."
        },
        {
          prompt: "A pathogen that is highly virulent in the human host but relatively benign in its vector is most likely transmitted by",
          options: ["direct contact", "the airborne route", "a vector", "vertical transmission"],
          correct: 2,
          why: "The slides note that vector-borne pathogens tend to be highly virulent in humans and relatively benign in the vector."
        },
        {
          prompt: "Which bacterial structure is most directly involved in adherence to host cells?",
          options: ["Capsule", "Pili (fimbriae)", "Flagellum", "Endospore"],
          correct: 1,
          why: "Pili/fimbriae mediate attachment to specific host cell receptors, the first step of colonisation."
        },
        {
          prompt: "A zoonosis is an infection that",
          options: [
            "is transmitted from animals to humans",
            "only affects immunocompromised patients",
            "is spread by contaminated water",
            "is caused by a virus only"
          ],
          correct: 0,
          why: "Zoonoses pass from animals to people, e.g. brucellosis, rabies and toxoplasmosis."
        },
        {
          prompt: "The correct order of larval stages in trematodes is",
          options: [
            "miracidium → sporocyst → redia → cercaria",
            "cercaria → miracidium → redia → sporocyst",
            "redia → cercaria → miracidium → sporocyst",
            "sporocyst → miracidium → cercaria → redia"
          ],
          correct: 0,
          why: "The miracidium is first, then sporocyst, redia and cercariae; metacercariae are infective for flukes other than schistosomes."
        },
        {
          prompt: "The infective stage of the hookworm is the",
          options: ["rhabditiform larva (L1)", "filariform larva (L3)", "embryonated egg", "adult worm"],
          correct: 1,
          why: "L1 and L2 are rhabditiform and non-infective; the filariform L3 penetrates skin, travels to the lungs, up the trachea and into the gut."
        },
        {
          prompt: "Which Schistosoma egg has a terminal spine?",
          options: ["Schistosoma mansoni", "Schistosoma haematobium", "Schistosoma japonicum", "Schistosoma intercalatum"],
          correct: 1,
          why: "S. haematobium eggs have a terminal spine and are found in urine; S. mansoni eggs have a lateral spine."
        },
        {
          prompt: "A lateral spine on the egg is characteristic of",
          options: ["Schistosoma haematobium", "Schistosoma mansoni", "Schistosoma japonicum", "Fasciola hepatica"],
          correct: 1,
          why: "S. mansoni eggs show a prominent lateral spine and are recovered from stool."
        },
        {
          prompt: "Paragonimus westermani is a fluke that lives in the",
          options: ["liver", "lungs", "small intestine", "urinary bladder"],
          correct: 1,
          why: "Paragonimus is the lung fluke; eggs are coughed up in sputum or swallowed and passed in stool."
        },
        {
          prompt: "The scolex of Taenia species bears",
          options: ["four cup-shaped suckers", "six hooklets only", "a terminal spine", "no attachment organ"],
          correct: 0,
          why: "The scolex has four cup-shaped suckers; T. solium also bears a rosette of hooks. The rest of the worm is the strobila of proglottids."
        },
        {
          prompt: "A gravid proglottid with 15–20 uterine branches belongs to",
          options: ["Taenia solium", "Taenia saginata", "Echinococcus granulosus", "Hymenolepis nana"],
          correct: 1,
          why: "T. saginata has 15–20 uterine branches per gravid proglottid; T. solium has about 7–13."
        },
        {
          prompt: "Which feature is typical of helminths as a group?",
          options: [
            "A highly developed nervous system",
            "A complex reproductive system",
            "Presence of a skeletal system",
            "A complete digestive system in every species"
          ],
          correct: 1,
          why: "Helminths have a reduced nervous system, reduced or absent locomotion, and a complex reproductive system; many lack a digestive system."
        },
        {
          prompt: "TCBS agar is the selective medium of choice for",
          options: ["Mycobacterium tuberculosis", "Vibrio cholerae", "Salmonella typhi", "Staphylococcus aureus"],
          correct: 1,
          why: "Thiosulfate-citrate-bile salts-sucrose (TCBS) agar selects and differentiates Vibrio cholerae; LJ is used for M. tuberculosis."
        }
      ]
    },
    {
      id: "b",
      title: "SECTION B",
      instruction: "Answer all questions in the spaces provided. Show the key idea for each mark.",
      marks: 10,
      kind: "model",
      items: [
        {
          prompt: "1. Define biovar and serovar. (2 marks)",
          marks: 2,
          answer:
            "Biovar: a subgroup of strains of one species that differ from the others in biochemical or physiological behaviour (e.g. a sugar-fermenting variant).\n\n" +
            "Serovar (serotype): a subgroup of strains of one species that differ in antigenic properties, detected with specific antisera.\n\n" +
            "Hook: biovar = biology (biochemistry); serovar = surface antigens."
        },
        {
          prompt: "2. State two differences between exotoxins and endotoxins. (2 marks)",
          marks: 2,
          answer:
            "Any two complete pairs score 1 mark each:\n\n" +
            "- Exotoxins are proteins; endotoxins are lipopolysaccharides of the Gram-negative outer membrane.\n" +
            "- Exotoxins are heat-labile; endotoxins are heat-stable.\n" +
            "- Exotoxins are actively secreted by living cells; endotoxin is released when the cell lyses.\n" +
            "- Exotoxins are highly immunogenic and form toxoids; endotoxin is weakly immunogenic and does not form toxoids.\n" +
            "- Exotoxins act specifically on target cells; endotoxin causes general effects such as fever, weakness and shock."
        },
        {
          prompt: "3. Outline the stages of an infectious disease. (3 marks)",
          marks: 3,
          answer:
            "- Incubation period: pathogen enters and multiplies; no signs yet.\n" +
            "- Prodromal stage: early, vague symptoms (malaise, mild fever).\n" +
            "- Illness (acute) stage: characteristic signs and symptoms, highest pathogen load.\n" +
            "- Decline stage: immune response and treatment reduce the pathogen; symptoms fade.\n" +
            "- Convalescence: recovery and return to normal function.\n\n" +
            "Naming the five stages and describing at least three earns full marks."
        },
        {
          prompt:
            "4. A 12-year-old boy from a farming village presents with painless blood in urine. He often swims in a slow-moving stream near his home. " +
            "(a) Name the disease and the causative organism. (b) State the laboratory investigation likely to confirm it. (c) State the drug of choice and its dose. (3 marks)",
          marks: 3,
          answer:
            "(a) Urinary schistosomiasis (bilharzia) caused by Schistosoma haematobium. (1 mark)\n\n" +
            "(b) Urine microscopy for eggs with a terminal spine (midday urine sample). (1 mark)\n\n" +
            "(c) Praziquantel 40 mg/kg orally as a single dose. (1 mark)\n\n" +
            "Note: S. mansoni causes intestinal disease with lateral-spined eggs in stool; both are treated with praziquantel."
        }
      ]
    }
  ]
};
