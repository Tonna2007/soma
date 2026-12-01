/* KSP 203 — Basic Pharmacognosy (Dr. Daniel Anokwah)
   Question bank grounded in Lectures 1-3 and 5: foundations and taxonomy,
   plant morphology and macroscopic identification, anatomy and microscopy,
   plant physiology and secondary metabolites. */
window.SUBJECTS = window.SUBJECTS || [];
window.SUBJECTS.push({
  id: "ksp203",
  code: "KSP 203",
  title: "Basic Pharmacognosy",
  lecturer: "Dr. Daniel Anokwah",
  blurb: "Taxonomy and nomenclature, plant morphology, macroscopic identification, anatomy, diagnostic microscopy, plant physiology and secondary metabolites.",
  accent: "#15803d",
  accentSoft: "#e9f7ee",
  topics: [
      "Foundations & taxonomy",
      "Systematics & classification",
      "Botanical nomenclature",
      "Plant organs & morphology",
      "Leaves & phyllotaxy",
      "Flowers, fruits & seeds",
      "Macroscopic identification",
      "Cells & tissue systems",
      "Epidermis & stomata",
      "Internal organ anatomy",
      "Secretory structures & inclusions",
      "Microscopy & reagents",
      "Quantitative & powder microscopy",
    "Plant cells & physiology",
    "Photosynthesis & respiration",
    "Secondary metabolites & pathways"
  ],
  questions: [
    /* ---------- FOUNDATIONS & TAXONOMY ---------- */
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "Who coined the term taxonomy?",
      o: ["Carl Linnaeus", "A. P. de Candolle", "Theophrastus", "George Bentham"],
      a: 1,
      e: "Taxonomy comes from the Greek taxis (arrangement) + nomos (rule); the term was coined by A. P. de Candolle in 1813."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "Which option gives the seven main taxonomic ranks in the correct order, from broadest to most specific?",
      o: ["Kingdom - Division - Class - Order - Family - Genus - Species", "Kingdom - Class - Division - Order - Family - Genus - Species", "Kingdom - Division - Order - Class - Family - Genus - Species", "Species - Genus - Family - Order - Class - Division - Kingdom"],
      a: 0,
      e: "The seven main ranks are Kingdom, Division (Phylum), Class, Order, Family, Genus, Species."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "Which taxonomic ranks are the most critical in pharmacognosy?",
      o: ["Kingdom, Division and Class", "Family, Genus and Species", "Order, Family and Genus", "Division, Class and Order"],
      a: 1,
      e: "The slides state that in pharmacognosy Family, Genus and Species are most critical."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "A taxon is best defined as:",
      o: ["Any named group of organisms sharing traits, at any rank", "A group of organisms belonging to one species only, never more", "The rank occupied by a species within a hierarchy", "A preserved herbarium specimen used as a reference"],
      a: 0,
      e: "A taxon is any named group with shared traits and can exist at any level — for example Mangifera indica (species) or Mangifera (genus). Rank is the level the taxon occupies."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "Which of the four taxonomic processes assigns valid scientific names under international rules?",
      o: ["Identification", "Characterization", "Classification", "Nomenclature"],
      a: 3,
      e: "Nomenclature assigns valid scientific names under international rules. Identification = correct placement/name by comparison with known taxa; Characterization = describing diagnostic features; Classification = arranging plants into hierarchical groups."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "The ultimate purpose of plant taxonomy is to:",
      o: ["place related plants in a group or class", "describe the internal anatomy of every cell", "produce phylogenetic trees of all life", "measure stomatal density"],
      a: 0,
      e: "The lecture states that the ultimate purpose of plant taxonomy is to place related plants in a group or class."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "From the taxonomist's point of view, which characters are of a more permanent nature and least affected by environmental conditions?",
      o: ["Vegetative characters such as form, shape, surface and colour", "Reproductive characters relating to the flower", "The colour of the dried crude drug", "The texture of the bark"],
      a: 1,
      e: "Reproductive characters relating to the flower are more permanent and are least affected by environmental conditions than vegetative characters (form, shape, surface, division, colour, dimensions)."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "applied",
      q: "Which of the following is a reproductive character used in plant classification?",
      o: ["Phyllotaxis", "Venation", "Placentation", "Leaf shape"],
      a: 2,
      e: "Placentation is a floral (reproductive) character and is more stable than vegetative characters such as phyllotaxis, venation and leaf shape."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "Theophrastus (371-287 BC), the Father of Botany, is remembered for:",
      o: ["first classifying plants simply as herbs, shrubs and trees", "arranging plants by reproduction, habit and uses in Historia Plantarum", "introducing binomial nomenclature for every known plant species", "proposing the most important natural system of classification for plants"],
      a: 1,
      e: "Theophrastus arranged plants by reproduction, habit and uses and described over 500 species in Historia Plantarum. Aristotle (384-322 BC) was the first to classify plants by simple morphology into herbs, shrubs and trees."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "Who is called the Father of Modern Taxonomy and introduced binomial nomenclature?",
      o: ["Aristotle", "Theophrastus", "Carl Linnaeus", "A. P. de Candolle"],
      a: 2,
      e: "Carl Linnaeus (1707-1778) used floral structure (stamens and pistils) to classify plants, divided nature into Plant, Animal and Mineral kingdoms and introduced binomial nomenclature (Genus + species), e.g. Solanum torvum and Solanum tuberosum."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "Bentham and Hooker's natural system classified plants into:",
      o: ["Cryptogams (non-flowering) and Phanerogams (flowering)", "Monocotyledons and Gymnosperms only, with no cryptogams", "Herbs, shrubs and trees, grouped by habit alone", "Dicotyledons and Cryptogams, with no phanerogams"],
      a: 0,
      e: "Bentham and Hooker proposed the most important natural system of flowering plants and classified plants into Cryptogams (non-flowering) and Phanerogams (flowering)."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "Which is a demerit of the natural system of classification?",
      o: ["It ignored all vegetative characters, relying on the flowers alone", "It failed to identify phylogenetic relationships between groups", "It used only chemical characters and no morphology", "It could not be applied to flowering plants at all"],
      a: 1,
      e: "Its merit was that it helps determine relationships between groups; its demerits were that it failed to identify phylogenetic relationships and wrongly placed gymnosperms between monocotyledons and dicotyledons."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "A good taxonomic character is one that is:",
      o: ["highly variable with the environment and with the season", "stable, heritable and little affected by environment", "always quantitative and independent of heredity", "always chemical and unaffected by plant part"],
      a: 1,
      e: "A character is any heritable feature used for comparison (morphological, histological, chemical, genetic). Good taxonomic characters are stable, heritable and minimally influenced by the environment; they may be qualitative (present/absent) or quantitative (measurable variation)."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "The Greek words taxis and nomos, from which 'taxonomy' is derived, mean:",
      o: ["Arrangement and rule", "Classification and evolution", "Plant and name", "Family and species"],
      a: 0,
      e: "Taxonomy comes from taxis (arrangement) + nomos (rule). It is concerned with identifying, describing, classifying and naming plants according to shared features."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "applied",
      q: "Which of the following is a vegetative character?",
      o: ["Union of sepals and petals", "Placentation", "Phyllotaxis", "Number of cotyledons"],
      a: 2,
      e: "Phyllotaxis (leaf arrangement) is a vegetative character. Floral union, placentation and cotyledon number are reproductive characters and are generally more stable."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "Which classification system was based on only a few superficial characters and ignored evolution?",
      o: ["Artificial system", "Natural system", "Phylogenetic system", "Chemotaxonomic system"],
      a: 0,
      e: "The artificial system used a few superficial characters (Aristotle, Theophrastus, Linnaeus): simple, but it ignored evolution. The natural system used overall similarities, and phylogenetic systems use ancestry plus morphology and genetics."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "applied",
      q: "Why are common names unreliable for medicinal plants?",
      o: ["They are not universal and may name unrelated plants.", "They are always longer than the scientific names.", "They cannot be written in Latin or any other code.", "They are only used for wild plants and never for crops."],
      a: 0,
      e: "Common names are familiar but not universal, their rational basis is unclear, they are applied indiscriminately, and two unrelated plants may share one name while one species may have several names."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "Carolus Linnaeus divided nature into which three kingdoms?",
      o: ["Plant, Animal and Mineral", "Plant, Fungi and Bacteria", "Animal, Protist and Fungi", "Plant, Animal and Protist"],
      a: 0,
      e: "Linnaeus divided nature into the Plant, Animal and Mineral kingdoms. He used floral structure (stamens and pistils) to classify plants and introduced binomial nomenclature."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "Who was the first to classify plants by simple morphology into herbs, shrubs and trees?",
      o: ["Aristotle", "Theophrastus", "Carl Linnaeus", "Bentham and Hooker"],
      a: 0,
      e: "Aristotle (384–322 BC) first classified plants by simple morphology into herbs, shrubs and trees. Theophrastus is the Father of Botany, and Linnaeus the Father of Modern Taxonomy."
    },
    {
      t: "Foundations & taxonomy", s: "L1 · Foundations", d: "core",
      q: "Mangifera indica belongs to which family?",
      o: ["Anacardiaceae", "Sapindaceae", "Lamiaceae", "Fabaceae"],
      a: 0,
      e: "Mango, Mangifera indica, is in the family Anacardiaceae (order Sapindales, class Dicotyledonae, division Angiospermae)."
    },
    /* ---------- SYSTEMATICS & CLASSIFICATION ---------- */
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "Plant systematics (Greek systema = order or sequence) was coined by Carl Linnaeus in:",
      o: ["Species Plantarum (1753)", "Systema Naturae (1735)", "Historia Plantarum", "the Madrid Code (2025)"],
      a: 1,
      e: "Systematics was coined by Carl Linnaeus in Systema Naturae (1735). Species Plantarum (1753) is where the binomial system was first used completely."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "Which of the following is NOT one of the modern taxonomic advancements described in the lecture?",
      o: ["Chemotaxonomy", "Cytotaxonomy", "Numerical taxonomy", "Ecological taxonomy"],
      a: 3,
      e: "The three named advancements are chemotaxonomy (phytoconstituents), cytotaxonomy (chromosome and cell data) and numerical taxonomy (computer-coded characters). Ecological taxonomy is not listed."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "The primary aim of plant systematics is to:",
      o: ["assign scientific names only, without any classification", "reconstruct the evolutionary history of plant life", "classify plants using only superficial external characters", "build herbarium collections of dried specimens"],
      a: 1,
      e: "Primary aim: reconstruct the evolutionary history of plant life; discover all the branches of the tree of life and document evolutionary changes along those branches. The secondary aims concern synthesising that information into a usable classification."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "Which statement best distinguishes plant taxonomy from plant systematics?",
      o: ["Taxonomy relies on molecular data while systematics uses only external morphology", "Taxonomy names and classifies by morphology; systematics uses molecular data for evolution", "Taxonomy produces phylogenetic trees while systematics produces hierarchical classification", "They are identical in focus, data and outcome, differing only in name and history"],
      a: 1,
      e: "Taxonomy: naming and classification, morphological traits, modifies with new information, outcome is hierarchical classification. Systematics: evolutionary relationships, morphological + molecular + genetic data, records long-term lineage history, outcome is a phylogenetic tree of relationships."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "applied",
      q: "Which of the following is a stated importance of plant systematics?",
      o: ["It provides one common name understood in every language worldwide", "It reveals evolutionary relationships behind chemical similarities", "It removes the need for authenticated reference specimens and vouchers", "It determines the correct therapeutic dose of every crude drug"],
      a: 1,
      e: "Systematics organises botanical diversity, reveals evolutionary relationships that explain chemical similarities, aids discovery and authentication of crude drugs, provides consistent scientific names, and supports herbaria and biodiversity documentation."
    },
    {
      t: "Systematics & classification", s: "L1 · Foundations", d: "core",
      q: "In Engler's scheme, the complete hierarchy shown for peppermint places it in the family:",
      o: ["Labiatae (Lamiaceae)", "Tubiflorae (an order)", "Stachydoideae (a subfamily)", "Sympetalae (a subclass)"],
      a: 0,
      e: "Peppermint: Division Angiospermae, Class Dicotyledoneae, Subclass Sympetalae, Order Tubiflorae, Suborder Verbenineae, Family Labiatae (Lamiaceae), Subfamily Stachydoideae, Tribe Satureieae, Genus Mentha, Species Mentha piperita Linnaeus."
    },
    /* ---------- BOTANICAL NOMENCLATURE ---------- */
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "In the name Mangifera indica, how should the specific epithet be written?",
      o: ["Indica, capitalised and italicised", "indica, lowercase and italicised", "indica, lowercase and not italicised", "INDICA, capitalised and not italicised"],
      a: 1,
      e: "The specific epithet is the second part of the binomial: usually an adjective or noun used as an adjective, beginning with a small (lowercase) letter, written in Latin or Latinized form and italicised when typed (underlined separately when handwritten)."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "The authority name that follows the specific epithet (e.g. Arum masculatum L.) is:",
      o: ["italicised", "not italicised", "underlined", "printed in capitals"],
      a: 1,
      e: "The authority name (the scientist who named the species) follows the specific epithet and is NOT italicised. In the example, L. = Linnaeus."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "How is a cultivar name written?",
      o: ["In italics, with only the genus name and first letter capitalised", "Not italicised, indicated by cv. or single quotes and capitalised", "Always written in Latin and fully italicised in every part", "Joined to the specific epithet with an x and italicised throughout"],
      a: 1,
      e: "Cultivar names are not italicised. They can be indicated by cv. or placed in single quotation marks, e.g. Sansevieria trifasciata cv. Golden Hahnii or Sansevieria trifasciata 'Golden Hahnii'. The first letter(s) in each cultivar name is capitalised."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "In botanical nomenclature, hybrids are indicated by:",
      o: ["an x, not italicised, e.g. Platanus x acerifolia", "syn., which is italicised and placed after the name", "sp. or spp., written in italics after the genus", "cv. written in capitals after the cultivar name"],
      a: 0,
      e: "Hybrids (natural or derived by gardeners) can be indicated by an x, also not italicised. Both the genus name and the specific epithet are italicised, e.g. Platanus occidentalis x Platanus orientalis; sometimes the hybrid is given a new name such as Platanus x acerifolia."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "If the species name is unknown or unspecified, the convention is to write:",
      o: ["sp. (singular) or spp. (plural) after the genus", "cv. placed after the genus and full cultivar names", "syn. placed after the accepted botanical name", "x placed between the genus and species names"],
      a: 0,
      e: "If the species name is unknown or unspecified, use sp. (singular) or spp. (plural) - example: Rosa sp."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "The binomial system was first used completely in:",
      o: ["Systema Naturae (1735)", "Species Plantarum (1753)", "Historia Plantarum", "the Madrid Code"],
      a: 1,
      e: "The binomial system, introduced by Carolus Linnaeus, was first used completely in Species Plantarum (1753)."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "The current international code governing the naming of plants is:",
      o: ["ICBN, the older International Code of Botanical Nomenclature only", "ICN - the International Code of Nomenclature for Algae, Fungi and Plants", "ICZN, the International Code of Zoological Nomenclature only", "Engler's Code, an obsolete nineteenth-century scheme used only for fossils"],
      a: 1,
      e: "The work of others led to the ICBN, now referred to as the International Code of Nomenclature for Algae, Fungi, and Plants (ICN); the modern rules governing plant taxonomy terminology are laid down in the ICN (Madrid Code), 2025."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "applied",
      q: "Which of the following is NOT given as a reason for confusion in botanical nomenclature?",
      o: ["Taxonomists may use different characters", "Taxonomists may be ignorant of the work of others", "Taxonomists may make mistakes or disagree", "Plants change their scientific names over time"],
      a: 3,
      e: "The listed reasons are differences in the characters used, ignorance of others' work, mistakes and disagreement. Plants do not naturally change their names; confusion is human, and where more than one name exists the earlier name is preferred."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "In Senna alata (syn. Cassia alata), the term syn. indicates:",
      o: ["the authority who first named the plant", "a synonym - the less-used accepted name", "a cultivar name of horticultural origin", "an interspecific hybrid between two species"],
      a: 1,
      e: "When a plant has more than one accepted name, the less-used one is written after syn. - example: Senna alata (syn. Cassia alata)."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "applied",
      q: "In Salvia microphylla var. wislizenii, which element is NOT italicised?",
      o: ["Salvia", "microphylla", "var.", "wislizenii"],
      a: 2,
      e: "Infraspecific ranks are italicised, but the connecting terms are not. The genus, specific epithet and variety epithet are italicised; 'var.' is not."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "When a plant has been given more than one name, the ICN prefers:",
      o: ["The earlier name", "The later name", "The longer name", "The name with the shortest authority"],
      a: 0,
      e: "Where more than one name has been given, the preferred name should be the earlier one. Confusion arises because taxonomists may use different characters, be unaware of other work, make mistakes or disagree."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "applied",
      q: "Which is the correct way to write an unidentified species of Rosa?",
      o: ["Rosa sp.", "Rosa Spp.", "Rosa species (italicised)", "Rosa x sp."],
      a: 0,
      e: "If the species is unknown or unspecified, use sp. (singular) or spp. (plural), for example Rosa sp. The abbreviation follows the genus name."
    },
    {
      t: "Botanical nomenclature", s: "L1 · Foundations", d: "core",
      q: "Which is the correct sequence of the three phases of botanical nomenclature?",
      o: ["Polynomial → Trinomial → Binomial", "Binomial → Trinomial → Polynomial", "Trinomial → Polynomial → Binomial", "Polynomial → Binomial → Trinomial"],
      a: 0,
      e: "Nomenclature moved from long polynomial descriptive names to trinomials and then to the binomial system, first used completely by Linnaeus in Species Plantarum (1753)."
    },
    /* ---------- PLANT ORGANS & MORPHOLOGY ---------- */
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "Plant morphology is best defined as:",
      o: ["the study of internal structures, cells and tissues", "the study of the external form and structure of plants", "the study of the chemical constituents and their uses", "the study of evolutionary relationships among plant groups"],
      a: 1,
      e: "Plant morphology is the study of the external form, structure and organisation of plants and their organs. In pharmacognosy it provides the first level of identity testing for whole, cut or fragmented organised crude drugs."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "applied",
      q: "The key principle of macroscopic identification is to:",
      o: ["identify the organ, then describe its diagnostic characters", "measure the sample first with a calibrated ocular micrometer", "stain the sample with iodine before examining it", "count the stomata before describing the leaf surface"],
      a: 0,
      e: "Key principle: identify the correct organ first, then describe its diagnostic characters systematically."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "applied",
      q: "Which statement about macroscopic examination is TRUE?",
      o: ["It is slow, expensive and destructive, so it is generally avoided in practice", "It is rapid, inexpensive and non-destructive, but needs other tests", "It replaces microscopy and chemical testing completely", "It can be applied only to powdered or fragmented drugs"],
      a: 1,
      e: "Macroscopic examination is rapid, inexpensive and non-destructive, but should be integrated with microscopy and chemical/physicochemical tests where necessary."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "In the shoot system, internodes are:",
      o: ["the points that bear leaves and buds", "the stem regions between successive nodes", "the appendages of the root system", "the reproductive structures of the plant"],
      a: 1,
      e: "Nodes bear leaves and buds; internodes are the stem regions between successive nodes."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "After fertilisation in a flowering plant:",
      o: ["the ovary develops into a fruit and the ovules become seeds", "the ovules develop into fruits and the ovary becomes a seed", "the calyx develops into a fruit", "the stamens become seeds"],
      a: 0,
      e: "Flowers are reproductive structures; after fertilisation, the ovary develops into a fruit and the ovules become seeds."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "Underground stems such as rhizomes and tubers are distinguished from roots by the presence of:",
      o: ["root hairs and a root cap", "nodes, internodes, scale leaves or buds", "a distinct endodermis and pericycle", "alternate xylem and phloem on different radii"],
      a: 1,
      e: "Underground stems such as rhizomes and tubers must be distinguished from roots by the presence of nodes, internodes, scale leaves or buds."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "Which of the following is NOT recorded when describing stem morphology?",
      o: ["Habit and consistency", "Cross-sectional outline", "Surface features", "Stomatal index"],
      a: 3,
      e: "Stem morphology records nodes and internodes, habit, cross-sectional outline and surface. Stomatal index is a quantitative leaf constant measured by microscopy."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "Which of the following is part of the root system's function?",
      o: ["Bearing leaves, buds, flowers and fruits above the ground", "Anchoring the plant, absorbing minerals and storing food", "Conducting photosynthesis in the leaf mesophyll", "Producing pollen in the anthers for dispersal"],
      a: 1,
      e: "The root system anchors the plant, absorbs water/minerals and may serve as a storage organ. The shoot system comprises the stem and its appendages - leaves, buds, flowers and fruits."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "Bark crude drugs are described by all of the following EXCEPT:",
      o: ["The form and shape of the pieces", "The outer surface and its markings", "The inner surface and its striations", "The stomatal index of the leaves"],
      a: 3,
      e: "Bark is described by the form of the pieces, the outer surface (e.g. lenticels, fissures, lichens), the inner surface (striations, colour, smoothness) and additional characteristics. Stomatal index is a leaf constant."
    },
    {
      t: "Plant organs & morphology", s: "L2 · Morphology", d: "core",
      q: "Root fracture is commonly described as:",
      o: ["Short, fibrous or splintery", "Papery, leathery or membranous", "Glabrous or pubescent", "Cordate or lanceolate"],
      a: 0,
      e: "Roots are described by plant group, morphological form and fracture characteristics such as short, fibrous or splintery. Texture terms such as papery or leathery apply to other organs."
    },
    /* ---------- LEAVES & PHYLLOTAXY ---------- */
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "A leaf without a petiole is described as:",
      o: ["sessile", "glabrous", "coriaceous", "sagittate"],
      a: 0,
      e: "The petiole is the stalk attaching the blade to the stem; a leaf without a petiole is sessile."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "Phyllotaxy refers to:",
      o: ["the pattern of veins in the lamina", "the arrangement of leaves on the stem", "the shape of the leaf apex", "the texture of the leaf surface"],
      a: 1,
      e: "Phyllotaxy is leaf arrangement on the stem: alternate (one leaf at a node, successive leaves staggered), opposite (two leaves at the same node, opposite each other) or whorled (three or more leaves at one node)."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "In whorled phyllotaxy:",
      o: ["one leaf arises at each node", "two leaves arise at the same node, opposite each other", "three or more leaves arise at one node", "leaves arise only at the base of the stem"],
      a: 2,
      e: "Whorled: three or more leaves arise at one node. Alternate: one leaf at a node with successive leaves staggered. Opposite: two leaves arise at the same node, opposite each other."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "applied",
      q: "Why is phyllotaxy often lost in commercial leaf samples?",
      o: ["It is destroyed by drying and by prolonged storage", "It needs intact shoots, so loose leaves lack it", "It can be seen only under the microscope", "It changes colour and shape on storage"],
      a: 1,
      e: "Phyllotaxy is best assessed on intact shoots and is often lost when leaves are supplied separately. Record arrangement before collection whenever possible, as it can distinguish otherwise similar species."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "applied",
      q: "Which single feature reliably distinguishes a true leaf from an individual leaflet of a compound leaf?",
      o: ["The presence of a single, prominent midrib along the leaf blade", "The presence of an axillary bud at its attachment", "The presence of a petiole with stipules", "The presence of a wavy or toothed margin"],
      a: 1,
      e: "Diagnostic rule: a true leaf attaches to the stem at a node with an axillary bud; individual leaflets do not have axillary buds."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "applied",
      q: "During macroscopic examination of an unfamiliar crude drug, which observation should NOT be attempted?",
      o: ["Surface appearance", "Texture and fracture", "Colour of the surfaces", "Taste"],
      a: 3,
      e: "Surface, texture, fracture and colour are safe macroscopic observations. Taste should be attempted only when the material is known to be safe and teaching protocols permit."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "A leaf that is thick and leathery in texture is described as:",
      o: ["membranous", "coriaceous", "succulent", "pubescent"],
      a: 1,
      e: "Texture/consistency terms: membranous or papery, coriaceous/leathery, brittle, fleshy/succulent. Pubescent describes surface (hairy)."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "Which leaf characters are described as frequently providing stable descriptive characters in crude-drug monographs?",
      o: ["Apex and margin", "Petiole length only", "The colour of the fresh leaf only", "The number of axillary buds"],
      a: 0,
      e: "The lecture notes that apex and margin frequently provide stable descriptive characters in crude-drug monographs. The lamina outline is also often highly diagnostic."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "The expanded blade of a leaf is called the:",
      o: ["Lamina", "Petiole", "Stipule", "Midrib"],
      a: 0,
      e: "The lamina (blade) is the expanded portion of the leaf; its outline is often highly diagnostic. The petiole is the stalk attaching the blade to the stem."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "The region of a leaf where it attaches to the stem, and which may bear stipules or form a sheath, is the:",
      o: ["Leaf base", "Leaf apex", "Leaf margin", "Lamina"],
      a: 0,
      e: "The leaf base is the region of attachment; it may bear stipules or be modified into a sheath. The apex and margin are among the most stable diagnostic leaf characters in pharmacopoeial monographs."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "applied",
      q: "Which leaf shape is exemplified by Piper betle?",
      o: ["Cordate", "Ovate", "Elliptic", "Lanceolate"],
      a: 0,
      e: "The lecture illustrates cordate (heart-shaped) leaves with Piper betle; ovate with Hibiscus rosa-sinensis, elliptic with Catharanthus roseus, lanceolate with Eucalyptus globulus and oblong with Mangifera indica."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "applied",
      q: "An oblong leaf shape is exemplified by which plant?",
      o: ["Mangifera indica", "Piper betle", "Hibiscus rosa-sinensis", "Eucalyptus globulus"],
      a: 0,
      e: "Mangifera indica is the example given for an oblong leaf. Piper betle is cordate, Hibiscus rosa-sinensis ovate and Eucalyptus globulus lanceolate."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "A leaf surface described as glabrous is:",
      o: ["Hairless", "Covered with hairs", "Thick and leathery", "Gland-dotted"],
      a: 0,
      e: "Glabrous means hairless. Pubescent means hairy, coriaceous means leathery and gland-dotted describes surface glands."
    },
    {
      t: "Leaves & phyllotaxy", s: "L2 · Morphology", d: "core",
      q: "A leaf described as coriaceous has which texture?",
      o: ["Leathery", "Papery", "Fleshy", "Brittle"],
      a: 0,
      e: "Coriaceous means leathery. Other texture terms are membranous or papery, brittle and fleshy or succulent."
    },
    /* ---------- FLOWERS, FRUITS & SEEDS ---------- */
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "The four principal whorls of a flower are:",
      o: ["calyx, corolla, androecium and gynoecium", "calyx, cortex, pith and periderm layers", "epidermis, mesophyll, xylem and phloem", "sepal, petal, node and internode regions"],
      a: 0,
      e: "The principal whorls are calyx (sepals), corolla (petals), androecium (stamens) and gynoecium (carpels)."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "A flower in which one or more of the four whorls is absent is described as:",
      o: ["incomplete", "imperfect", "unisexual", "sessile"],
      a: 0,
      e: "Complete = all 4 whorls present (calyx, corolla, androecium and gynoecium). Incomplete = one or more of the 4 whorls absent."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "core",
      q: "A flower that has both androecium and gynoecium present is:",
      o: ["imperfect (unisexual)", "perfect (bisexual)", "incomplete", "coriaceous"],
      a: 1,
      e: "Perfect (bisexual) = both androecium and gynoecium present. Imperfect (unisexual) = either androecium or gynoecium absent."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "applied",
      q: "Which statement about flower completeness and perfection is correct?",
      o: ["All complete flowers are perfect, but not all perfect flowers are complete.", "All perfect flowers are also complete, and the reverse is always true as well.", "Complete and perfect mean exactly the same thing in all flowers.", "A flower that lacks the calyx or corolla cannot be perfect."],
      a: 0,
      e: "Complete means all four whorls are present; perfect means both androecium and gynoecium are present. A flower may lack the calyx or corolla yet still be perfect, so complete flowers are perfect but the reverse is not always true."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "applied",
      q: "Calendula officinalis illustrates which inflorescence type?",
      o: ["Capitulum (head)", "Raceme", "Umbel", "Catkin (ament)"],
      a: 0,
      e: "The lecture's inflorescence series includes the capitulum (head) illustrated by Calendula officinalis, alongside raceme (Convallaria majalis), spike (Mentha spicata), catkin (Salix alba) and umbel (Foeniculum vulgare)."
    },
    {
      t: "Flowers, fruits & seeds", s: "L2 · Morphology", d: "applied",
      q: "A flower with both androecium and gynoecium but no corolla is:",
      o: ["Perfect but incomplete", "Imperfect but complete", "Both complete and perfect", "Neither perfect nor incomplete"],
      a: 0,
      e: "Perfect means both androecium and gynoecium are present. Incomplete means one or more of the four whorls is absent; lacking the corolla makes it incomplete. All complete flowers are perfect, but not all perfect flowers are complete."
    },
    /* ---------- MACROSCOPIC IDENTIFICATION ---------- */
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "Which of the following is NOT a diagnostic character recorded during macroscopic examination?",
      o: ["Organ type, size, colour and surface", "Surface, texture and fracture", "Venation and leaf arrangement", "Chromosome number and DNA sequence"],
      a: 3,
      e: "Macroscopy records visible features: organ type, size, shape, colour, surface, texture, fracture, venation and arrangement. Chromosome number and DNA sequence are microscopic/molecular data."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "applied",
      q: "Which of the following is NOT one of the eight headings recommended for recording during macroscopic examination?",
      o: ["Identity, dimensions, shape and colour", "Surface, texture and fracture", "Organoleptic characters", "Chromosome number"],
      a: 3,
      e: "The eight headings are: Identity (plant/organ name; whole, cut or fragmented), Dimensions (length, width, thickness, diameter), Shape (overall outline and characteristic form), Colour (external and internal surfaces), Surface (smooth, hairy, wrinkled, fissured, striated, etc.), Texture (papery, leathery, brittle, fleshy, fibrous, hard), Fracture (short, fibrous, splintery, granular where applicable) and Organoleptic (characteristic odour and cautious taste where appropriate)."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "core",
      q: "A short, fibrous or splintery description refers to which macroscopic heading?",
      o: ["Texture", "Fracture", "Surface", "Dimensions"],
      a: 1,
      e: "Fracture is described as short, fibrous, splintery or granular where applicable. Texture covers papery, leathery, brittle, fleshy, fibrous, hard."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "applied",
      q: "Which of the following is a reason macroscopic identification matters in pharmacognosy?",
      o: ["It confirms the declared plant and plant part before laboratory analysis.", "It replaces the need for microscopy in powdered drugs.", "It identifies every adulterant to species level without reference material.", "It measures the exact percentage of active constituents."],
      a: 0,
      e: "Macroscopy confirms the identity of the plant and organ, detects gross substitution, admixture, deterioration and poor processing, guides sampling and supports pharmacopoeial quality control. It is a first-line method, not a replacement for microscopy or assays."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "applied",
      q: "Macroscopy is best regarded as:",
      o: ["a definitive identification method that makes all other tests completely unnecessary", "a first-line authentication tool needing confirmation for difficult samples", "a technique used only for powdered or fragmented crude drugs", "a quantitative method for measuring stomatal index and vein-islets"],
      a: 1,
      e: "Macroscopy is a first-line authentication tool; difficult or processed samples require complementary microscopic and chemical evidence."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "applied",
      q: "The SDL task in the morphology lecture asks students to:",
      o: ["select three Ghanaian medicinal plants and describe them", "count stomata on ten leaves and calculate the stomatal index", "prepare powder mounts of five different barks", "write the binomial names of fifty medicinal species"],
      a: 0,
      e: "The SDL task: select THREE medicinal plants used in Ghana, photograph the plant and crude-drug organ, then prepare a standard macroscopic description using the terminology from the lecture."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "applied",
      q: "Which is the correct order of the macroscopic identification workflow?",
      o: ["Identify the organ → describe it → compare with a reference → escalate", "Compare with a reference → identify the organ → measure → escalate", "Escalate to microscopy → describe systematically → identify the organ", "Measure dimensions → identify the organ → ignore organ-specific characters"],
      a: 0,
      e: "Identify the organ first, describe it systematically using the eight headings and organ-specific characters, compare with reference material or the monograph, then escalate to microscopy and chemical tests for difficult or suspect samples."
    },
    {
      t: "Macroscopic identification", s: "L2 · Morphology", d: "applied",
      q: "Which statement about taste as a macroscopic character is correct?",
      o: ["It should be attempted only when the material is known to be safe.", "It is the first test performed on every unknown sample received in the lab.", "It is required for all official pharmacopoeial monographs.", "It should always be recorded before colour and odour."],
      a: 0,
      e: "Taste is historically used but must be attempted only when the material is known to be safe and teaching protocols permit. Odour should be noted only when characteristic, using gentle crushing if appropriate."
    },
    /* ---------- CELLS & TISSUE SYSTEMS ---------- */
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Plant anatomy is:",
      o: ["the study of the external form and appearance of plants", "the study of the internal organisation of plant organs into tissues", "the study of the evolutionary history and relationships of all plants", "the study of plant names, their rules and authorship"],
      a: 1,
      e: "Plant anatomy is the study of the internal organisation of plant organs into cells, tissues and tissue systems. It explains how epidermal, ground and vascular tissues are arranged in leaves, stems, roots and other organs."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Which three major tissue systems are recognised in plant anatomy?",
      o: ["Dermal, ground and vascular", "Meristematic, permanent and secretory", "Parenchyma, collenchyma and sclerenchyma", "Xylem, phloem and cambium"],
      a: 0,
      e: "The three major tissue systems are dermal (epidermis/periderm; protection, stomata, trichomes), ground (parenchyma, collenchyma, sclerenchyma; storage, support, photosynthesis) and vascular (xylem and phloem; conduction and structural support)."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Which tissue system includes stomata, trichomes and cork cells?",
      o: ["Ground tissue", "Vascular tissue", "Dermal tissue", "Secretory tissue"],
      a: 2,
      e: "Dermal tissue (epidermis/periderm) includes epidermal cells, stomata, trichomes and cork cells."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Which of the following belong to the ground tissue system?",
      o: ["Vessels, tracheids and xylem fibres", "Cortex, pith, mesophyll, fibres and sclereids", "Sieve tissues, companion cells and phloem fibres", "Stomata, trichomes and cork cells"],
      a: 1,
      e: "Ground tissue: parenchyma, collenchyma and sclerenchyma, giving cortex, pith, mesophyll, fibres and sclereids. Vascular tissue gives vessels, tracheids, xylem fibres and sieve tissues."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Meristematic tissue is characterised by cells that:",
      o: ["are dead at maturity with thick, lignified secondary walls", "actively divide and produce new cells and tissues", "store starch, oils and proteins as reserves only", "contain crystals, tannins and secretory canals"],
      a: 1,
      e: "Meristematic tissues actively divide and generate new tissues; the cells are generally small, thin-walled, with dense cytoplasm and prominent nuclei. Apical meristems increase the length of roots and shoots; lateral meristems such as vascular cambium and cork cambium contribute to secondary growth."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Which meristem contributes to secondary growth?",
      o: ["Apical meristems at the root tips and shoot tips", "Lateral meristems such as the vascular cambium", "Root cap cells replaced from the apex", "Leaf primordia protected at the shoot apex"],
      a: 1,
      e: "Lateral meristems such as vascular cambium and cork cambium contribute to secondary growth; apical meristems increase the length of roots and shoots."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Which description matches collenchyma?",
      o: ["Dead at maturity with thick, lignified, pitted walls", "Living cells with unevenly thickened primary walls", "Living, thin-walled cells storing starch, oils and water", "Cells that conduct water and dissolved minerals"],
      a: 1,
      e: "Collenchyma: living elongated cells with unevenly thickened primary walls, especially at the corners; flexible support in young organs."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Sclerenchyma is characterised as:",
      o: ["living, thin-walled cells used mainly for storage", "usually dead at maturity with thick, lignified walls", "living cells with unevenly thickened corners only", "cells that conduct sugars and organic solutes upward"],
      a: 1,
      e: "Sclerenchyma: usually dead at maturity with thick, lignified walls; includes fibres and sclereids; often strongly diagnostic."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Parenchyma is best described as:",
      o: ["living, thin-walled cells storing starch, oils and water", "dead cells with thick, lignified walls providing support", "elongated cells with thickened corners for support", "cells that conduct water and dissolved minerals"],
      a: 0,
      e: "Parenchyma: living, usually thin-walled cells; storage of starch, oils, water and metabolites; common in cortex, pith and mesophyll."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "The diagnostic elements of xylem include:",
      o: ["sieve elements, companion cells and phloem parenchyma", "vessels, tracheids and xylem fibres", "guard cells and subsidiary cells", "starch grains and calcium oxalate crystals"],
      a: 1,
      e: "Xylem conducts water/minerals and provides support; its diagnostic elements include vessels, tracheids and xylem fibres. Phloem conducts sugars and other organic solutes and includes sieve elements, companion cells and phloem parenchyma; fibres may occur."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Vessel wall thickening may be described as:",
      o: ["annular, spiral, scalariform or reticulate", "glabrous, pubescent or gland-dotted surfaces", "simple, compound or deeply lobed leaves", "hypostomatic or amphistomatic leaves"],
      a: 0,
      e: "Vessel wall thickening may be annular, spiral, scalariform, reticulate or pitted."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "The plant cell wall is composed mainly of cellulose and may become:",
      o: ["Lignified, suberised or cutinised", "Chitinised or keratinised", "Mineralised with calcium carbonate only", "Gelatinous and non-structural"],
      a: 0,
      e: "The cellulose-rich cell wall may become lignified, suberised or cutinised. Cell shape, wall thickness, pits and contents are recorded during microscopy."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Leucoplasts are plastids that mainly:",
      o: ["Store starch", "Contain chlorophyll", "Produce pigments", "Form the cell plate"],
      a: 0,
      e: "Chloroplasts occur in green tissues and carry out photosynthesis; leucoplasts are non-pigmented plastids that may store starch. Cell inclusions such as starch and crystals are often highly diagnostic."
    },
    {
      t: "Cells & tissue systems", s: "L3 · Anatomy", d: "core",
      q: "Which group consists only of simple permanent tissues?",
      o: ["Parenchyma, collenchyma and sclerenchyma", "Xylem, phloem and their fibres", "Epidermis, periderm and cork", "Xylem, phloem and vascular cambium tissues"],
      a: 0,
      e: "Parenchyma, collenchyma and sclerenchyma are simple permanent tissues. Xylem and phloem are complex vascular tissues; epidermis and periderm are surface tissues."
    },
    /* ---------- EPIDERMIS & STOMATA ---------- */
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "The epidermis of young plant organs is usually:",
      o: ["a single outer layer of tightly packed cells", "a multi-layered, suberised protective tissue", "the same structure as the periderm", "completely absent from all leaves"],
      a: 0,
      e: "The epidermis is usually a single outer layer of tightly packed cells in young plant organs. It may be covered by a cuticle and may contain stomata, trichomes or specialised cells."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "The pattern of anticlinal walls of epidermal cells may be described as:",
      o: ["straight, curved, wavy or sinuous", "annular, spiral, reticulate or pitted", "simple, compound or branched", "capitate or peltate"],
      a: 0,
      e: "Epidermal cells vary in shape and anticlinal-wall pattern: straight, curved, wavy or sinuous. Epidermal cell outline + stomata + hairs together form a diagnostic 'fingerprint'."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "The stomatal complex should be classified from:",
      o: ["the shape of the stomatal pore alone", "the relationship of subsidiary to guard cells", "the size of the guard cells only", "the position of the midrib within the leaf blade"],
      a: 1,
      e: "Important: classify the stomatal complex from the relationship of subsidiary cells to guard cells, not from shape alone."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "A stoma with no distinct subsidiary cells is of which type?",
      o: ["Anomocytic (Ranunculaceae type)", "Anisocytic (Cruciferous type)", "Paracytic (Rubiaceous type)", "Diacytic (Caryophyllaceous type)"],
      a: 0,
      e: "Anomocytic (Ranunculaceae type): no distinct subsidiary cells."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "A stoma with three subsidiary cells, one distinctly smaller than the others, is of which type?",
      o: ["Anomocytic, no subsidiary cells", "Anisocytic (Cruciferous type)", "Tetracytic, four equal cells", "Diacytic, two perpendicular cells"],
      a: 1,
      e: "Anisocytic (Cruciferous type): three subsidiary cells, one distinctly smaller."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "A stoma with two subsidiary cells parallel to the guard cells is of which type?",
      o: ["Paracytic (Rubiaceous type)", "Diacytic (Caryophyllaceous type)", "Tetracytic", "Anomocytic"],
      a: 0,
      e: "Paracytic (Rubiaceous type): two subsidiary cells parallel to the guard cells."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "A stoma with two subsidiary cells whose common wall lies at right angles to the guard cells is of which type?",
      o: ["Anisocytic, three unequal cells", "Paracytic, two parallel cells", "Diacytic (Caryophyllaceous type)", "Tetracytic, four surrounding cells"],
      a: 2,
      e: "Diacytic (Caryophyllaceous type): two subsidiary cells with the common wall at right angles to the guard cells. Tetracytic: four subsidiary cells around the stoma."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "Stomata occurring mainly or only on the lower epidermis is termed:",
      o: ["epistomatic", "hypostomatic", "amphistomatic", "anisocytic"],
      a: 1,
      e: "Hypostomatic = stomata mainly/only on the lower epidermis. Epistomatic = mainly/only on the upper epidermis. Amphistomatic = stomata occur on both surfaces."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "applied",
      q: "Why must the leaf surface examined always be recorded?",
      o: ["Because density differs greatly between the two surfaces", "Because the upper surface is always hairier than the lower", "Because the lower epidermis never bears stomata at all", "Because stomatal type changes from hour to hour"],
      a: 0,
      e: "Leaf surface examined must always be recorded: density may differ greatly between upper and lower epidermis, and incorrect surface selection can produce misleading stomatal counts or indices. Quantitative constants are useful only when preparation and counting methods are standardised."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "Trichomes are:",
      o: ["epidermal outgrowths, unicellular or multicellular", "internal spaces lined by secretory epithelial cells", "crystals of calcium oxalate in the epidermis", "specialised cells storing starch grains"],
      a: 0,
      e: "Trichomes are epidermal outgrowths that may be unicellular or multicellular; they may be glandular (secretory) or non-glandular (covering/protective)."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "applied",
      q: "Which of the following is TRUE of glandular trichomes?",
      o: ["They are primarily protective and reduce water loss from leaves", "They possess a secretory head and may contain volatile oils", "They are always multicellular, branched and dead at maturity", "They are found only in roots and never in leaves or stems"],
      a: 1,
      e: "Glandular/secretory hairs possess a secretory head or specialised terminal cells and may contain volatile oils, resins or other metabolites; common forms include capitate and peltate glandular trichomes. Non-glandular/covering hairs are primarily protective - they may reduce water loss, reflect light or deter herbivores."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "applied",
      q: "Which set of features should be recorded when describing a trichome?",
      o: ["Abundance, location, cell number, branching and wall thickness", "Only whether the leaf feels hairy or smooth when gently touched", "Only the colour of the hair under the microscope light", "Only the stomatal index of the underlying leaf epidermis"],
      a: 0,
      e: "Trichome morphology is more diagnostic than simply recording 'hairy' or 'glabrous'. Record abundance, location, number of cells, branching, wall thickness, surface ornamentation and terminal structure."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "In a typical dorsiventral leaf in transverse section:",
      o: ["the upper epidermis is cutinised and the lower bears stomata", "palisade tissue occurs beneath both upper and lower epidermises", "vascular bundles are scattered randomly through the ground tissue", "the leaf has no palisade or spongy mesophyll layer"],
      a: 0,
      e: "Typical dorsiventral leaf: upper epidermis usually cutinised and may have few or no stomata; palisade cells compact and rich in chloroplasts; spongy mesophyll with larger intercellular spaces; vascular bundles contain xylem and phloem; lower epidermis commonly bears more stomata. Midrib anatomy should be examined separately because it differs from the lamina."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "An isobilateral (equifacial) leaf is one in which:",
      o: ["upper and lower surfaces differ, with palisade beneath the upper only", "upper and lower surfaces are similar, with palisade beneath both", "the leaf is always oriented horizontally to the light", "there is no distinct palisade tissue in either surface"],
      a: 1,
      e: "Isobilateral (equifacial): upper and lower surfaces are more similar anatomically; palisade tissue may occur beneath both epidermises; stomata may occur on both surfaces. Common in many vertically oriented leaves and several monocots."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "Anomocytic stomata, which lack distinct subsidiary cells, are also called the:",
      o: ["Ranunculaceae type", "Cruciferous type", "Rubiaceous type", "Caryophyllaceous type"],
      a: 0,
      e: "Anomocytic (Ranunculaceae type) has no distinct subsidiary cells. Anisocytic is the Cruciferous type, paracytic the Rubiaceous type and diacytic the Caryophyllaceous type."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "Anisocytic stomata are also known as the:",
      o: ["Cruciferous type", "Ranunculaceae type", "Rubiaceous type", "Caryophyllaceous type"],
      a: 0,
      e: "Anisocytic (Cruciferous type) has three subsidiary cells, one distinctly smaller than the other two."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "Paracytic stomata are also known as the:",
      o: ["Rubiaceous type", "Cruciferous type", "Caryophyllaceous type", "Ranunculaceae type"],
      a: 0,
      e: "Paracytic (Rubiaceous type) has two subsidiary cells lying parallel to the guard cells."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "A stoma surrounded by four subsidiary cells is described as:",
      o: ["Tetracytic", "Anomocytic", "Diacytic", "Anisocytic"],
      a: 0,
      e: "Tetracytic stomata have four subsidiary cells around the stoma. The type is classified from the relationship of subsidiary cells to guard cells, not from shape alone."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "Epistomatic distribution means that stomata occur mainly or only on the:",
      o: ["Upper epidermis", "Lower epidermis", "Both surfaces equally", "Stem surface"],
      a: 0,
      e: "Epistomatic = mainly on the upper epidermis; hypostomatic = mainly on the lower epidermis; amphistomatic = on both surfaces. The surface examined must always be recorded."
    },
    {
      t: "Epidermis & stomata", s: "L3 · Anatomy", d: "core",
      q: "Capitate and peltate hairs are examples of:",
      o: ["Glandular trichomes", "Non-glandular covering hairs", "Root hairs", "Laticifers"],
      a: 0,
      e: "Capitate and peltate trichomes are glandular (secretory) hairs with a secretory head or terminal cells. Non-glandular hairs are primarily protective."
    },
    /* ---------- INTERNAL ORGAN ANATOMY ---------- */
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "In a typical young dicot stem:",
      o: ["vascular bundles are scattered randomly throughout the whole ground tissue", "vascular bundles are arranged in a ring, xylem inside and phloem outside", "ground tissue is not clearly differentiated into cortex and pith", "cambium is completely absent within each vascular bundle"],
      a: 1,
      e: "Young dicot stem: epidermis externally; cortex beneath it; vascular bundles typically arranged in a ring; each bundle generally has phloem externally and xylem internally, with cambium between in open collateral bundles; medullary rays may extend between bundles toward the pith; secondary growth can greatly modify this pattern in older woody stems."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "Which feature is characteristic of a typical monocot stem?",
      o: ["Vascular bundles arranged in a ring with cambium", "Vascular bundles scattered through the ground tissue", "A distinct cortex and pith separated by medullary rays", "Xylem and phloem arranged on alternate radii"],
      a: 1,
      e: "Monocot stems typically show scattered, closed collateral bundles (no cambium) and ground tissue not clearly divided into cortex and pith. A ring arrangement with cambium is typical of young dicot stems; alternate xylem and phloem radii describe roots."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "In a typical young dicot root:",
      o: ["xylem and phloem mostly occur on alternate radii", "vascular bundles are arranged in a ring with cambium", "pith is always large and conspicuous in the centre", "there is no distinct endodermis in the root"],
      a: 0,
      e: "Young dicot root: outer epiblema/rhizodermis may bear root hairs in young regions; a broad cortex surrounds a distinct endodermis; pericycle lies just inside the endodermis and gives rise to lateral roots; xylem and phloem occur on alternate radii, with xylem possibly forming a central star-like pattern; pith is small or absent in many young dicot roots but more conspicuous in many monocot roots."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "Which structure lies just inside the endodermis in a young dicot root and gives rise to lateral roots?",
      o: ["Pericycle", "Epiblema", "Pith", "Medullary ray"],
      a: 0,
      e: "The pericycle lies just inside the endodermis and gives rise to lateral roots."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "applied",
      q: "Which microscopic clue supports a rhizome (underground stem) rather than a true root?",
      o: ["Primary vascular tissues arranged radially with xylem and phloem alternating", "Prominent endodermis and pericycle as internal boundaries", "Scale-leaf traces, buds and stem-type ground tissue", "Root hairs on the epiblema"],
      a: 2,
      e: "Rhizome: anatomy is stem-like rather than root-like; vascular bundles may be collateral or otherwise arranged according to the species; scale-leaf traces, buds and stem-type ground tissue support rhizome identity; starch-rich parenchyma and secretory cells may be conspicuous in medicinal rhizomes. The other options describe a true root."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "Commercial bark drugs consist predominantly of:",
      o: ["tissues outside the vascular cambium", "the secondary xylem (wood) only", "pith and medullary ray cells", "leaf traces running through the bark"],
      a: 0,
      e: "Commercial bark drugs consist predominantly of tissues external to the vascular cambium: cork (phellem), cork cambium (phellogen), phelloderm, cortex (if retained), secondary phloem, vascular cambium and wood/secondary xylem."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "Cork cells are typically:",
      o: ["suberised and arranged in characteristic layers", "lignified, pitted and dead at maturity", "thin-walled, living cells with abundant cytoplasm", "rich in chloroplasts and photosynthetic pigments"],
      a: 0,
      e: "Cork cells may be suberised and arranged in characteristic layers. Secondary phloem may contain fibres, sclereids, secretory cells, crystals or starch; medullary/phloem rays may be visible in transverse and longitudinal sections; the distribution of fibres, stone cells and inclusions is often highly diagnostic in bark powders."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "core",
      q: "Isobilateral (equifacial) leaves are most typical of:",
      o: ["Vertically oriented leaves and several monocots", "Horizontally oriented leaves of dicotyledons only", "Underground stems and rhizomes", "Roots with radial vascular tissue"],
      a: 0,
      e: "Isobilateral leaves have upper and lower surfaces that are anatomically similar, with palisade tissue possibly beneath both epidermises; they are common in vertically oriented leaves and several monocots."
    },
    {
      t: "Internal organ anatomy", s: "L3 · Anatomy", d: "applied",
      q: "From outside in, which is the correct sequence of bark layers?",
      o: ["Cork → cork cambium → phelloderm → cortex → secondary phloem → vascular cambium → wood", "Outer cortex → cork → phelloderm → secondary phloem → cork cambium → wood", "Cork → outer cortex → cork cambium → vascular cambium → the inner secondary phloem → wood", "Outer phelloderm → cork → cortex → secondary phloem → wood → vascular cambium"],
      a: 0,
      e: "Bark layers from outside in are cork (phellem), cork cambium (phellogen), phelloderm, cortex (if retained), secondary phloem, vascular cambium and wood/secondary xylem. Commercial bark drugs are mainly tissues external to the vascular cambium."
    },
    /* ---------- SECRETORY STRUCTURES & INCLUSIONS ---------- */
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Which of the following is a single specialised cell containing volatile or fixed oils?",
      o: ["Oil cell", "Secretory cavity", "Secretory duct", "Laticifer"],
      a: 0,
      e: "Oil cells: single specialised cells containing volatile/fixed oils. Secretory cavities: internal spaces lined by secretory cells, may contain oils or resins. Secretory ducts: elongated canals containing resin, gum or oil. Laticifers: latex-containing cells or tubes, articulated or non-articulated."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Laticifers are:",
      o: ["latex-containing cells or tubes, articulated or not", "epidermal structures with characteristic heads/stalks", "internal spaces lined by secretory epithelial cells", "canals containing resin, gum, oil or latex"],
      a: 0,
      e: "Laticifers are latex-containing cells or tubes; articulated or non-articulated. The lecture stresses that diagnostic value comes from structure + location + contents - not merely the presence of 'secretory tissue'."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Cystoliths are:",
      o: ["calcium carbonate deposits in epidermal cells", "calcium oxalate prisms in the leaf mesophyll layer", "compound starch grains in storage tissue", "mucilage-containing cells of the epidermis"],
      a: 0,
      e: "Calcium carbonate occurs as cystoliths in specialised epidermal cells of some plants. Calcium oxalate occurs as prisms, rosettes/druses, raphides, styloids or crystal sand."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Which calcium oxalate form is described as a rosette-like cluster?",
      o: ["Raphide", "Druse", "Styloid", "Crystal sand"],
      a: 1,
      e: "Calcium oxalate forms: prisms, rosettes/druses, raphides, styloids or crystal sand. A druse is the rosette-like clustered form."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Which of the following is NOT recorded when describing starch grains?",
      o: ["Occurrence as simple or compound grains", "Shape of the grain", "Position and form of the hilum", "Chromosome number of the source plant"],
      a: 3,
      e: "Starch description records occurrence, shape, hilum, visible striations and size. Iodine gives a blue to blue-black colour. Chromosome number is not a starch-grain character."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "With iodine solution, starch typically develops which colour?",
      o: ["Pink to red", "Orange-red", "Blue to blue-black", "Pink-red only in mucilage"],
      a: 2,
      e: "Iodine solution: starch gives a blue to blue-black colour. Phloroglucinol + HCl: lignified tissues give pink/red coloration. Sudan III/IV: lipids, oils, suberin give orange-red staining. Ruthenium red: mucilage/pectic substances give pink-red coloration."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "An elongated secretory canal containing resin, gum or oil is a:",
      o: ["Secretory duct", "Laticifer", "Oil cell", "Glandular trichome"],
      a: 0,
      e: "Secretory ducts are elongated canals containing resin, gum or oil. Oil cells are single specialised cells, laticifers contain latex, and glandular trichomes are epidermal structures."
    },
    {
      t: "Secretory structures & inclusions", s: "L3 · Anatomy", d: "core",
      q: "Raphides are:",
      o: ["Needle-shaped calcium oxalate crystals", "Rosette-like calcium oxalate clusters", "Calcium carbonate cystoliths", "Starch grains with a central hilum"],
      a: 0,
      e: "Raphides are needle-shaped calcium oxalate crystals. Rosettes (druses), prisms, styloids and crystal sand are other calcium oxalate forms; cystoliths are calcium carbonate."
    },
    /* ---------- MICROSCOPY & REAGENTS ---------- */
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "Microscopy is particularly valuable for which type of crude drug?",
      o: ["Whole fresh leaves that are easy to identify by eye alone", "Cut, fragmented or powdered drugs without clear features", "Only crude drugs with a strong characteristic odour", "Only crude drugs supplied in bulk in large lots"],
      a: 1,
      e: "Microscopy is particularly valuable for cut, fragmented or powdered crude drugs that cannot be identified reliably by gross morphology alone, and it complements macroscopic, physicochemical and chemical methods of authentication."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "Which of the following is a key reason microscopy matters in pharmacognosy?",
      o: ["It reveals diagnostic structures invisible to the eye.", "It measures the colour of fresh leaves accurately.", "It replaces chemical assays for active constituents.", "It identifies the plant's geographical origin directly."],
      a: 0,
      e: "Microscopy reveals diagnostic cells, tissues, inclusions and foreign materials; it is especially valuable when gross morphology has been lost, such as in cut or powdered drugs."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "Phloroglucinol + HCl is used to demonstrate:",
      o: ["starch grains in the endosperm", "lignified tissues, staining pink/red", "lipids, oils and suberised cell walls", "mucilage and pectic substances"],
      a: 1,
      e: "Phloroglucinol + HCl demonstrates lignified tissues with a pink/red coloration."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "Sudan III / IV is used to demonstrate:",
      o: ["lipids, oils and suberin, stained orange-red", "starch grains in storage tissue", "lignified cell walls of mature xylem vessels", "calcium oxalate prisms and raphides"],
      a: 0,
      e: "Sudan III / IV: lipids, oils, suberin - orange-red staining. Ruthenium red: mucilage/pectic substances - pink-red coloration."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "A reagent used as a clearing agent to improve the visibility of diagnostic structures is:",
      o: ["chloral hydrate", "iodine solution", "Sudan IV", "phloroglucinol"],
      a: 0,
      e: "Chloral hydrate/clearing agent clears tissues and improves visibility of diagnostic structures. Reagents should be used according to laboratory SOPs; colour reactions support identification but should not replace structural interpretation."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "applied",
      q: "Sclereids (stone cells) are:",
      o: ["long, narrow cells with thick walls and small lumina, often in bundles", "shorter, variable-shaped, heavily lignified cells with pits", "narrow conducting cells with tapering ends and pits", "epidermal outgrowths"],
      a: 1,
      e: "Sclereids (stone cells) are shorter, variable-shaped, heavily lignified cells with pits. Fibres are long, narrow cells with thick walls and small lumina, often in bundles. Tracheids are narrower conducting cells with tapering ends and pits."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "calc",
      q: "Total magnification of a compound light microscope is calculated as:",
      o: ["eyepiece magnification + objective magnification", "eyepiece magnification x objective magnification", "objective magnification alone, with no ocular", "field of view divided by the resolution limit"],
      a: 1,
      e: "Total magnification = eyepiece magnification x objective magnification; e.g. 10x ocular x 40x objective = 400x. Magnification makes an image appear larger; resolution determines the ability to distinguish two close points as separate."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "As objective magnification increases:",
      o: ["the field of view becomes smaller", "the field of view becomes larger", "resolution improves while the field of view stays constant", "the working distance increases"],
      a: 0,
      e: "As objective magnification increases, the field of view becomes smaller. Begin at low power to locate and centre the specimen before moving to higher power, and do not use coarse focus with a high-power objective close to the slide."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "Which part of the microscope regulates illumination?",
      o: ["The condenser and iris diaphragm", "The coarse adjustment knob", "The mechanical stage and slide clips", "The eyepiece and its lenses"],
      a: 0,
      e: "The condenser and iris diaphragm focus and regulate illumination. Coarse adjustment gives rapid focusing at low power; fine adjustment gives precise focusing, especially at higher power. The stage/mechanical stage supports and moves the slide."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "Common objective lenses used for routine teaching microscopy are:",
      o: ["4x, 10x and 40x", "1x, 2x and 3x", "20x, 50x and 100x only", "10x only"],
      a: 0,
      e: "Objective lenses provide the primary magnification; commonly 4x, 10x and 40x for routine teaching microscopy."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "applied",
      q: "Which of the following is NOT part of 'good microscopy'?",
      o: ["Adequate magnification", "Good resolution", "Correct illumination and proper specimen preparation throughout", "Using a thick, folded section to keep structures intact"],
      a: 3,
      e: "Good microscopy requires adequate magnification, good resolution, correct illumination and proper specimen preparation. A thick or folded section obscures diagnostic structures."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "Which of the following is the correct order of steps for preparing plant material for microscopy?",
      o: ["Select - Section - Clear - Stain - Mount - Examine", "Section - Select - Mount - Stain - Clear - Examine", "Clear - Select - Stain - Section - Examine - Mount", "Stain - Section - Select - Clear - Examine - Mount"],
      a: 0,
      e: "Steps: 1 Select representative, clean material; 2 Section/powder (thin section or small powder sample); 3 Clear if needed (remove obscuring cell contents/pigments); 4 Stain/reagent; 5 Mount (mounting medium and coverslip); 6 Examine (low power then high power, record observations). A diagnostic structure cannot be interpreted reliably if the preparation is too thick, folded, over-stained or contaminated."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "Resolution in microscopy is best defined as the ability to:",
      o: ["Distinguish two close points as separate", "Make the image appear larger than life", "Change the colour of the specimen permanently", "Increase the field of view at low power"],
      a: 0,
      e: "Resolution determines the ability to distinguish two close points as separate; magnification only makes the image appear larger. Good microscopy needs adequate magnification, good resolution, correct illumination and proper preparation."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "calc",
      q: "With a 10× ocular and a 40× objective, the total magnification is:",
      o: ["400×", "50×", "30×", "4000×"],
      a: 0,
      e: "Total magnification = eyepiece magnification × objective magnification = 10 × 40 = 400×."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "applied",
      q: "Which objective should be used first when examining a new slide?",
      o: ["The lowest-power objective, to locate and centre the slide", "The highest-power objective, to see fine detail immediately", "The oil-immersion objective only, for best resolution", "Any objective, because focus does not change at all"],
      a: 0,
      e: "Begin at low power to locate and centre the specimen before moving to higher power. Never use the coarse focus with a high-power objective close to the slide."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "Ruthenium red is used to demonstrate:",
      o: ["Mucilage and pectic substances", "Lignified tissues and woody walls", "Starch grains in storage cells", "Lipids, oils and suberised walls"],
      a: 0,
      e: "Ruthenium red gives a pink-red colour with mucilage and pectic substances. Iodine demonstrates starch, phloroglucinol + HCl demonstrates lignin, and Sudan III/IV demonstrates lipids, oils and suberin."
    },
    {
      t: "Microscopy & reagents", s: "L3 · Anatomy", d: "core",
      q: "The colour produced by phloroglucinol + HCl in lignified tissue is:",
      o: ["Pink/red", "Blue-black", "Orange-red", "Pink-red with mucilage only"],
      a: 0,
      e: "Phloroglucinol + HCl stains lignified tissues pink/red. Iodine gives blue-black with starch, Sudan III/IV orange-red with oils or suberin, and ruthenium red pink-red with mucilage."
    },
    /* ---------- QUANTITATIVE & POWDER MICROSCOPY ---------- */
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "core",
      q: "A transverse section (T.S.) is cut:",
      o: ["across the long axis, showing tissue layers", "parallel to the long axis of the whole organ", "along the leaf surface, in surface view", "through the midrib only, not the lamina"],
      a: 0,
      e: "T.S.: cut across the long axis, revealing tissue arrangement from outside to inside. L.S.: cut parallel to the long axis, useful for elongated elements such as vessels and fibres. Surface/epidermal view: shows epidermal cell outlines, stomata and trichomes."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "core",
      q: "A longitudinal section (L.S.) is especially useful for examining:",
      o: ["epidermal cell outlines and stomata", "elongated elements such as vessels and fibres", "stomatal type and guard cell shape", "crystal distribution in the upper leaf epidermis"],
      a: 1,
      e: "L.S. is cut parallel to the long axis and is useful for elongated elements such as vessels and fibres."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "core",
      q: "Stomatal number is defined as:",
      o: ["the average number of stomata per unit area of epidermis", "S/(E+S) x 100", "the average number of palisade cells beneath one epidermal cell", "the average number of free terminal endings of veinlets per unit area"],
      a: 0,
      e: "Stomatal number = average number of stomata per unit area of epidermis. Stomatal index (SI) = S/(E+S) x 100, where S = number of stomata and E = number of ordinary epidermal cells in the same area."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "calc",
      q: "In the formula SI = S/(E + S) x 100, what does E represent?",
      o: ["The number of epidermal cells", "The number of stomata", "The number of subsidiary cells", "The number of epidermal hairs"],
      a: 0,
      e: "S = number of stomata; E = number of ordinary epidermal cells in the same area. SI = S/(E+S) x 100."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "core",
      q: "Why is stomatal index preferred to simple stomatal number?",
      o: ["It is generally less affected by leaf expansion", "It is much easier and quicker to count in practice", "It does not require a microscope at all", "It applies to roots as well as to leaves"],
      a: 0,
      e: "Stomatal index is generally less affected by leaf expansion than simple stomatal number. Count only within a clearly defined microscopic field or calibrated area and specify which epidermal surface was examined."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "calc",
      q: "Palisade ratio is defined as:",
      o: ["the number of palisade cells beneath one epidermal cell", "the average number of stomata per unit leaf area", "the average number of vein-islets per unit of leaf area", "S/(E+S) x 100, the stomatal index formula"],
      a: 0,
      e: "Palisade ratio = average number of palisade cells lying beneath one epidermal cell; it is determined from a cleared leaf preparation viewed from the surface, using multiple fields and averaging."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "calc",
      q: "Vein-islet number is:",
      o: ["the average number of areas enclosed by ultimate vein branches per unit area", "the average number of free terminal endings of small veinlets per unit leaf area", "the average number of stomata per unit leaf area sampled", "the number of epidermal cells lying beneath a single palisade cell"],
      a: 0,
      e: "Vein-islet number = average number of small areas of photosynthetic tissue completely surrounded by ultimate vein branches per unit area; determined from a cleared leaf, usually away from the midrib and margin. Veinlet termination number = average number of free terminal endings of veinlets per unit area."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "calc",
      q: "An ocular micrometre must be calibrated:",
      o: ["once only, at the start of the session", "against a stage micrometer for each objective", "against the iris diaphragm setting", "against the whole field of view at low power only"],
      a: 1,
      e: "An ocular micrometre provides an arbitrary scale in the eyepiece and must be calibrated against a stage micrometer for each objective lens; calibration changes when the objective lens changes. After calibration, dimensions of cells, fibres, starch grains or crystals can be expressed in micrometres (um)."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "core",
      q: "In powder microscopy, identification depends on:",
      o: ["a single diagnostic fragment seen under the microscope", "the combination and relative abundance of characters", "the colour of the powder under daylight only", "the odour of the powder when gently crushed"],
      a: 1,
      e: "Powdering destroys gross morphology but many diagnostic fragments survive. Identification depends on the combination and relative abundance of characters, not on one isolated fragment. Unexpected tissues or foreign particles may indicate substitution, contamination or adulteration - think 'diagnostic fragments', not 'whole tissues'."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "applied",
      q: "Which step comes LAST in the microscopic authentication workflow?",
      o: ["Confirm organ/material (whole, cut, fragmented or powdered)", "Select preparation (T.S., L.S., surface view or powder mount)", "Compare with a reference or monograph and conclude", "Use reagents to confirm starch, lignin, oils, mucilage etc."],
      a: 2,
      e: "Workflow: 1 Confirm organ/material; 2 Select preparation; 3 Observe systematically (tissues, cells, inclusions, secretory structures); 4 Use reagents; 5 Measure/count (leaf constants or micrometry); 6 Compare with reference material/monograph/authenticated specimen; 7 Conclude - identity supported? foreign or inconsistent characters?"
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "applied",
      q: "For a powdered leaf drug with no intact leaves, which character is LEAST useful for identification?",
      o: ["Stomatal type and distribution", "Trichome morphology", "Vessel wall thickening and inclusions", "Phyllotaxy of the original shoot"],
      a: 3,
      e: "Powdering destroys the arrangement of leaves on the shoot, so phyllotaxy cannot be assessed. Epidermal fragments, stomata, trichomes, vascular fragments and inclusions survive and should be prioritised."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "applied",
      q: "Which statement about microscopic identification of a powdered drug is correct?",
      o: ["One distinctive fragment is enough to confirm the identity of the drug.", "Identity depends on the combination of characters against a reference.", "Powdering destroys all of the diagnostic characters.", "Starch grains alone can identify any powdered leaf drug reliably."],
      a: 1,
      e: "No single character should be interpreted in isolation. Identity depends on the combination and relative abundance of characters compared with an authenticated reference or monograph."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "core",
      q: "The lecture's closing statement is:",
      o: ["'See the organ macroscopically; confirm its identity microscopically.'", "'Identify the plant correctly first, and only then classify it later.'", "'Powder is the final proof of a drug's identity.'", "'Measure twice, section once, then look again carefully.'"],
      a: 0,
      e: "End of Lecture: 'See the organ macroscopically; confirm its identity microscopically.'"
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "applied",
      q: "Vein-islet number is counted from a cleared leaf, usually away from the:",
      o: ["Midrib and margin", "Upper epidermis", "Palisade layer", "Petiole"],
      a: 0,
      e: "Vein-islet number is the average number of small photosynthetic areas completely surrounded by ultimate vein branches per unit area. Count from a cleared leaf away from the midrib and margin."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "calc",
      q: "A field contains 30 stomata and 170 ordinary epidermal cells. The stomatal index is:",
      o: ["15.0", "17.6", "30.0", "5.7"],
      a: 0,
      e: "SI = S / (E + S) × 100 = 30 / (170 + 30) × 100 = 30/200 × 100 = 15.0. Report the surface, magnification and number of fields averaged."
    },
    {
      t: "Quantitative & powder microscopy", s: "L3 · Anatomy", d: "applied",
      q: "Which finding most strongly suggests adulteration of a powdered crude drug?",
      o: ["Unexpected foreign tissues inconsistent with the monograph", "The expected epidermal fragments and stomatal type only", "Characters falling within the normal range for the species", "A representative sample containing all the expected inclusions"],
      a: 0,
      e: "Unexpected tissues or foreign particles, characters inconsistent with the monograph, and unexpected starch, hairs, crystals or fibres outside the normal range are evidence of adulteration or contamination."
    }
  ]
});
