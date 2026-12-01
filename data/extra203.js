/* Extra topic coverage for KSP203 — Basic Pharmacognosy (229 questions). */
(function () {
  const subject = (window.SUBJECTS || []).find((entry) => entry.id === "ksp203");
  if (!subject) return;
  subject.questions.push(
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "Taxonomic rank is best defined as:",
      o: ["the level a taxon occupies within the classification", "any named group of organisms sharing common traits", "the total number of species placed in one genus", "the process of giving a plant its scientific name"],
      a: 0,
      e: "Rank is the position or level a taxon occupies and expresses how inclusive that group is. A named group sharing traits is a taxon, not a rank, and name-giving is nomenclature."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "The taxonomic hierarchy is best described as:",
      o: ["the evolutionary tree showing every branch of plant life", "the rules governing the citation of author names", "the arrangement of taxa in ranks from broad to specific", "the list of characters used to separate similar species"],
      a: 2,
      e: "The hierarchy arranges taxa in ranks from broad to specific and is meant to show natural and evolutionary relationships. A branching tree is a phylogenetic diagram, not the hierarchy of ranks."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "Which sequence best summarises the scope of plant taxonomy?",
      o: ["collect, press, mount and label specimens", "identify, describe, classify and name plants", "select, cross, propagate and release cultivars", "section, stain, mount and examine tissues"],
      a: 1,
      e: "Taxonomy is concerned with identifying, describing, classifying and naming plants according to shared features. The other sequences describe herbarium practice, microscopy and plant breeding."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "applied",
      q: "Which of the following is NOT one of the four processes of plant taxonomy?",
      o: ["Authentication", "Characterization", "Classification", "Identification"],
      a: 0,
      e: "The four processes are identification, characterization, classification and nomenclature. Authentication is a pharmacognostic activity, not one of the four taxonomic processes."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "applied",
      q: "A pharmacognosist compares an unknown specimen with authenticated herbarium material and concludes it is Senna alata. Which taxonomic process is this?",
      o: ["Nomenclature", "Characterization", "Classification", "Identification"],
      a: 3,
      e: "Identification determines the correct placement and name of a specimen by comparison with known taxa. Characterization describes diagnostic features, and nomenclature formally assigns a valid name."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "applied",
      q: "A character scored simply as present or absent is ______, while one recorded as a measurement is ______.",
      o: ["quantitative; qualitative", "artificial; natural", "vegetative; reproductive", "qualitative; quantitative"],
      a: 3,
      e: "Taxonomic characters may be qualitative (present/absent) or quantitative (measurable variation). Vegetative/reproductive and artificial/natural describe the source or system, not the type of variation."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "Linnaeus based his classification of plants mainly on:",
      o: ["leaf arrangement, venation and the presence of stipules", "flower structure, especially the stamens and pistils", "cotyledon number and the nature of the endosperm", "chromosome number and phytochemical constituents"],
      a: 1,
      e: "Linnaeus used floral structure, particularly stamens and pistils, as the basis of his system. Cotyledon number and endosperm are seed characters, while chromosomes and phytoconstituents belong to modern approaches."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "The natural system of classification was based on:",
      o: ["overall morphological and anatomical similarities", "a few superficial characters chosen for convenience", "evolutionary ancestry supported by fossil evidence", "chemical constituents and chromosome numbers alone"],
      a: 0,
      e: "The natural system, associated with Bentham and Hooker, grouped plants by overall morphological and anatomical similarity. A few superficial characters define the artificial system, while ancestry and fossils define phylogenetic systems."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "Scientific names are preferred to common names mainly because they are:",
      o: ["shorter and easier for patients to pronounce", "completely free of confusion in their application", "methodical and internationally communicable", "always taken from the plant's local language"],
      a: 2,
      e: "Scientific names are methodical and internationally communicable, unlike common names, which are not universal and may be applied indiscriminately. They are not trouble-free: 4,000 grass species have been given 20,000 names."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "calc",
      q: "In the seven-rank hierarchy, how many ranks lie strictly between Class and Species?",
      o: ["Two", "Three", "Four", "Five"],
      a: 1,
      e: "The ranks between Class and Species are Order, Family and Genus, three in all. Division and Kingdom lie above Class, not between Class and Species."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "Plant systematics is best described as the study that:",
      o: ["deals only with rules for writing and citing scientific names", "names and classifies plants using morphological traits only", "adds evolutionary relationships to identification and naming", "describes the external form and organs of crude-drug plants"],
      a: 2,
      e: "Systematics encompasses identification, naming and classification plus evolutionary relationships. Using morphological traits alone describes taxonomy more narrowly, and name-writing rules are nomenclature."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "Which of the following is a secondary aim of plant systematics?",
      o: ["reconstruct the evolutionary history of plant life", "organise information into useful, retrievable forms", "discover all the branches of the tree of life", "document evolutionary changes along those branches"],
      a: 1,
      e: "Synthesising information into a usable, retrievable classification is a secondary aim. Reconstructing evolutionary history, discovering the branches of the tree of life and documenting changes along them are primary aims."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "Chemotaxonomy classifies plants using:",
      o: ["phytoconstituents such as alkaloids", "computer-coded characters of equal importance", "chromosome number, shape and size of cells", "fossil records and evidence of common ancestry"],
      a: 0,
      e: "Chemotaxonomy uses phytoconstituents such as alkaloids, tannins, isoprenoids, proteins and phenols. Chromosome data define cytotaxonomy, while coded characters of equal weight define numerical taxonomy."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "Cytotaxonomy relies on which kind of evidence?",
      o: ["phytoconstituents such as alkaloids and tannins", "numerical codes assigned to morphological characters", "the fossil record and geological dating of lineages", "cytological information such as chromosome number"],
      a: 3,
      e: "Cytotaxonomy uses cytological information: chromosome number, shape and size of cells. Chemical constituents belong to chemotaxonomy and coded, equally weighted characters to numerical taxonomy."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "A defining feature of numerical taxonomy is that:",
      o: ["characters are weighted by their evolutionary importance", "classification rests solely on chemical constituents", "only floral characters are included in the analysis", "several characters are coded and weighted equally"],
      a: 3,
      e: "Numerical taxonomy uses computers, assigns codes and numbers to each character and gives several characters equal importance. Weighting characters by evolutionary importance is not part of the method as described."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "Which system of classification is universally accepted today?",
      o: ["Artificial", "Phylogenetic", "Natural", "Numerical"],
      a: 1,
      e: "Phylogenetic systems, developed after Darwin, are universally accepted because they reflect common ancestry. The artificial and natural systems are mainly of historical importance."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "Phylogenetic classification holds that organisms placed in the same taxon:",
      o: ["share a common ancestor and similar genetic constitution", "were described by the same author in a single publication", "occupy the same habitat and show similar growth habits", "have identical chromosome numbers and cell sizes"],
      a: 0,
      e: "In phylogenetic systems all organisms in the same taxa are held to have originated from a common ancestor, using morphology and genetic constituents including fossil evidence. Shared habitat or a shared author does not define a taxon."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "In Engler's hierarchy for peppermint, which rank comes immediately below Class?",
      o: ["Tribe", "Subfamily", "Subclass", "Suborder"],
      a: 2,
      e: "The sequence descends Class Dicotyledoneae, Subclass Sympetalae, Order Tubiflorae, Suborder Verbenineae, Family Labiatae. Suborder lies below Order, and subfamily and tribe lie below Family."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "In the peppermint hierarchy, Stachydoideae is the:",
      o: ["tribe", "subfamily", "suborder", "subclass"],
      a: 1,
      e: "Stachydoideae is the subfamily and Satureieae is the tribe within Labiatae. Suborder is Verbenineae and subclass is Sympetalae."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "Peppermint (Mentha piperita) belongs to which order in Engler's scheme?",
      o: ["Sapindales", "Verbenineae", "Satureieae", "Tubiflorae"],
      a: 3,
      e: "Peppermint is placed in the order Tubiflorae. Verbenineae is its suborder, Satureieae its tribe, and Sapindales is the order of mango."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "Which order contains Mangifera indica?",
      o: ["Tubiflorae", "Sapindales", "Anacardiaceae", "Sapindaceae"],
      a: 1,
      e: "Mango is in the order Sapindales and the family Anacardiaceae. Sapindaceae is a different family, and Tubiflorae is the order of peppermint."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "A specific error of Bentham and Hooker's natural system was that it placed gymnosperms:",
      o: ["among the cryptogams, together with ferns", "outside the phanerogams altogether", "at the base of the dicotyledons only", "between monocotyledons and dicotyledons"],
      a: 3,
      e: "The natural system wrongly placed gymnosperms between monocotyledons and dicotyledons and more broadly failed to show phylogenetic relationships. Gymnosperms are seed plants and were not placed among cryptogams."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "The characteristic outcome of plant systematics is a:",
      o: ["list of accepted names and their synonyms", "hierarchical classification of ranked taxa", "descriptive monograph of a single species", "phylogenetic tree of relationships"],
      a: 3,
      e: "Systematics records long-term lineage history, so its outcome is a phylogenetic tree of relationships. A hierarchical classification of ranked taxa is the outcome of taxonomy."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "applied",
      q: "Mentha piperita var. officinalis Sole is known as:",
      o: ["White Peppermint", "Black Peppermint", "Water Peppermint", "Japanese Peppermint"],
      a: 0,
      e: "The lecture names var. officinalis Sole as White Peppermint and var. vulgaris Sole as Black Peppermint. The other two names are not used in the guide."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "applied",
      q: "Which variety of Mentha piperita is called Black Peppermint?",
      o: ["var. officinalis Sole", "var. piperita Linnaeus", "var. vulgaris Sole", "var. crispa Sole"],
      a: 2,
      e: "Black Peppermint is Mentha piperita var. vulgaris Sole, while var. officinalis Sole is White Peppermint. The other epithets do not appear in the lecture."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "applied",
      q: "Mango and peppermint are both placed in which division?",
      o: ["Dicotyledoneae", "Sympetalae", "Plantae", "Angiospermae"],
      a: 3,
      e: "Both plants are in Division Angiospermae. Dicotyledoneae is their class and Plantae their kingdom, while Sympetalae is a subclass used only for peppermint."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "applied",
      q: "The entries Dicotyledonae (mango) and Dicotyledoneae (peppermint) refer to the same:",
      o: ["family", "class", "order", "division"],
      a: 1,
      e: "Both spellings denote the class of dicotyledons; the difference is orthographic. Division is Angiospermae, and the orders are Sapindales and Tubiflorae."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "applied",
      q: "Which statement about taxonomy and systematics is correct?",
      o: ["Taxonomy records lineage history; systematics modifies with new data", "Both change only when a new international code is issued", "Taxonomy modifies with new data; systematics records lineage history", "Both are fixed once published and never revised at all"],
      a: 2,
      e: "Taxonomy modifies with new information and yields a hierarchical classification, whereas systematics records long-term lineage history and yields a phylogenetic tree. Neither is fixed, and code revisions are not their driving change."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "applied",
      q: "Which stated importance of plant systematics deals directly with crude drugs?",
      o: ["It aids discovery and authentication of new crude drugs", "It supports herbarium development and biodiversity records", "It provides consistent scientific names worldwide", "It organises botanical diversity and facilitates identification"],
      a: 0,
      e: "Systematics aids in discovering and authenticating new crude drugs. Consistent names, herbaria and biodiversity documentation are also listed importances but do not deal directly with crude drugs."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "applied",
      q: "Which rank appears in the peppermint hierarchy but not in the mango hierarchy as tabulated?",
      o: ["Suborder", "Division", "Genus", "Order"],
      a: 0,
      e: "Peppermint has the suborder Verbenineae, and also a subclass, subfamily and tribe, while the mango column gives only the seven main ranks. Division, order and genus appear for both plants."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "applied",
      q: "A plant placed in the order Tubiflorae, suborder Verbenineae and family Labiatae is:",
      o: ["Senna alata", "Mangifera indica", "Mentha piperita", "Solanum tuberosum"],
      a: 2,
      e: "This is the Engler hierarchy of peppermint, Mentha piperita. Mango is in Sapindales and Anacardiaceae, and the other species are not placed in these ranks in the lecture."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "applied",
      q: "In Engler's scheme as tabulated, the hierarchy for peppermint begins with:",
      o: ["Division", "Kingdom", "Class", "Order"],
      a: 0,
      e: "Engler's column starts at Division Angiospermae; the kingdom is not given. Class, order, family, genus and species follow below it."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "calc",
      q: "Systema Naturae (1735) and Species Plantarum (1753) are how many years apart?",
      o: ["18", "20", "28", "38"],
      a: 0,
      e: "1753 - 1735 = 18 years. The first work coined systematics, and the second first used the binomial system completely."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "calc",
      q: "Linnaeus lived from 1707 to 1778 and published Species Plantarum in 1753. How old was he in that year?",
      o: ["36", "46", "56", "71"],
      a: 1,
      e: "1753 - 1707 = 46 years. The figure 71 is his age at death in 1778, not his age at publication."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "Which statement about the generic epithet is correct?",
      o: ["It is usually an adjective, begins lowercase and is italicised", "It is always a noun, begins with a capital and is italicised", "It follows the specific epithet and is never italicised", "It is written in capitals and is never italicised at all"],
      a: 1,
      e: "The generic epithet is the first part of the binomial, always a noun (or adjective used as a noun), begins with a capital and is italicised. Lowercase and adjectival describe the specific epithet, and the authority is the part not italicised."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "In plant nomenclature, the trinomial is used to indicate:",
      o: ["a hybrid between two species of the same genus", "a cultivar raised by horticultural selection", "an infraspecific rank such as a subspecies", "a species whose name is not yet known"],
      a: 2,
      e: "In plants the trinomial indicates an infraspecific category such as a subspecies or variety, the binomial remaining more widely applied; in zoology the trinomial is officially recognised. Hybrids, cultivars and unknown species have their own conventions."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "Caryophyllum foliis gramineus umbellatis corymbis is an example of a:",
      o: ["polynomial name", "trinomial name", "binomial name", "cultivar name"],
      a: 0,
      e: "It is a polynomial, a long descriptive name made of several words, attributed in the lecture to Bentham. A binomial has two parts and a trinomial three, while cultivar names use cv. or single quotes."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "Carolus Linnaeus Latinized his name from:",
      o: ["Carl Linnaeus", "Karl Linné", "Carolus Linnaeus", "Carl von Linné"],
      a: 3,
      e: "Linnaeus Latinized Carl von Linné to Carolus Linnaeus. The other forms are not the name given in the lecture."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "In Arum masculatum L., the abbreviation L. denotes:",
      o: ["the family to which the plant belongs", "Linnaeus, the author of the name", "the locality where the plant was found", "the variety described by the author"],
      a: 1,
      e: "The authority name follows the specific epithet and is not italicised; L. is the standard abbreviation for Linnaeus. Family, locality and variety are not indicated by an author abbreviation."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "The 2025 edition of the ICN is known as the:",
      o: ["Vienna Code", "Tokyo Code", "Madrid Code", "Seattle Code"],
      a: 2,
      e: "The modern rules governing plant taxonomic terminology are laid down in the ICN (Madrid Code), 2025. The other cities are not the code named in the lecture."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "Solanum torvum and Solanum tuberosum illustrate:",
      o: ["two different genera of the same family", "a polynomial and a trinomial name", "cultivar names of one species", "binomial nomenclature in one genus"],
      a: 3,
      e: "Both names share the genus Solanum but have different specific epithets, illustrating Linnaeus's binomial system. They are not separate genera, polynomials, trinomials or cultivars."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "A demerit of scientific names mentioned in the lecture is that:",
      o: ["one species can never have more than one name", "they are based on unclear local reasoning", "their application is not always simple", "they cannot be communicated between countries"],
      a: 2,
      e: "Scientific names are methodical and internationally communicable, but their application is not simple: 4,000 grass species have been given 20,000 names. Unclear reasoning and multiple names for one plant are problems of common names."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "Platanus x acerifolia is an example of a hybrid that has been:",
      o: ["written as a cultivar name", "misapplied to two genera", "rejected as a synonym", "given its own new name"],
      a: 3,
      e: "A hybrid may be written as a cross, Platanus occidentalis x Platanus orientalis, or given a new name such as Platanus x acerifolia. The x marks the hybrid and is not italicised; it does not make the name a cultivar or synonym."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "In Sansevieria trifasciata cv. Golden Hahnii, the abbreviation cv. stands for:",
      o: ["variety", "varietas", "civitate", "cultivar"],
      a: 3,
      e: "cv. stands for cultivar, a horticultural category whose name is not italicised. Variety would be abbreviated var., and varietas is its Latin form."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "In a binomial name, the first word always denotes the:",
      o: ["genus", "author", "family", "species"],
      a: 0,
      e: "The binomial consists of the generic epithet followed by the specific epithet, so the first word is the genus, as in Mangifera. The author follows the epithet and the family is a higher rank."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "Polynomial names were abandoned mainly because they:",
      o: ["could not be written in Latin or Latinized form", "failed to describe the plant's diagnostic features", "became cumbersome as the number of plants increased", "were reserved for animals and never used for plants"],
      a: 2,
      e: "By the mid-18th century polynomial names had become cumbersome and contrary to the philosophy of nomenclature as more plants were discovered. They were Latin and descriptive, so the other reasons are false."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "applied",
      q: "When handwritten, how should Mangifera indica be marked?",
      o: ["Both words underlined with one continuous line", "Both words underlined, but separately", "Only the genus underlined, never the epithet", "Neither word underlined; only the author is"],
      a: 1,
      e: "When handwritten, the genus and specific epithet are underlined separately, corresponding to italics in print. The authority is not underlined, and a continuous line would not mark the two parts separately."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "applied",
      q: "Which of the following names is written correctly?",
      o: ["Cassia alata", "cassia alata", "CASSIA ALATA", "Cassia Alata"],
      a: 0,
      e: "The genus is capitalised and the specific epithet is lowercase, both italicised in print. Capitalising the epithet, lowercasing the genus or using capitals throughout breaks the rule."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "applied",
      q: "One taxonomist treats Labiatae as a family while another treats it as a subfamily. This illustrates that:",
      o: ["the earlier name must be rejected as a synonym", "the ICN forbids the use of the rank of subfamily", "taxonomists may disagree about the rank of a group", "family names are always preferred over subfamily names"],
      a: 2,
      e: "Differences arise because botanists may differ: a family may be considered by another taxonomist as a subfamily. The code permits both ranks, and the earlier-name rule concerns competing names, not rank preference."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "calc",
      q: "If 4,000 grass species have been given 20,000 names, the average number of names per species is:",
      o: ["2", "4", "5", "8"],
      a: 2,
      e: "20,000 / 4,000 = 5 names per species on average. This multiplication of names is the confusion the lecture uses to illustrate the demerit of scientific names."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "calc",
      q: "Species Plantarum (1753) and the Madrid Code (2025) are how many years apart?",
      o: ["262", "272", "282", "292"],
      a: 1,
      e: "2025 - 1753 = 272 years. The Madrid Code is the 2025 edition of the ICN."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "The shoot system of a flowering plant consists of the stem together with its:",
      o: ["roots and root hairs", "leaves, buds, flowers and fruits", "cork, phellogen and phelloderm layers", "endodermis and pericycle"],
      a: 1,
      e: "The shoot system is the stem plus its appendages - leaves, buds, flowers and fruits. Roots and root hairs belong to the separate root system, and cork and endodermis are internal tissues."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "applied",
      q: "A twig shows regular swellings, each bearing a leaf and a bud. These swellings are the:",
      o: ["Nodes", "Internodes", "Lenticels", "Stipules"],
      a: 0,
      e: "Nodes are the points on the stem that bear leaves and buds. Internodes are the regions between successive nodes, and lenticels are pores on the stem surface."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "A crude drug that consists of a whole plant organ, such as a leaf, bark or root, is described as:",
      o: ["a powdered mixture", "a pure chemical isolate", "an organised crude drug", "an extracted essential oil"],
      a: 2,
      e: "Whole plant organs such as leaves, barks, roots and seeds are organised crude drugs. Extracts, oils and pure isolates are unorganised products."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "A stem that is soft and green rather than hard and woody is described as:",
      o: ["Lignified", "Succulent", "Climbing", "Herbaceous"],
      a: 3,
      e: "Herbaceous describes a soft, green stem. Lignified and woody describe hard, secondary-thickened stems, while succulent means thick and fleshy."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "applied",
      q: "A thick, fleshy stem that stores water is described as:",
      o: ["Woody", "Herbaceous", "Succulent", "Lenticellate"],
      a: 2,
      e: "Succulent (fleshy) describes a thick, water-storing stem. Lenticellate refers to the surface bearing lenticels, not to consistency."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "A stem that twines around a support is recorded under habit as:",
      o: ["Modified", "Climbing", "Succulent", "Herbaceous"],
      a: 1,
      e: "Climbing is one of the habit and consistency terms listed for stems. Succulent and herbaceous describe consistency, not the twining habit."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "applied",
      q: "Which of the following is NOT a cross-sectional outline recorded for stems?",
      o: ["Circular", "Angular", "Flattened", "Striated"],
      a: 3,
      e: "Stem outlines are recorded as circular, angular, flattened, hollow or solid. Striated is a surface feature, not a cross-sectional outline."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "A stem surface marked with fine longitudinal lines is described as:",
      o: ["Smooth", "Ridged", "Striated", "Lenticellate"],
      a: 2,
      e: "Striated means marked with fine longitudinal lines. Ridged means raised ridges, and lenticellate means bearing lenticels."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "Lenticels, fissures and lichens are recorded when describing the:",
      o: ["inner surface of a bark", "outer surface of a bark", "fracture of a root", "habit of a stem"],
      a: 1,
      e: "The outer surface of a bark is described by lenticels, fissures and lichens. The inner surface is described by striations, colour and smoothness."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "applied",
      q: "Which feature is recorded for the inner surface of a bark drug?",
      o: ["Striations", "Lenticels", "Lichens", "Fissures"],
      a: 0,
      e: "Inner-surface features are striations, colour and smoothness. Lenticels, fissures and lichens belong to the outer surface."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "In a bark description, 'form of the pieces' refers to the:",
      o: ["thickness of the cork layer", "pattern of the outer lenticels", "shape of the cut pieces", "colour of the inner surface"],
      a: 2,
      e: "Bark is described by the form (shape) of the pieces, then by the outer and inner surfaces. Lenticels and inner colour are separate surface characters."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "When a root drug is described 'according to plant group', the distinction being made is between:",
      o: ["dicot and monocot roots", "fresh and dried roots", "whole and cut roots", "outer and inner surfaces"],
      a: 0,
      e: "Roots are typed according to plant group, for example dicot versus monocot. Freshness, sample state and surfaces are recorded under other headings."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "Which organ is described by habit, cross-sectional outline and surface?",
      o: ["Root", "Stem", "Leaf", "Seed"],
      a: 1,
      e: "Stem morphology records nodes and internodes, habit and consistency, cross-sectional outline and surface. Roots are described by plant group, form and fracture."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "applied",
      q: "A crude drug consists of flat or curved pieces with rough outer surfaces bearing lenticels and smooth inner surfaces. The organ is most likely a:",
      o: ["root", "leaf", "seed", "bark"],
      a: 3,
      e: "Flat or curved pieces with distinct outer and inner surfaces are typical of bark. Roots, leaves and seeds do not show this combination of outer and inner bark surfaces."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "Rhizomes and tubers are best classified as:",
      o: ["Underground stems", "Roots used for storage", "Root hairs", "Lateral roots"],
      a: 0,
      e: "Rhizomes and tubers are underground stems, recognised by nodes, internodes, scale leaves or buds. Storage roots and root hairs belong to the root system."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "Which list contains only plant organs that may form organised crude drugs?",
      o: ["Alkaloids, tannins and resins", "Powders, extracts and tinctures", "Leaves, barks, roots and seeds", "Starch, sugar and fixed oils"],
      a: 2,
      e: "Leaves, barks, roots and seeds are whole organs. Alkaloids, starch and fixed oils are constituents, and powders and extracts are processed products."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "calc",
      q: "A straight stem segment 30 cm long carries 10 equal internodes. Each internode measures:",
      o: ["1.0 cm", "3.0 cm", "10.0 cm", "30.0 cm"],
      a: 1,
      e: "30 cm divided by 10 internodes gives 3.0 cm per internode. Multiplying 30 by 10 would wrongly give 300 cm."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "calc",
      q: "In a batch of 250 bark pieces, 40 bear lichens on the outer surface. What percentage of the pieces is affected?",
      o: ["6.3%", "20.0%", "25.0%", "16.0%"],
      a: 3,
      e: "40/250 x 100 = 16.0%. The value 20.0% comes from dividing 40 by 200, not by the full batch of 250."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "applied",
      q: "A stem is described as 'angular and hollow'. These terms belong to the:",
      o: ["cross-sectional outline", "habit and consistency", "surface and texture", "dimensions and colour"],
      a: 0,
      e: "Circular, angular, flattened, hollow and solid are cross-sectional outlines. Habit covers herbaceous, woody, succulent and climbing forms."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "Which of the following is a surface feature of a stem?",
      o: ["Solid", "Ridged", "Circular", "Flattened"],
      a: 1,
      e: "Surface features include smooth, striated, ridged, hairy, lenticellate and fissured. Solid, circular and flattened are cross-sectional outlines."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "In alternate phyllotaxy:",
      o: ["Two leaves arise at the same node", "One leaf arises at each node", "Three or more leaves arise at one node", "Leaves arise only at the base of the stem"],
      a: 1,
      e: "Alternate means one leaf at each node, with successive leaves staggered. Two leaves at a node is opposite and three or more is whorled."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "Opposite phyllotaxy means that:",
      o: ["Two leaves at one node, opposite", "One leaf at each node, staggered", "Three or more leaves at one node", "Leaves arising only from the root"],
      a: 0,
      e: "Opposite: two leaves arise at the same node, opposite each other. One leaf at each node is alternate and three or more is whorled."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "The stalk that attaches the lamina to the stem is the:",
      o: ["Midrib", "Stipule", "Leaf base", "Petiole"],
      a: 3,
      e: "The petiole is the stalk attaching the blade to the stem. The midrib is the main vein within the blade, and stipules arise at the leaf base."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "The vascular framework of a leaf is formed by the:",
      o: ["Lamina and petiole", "Midrib and veins", "Apex and margin", "Stipules and sheath"],
      a: 1,
      e: "The midrib and veins form the vascular framework whose pattern aids identification. The lamina is the blade and the apex and margin are outline features."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "Venation is best defined as the:",
      o: ["Pattern of the vascular network", "Arrangement of leaves on the stem", "Outline of the lamina", "Texture of the leaf surface"],
      a: 0,
      e: "Venation is the pattern of the vascular network in the blade. Arrangement of leaves on the stem is phyllotaxy, a different character."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "applied",
      q: "Venation is especially useful in identification when:",
      o: ["Shape alone is insufficient", "The leaf has been powdered", "The leaf is sessile", "The margin is entire"],
      a: 0,
      e: "Venation is used especially when shape alone is not sufficient. In powder the venation pattern is destroyed, and a sessile or entire leaf can still show clear venation."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "The upper surface of a leaf is described as:",
      o: ["Abaxial", "Adaxial", "Axillary", "Basal"],
      a: 1,
      e: "The upper surface is adaxial and the lower is abaxial; colour of the two surfaces should be compared. Axillary refers to the angle between leaf and stem."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "A leaf surface covered with hairs is described as:",
      o: ["Glabrous", "Coriaceous", "Membranous", "Pubescent"],
      a: 3,
      e: "Pubescent (hairy) means covered with hairs, whereas glabrous means hairless. Coriaceous and membranous are texture terms, not surface terms."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "A thin, papery leaf texture is described as:",
      o: ["Coriaceous", "Succulent", "Membranous", "Gland-dotted"],
      a: 2,
      e: "Membranous means thin and papery; coriaceous means leathery and succulent means fleshy. Gland-dotted describes the surface, not the texture."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "applied",
      q: "Which leaf character may change on drying, so fresh and dried material should both be noted?",
      o: ["Phyllotaxy", "Venation pattern", "Colour", "Leaf base"],
      a: 2,
      e: "Drying may alter the fresh colour, so the two states should be compared and recorded. Phyllotaxy, venation and leaf base are structural and persist on drying."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "applied",
      q: "A student writes that a leaf has a 'pointed tip'. The better practice is to:",
      o: ["Name the apex type by its term", "Record the leaf as entire", "Describe the surface as pubescent", "Measure the petiole length"],
      a: 0,
      e: "The apex should be named with its standard botanical term rather than described loosely as pointed. Entire refers to the margin, not the apex."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "calc",
      q: "In a sample of 80 leaves, 20 have an entire margin. What percentage of the sample has an entire margin?",
      o: ["20%", "40%", "80%", "25%"],
      a: 3,
      e: "20/80 x 100 = 25%. The figure 20% mistakes the count for a percentage of the sample."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "Catharanthus roseus is the lecture's example of which leaf shape?",
      o: ["Ovate", "Cordate", "Elliptic", "Oblong"],
      a: 2,
      e: "Catharanthus roseus illustrates the elliptic leaf. Ovate is illustrated by Hibiscus rosa-sinensis and cordate by Piper betle."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "applied",
      q: "Eucalyptus globulus illustrates which leaf shape?",
      o: ["Cordate", "Oblong", "Lanceolate", "Ovate"],
      a: 2,
      e: "Eucalyptus globulus is the example of a lanceolate leaf. Oblong is illustrated by Mangifera indica and ovate by Hibiscus rosa-sinensis."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "A leaf whose blade is divided into separate leaflets is described as:",
      o: ["Simple", "Compound", "Sessile", "Whorled"],
      a: 1,
      e: "A compound leaf has its blade divided into leaflets; a simple leaf has a single undivided blade. Sessile refers to the absence of a petiole."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "calc",
      q: "A leaf measures 12 cm long and 4 cm wide. Its length-to-width ratio is:",
      o: ["1:3", "2:1", "4:1", "3:1"],
      a: 3,
      e: "12 divided by 4 gives a ratio of 3:1. Reversing the terms would wrongly give 1:3."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "Which pairing of floral whorl and its units is correct?",
      o: ["Calyx - petals; corolla - sepals", "Calyx - stamens; corolla - carpels", "Calyx - carpels; corolla - stamens", "Calyx - sepals; corolla - petals"],
      a: 3,
      e: "The calyx is made of sepals and the corolla of petals. The stamens form the androecium and the carpels the gynoecium."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "The carpels together form the:",
      o: ["Androecium", "Gynoecium", "Calyx", "Corolla"],
      a: 1,
      e: "The gynoecium is the female whorl of carpels. The androecium is the male whorl of stamens."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "The stamens together form the:",
      o: ["Gynoecium", "Corolla", "Androecium", "Calyx"],
      a: 2,
      e: "The androecium is the whorl of stamens. The gynoecium is the whorl of carpels."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "A flower that lacks either the androecium or the gynoecium is:",
      o: ["Imperfect (unisexual)", "Perfect (bisexual)", "Complete", "Coriaceous"],
      a: 0,
      e: "Imperfect (unisexual) means one of the two sexual whorls is absent. Perfect (bisexual) requires both androecium and gynoecium."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "Which statement is correct?",
      o: ["All incomplete flowers are imperfect", "All perfect flowers are incomplete", "All incomplete flowers are complete", "All imperfect flowers are incomplete"],
      a: 3,
      e: "All imperfect flowers are incomplete, but not all incomplete flowers are imperfect: a flower may lack the calyx yet still have both sexual whorls."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "applied",
      q: "A flower has calyx, corolla and androecium but no gynoecium. It is:",
      o: ["Complete and perfect", "Incomplete and imperfect", "Incomplete but perfect", "Complete but imperfect"],
      a: 1,
      e: "It lacks a whorl, so it is incomplete, and it lacks the gynoecium, so it is imperfect. 'Complete but imperfect' is impossible because completeness requires all four whorls."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "A flower may occur:",
      o: ["Singly or in an inflorescence", "Only singly, never in groups", "Only in an inflorescence", "Only below ground"],
      a: 0,
      e: "The flower may occur singly or in an inflorescence, which is the arrangement of flowers on a common axis. The other options wrongly exclude one of these possibilities."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "An inflorescence is best defined as the:",
      o: ["single flower at the shoot tip", "arrangement of leaves on a stem", "arrangement of flowers on an axis", "union of sepals and petals"],
      a: 2,
      e: "An inflorescence is the arrangement of flowers on a common axis. Leaf arrangement is phyllotaxy, and sepal-petal union is a floral character."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "Convallaria majalis illustrates which inflorescence?",
      o: ["Spike", "Raceme", "Umbel", "Corymb"],
      a: 1,
      e: "Convallaria majalis is the example given for a raceme. Spike is illustrated by Mentha spicata and umbel by Foeniculum vulgare."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "applied",
      q: "Mentha spicata illustrates which inflorescence?",
      o: ["Spike", "Raceme", "Catkin", "Capitulum"],
      a: 0,
      e: "Mentha spicata illustrates the spike. The catkin (ament) is illustrated by Salix alba and the capitulum by Calendula officinalis."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "applied",
      q: "Salix alba illustrates which inflorescence?",
      o: ["Umbel", "Corymb", "Panicle", "Catkin"],
      a: 3,
      e: "Salix alba is the example of a catkin (ament). The umbel is illustrated by Foeniculum vulgare and the panicle by Sambucus nigra."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "applied",
      q: "Foeniculum vulgare illustrates which inflorescence?",
      o: ["Capitulum", "Umbel", "Raceme", "Spike"],
      a: 1,
      e: "Foeniculum vulgare illustrates the umbel. The capitulum is illustrated by Calendula officinalis and the raceme by Convallaria majalis."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "applied",
      q: "Achillea millefolium illustrates which inflorescence?",
      o: ["Cyme", "Corymb", "Panicle", "Catkin"],
      a: 1,
      e: "Achillea millefolium is the example given for a corymb. The cyme (dichasium) is illustrated by Cinchona officinalis."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "applied",
      q: "Sambucus nigra illustrates which inflorescence?",
      o: ["Umbel", "Spike", "Panicle", "Raceme"],
      a: 2,
      e: "Sambucus nigra illustrates the panicle. The umbel is illustrated by Foeniculum vulgare and the spike by Mentha spicata."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "applied",
      q: "Cinchona officinalis illustrates which inflorescence?",
      o: ["Capitulum", "Corymb", "Catkin", "Cyme"],
      a: 3,
      e: "Cinchona officinalis is the example of a cyme (dichasium). The corymb is illustrated by Achillea millefolium."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "Which of the following is NOT an inflorescence type named in the lecture?",
      o: ["Raceme", "Corymb", "Hypanthodium", "Panicle"],
      a: 2,
      e: "The named types are raceme, spike, catkin, umbel, corymb, capitulum, panicle and cyme. Hypanthodium is not among them."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "Placentation refers to the arrangement of the:",
      o: ["ovules within the ovary", "petals within the bud", "stamens on the petals", "sepals around the receptacle"],
      a: 0,
      e: "Placentation is the arrangement of ovules within the ovary and is listed among the reproductive floral characters. Petal arrangement in the bud is aestivation."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "An epipetalous condition means that the stamens are:",
      o: ["absent from the flower", "free from the petals", "borne below the ovary", "united with the petals"],
      a: 3,
      e: "Epipetalous means the stamens are united with the petals; the lecture lists this condition among floral characters used in classification. Free stamens are not epipetalous."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "Hypogyny describes an ovary that is:",
      o: ["fused with the floral tube", "borne above the other floral parts", "borne below the other floral parts", "reduced to a single carpel"],
      a: 1,
      e: "In hypogyny the ovary is superior, borne above the other floral parts, which are attached beneath it. An ovary fused with the floral tube is epigynous."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "applied",
      q: "A flower whose sepals are fused into a tube shows:",
      o: ["an epipetalous condition", "union of petals", "union of sepals", "free floral parts"],
      a: 2,
      e: "Fusion of sepals is union of sepals, one of the floral characters used in classification. Epipetalous refers to stamens united with petals."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "In classification, seeds are compared by structure, number of cotyledons and by the:",
      o: ["presence of endosperm", "colour of the corolla", "length of the petiole", "number of stomata"],
      a: 0,
      e: "Seed characters are structure, cotyledon number and the presence or absence and nature of endosperm. Corolla colour and petiole length are not seed characters."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "The number of cotyledons is used chiefly to separate:",
      o: ["sepals from petals", "roots from rhizomes", "dicots from monocots", "simple from compound leaves"],
      a: 2,
      e: "Cotyledon number separates dicotyledons (two) from monocotyledons (one). It is a seed character and has nothing to do with leaf type or underground organs."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "calc",
      q: "A flower has 5 sepals, 5 petals, 10 stamens and 5 carpels. How many floral parts are there in total?",
      o: ["15", "20", "30", "25"],
      a: 3,
      e: "5 + 5 + 10 + 5 = 25 floral parts. Adding only the perianth and gynoecium (15) omits the stamens."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "calc",
      q: "Of 240 flowers examined, 60 are imperfect. What percentage is imperfect?",
      o: ["25%", "20%", "40%", "75%"],
      a: 0,
      e: "60/240 x 100 = 25%. The figure 20% would come from 60 out of 300 flowers."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "Which heading records whether a drug is whole, cut or fragmented?",
      o: ["Dimensions", "Shape", "Identity", "Texture"],
      a: 2,
      e: "Identity records the plant and organ name and whether the material is whole, cut or fragmented. Dimensions records length, width and thickness."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "Length, width, thickness and diameter are recorded under:",
      o: ["Shape", "Dimensions", "Surface", "Fracture"],
      a: 1,
      e: "Dimensions covers length, width, thickness and, where relevant, diameter. Shape covers the overall outline rather than measurements."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "The overall outline and characteristic form of a drug is recorded under:",
      o: ["Identity", "Colour", "Surface", "Shape"],
      a: 3,
      e: "Shape records the overall outline and characteristic form. Surface records features such as smoothness, hairs or fissures."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "Comparing the external and internal surfaces of a drug belongs to which heading?",
      o: ["Colour", "Texture", "Fracture", "Dimensions"],
      a: 0,
      e: "Colour is recorded for both external and internal surfaces. Texture describes consistency such as papery or leathery, not surface colour."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "Smooth, hairy, wrinkled, fissured and striated are terms used under:",
      o: ["Texture", "Surface", "Shape", "Fracture"],
      a: 1,
      e: "These describe the surface. Texture uses papery, leathery, brittle, fleshy, fibrous or hard."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "Papery, leathery, brittle, fleshy and hard are terms used under:",
      o: ["Surface", "Fracture", "Shape", "Texture"],
      a: 3,
      e: "Texture records consistency: papery, leathery, brittle, fleshy, fibrous or hard. Fracture records short, fibrous, splintery or granular breakage."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "applied",
      q: "A student records papery under fracture and splintery under texture. The correct assignment is:",
      o: ["papery - texture; splintery - fracture", "papery - fracture; splintery - texture", "both terms describe texture", "both terms describe fracture"],
      a: 0,
      e: "Papery is a texture (consistency) term, while splintery describes how the drug breaks, so it belongs to fracture. Swapping them confuses the two headings, a listed common mistake."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "applied",
      q: "Under organoleptic characters, odour should be:",
      o: ["recorded for every sample at any strength", "measured with a calibrated instrument", "noted only when characteristic", "assessed only after tasting the sample"],
      a: 2,
      e: "Odour is noted only when characteristic, with gentle crushing if appropriate. Taste is attempted only when the material is known to be safe."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "Why must the description state whether the material is whole, cut or fragmented?",
      o: ["It limits observable characters", "It fixes the plant's family", "It changes the binomial name", "It replaces microscopy"],
      a: 0,
      e: "Sample state determines which macroscopic characters are still available, so it is part of the identity heading. It does not affect the plant's name or family."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "For a leaf drug, the organ-specific characters recorded include:",
      o: ["cork, phellogen and phelloderm layers", "phyllotaxy, shape, apex and margin", "chromosome number and DNA sequence", "stomatal index and palisade ratio"],
      a: 1,
      e: "Leaf-specific characters are phyllotaxy, type, shape, apex, base, margin, venation, surface and texture. Cork layers belong to bark and the constants to microscopy."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "applied",
      q: "A sample that is discoloured, musty and broken is recorded as showing:",
      o: ["a new botanical variety", "correct pharmacopoeial quality", "high active-constituent content", "deterioration and poor processing"],
      a: 3,
      e: "Discolouration, mustiness and breakage indicate deterioration and poor processing, which macroscopy is meant to detect before analysis. They are not signs of quality."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "Macroscopic examination guides sampling by:",
      o: ["replacing the reference specimen", "measuring the alkaloid content", "choosing representative material", "determining the chromosome number"],
      a: 2,
      e: "Macroscopy guides the selection of representative material for microscopy, phytochemical tests and assays. It does not measure constituents itself."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "Many crude-drug monographs begin with:",
      o: ["a DNA barcode", "a macroscopic description", "a chromosome count", "a microscopical description"],
      a: 1,
      e: "Many pharmacopoeial monographs begin with a macroscopic description, which is why macroscopy supports quality control. DNA barcoding and ash assays are additional tests."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "The best use of an authenticated specimen in macroscopic identification is to:",
      o: ["replace the eight descriptive headings", "avoid identifying the organ", "confirm the price of the drug", "compare it with the description"],
      a: 3,
      e: "The description is compared with a reference material, authenticated specimen or monograph. A specimen supports comparison; it does not replace systematic description."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "applied",
      q: "Which sample most requires escalation to microscopy and chemical tests?",
      o: ["A powdered drug with no gross features", "A whole leaf with clear venation", "An intact bark with distinct lenticels", "A whole seed with a visible hilum"],
      a: 0,
      e: "Powdered or processed material has lost its gross morphology, so microscopy and chemical tests are needed. Whole organs with clear features can be described macroscopically."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "Before describing leaf material, the worker should first decide whether it is:",
      o: ["fresh or dried material", "green or brown material", "a leaf or a leaflet", "smooth or roughly textured"],
      a: 2,
      e: "The leaf-versus-leaflet decision comes first, using the axillary-bud rule. Describing a leaflet as a leaf is a listed common mistake."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "applied",
      q: "A student writes 'green, hairy, leathery'. The best correction is to use:",
      o: ["colour, surface and fracture terms", "only measurements and weights", "binomial names for each character", "standard terms such as pubescent"],
      a: 3,
      e: "Standard terminology such as pubescent (hairy) and coriaceous (leathery) should replace loose words. Colour is acceptable but should also be stated precisely for both surfaces."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "Organoleptic characters include:",
      o: ["length and width", "odour and taste", "surface and texture", "shape and colour"],
      a: 1,
      e: "Organoleptic characters are odour and cautious taste. Length, surface, texture and colour belong to other headings."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "applied",
      q: "Macroscopic examination is called non-destructive because:",
      o: ["the sample is left unchanged", "the sample is first powdered", "the sample is always discarded", "only solvent extracts are examined"],
      a: 0,
      e: "The sample is examined as it is, without being consumed or chemically altered, so it remains available for other tests. Powdering and extraction are destructive preparations."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "calc",
      q: "Five bark pieces measure 8, 9, 10, 11 and 12 cm. Their mean length is:",
      o: ["8 cm", "9 cm", "10 cm", "11 cm"],
      a: 2,
      e: "The total is 50 cm and 50/5 = 10 cm. The median is also 10 cm here, but the mean is obtained by dividing the total by five."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "calc",
      q: "A 250 g sample contains 25 g of foreign matter. The percentage of foreign matter is:",
      o: ["1%", "5%", "25%", "10%"],
      a: 3,
      e: "25/250 x 100 = 10%. The value 25% mistakes the mass in grams for a percentage."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "applied",
      q: "Why are dimensions usually recorded as a range?",
      o: ["Specimens vary naturally in size", "Rulers cannot measure drugs accurately", "Drying always halves the size", "Dimensions are not diagnostic"],
      a: 0,
      e: "Natural variation between specimens means a range is more informative than a single value. Dimensions are diagnostic and can be measured accurately with a ruler."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "The ground tissue system is chiefly concerned with:",
      o: ["storage, support and photosynthesis", "conduction of water and mineral salts", "protection of the organ surface", "secretion of resins and volatile oils"],
      a: 0,
      e: "Ground tissue comprises parenchyma, collenchyma and sclerenchyma and provides storage, support and photosynthesis; conduction belongs to the vascular system and protection to the dermal system."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Which pair of tissues is classed as complex permanent tissue?",
      o: ["Parenchyma and collenchyma", "Epidermis and periderm", "Fibres and sclereids", "Xylem and phloem"],
      a: 3,
      e: "Xylem and phloem are complex because each contains several cell types working together; parenchyma and collenchyma are simple tissues, and fibres and sclereids are only components of sclerenchyma."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Apical meristems are responsible for:",
      o: ["increase in the girth of a stem", "increase in length of roots and shoots", "formation of cork and phelloderm", "production of latex within secretory ducts"],
      a: 1,
      e: "Apical meristems at root and shoot tips add cells that lengthen the organ; increase in girth is the work of lateral meristems such as the vascular and cork cambia."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Compared with differentiated permanent cells, meristematic cells are:",
      o: ["large, with a single central vacuole", "dead, with thick lignified walls and no contents", "small, thin-walled, with dense cytoplasm", "elongated, with corner thickenings"],
      a: 2,
      e: "Meristematic cells are small and thin-walled with dense cytoplasm and prominent nuclei; large vacuoles and thick lignified walls appear only after differentiation."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Which cells are characteristic components of phloem?",
      o: ["Sieve elements, companion cells and phloem parenchyma", "Vessels, tracheids and xylem fibres with thick pitted walls", "Guard cells, subsidiary cells and hairs", "Fibres, sclereids and cork cells"],
      a: 0,
      e: "Phloem contains sieve elements, companion cells and phloem parenchyma, with fibres sometimes present; vessels and tracheids are xylem elements."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "The plant cell vacuole may contain:",
      o: ["cellulose microfibrils and lignin", "chloroplasts and leucoplasts", "suberin lamellae and cutin", "pigments, tannins and mucilage"],
      a: 3,
      e: "The vacuole holds pigments, tannins, mucilage and other soluble constituents; plastids and wall materials such as lignin and suberin lie outside it."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "A fibre is best described as a cell that is:",
      o: ["short, wide and heavily pitted with a wide lumen", "long, narrow, thick-walled with a small lumen", "living, thin-walled and rich in starch", "dead, thin-walled and unlignified"],
      a: 1,
      e: "Fibres are long, narrow cells with thick walls and small lumina, often in bundles; short, variable-shaped, heavily pitted cells are sclereids."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Tracheids differ from vessel elements in being:",
      o: ["wider, shorter, without pits and joined end to end", "living cells that store starch", "narrower, with tapering ends and pits", "confined to the phloem of leaves"],
      a: 2,
      e: "Tracheids are narrower conducting cells with tapering ends and pits, whereas vessel elements are wider and joined end to end."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "The function of xylem is to:",
      o: ["conduct water and minerals and give support", "conduct sugars and other organic solutes to sinks", "regulate gas exchange at the surface", "store starch, oils and water reserves"],
      a: 0,
      e: "Xylem conducts water and dissolved minerals and provides structural support; sugar conduction is the role of phloem."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Starch grains, calcium oxalate crystals and oils are valuable in microscopy because they are:",
      o: ["present in every plant cell", "destroyed by all mounting media and stains", "visible only under low power", "often highly diagnostic of the species"],
      a: 3,
      e: "Cell contents and inclusions are often highly diagnostic and are recorded with cell shape and wall features; they are not universal to every cell."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "applied",
      q: "Starch reserves in a fleshy storage root are held mainly in the:",
      o: ["thick-walled sclerenchyma fibres", "lignified vessel elements", "thin-walled parenchyma of cortex and pith", "suberised cork cells of the outer periderm"],
      a: 2,
      e: "Parenchyma is the storage tissue of cortex, pith and mesophyll; fibres, vessels and cork serve support, conduction and protection instead."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "applied",
      q: "In a powder, a fibre is distinguished from a sclereid mainly by its:",
      o: ["length, narrow width and small lumen", "colour, odour and fracture", "starch content and crystal load", "stomatal index and vein-islet number of the leaf"],
      a: 0,
      e: "Fibres are long and narrow with small lumina, whereas sclereids are short, variable-shaped, heavily lignified and pitted."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "applied",
      q: "In an older woody stem, the epidermis is replaced by periderm produced by the:",
      o: ["vascular cambium", "cork cambium", "apical meristem", "pericycle"],
      a: 1,
      e: "Cork cambium is a lateral meristem producing cork and phelloderm, which together form the periderm; vascular cambium produces secondary xylem and phloem."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "applied",
      q: "Cell shape, wall thickness, lignification, pits and lumen size are recorded in order to:",
      o: ["calculate the stomatal index of the powdered leaf drug", "establish the phyllotaxy of the leaf", "measure the vein-islet number", "assess the diagnostic value of fibres and sclereids"],
      a: 3,
      e: "These features make fibres and stone cells diagnostic in powders; stomatal index, phyllotaxy and vein-islet number are leaf characters unrelated to wall structure."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "applied",
      q: "Surface and secretory tissues are highly valued in pharmacognosy because they:",
      o: ["retain characteristic cells and contents", "form the main water-conducting pathway", "are always dead at maturity and easily measured", "occur only in roots and rhizomes"],
      a: 0,
      e: "Epidermal and secretory structures keep organ-specific shapes and contents that remain recognisable; water conduction is a vascular function."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "calc",
      q: "A stem section contains 45 parenchyma, 12 collenchyma and 3 sclerenchyma cells. What percentage of these cells are sclerenchyma?",
      o: ["6.7%", "20%", "5%", "25%"],
      a: 2,
      e: "Total cells = 45 + 12 + 3 = 60, so sclerenchyma = 3/60 x 100 = 5%; 6.7% wrongly divides by the parenchyma count alone."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "The stomatal pore is bounded by:",
      o: ["a single subsidiary cell", "two guard cells", "a ring of cork cells", "one epidermal hair cell"],
      a: 1,
      e: "Two guard cells surround the stomatal pore; subsidiary cells, when present, lie outside the guard cells."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "Stomata are usually examined in:",
      o: ["transverse sections of the root tip", "longitudinal sections of wood", "powder mounts of bark", "epidermal peels or cleared leaves"],
      a: 3,
      e: "Surface views of the epidermis obtained by peeling or clearing show guard cells, subsidiary cells and hairs, whereas root sections do not display stomata."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "The epidermis of a leaf may be covered by:",
      o: ["a waxy cuticle", "a suberised phellem", "a sclerenchymatous sheath", "a pericycle layer"],
      a: 0,
      e: "A cuticle covers the epidermis and limits water loss; phellem is cork of the periderm and sclerenchymatous sheaths surround monocot bundles."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "A leaf is amphistomatic when stomata occur:",
      o: ["only on the upper epidermis", "only on the lower epidermis", "on both epidermises", "only along the midrib"],
      a: 2,
      e: "Amphistomatic means stomata on both surfaces; upper-only is epistomatic and lower-only is hypostomatic."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "Subsidiary cells are epidermal cells that:",
      o: ["secrete the cuticle over the pore", "surround the guard cells in a pattern", "store starch beneath the epidermis of the leaf", "form the hairs of the leaf surface"],
      a: 1,
      e: "Subsidiary cells are epidermal cells associated with guard cells, and their arrangement defines the stomatal type; they do not form hairs."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "The upper and lower epidermises of the same leaf may differ in:",
      o: ["the presence of a cell wall", "their ability to divide by mitosis after injury", "the presence of a nucleus", "stomatal density, cell pattern and hairs"],
      a: 3,
      e: "The two surfaces often differ in stomatal density, epidermal cell pattern and hairiness, which is why the surface examined must always be stated."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "applied",
      q: "A powdered leaf drug contains only epidermal fragments. Which features can still be assessed?",
      o: ["Stomatal type, trichome characters and wall pattern", "Phyllotaxy, leaf margin and petiole length of the leaf", "Leaf shape, apex and venation pattern", "Fruit type, seed number and endosperm"],
      a: 0,
      e: "Epidermal fragments preserve anticlinal wall pattern, stomatal type and trichome structure; phyllotaxy, shape and margin are macroscopic features lost on powdering."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "applied",
      q: "Wavy anticlinal walls, anomocytic stomata and unicellular hairs together constitute:",
      o: ["the stomatal index of the leaf", "the palisade ratio of the leaf", "the diagnostic fingerprint of the surface", "the vein-islet pattern of the leaf surface examined"],
      a: 2,
      e: "The combination of cell outline, stomatal type and hairs is the diagnostic surface fingerprint; stomatal index and palisade ratio are numerical constants."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "calc",
      q: "A field on the lower epidermis has 160 ordinary epidermal cells and a stomatal index of 20. How many stomata are present?",
      o: ["32", "40", "20", "80"],
      a: 1,
      e: "SI = S/(E+S) x 100, so 20 = S/(160+S) x 100 and S = 40; 32 wrongly takes 20% of 160."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "calc",
      q: "Five fields of 0.2 mm² each contain 12, 14, 13, 15 and 16 stomata. The stomatal number per mm² is:",
      o: ["14", "35", "350", "70"],
      a: 3,
      e: "The five fields total 1.0 mm² and 70 stomata, giving 70 per mm²; 14 is only the mean number per field."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "A vascular bundle with phloem outside, xylem inside and cambium between is:",
      o: ["open collateral", "closed collateral", "radial", "concentric"],
      a: 0,
      e: "Cambium between xylem and phloem makes the bundle open collateral, typical of young dicot stems; closed bundles lack cambium and radial bundles have xylem and phloem on separate radii."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "Vascular bundles of a typical monocot stem are:",
      o: ["open collateral with a cambium", "radial with xylem on alternate radii", "closed collateral without a cambium", "arranged in a single ring"],
      a: 2,
      e: "Monocot bundles are closed collateral, so no cambium forms within them; a ring of open bundles characterises a young dicot stem."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "In many monocot stems, each vascular bundle may be surrounded by:",
      o: ["a distinct endodermis", "a sclerenchymatous sheath", "a layer of cork cambium and phelloderm", "a pericycle of parenchyma"],
      a: 1,
      e: "A sclerenchymatous sheath commonly surrounds monocot bundles; endodermis and pericycle are boundaries of the root stele."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "In a young dicot stem, medullary rays extend:",
      o: ["from the epidermis to the endodermis", "through the centre of each bundle", "from the pericycle into the cortex", "between the bundles toward the pith"],
      a: 3,
      e: "Medullary rays run between adjacent vascular bundles toward the pith; they do not pass through a bundle or reach the epidermis."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "The outermost layer of a young dicot root, which may bear root hairs, is the:",
      o: ["endodermis", "pericycle", "epiblema", "phellogen"],
      a: 2,
      e: "The epiblema or rhizodermis is the outer layer of the young root and bears root hairs; the endodermis and pericycle lie deeper around the stele."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "The endodermis of a young dicot root lies:",
      o: ["inside the cortex, around the stele", "outside the epiblema, as a waxy cuticle layer", "between the xylem and phloem", "in the centre of the pith"],
      a: 0,
      e: "The endodermis is a distinct layer inside the cortex marking the boundary of the stele; it does not separate xylem from phloem on each radius."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "Compared with a young dicot root, the pith of many monocot roots is:",
      o: ["always completely absent", "replaced by secondary xylem and fibres", "converted into pericycle", "more conspicuous in the centre"],
      a: 3,
      e: "Pith is small or absent in many young dicot roots but more conspicuous in many monocot roots; it is not replaced by xylem or pericycle."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "In transverse section, the xylem of a young dicot root often appears as:",
      o: ["a ring of bundles around a large pith", "a central star-like pattern", "bundles scattered through the ground tissue", "a crescent outside the phloem"],
      a: 1,
      e: "Xylem on alternate radii may form a central star-like mass; a ring of bundles indicates a stem, and scattered bundles indicate a monocot stem."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "The periderm is made up of:",
      o: ["cork, cork cambium and phelloderm", "epidermis, cortex and endodermis of the root", "xylem, cambium and phloem", "cortex, rays and pith"],
      a: 0,
      e: "Periderm comprises phellem (cork), phellogen (cork cambium) and phelloderm; the other sets describe primary stem or root tissues."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "The cork cambium of bark is also called the:",
      o: ["phellem", "phelloderm", "phellogen", "pericycle"],
      a: 2,
      e: "Cork cambium is the phellogen; it produces phellem (cork) outwardly and phelloderm inwardly."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "Secondary phloem in a bark drug may contain:",
      o: ["a sclerenchymatous sheath around each vascular bundle", "stomata, trichomes and a cuticle", "an endodermis and a pericycle", "fibres, sclereids, secretory cells and crystals"],
      a: 3,
      e: "Bark phloem may contain fibres, stone cells, secretory cells, crystals and starch; stomata, endodermis and bundle sheaths belong to other tissues."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "The midrib of a leaf should be examined separately because its anatomy:",
      o: ["lacks both xylem and phloem", "differs from that of the lamina", "has no epidermis above it", "contains no chloroplasts at all in its cells"],
      a: 1,
      e: "The midrib has an arrangement different from the lamina and is described separately; it still possesses epidermis and vascular tissues."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "applied",
      q: "A stem section shows scattered closed bundles and no clear cortex or pith. It is:",
      o: ["a monocot stem", "a dicot stem", "a dicot root", "a dorsiventral leaf"],
      a: 0,
      e: "Scattered closed bundles with undifferentiated ground tissue indicate a monocot stem; a dicot stem has a ring of open bundles with distinct cortex and pith."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "applied",
      q: "A root section shows star-shaped central xylem, a prominent endodermis and no pith. It is:",
      o: ["a monocot stem", "a dicot stem", "a rhizome", "a dicot root"],
      a: 3,
      e: "Radial xylem with endodermis and pericycle and little pith identifies a young dicot root; stems have collateral bundles and no endodermis."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "applied",
      q: "Why may the primary arrangement of a dicot stem be lost in an old woody stem?",
      o: ["The bundles become scattered by elongation", "The cambium disappears with age", "Secondary growth greatly modifies the tissues", "The phloem migrates to the inside of the xylem"],
      a: 2,
      e: "Secondary growth adds wood and periderm and can obscure the primary ring; bundles do not become scattered, and phloem does not move inside the xylem."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "applied",
      q: "In bark powder, the distribution of fibres and stone cells is important because it:",
      o: ["proves the material comes from a root", "is often highly diagnostic of the species", "shows that no secondary phloem is present at all", "replaces the need for chemical testing"],
      a: 1,
      e: "Fibre and stone-cell distribution in secondary phloem is often highly diagnostic in bark powders; it neither proves the organ nor replaces other tests."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "applied",
      q: "In a bark section, the layer formed by the phellogen on its inner side is the:",
      o: ["cork", "phelloderm", "secondary phloem", "vascular cambium"],
      a: 1,
      e: "Phellogen produces cork outwardly and phelloderm inwardly, so phelloderm lies between the cork cambium and the cortex."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "applied",
      q: "Root hairs are rarely seen in mature root drugs because they occur:",
      o: ["only in monocot roots", "only on the endodermis", "only in young regions of the root", "only after secondary growth has begun"],
      a: 2,
      e: "Root hairs develop on the epiblema of young root regions and are lost as the root matures; they are not confined to monocots."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "applied",
      q: "A leaf section shows large intercellular air spaces in the lower mesophyll. This tissue is:",
      o: ["palisade mesophyll", "collenchyma", "sclerenchyma", "spongy mesophyll"],
      a: 3,
      e: "Spongy mesophyll has larger intercellular spaces than the compact palisade cells; collenchyma and sclerenchyma are supporting tissues."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "calc",
      q: "In the sequence cork, phellogen, phelloderm, cortex, secondary phloem, vascular cambium, wood, how many layers lie outside the cambium?",
      o: ["4", "5", "6", "3"],
      a: 1,
      e: "Cork, phellogen, phelloderm, cortex and secondary phloem are the five layers external to the vascular cambium; wood lies inside it."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "calc",
      q: "A dicot root section shows 6 xylem poles alternating with phloem. How many phloem strands are present?",
      o: ["6", "3", "12", "4"],
      a: 0,
      e: "Xylem and phloem alternate on radii in the root, so 6 xylem poles are matched by 6 phloem strands; 12 would double-count the alternation."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "A secretory cavity is best described as:",
      o: ["an internal space lined by secretory cells", "a single cell containing volatile or fixed oils", "an elongated canal carrying resin, gum or oil", "a latex-bearing tube formed of joined cells"],
      a: 0,
      e: "A secretory cavity is an internal space lined by secretory cells that may contain oils or resins. A single oil-filled cell is an oil cell, a duct is an elongated canal and a laticifer carries latex."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "A secretory duct is distinguished from a laticifer mainly by:",
      o: ["whether it is lined by secretory cells", "whether it lies in the epidermis or in the cortex", "whether it carries latex or resin, gum or oil", "whether its walls are lignified or suberised"],
      a: 2,
      e: "Ducts are elongated canals containing resin, gum or oil, whereas laticifers contain latex. Both may be elongated, so the nature of the contents is the separating character."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "The diagnostic value of a secretory structure depends on:",
      o: ["its mere presence anywhere in the tissue", "its structure, location and contents", "the colour of its secretion in daylight", "the total number of secretory cells present"],
      a: 1,
      e: "Diagnostic value comes from structure + location + contents; mere presence or the number of secretory cells is not diagnostic on its own."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Which of the following is NOT a form of calcium oxalate?",
      o: ["Prism", "Raphide", "Cystolith", "Crystal sand"],
      a: 2,
      e: "Cystoliths are calcium carbonate deposits in specialised epidermal cells, not calcium oxalate. Prisms, raphides and crystal sand are all oxalate forms."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Calcium oxalate occurring as a mass of fine angular particles is termed:",
      o: ["crystal sand", "a druse (rosette)", "a styloid crystal", "a prism crystal"],
      a: 0,
      e: "Crystal sand is the form made of many tiny angular oxalate particles; a druse is rosette-like and a prism is a block."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "applied",
      q: "Which calcium oxalate form appears as a rectangular block?",
      o: ["Druse", "Raphide", "Styloid", "Prism"],
      a: 3,
      e: "A prism is block-like or rectangular; druses are rosette clusters, raphides are needles and styloids are elongated pointed crystals."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "applied",
      q: "In powder microscopy, calcium oxalate is identified chiefly by its:",
      o: ["colour under transmitted light", "crystal form and shape", "reaction with iodine solution", "solubility in chloral hydrate"],
      a: 1,
      e: "Crystal form is a high-value diagnostic character in powders. Colour and iodine reaction are not the basis for recognising oxalate."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Flattened, lens-shaped starch grains are described as:",
      o: ["oval", "polygonal", "lenticular", "pear-shaped"],
      a: 2,
      e: "Lenticular means lens-shaped. Oval, polygonal and pear-shaped are separate entries in the starch shape list."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "The hilum of a starch grain is:",
      o: ["its central or eccentric point", "the outermost layer of the grain wall", "the space between two compound grains", "the striation nearest the grain surface"],
      a: 0,
      e: "The hilum is the central or eccentric point around which the grain is laid down; it may look like a dot, cleft, cross or fissure."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Concentric striations on a starch grain, when visible, are laid down around the:",
      o: ["grain surface", "compound group", "outer wall", "hilum"],
      a: 3,
      e: "Concentric striations are rings deposited around the hilum and are recorded as one of the starch-grain characters."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "A compound starch grain is one in which:",
      o: ["the hilum lies at one end of the grain", "striations are too faint to be seen", "two or more grains are grouped", "the grain is irregular in outline"],
      a: 2,
      e: "Starch occurs isolated as simple grains or grouped as compound grains. Hilum position and outline are separate characters."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Which inclusion is identified by its swelling in water?",
      o: ["Starch grain", "Mucilage", "Tannin", "Oil droplet"],
      a: 1,
      e: "Mucilage swells in water and may occur in specialised cells or the epidermis. Starch, tannin and oil do not show this behaviour."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Oil droplets in a tissue section are recognised as:",
      o: ["angular crystals", "granular brown deposits", "swollen mucilage masses", "refractile globules"],
      a: 3,
      e: "Oil droplets appear as refractile globules, common in oil-rich tissues and seeds, not as crystals or granular deposits."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Tannins and pigments are recorded in cells as:",
      o: ["coloured granules", "refractile globules", "needle-like crystals", "concentric rings"],
      a: 0,
      e: "Tannins and pigments may appear as coloured or granular cell contents, typically within the vacuole, and are not refractile like oil."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Which inclusion is mineral rather than organic?",
      o: ["A starch grain", "An oil droplet", "Oxalate crystal", "A mucilage mass"],
      a: 2,
      e: "Calcium oxalate is a mineral inclusion, whereas starch, oils and mucilage are organic cell products."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Pigments, tannins and mucilage are commonly stored in the cell's:",
      o: ["cell wall", "vacuole", "chloroplast", "leucoplast"],
      a: 1,
      e: "The vacuole may contain pigments, tannins, mucilage or other soluble constituents; leucoplasts may store starch."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Oil droplets are especially common in:",
      o: ["oil-rich tissues and seeds", "lignified fibre walls only", "the root endodermal layer", "the stomatal guard cell pairs"],
      a: 0,
      e: "Oil droplets are refractile globules common in oil-rich tissues and seeds, not structures confined to fibres or guard cells."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "applied",
      q: "A powder is mounted in water and mucilage cells swell, obscuring nearby structures. This shows that:",
      o: ["mucilage is a mineral inclusion", "starch grains dissolve in water", "mucilage swells in water", "oil droplets are water-soluble"],
      a: 2,
      e: "Mucilage swells in water, so an aqueous mount can obscure diagnostic detail; the swelling itself identifies mucilage."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "applied",
      q: "Which structure and content are correctly matched?",
      o: ["Oil cell - latex", "Laticifer - starch", "Secretory duct - mucilage", "Secretory cavity - resin"],
      a: 3,
      e: "Secretory cavities may contain oils or resins. Laticifers carry latex and oil cells carry oil, not latex or starch."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "applied",
      q: "Which finding would be recorded as a cell inclusion rather than a secretory structure?",
      o: ["Glandular trichome", "Raphide bundle", "Secretory cavity", "Laticifer"],
      a: 1,
      e: "Raphides are calcium oxalate inclusions. Trichomes, cavities and laticifers are secretory structures."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "applied",
      q: "A powdered drug shows many thin-walled cells each with one large oil globule. These cells are:",
      o: ["oil cells", "laticifers", "secretory cavities", "glandular trichomes"],
      a: 0,
      e: "Oil cells are single specialised cells containing volatile or fixed oils; laticifers and cavities are not single oil-bearing cells."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "applied",
      q: "In a bark powder, crystals, starch and secretory cells are most likely to come from the:",
      o: ["cork and phelloderm", "vascular cambium", "secondary phloem", "secondary xylem"],
      a: 2,
      e: "Secondary phloem may contain fibres, sclereids, secretory cells, crystals or starch; cork and xylem have different characters."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "Microscopy in pharmacognosy is best defined as:",
      o: ["study of the external form of crude drugs", "microscope study of cells and inclusions", "chemical assay of active constituents in a drug", "macroscopic description of organised crude drugs"],
      a: 1,
      e: "Microscopy uses the microscope to examine diagnostic cells, tissues, inclusions and powders; macroscopy deals with external form."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "The function of the eyepiece (ocular) is to provide:",
      o: ["primary magnification of the specimen", "transmitted illumination through the slide", "support and movement of the slide", "final magnification for viewing the image"],
      a: 3,
      e: "The eyepiece gives the final magnification for viewing, while the objective provides primary magnification and the condenser regulates illumination."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "The mechanical stage of a compound microscope is used to:",
      o: ["hold and move the slide", "focus the image precisely", "regulate the light intensity", "magnify the specimen finally"],
      a: 0,
      e: "The stage supports the slide and its controls move it; focusing is by the adjustment knobs and illumination by the condenser and iris."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "applied",
      q: "After locating a specimen at low power, which control should be used to sharpen the image at 40x?",
      o: ["the coarse adjustment knob", "the fine adjustment knob", "the iris diaphragm", "the mechanical stage"],
      a: 1,
      e: "Fine adjustment gives precise focusing at higher power. Coarse focus with a high-power objective close to the slide risks damage."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "The purpose of clearing a preparation is to:",
      o: ["stain lignified walls pink or red", "attach the coverslip to the slide", "remove contents that obscure detail", "increase the objective magnification"],
      a: 2,
      e: "Clearing removes cell contents and pigments that obscure structures. Staining is a separate step and clearing does not alter magnification."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "In the preparation sequence, mounting means:",
      o: ["cutting the specimen into thin sections", "removing pigments from the tissue", "applying a reagent to the section", "placing the specimen under a coverslip"],
      a: 3,
      e: "Mounting is the fifth step: the specimen is placed in a suitable medium and covered with a coverslip, not sectioned or stained."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "Colour reactions produced by reagents should be regarded as:",
      o: ["supporting, not replacing, interpretation", "sufficient alone to confirm drug identity", "a substitute for microscopic measurement", "evidence that the reagent was contaminated"],
      a: 0,
      e: "Colour reactions support identification but should not replace structural interpretation; identity still rests on structure compared with a reference."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "In pharmacopoeial work, microscopy supports monographs by providing:",
      o: ["only organoleptic descriptions of the drug", "the drug's geographical source and trade name", "qualitative traits and quantitative data", "the chemical yield of active constituents"],
      a: 2,
      e: "Microscopy supplies qualitative characters and quantitative microscopic constants; assay yields and trade data come from other methods."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "Microscopy is especially helpful when two drugs:",
      o: ["differ clearly in colour and odour", "look similar but differ in their cells", "come from different continents entirely", "are supplied as large intact organs"],
      a: 1,
      e: "Microscopy distinguishes closely related species or plant parts that share a similar macroscopic appearance."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "applied",
      q: "The image is sharp, but two pits lying close together cannot be seen as separate. The limiting property is:",
      o: ["magnification", "illumination", "field of view", "resolution"],
      a: 3,
      e: "Resolution is the ability to distinguish two close points as separate. Magnification only enlarges the image and cannot by itself separate them."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "applied",
      q: "At high power the field appears washed out and too bright. The most appropriate adjustment is the:",
      o: ["iris diaphragm and condenser", "the coarse adjustment knob", "the mechanical stage controls", "the eyepiece lens system"],
      a: 0,
      e: "The condenser and iris diaphragm focus and regulate illumination; brightness is not controlled by focusing or by the stage."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "Microscopy complements which other methods of authentication?",
      o: ["macroscopy, physicochemistry and chemistry", "macroscopy and organoleptic assessment", "chemistry and organoleptic assessment", "physicochemistry and organoleptic assessment"],
      a: 0,
      e: "The guide states that microscopy complements macroscopic, physicochemical and chemical methods; it does not replace any of them."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "applied",
      q: "A preparation is heavily over-stained. The main consequence is that:",
      o: ["magnification exceeds the objective rating", "the section becomes too thin to handle", "structures are hard to interpret", "the coverslip will not adhere to the slide"],
      a: 2,
      e: "A structure cannot be interpreted reliably if the preparation is too thick, folded, over-stained or contaminated; staining does not change magnification."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "core",
      q: "A surface (epidermal) view of a leaf is used to examine:",
      o: ["the arrangement of tissues from outside to inside", "elongated elements such as vessels and fibres", "epidermal cell outlines, stomata and trichomes", "the sequence of bark layers in the stem"],
      a: 2,
      e: "Surface view shows epidermal outlines, stomata and trichomes; a T.S. shows tissue layers and an L.S. shows elongated elements."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "core",
      q: "A stomatal index value is meaningless unless it is reported with the:",
      o: ["colour of the leaf and its odour", "surface, magnification, fields counted", "name of the analyst and the date", "weight of powder and mounting medium used"],
      a: 1,
      e: "The surface, magnification and number of fields must be stated; a value without them cannot be compared with a monograph."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "core",
      q: "Veinlet termination number is defined as the average number of:",
      o: ["stomata per unit area of lower epidermis", "palisade cells beneath one epidermal cell", "vein-islets enclosed by ultimate vein branches", "free endings of veinlets per unit area"],
      a: 3,
      e: "Veinlet termination number counts free terminal veinlet endings per unit area; islets completely enclosed by veins give the vein-islet number."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "core",
      q: "Quantitative microscopy is concerned with measuring the:",
      o: ["frequency, proportion or size", "colour and taste of powdered drugs", "evolutionary relationships of plants", "chemical purity of an extract"],
      a: 0,
      e: "Qualitative microscopy describes what is present; quantitative microscopy measures frequency, proportion or size."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "core",
      q: "Which of the following is a leaf constant used in pharmacognosy?",
      o: ["Vessel diameter", "Stomatal index", "Fibre length", "Starch grain size"],
      a: 1,
      e: "Stomatal index is one of the leaf constants, with stomatal number, palisade ratio, vein-islet and veinlet termination number; vessel, fibre and starch sizes are micrometry measurements."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "applied",
      q: "A powder contains cork cells, fibres, sclereids, crystals and starch. This combination is most consistent with a:",
      o: ["leaf drug", "root drug", "seed drug", "bark drug"],
      a: 3,
      e: "Bark drugs consist mainly of tissues external to the vascular cambium, and secondary phloem may contain fibres, sclereids, crystals or starch; cork cells indicate periderm."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "applied",
      q: "Two analysts obtain different stomatal indices from the same leaf. The most likely cause is that they:",
      o: ["used different staining reagents", "counted different surfaces or areas", "measured the leaf at different times", "used different mounting media"],
      a: 1,
      e: "Density differs between surfaces and between areas, so counting must be standardised for surface, magnification and number of fields."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "applied",
      q: "A powdered drug contains narrow fragments with tapering ends and pits. These are:",
      o: ["fibres", "sclereids", "vessels", "tracheids"],
      a: 3,
      e: "Tracheids are narrower conducting cells with tapering ends and pits; fibres are long and thick-walled, sclereids short and pitted, vessels wide and joined end to end."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "applied",
      q: "Why are several microscopic fields counted and averaged when determining a leaf constant?",
      o: ["A single field may not be representative", "Each field gives a different formula", "Averaging removes the need for calibration", "The microscope magnifies each field differently"],
      a: 0,
      e: "Reliable values require representative sampling and repeated observations, since one field may not reflect the whole leaf."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "calc",
      q: "A field contains 24 stomata and 176 ordinary epidermal cells. The stomatal index is:",
      o: ["8.6", "13.6", "24.0", "12.0"],
      a: 3,
      e: "SI = 24/(176 + 24) x 100 = 24/200 x 100 = 12.0. The value 13.6 comes from dividing by the epidermal cells alone."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "calc",
      q: "In a field there are 36 stomata and 164 ordinary epidermal cells. The stomatal index is:",
      o: ["21.9", "36.0", "16.4", "18.0"],
      a: 3,
      e: "SI = 36/(164 + 36) x 100 = 36/200 x 100 = 18.0. The value 21.9 comes from dividing by the epidermal cells alone."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "calc",
      q: "Palisade cells counted beneath five successive epidermal cells are 9, 8, 10, 7 and 6. The palisade ratio is:",
      o: ["6.0", "8.0", "10.0", "40.0"],
      a: 1,
      e: "Total 40 palisade cells divided by 5 epidermal cells gives 8.0, the average number beneath one epidermal cell."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "calc",
      q: "Twenty ocular divisions coincide with five stage divisions, and each stage division is 10 um. One ocular division equals:",
      o: ["0.5 um", "2.0 um", "2.5 um", "10.0 um"],
      a: 2,
      e: "Five stage divisions equal 50 um; 50/20 = 2.5 um per ocular division."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "calc",
      q: "A fibre spans 14 ocular divisions after calibration at 2.5 um per division. Its length is:",
      o: ["5.6 um", "16.5 um", "28.0 um", "35.0 um"],
      a: 3,
      e: "14 x 2.5 = 35 um. A value of 28.0 um would come from using 2.0 um per division."
    }
  );
})();
