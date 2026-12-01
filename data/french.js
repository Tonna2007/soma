/* KAF 103 — Introduction to French
   Question bank grounded in the lectures: les salutations, se présenter,
   la formation des phrases simples, les jours / mois / dates, avoir mal à
   et les déterminants et les noms.
   Stems and options are entirely in French; explanations may mix French and English. */
window.SUBJECTS = window.SUBJECTS || [];
window.SUBJECTS.push({
  id: "kaf103",
  code: "KAF 103",
  title: "Introduction to French",
  lecturer: "French Department",
  blurb: "Saluer, se présenter, former des phrases simples, dire où on a mal, maîtriser les déterminants et les jours, les mois et les dates.",
  accent: "#1d4ed8",
  accentSoft: "#e8efff",
  topics: [
    "Les salutations",
    "Politesse & remerciements",
    "Se présenter",
    "Nationalités, langues & métiers",
    "Pronoms & verbes essentiels",
    "Jours, mois & dates",
    "Avoir mal à",
    "Formation des phrases simples",
    "Les déterminants et les noms",
    "Grammar clinic: que, qui, quel"
  ],
  questions: [
    /* ---------- LES SALUTATIONS ---------- */
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "Le matin et l'après-midi, on dit :",
      o: ["Bonjour", "Bonsoir", "Bonne nuit", "Bon appétit"],
      a: 0,
      e: "Bonjour s'emploie le matin et l'après-midi. On passe à bonsoir le soir. — In English: \"Bonjour\" is used in the morning and the afternoon. We switch to \"bonsoir\" in the evening."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "Le soir, on dit :",
      o: ["Bonsoir", "Bonjour", "Bonne journée", "Bon après-midi"],
      a: 0,
      e: "Bonsoir s'emploie à partir du soir. Bonne journée et bon après-midi sont des souhaits, pas des salutations d'arrivée. — In English: \"Bonsoir\" is used from the evening onwards. \"Bonne journée\" and \"bon après-midi\" are wishes, not greetings on arrival."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "Pour saluer un homme de façon formelle, on dit : « Bonjour, ____ ! »",
      o: ["Monsieur", "mon pote", "toi", "chéri"],
      a: 0,
      e: "Madame, Monsieur et Mademoiselle marquent le registre formel. — In English: \"Madame\", \"Monsieur\" and \"Mademoiselle\" mark the formal register."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "Pour saluer plusieurs messieurs, on dit : « Bonjour, ____ ! »",
      o: ["Messieurs", "Mesdames", "Mesdemoiselles", "Monsieur"],
      a: 0,
      e: "Le pluriel est Messieurs ; Mesdames et Mesdemoiselles désignent des femmes. — In English: The plural is \"Messieurs\"; \"Mesdames\" and \"Mesdemoiselles\" refer to women."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "Quelle salutation s'emploie avec un proche, de façon familière ?",
      o: ["Salut", "Bonjour, Monsieur", "Bonsoir, Madame", "Bonjour, Mesdames"],
      a: 0,
      e: "Salut est familier. Les trois autres formes sont formelles. — In English: \"Salut\" is informal. The other three forms are formal."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "« Coucou » s'utilise :",
      o: ["avec la famille et les amis proches", "avec un supérieur", "dans un entretien d'embauche", "avec un client"],
      a: 0,
      e: "Coucou est très familier : famille, amis proches, petits amis. Jamais dans un cadre formel. — In English: \"Coucou\" is very informal: family, close friends, partners. Never in a formal setting."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "applied",
      q: "Un professeur vous demande : « Comment allez-vous ? » Que répondez-vous ?",
      o: ["Je vais très bien, merci, et vous ?", "Ça boume, et toi ?", "Pas mal, et toi ?", "On est là."],
      a: 0,
      e: "Le professeur vouvoie : la réponse doit rester au registre formel avec « et vous ? ». — In English: The teacher uses the formal \"vous\" form: the answer must stay in the formal register with \"et vous ?\" (\"and you?\")."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "applied",
      q: "Votre ami vous demande : « Comment vas-tu ? » Quelle réponse convient ?",
      o: ["Ça va, et toi ?", "Je vais bien, merci, et vous ?", "Comment allez-vous ?", "Bonsoir, Madame."],
      a: 0,
      e: "Avec un ami on tutoie : « et toi ? ». « Et vous ? » serait incohérent avec le tutoiement. — In English: With a friend we use the informal \"tu\" form: \"et toi ?\" (\"and you?\"). \"Et vous ?\" would be inconsistent with the informal form."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "Complétez : « Nous ____ très bien, merci. »",
      o: ["allons", "allez", "vont", "vais"],
      a: 0,
      e: "Aller au présent : je vais, tu vas, il va, nous allons, vous allez, ils vont. — In English: \"Aller\" (to go) in the present tense: je vais, tu vas, il va, nous allons, vous allez, ils vont."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "Quelle question est la forme familière de « Comment allez-vous ? »",
      o: ["Comment vas-tu ?", "Comment allez-vous ?", "Et vous ?", "Vous vous appelez comment ?"],
      a: 0,
      e: "Comment vas-tu ? est le tutoiement de Comment allez-vous ? — In English: \"Comment vas-tu ?\" is the informal \"tu\" version of \"Comment allez-vous ?\" (\"How are you?\")."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "« Je ne vais pas bien » veut dire :",
      o: ["Je vais mal", "Je vais très bien", "Je suis en forme", "Ça va bien"],
      a: 0,
      e: "La négation ne … pas inverse le sens : je ne vais pas bien = je vais mal. — In English: The negation \"ne … pas\" reverses the meaning: \"je ne vais pas bien\" = \"I am not well\" (literally \"I am going badly\")."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "« Comme ci, comme ça » veut dire :",
      o: ["Ni bien ni mal", "Très bien", "Très mal", "Je ne sais pas"],
      a: 0,
      e: "Comme ci, comme ça = so-so, ni bien ni mal. — In English: \"Comme ci, comme ça\" = so-so, neither well nor badly."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "Quelle expression signifie que tout va bien, sans se plaindre ?",
      o: ["On ne peut pas se plaindre", "Ça ne va pas", "Je ne me sens pas bien", "Ça va mal"],
      a: 0,
      e: "On ne peut pas se plaindre = I can't complain. Les autres réponses sont négatives. — In English: \"On ne peut pas se plaindre\" = \"I can't complain.\" The other answers are negative."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "Quelle paire question-réponse est correcte ?",
      o: ["Ça bouge ? – Ça ne bouge pas", "Ça bouge ? – Je m'appelle Kofi", "Ça marche ? – À demain", "Ça va ? – Bonne nuit"],
      a: 0,
      e: "Ça bouge ? appelle une réponse avec bouger : ça bouge / ça ne bouge pas. — In English: \"Ça bouge ?\" calls for an answer with \"bouger\": \"ça bouge\" / \"ça ne bouge pas\" (\"things are moving / things aren't moving\")."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "« Et toi ? » s'emploie :",
      o: ["avec un ami", "avec un supérieur", "avec plusieurs personnes", "avec une dame inconnue"],
      a: 0,
      e: "Et toi ? est le retour familier du tutoiement. Pour vouvoyer, on dit et vous ? — In English: \"Et toi ?\" is the informal return question of the \"tu\" form. To use the formal form, we say \"et vous ?\"."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "« Et vous ? » s'emploie :",
      o: ["avec une personne qu'on vouvoie", "avec un enfant", "avec un ami proche", "avec sa sœur"],
      a: 0,
      e: "Vous marque la politesse ou le pluriel. Avec un proche, on dirait et toi ? — In English: \"Vous\" marks politeness or the plural. With someone close, we would say \"et toi ?\"."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "applied",
      q: "Un client entre dans une boutique. Il dit :",
      o: ["Bonjour, Monsieur.", "Coucou, Monsieur.", "Salut, Monsieur.", "Bonne nuit, Monsieur."],
      a: 0,
      e: "Avec un commerçant inconnu, on reste formel : Bonjour, Monsieur. — In English: With an unknown shopkeeper, we stay formal: \"Bonjour, Monsieur.\""
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "À 22 heures, on dit :",
      o: ["Bonsoir", "Bonjour", "Bon après-midi", "Bon appétit"],
      a: 0,
      e: "Le soir, la salutation est bonsoir. Bonne nuit est un souhait avant de dormir. — In English: In the evening, the greeting is \"bonsoir\". \"Bonne nuit\" is a wish said before going to sleep."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "« Bonjour tout le monde ! » est :",
      o: ["une salutation à un groupe", "une salutation à une seule personne", "un départ", "un remerciement"],
      a: 0,
      e: "Tout le monde = everyone. On peut aussi dire bonjour à tous ! — In English: \"Tout le monde\" = everyone. We can also say \"bonjour à tous !\" (\"hello everyone!\")."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "applied",
      q: "Pour prendre congé d'un ami qu'on reverra le lendemain, on dit :",
      o: ["À demain !", "À tout à l'heure !", "Bonne nuit !", "Bienvenue !"],
      a: 0,
      e: "À demain = see you tomorrow. À tout à l'heure = later the same day. — In English: \"À demain\" = see you tomorrow. \"À tout à l'heure\" = later the same day."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "« À tout à l'heure » signifie :",
      o: ["On se revoit plus tard dans la journée", "On se revoit la semaine prochaine", "On ne se revoit jamais", "On se voit demain matin"],
      a: 0,
      e: "À tout à l'heure s'emploie quand on revoit la personne plus tard le même jour. — In English: \"À tout à l'heure\" is used when we will see the person again later the same day."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "Quelle formule est la plus formelle pour dire au revoir ?",
      o: ["Au revoir, Madame.", "Ciao !", "À plus !", "Salut !"],
      a: 0,
      e: "Au revoir convient partout et reste la formule sûre. Ciao, à plus et salut sont familiers. — In English: \"Au revoir\" works everywhere and remains the safe formula. \"Ciao\", \"à plus\" and \"salut\" are informal."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "« À la prochaine fois » signifie :",
      o: ["On se voit la prochaine fois", "On se voit ce soir", "On se voit demain", "On se voit dans une heure"],
      a: 0,
      e: "À la prochaine fois = until next time, sans préciser la date. — In English: \"À la prochaine fois\" = until next time, without specifying the date."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "Pour dire qu'on se revoit lundi, on dit :",
      o: ["À lundi !", "À demain !", "À ce soir !", "À midi !"],
      a: 0,
      e: "On remplace demain par le jour : à lundi, à mardi, à samedi soir, etc. — In English: We replace \"demain\" (tomorrow) with the day: \"à lundi\" (see you Monday), \"à mardi\", \"à samedi soir\", etc."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "« Salut » peut servir :",
      o: ["à saluer et à prendre congé", "seulement à saluer", "seulement à prendre congé", "à remercier"],
      a: 0,
      e: "Salut est familier et sert à l'arrivée comme au départ, comme ciao. — In English: \"Salut\" is informal and is used both when arriving and when leaving, like \"ciao\"."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "applied",
      q: "Complétez le dialogue : « Bonjour, Madame Girard. — Bonjour, Monsieur Martin. — ____ ? — Très bien, merci, et vous ? »",
      o: ["Comment allez-vous", "Comment tu t'appelles", "Quel âge as-tu", "Où habitez-vous"],
      a: 0,
      e: "La réponse « très bien, merci, et vous ? » appelle la question Comment allez-vous ? — In English: The answer \"très bien, merci, et vous ?\" (\"very well, thank you, and you?\") calls for the question \"Comment allez-vous ?\"."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "Quelle réponse est trop familière pour un supérieur ?",
      o: ["Ça boume ?", "Comment allez-vous ?", "Je vais bien, merci, et vous ?", "Bonsoir, Monsieur."],
      a: 0,
      e: "Ça boume est de l'argot. On vouvoie un supérieur : comment allez-vous ? — In English: \"Ça boume\" is slang. We use the formal form with a superior: \"comment allez-vous ?\"."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "« Je suis en forme » signifie :",
      o: ["Je me sens bien", "Je suis malade", "Je suis fatigué", "Je suis en retard"],
      a: 0,
      e: "Être en forme = to be in good shape. Le contraire est je ne suis pas en forme. — In English: \"Être en forme\" = to be in good shape. The opposite is \"je ne suis pas en forme\" (\"I am not in good shape\")."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "core",
      q: "« Ça va ? » est :",
      o: ["une question familière", "une salutation très formelle", "un remerciement", "un souhait du soir"],
      a: 0,
      e: "Ça va ? est familier et équivaut à comment vas-tu ? — In English: \"Ça va ?\" is informal and is equivalent to \"comment vas-tu ?\" (\"how are you?\")."
    },

    /* ---------- POLITESSE & REMERCIEMENTS ---------- */
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "Pour demander poliment quelque chose à un professeur, on dit :",
      o: ["S'il vous plaît", "S'il te plaît", "Coucou", "À plus"],
      a: 0,
      e: "S'il vous plaît accompagne le vouvoiement ; s'il te plaît est familier. — In English: \"S'il vous plaît\" goes with the formal \"vous\" form; \"s'il te plaît\" is informal."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "Entre amis, pour demander poliment, on dit :",
      o: ["S'il te plaît", "S'il vous plaît", "Je vous en prie", "Soyez la bienvenue"],
      a: 0,
      e: "Le tutoiement appelle s'il te plaît. — In English: The informal \"tu\" form calls for \"s'il te plaît\" (\"please\")."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "applied",
      q: "À une dame inconnue, on dit :",
      o: ["Excusez-moi, Madame", "Excuse-moi, ma belle", "Coucou", "Salut"],
      a: 0,
      e: "Avec une inconnue, on vouvoie et on ajoute Madame. — In English: With an unknown woman, we use the formal form and add \"Madame\"."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "« Pardon » sert à :",
      o: ["s'excuser ou demander de répéter", "remercier", "saluer le matin", "dire au revoir"],
      a: 0,
      e: "Pardon couvre l'excuse légère et la demande de répétition. — In English: \"Pardon\" covers both a light apology and asking someone to repeat something."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "Une femme dit : « Je suis ____. »",
      o: ["désolée", "désolé", "désolés", "désolées"],
      a: 0,
      e: "L'adjectif s'accorde : désolée au féminin singulier, désolés/désolées au pluriel. — In English: The adjective agrees: \"désolée\" in the feminine singular, \"désolés/désolées\" in the plural."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "Un groupe mixte dit :",
      o: ["Nous sommes désolés", "Nous sommes désolée", "Nous sommes désolé", "Nous sommes désolées"],
      a: 0,
      e: "Au pluriel, le masculin l'emporte sur le féminin : désolés. — In English: In the plural, the masculine wins over the feminine: \"désolés\"."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "Complétez : « Merci beaucoup pour ____ aide ! » (vouvoiement)",
      o: ["votre", "ton", "tes", "toi"],
      a: 0,
      e: "On vouvoie : votre aide. Ton et tes appartiennent au tutoiement. — In English: We use the formal form: \"votre aide\" (\"your help\"). \"Ton\" and \"tes\" belong to the informal \"tu\" form."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "« Mille mercis » exprime :",
      o: ["une gratitude très forte", "une excuse", "une salutation", "un départ"],
      a: 0,
      e: "Mille mercis, merci du fond du cœur et merci infiniment sont des remerciements appuyés. — In English: \"Mille mercis\" (\"a thousand thanks\"), \"merci du fond du cœur\" (\"thank you from the bottom of my heart\") and \"merci infiniment\" (\"thank you so much\") are emphatic thanks."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "Quelle expression est la plus forte ?",
      o: ["Merci infiniment", "Merci", "Merci bien", "Merci beaucoup"],
      a: 0,
      e: "Merci infiniment ajoute une émotion et une gratitude plus grandes que merci tout court. — In English: \"Merci infiniment\" adds greater emotion and gratitude than a plain \"merci\"."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "À « Merci beaucoup ! », on répond :",
      o: ["De rien.", "S'il vous plaît.", "Bonjour.", "Pardon."],
      a: 0,
      e: "De rien, ce n'est rien et il n'y a pas de quoi répondent à merci. — In English: \"De rien\", \"ce n'est rien\" and \"il n'y a pas de quoi\" are replies to \"merci\" (\"you're welcome / don't mention it\")."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "« Je vous en prie » s'emploie :",
      o: ["dans un registre formel", "avec un ami proche", "pour saluer", "pour prendre congé"],
      a: 0,
      e: "Je vous en prie est la réponse formelle à merci ; je t'en prie est la version familière. — In English: \"Je vous en prie\" is the formal reply to \"merci\"; \"je t'en prie\" is the informal version."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "Avec un ami, on répond à « Merci » :",
      o: ["Je t'en prie.", "Je vous en prie.", "Soyez le bienvenu.", "Excusez-moi."],
      a: 0,
      e: "Le tutoiement entraîne je t'en prie. Je vous en prie reste formel. — In English: The informal \"tu\" form leads to \"je t'en prie\". \"Je vous en prie\" stays formal."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "« Avec plaisir » signifie :",
      o: ["volontiers, cela m'a fait plaisir", "non merci", "excusez-moi", "au revoir"],
      a: 0,
      e: "Avec plaisir = you're welcome, gladly. — In English: \"Avec plaisir\" = you're welcome, gladly."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "« Il n'y a pas de quoi » est :",
      o: ["une réponse à merci", "une demande", "une excuse", "un souhait"],
      a: 0,
      e: "Il n'y a pas de quoi / y'a pas de quoi = don't mention it. — In English: \"Il n'y a pas de quoi\" / \"y'a pas de quoi\" = don't mention it."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "applied",
      q: "« C'est la moindre des choses » répond à :",
      o: ["« Merci pour tout ! »", "« Bonjour ! »", "« Pardon ! »", "« À demain ! »"],
      a: 0,
      e: "Cette formule modeste répond à des remerciements : c'était normal de le faire. — In English: This modest formula replies to thanks: it was normal to do it."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "« Vous êtes un ange » est :",
      o: ["un remerciement spécial", "une insulte", "une salutation", "une question"],
      a: 0,
      e: "C'est un remerciement en forme de compliment, pour une occasion spéciale. — In English: It is a thank-you in the form of a compliment, for a special occasion."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "Quel souhait dit-on en quittant quelqu'un l'après-midi ?",
      o: ["Bon après-midi !", "Bonne nuit !", "Bon appétit !", "Bienvenue !"],
      a: 0,
      e: "Bon après-midi et bonne journée sont des souhaits de départ dans la journée. — In English: \"Bon après-midi\" and \"bonne journée\" are leaving wishes during the day."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "Avant de dormir, on dit :",
      o: ["Bonne nuit, fais de beaux rêves !", "Bonne journée !", "Bon voyage !", "Bon appétit !"],
      a: 0,
      e: "Bonne nuit et fais/faites de beaux rêves se disent au moment d'aller dormir. — In English: \"Bonne nuit\" and \"fais/faites de beaux rêves\" (\"sweet dreams\") are said at bedtime."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "Avant un repas, on dit :",
      o: ["Bon appétit !", "Bonne année !", "Bonne route !", "Bienvenue !"],
      a: 0,
      e: "Bon appétit = enjoy your meal. — In English: \"Bon appétit\" = enjoy your meal."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "Pour souhaiter un bon voyage :",
      o: ["Bon voyage !", "Bonne fête !", "Bon anniversaire !", "Bonne nuit !"],
      a: 0,
      e: "Bon voyage = safe journey. — In English: \"Bon voyage\" = safe journey."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "Le 25 décembre, on dit :",
      o: ["Joyeux Noël !", "Bonne année !", "Joyeux anniversaire !", "Bonne fête des mères !"],
      a: 0,
      e: "Joyeux Noël = Merry Christmas. Bonne année se dit au nouvel an. — In English: \"Joyeux Noël\" = Merry Christmas. \"Bonne année\" is said at the new year."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "Le 1er janvier, on dit :",
      o: ["Bonne année !", "Joyeux Noël !", "Bon appétit !", "Bonne nuit !"],
      a: 0,
      e: "Bonne année / bon réveillon accompagne le nouvel an. — In English: \"Bonne année\" / \"bon réveillon\" go with the new year."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "On accueille un visiteur :",
      o: ["Bienvenue !", "Au revoir !", "Pardon !", "À bientôt !"],
      a: 0,
      e: "Bienvenue = welcome. — In English: \"Bienvenue\" = welcome."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "À une dame qu'on accueille, on dit :",
      o: ["Soyez la bienvenue, Madame.", "Soyez le bienvenu, Madame.", "Soyez les bienvenus, Madame.", "Bienvenu, Madame."],
      a: 0,
      e: "Accord au féminin singulier : soyez la bienvenue. — In English: Agreement in the feminine singular: \"soyez la bienvenue\" (\"welcome\", said to a woman)."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "À un groupe de personnes qu'on accueille, on dit :",
      o: ["Soyez les bienvenus !", "Soyez la bienvenue !", "Sois le bienvenu !", "Bienvenue à toi seul !"],
      a: 0,
      e: "Au pluriel : soyez les bienvenus (même formule pour Mesdames, Messieurs, Mademoiselles). — In English: In the plural: \"soyez les bienvenus\" (the same formula for Mesdames, Messieurs, Mademoiselles)."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "applied",
      q: "On vous souhaite « Bonne journée ! ». Vous répondez :",
      o: ["Merci, à vous de même !", "De rien.", "Pardon.", "Excusez-moi."],
      a: 0,
      e: "À toi de même / à vous de même / pareillement rendent le souhait. — In English: \"À toi de même\" / \"à vous de même\" / \"pareillement\" return the wish (\"the same to you\")."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "Quelle demande est polie ?",
      o: ["Puis-je avoir de l'eau, s'il vous plaît ?", "Donne-moi de l'eau !", "De l'eau !", "Je veux de l'eau."],
      a: 0,
      e: "Puis-je … s'il vous plaît ? est la forme polie ; l'impératif sans politesse est brusque. — In English: \"Puis-je … s'il vous plaît ?\" (\"May I … please?\") is the polite form; the imperative without politeness is abrupt."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "« Excusez-moi, savez-vous où se trouvent les toilettes ? » est :",
      o: ["une demande polie", "une salutation", "un remerciement", "un souhait"],
      a: 0,
      e: "Excusez-moi ouvre une demande d'information polie. — In English: \"Excusez-moi\" opens a polite request for information."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "Pour sortir poliment, on dit :",
      o: ["Je voudrais sortir, s'il vous plaît.", "Je sors.", "Laisse-moi passer !", "Dehors !"],
      a: 0,
      e: "Je voudrais est le conditionnel de politesse : je voudrais sortir. — In English: \"Je voudrais\" is the conditional of politeness: \"je voudrais sortir\" (\"I would like to go out\")."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "« Désolé(e) » signifie :",
      o: ["je regrette", "merci", "bonjour", "au revoir"],
      a: 0,
      e: "Désolé(e) = sorry. On peut préciser : je suis désolé(e). — In English: \"Désolé(e)\" = sorry. We can specify: \"je suis désolé(e)\" (\"I am sorry\")."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "core",
      q: "« C'est vraiment gentil de votre part » est :",
      o: ["un remerciement", "une excuse", "une question", "un départ"],
      a: 0,
      e: "On remercie quelqu'un qui a rendu service : c'est gentil de votre part. — In English: We thank someone who has done us a service: \"c'est gentil de votre part\" (\"that's kind of you\")."
    },

    /* ---------- SE PRÉSENTER ---------- */
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Pour demander le nom de façon formelle :",
      o: ["Comment vous appelez-vous ?", "Comment tu t'appelles ?", "Tu t'appelles comment ?", "Comment vas-tu ?"],
      a: 0,
      e: "Le vouvoiement donne comment vous appelez-vous ? Les autres formes sont familières. — In English: The formal form gives \"comment vous appelez-vous ?\" (\"what is your name?\"). The other forms are informal."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Pour demander le nom à un camarade :",
      o: ["Comment tu t'appelles ?", "Comment vous appelez-vous ?", "Quel est votre nom, Madame ?", "Comment allez-vous ?"],
      a: 0,
      e: "Avec un camarade on tutoie : comment tu t'appelles ? — In English: With a classmate we use the informal form: \"comment tu t'appelles ?\" (\"what's your name?\")."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Complétez : « Je ____ Kofi. »",
      o: ["m'appelle", "t'appelles", "s'appelle", "nous appelons"],
      a: 0,
      e: "S'appeler : je m'appelle, tu t'appelles, il/elle s'appelle, nous nous appelons. — In English: \"S'appeler\" (to be called): je m'appelle, tu t'appelles, il/elle s'appelle, nous nous appelons."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "« Je me nomme… » signifie :",
      o: ["Je m'appelle…", "J'appelle quelqu'un", "J'habite…", "Je viens…"],
      a: 0,
      e: "Se nommer et s'appeler sont deux façons de donner son nom. — In English: \"Se nommer\" and \"s'appeler\" are two ways of giving one's name."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Le prénom est :",
      o: ["le premier nom", "le nom de famille", "le surnom", "le titre"],
      a: 0,
      e: "Mon prénom est Evelyn ; mon nom (de famille) est Biney. — In English: \"Mon prénom est Evelyn\" (my first name is Evelyn); \"mon nom (de famille) est Biney\" (my surname is Biney)."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "« BINEY, c'est mon : »",
      o: ["nom de famille", "prénom", "surnom", "âge"],
      a: 0,
      e: "Biney est le nom de famille ; Evelyn est le prénom. — In English: Biney is the family name (surname); Evelyn is the first name."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Pour demander la nationalité :",
      o: ["Quelle est votre nationalité ?", "Quel âge avez-vous ?", "Où habitez-vous ?", "Que faites-vous ?"],
      a: 0,
      e: "On peut aussi dire : vous êtes de quelle nationalité ? — In English: We can also say: \"vous êtes de quelle nationalité ?\" (\"what nationality are you?\")."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Une femme du Ghana dit :",
      o: ["Je suis Ghanéenne.", "Je suis Ghanéen.", "Je suis Ghanéens.", "Je suis Ghanéennes."],
      a: 0,
      e: "L'adjectif de nationalité s'accorde : ghanéen au masculin, ghanéenne au féminin. — In English: The nationality adjective agrees: \"ghanéen\" in the masculine, \"ghanéenne\" in the feminine."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Deux hommes ghanéens disent :",
      o: ["Nous sommes Ghanéens.", "Nous sommes Ghanéen.", "Nous sommes Ghanéennes.", "Nous sommes Ghanéenne."],
      a: 0,
      e: "Au masculin pluriel : ghanéens. Un groupe mixte prend aussi le masculin pluriel. — In English: In the masculine plural: \"ghanéens\". A mixed group also takes the masculine plural."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Complétez : « J'ai la nationalité ____. » (féminin de ghanéen)",
      o: ["ghanéenne", "ghanéen", "Ghana", "ghanéens"],
      a: 0,
      e: "Nationalité est un nom féminin : la nationalité ghanéenne. — In English: \"Nationalité\" is a feminine noun: \"la nationalité ghanéenne\" (\"Ghanaian nationality\")."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Pour demander l'âge de façon formelle :",
      o: ["Quel âge avez-vous ?", "Quel âge as-tu ?", "Tu as quel âge ?", "Quelle est ta date de naissance ?"],
      a: 0,
      e: "Le vouvoiement donne quel âge avez-vous ? ou vous avez quel âge ? — In English: The formal form gives \"quel âge avez-vous ?\" or \"vous avez quel âge ?\" (\"how old are you?\")."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Complétez : « J'____ 20 ans. »",
      o: ["ai", "as", "a", "avez"],
      a: 0,
      e: "Avoir au présent : j'ai, tu as, il a, nous avons, vous avez, ils ont. L'âge se donne avec avoir. — In English: \"Avoir\" (to have) in the present tense: j'ai, tu as, il a, nous avons, vous avez, ils ont. Age is given with \"avoir\"."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "« J'ai 25 ans » signifie :",
      o: ["Je suis âgé de 25 ans", "J'ai 25 enfants", "J'ai 25 stylos", "Je suis né en 2025"],
      a: 0,
      e: "En français, l'âge se dit avec avoir : j'ai 25 ans, jamais je suis 25 ans. — In English: In French, age is said with \"avoir\": \"j'ai 25 ans\", never \"je suis 25 ans\"."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Pour demander la date de naissance :",
      o: ["Quelle est votre date de naissance ?", "Quel est votre âge ?", "Où êtes-vous né ?", "Quelle est votre profession ?"],
      a: 0,
      e: "On peut aussi demander : vous êtes né(e) quand ? — In English: We can also ask: \"vous êtes né(e) quand ?\" (\"when were you born?\")."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Complétez : « Je suis ____ le 12 septembre 2002. » (homme)",
      o: ["né", "née", "naître", "nais"],
      a: 0,
      e: "Le participe passé s'accorde : né au masculin, née au féminin. — In English: The past participle agrees: \"né\" in the masculine, \"née\" in the feminine."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Une femme dit :",
      o: ["Je suis née à Accra.", "Je suis né à Accra.", "Je suis nais à Accra.", "Je suis naître à Accra."],
      a: 0,
      e: "Au féminin : née. On emploie le passé composé avec être. — In English: In the feminine: \"née\". We use the passé composé with \"être\"."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Complétez : « Je suis né ____ Paris. »",
      o: ["à", "en", "au", "aux"],
      a: 0,
      e: "À + ville (à Paris) ; en + pays féminin (en France). — In English: \"À\" + town (à Paris); \"en\" + feminine country (en France)."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Complétez : « J'habite ____ Ghana. »",
      o: ["au", "en", "à", "aux"],
      a: 0,
      e: "Ghana est masculin : au Ghana. En s'emploie avec les pays féminins. — In English: Ghana is masculine: \"au Ghana\". \"En\" is used with feminine countries."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Complétez : « J'habite ____ Côte d'Ivoire. »",
      o: ["en", "au", "à", "aux"],
      a: 0,
      e: "Côte d'Ivoire est féminin : en Côte d'Ivoire. — In English: Côte d'Ivoire is feminine: \"en Côte d'Ivoire\"."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Complétez : « J'habite ____ États-Unis. »",
      o: ["aux", "au", "en", "à"],
      a: 0,
      e: "Les pays au pluriel prennent aux : aux États-Unis. — In English: Plural countries take \"aux\": \"aux États-Unis\" (in the United States)."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Pour demander la profession :",
      o: ["Quelle est votre profession ?", "Quel est votre âge ?", "Où habitez-vous ?", "Quel est votre numéro ?"],
      a: 0,
      e: "On peut aussi dire : quel métier exercez-vous ? ou que faites-vous ? — In English: We can also ask: \"quel métier exercez-vous ?\" or \"que faites-vous ?\" (\"what do you do?\")."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Une femme médecin dit :",
      o: ["Je suis médecin.", "Je suis une médecin.", "Je suis médecine.", "Je suis le médecin."],
      a: 0,
      e: "Devant une profession, on omet l'article : je suis médecin. Médecin est invariable. — In English: Before a profession, the article is omitted: \"je suis médecin\" (\"I am a doctor\"). \"Médecin\" is invariable (the same in the feminine)."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "« Je suis infirmière » est dit par :",
      o: ["une femme", "un homme", "un groupe d'hommes", "un enfant"],
      a: 0,
      e: "Infirmier (masculin) / infirmière (féminin). — In English: \"Infirmier\" (masculine) / \"infirmière\" (feminine) — nurse."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Quelle profession correspond à « elle aide les femmes à accoucher » ?",
      o: ["Sage-femme", "Avocate", "Pâtissière", "Chauffeur"],
      a: 0,
      e: "Sage-femme = midwife. Le terme ne change pas au féminin. — In English: \"Sage-femme\" = midwife. The term does not change in the feminine."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Pour demander l'état civil :",
      o: ["Quelle est votre situation matrimoniale ?", "Quel est votre âge ?", "Où habitez-vous ?", "Quelle langue parlez-vous ?"],
      a: 0,
      e: "On demande aussi : quel est votre état civil ? — In English: We also ask: \"quel est votre état civil ?\" (\"what is your marital status?\")."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Une personne non mariée est :",
      o: ["célibataire", "mariée", "veuve", "divorcée"],
      a: 0,
      e: "Célibataire ne change pas au féminin. Marié(e), divorcé(e), veuf/veuve s'accordent. — In English: \"Célibataire\" (single) does not change in the feminine. \"Marié(e)\", \"divorcé(e)\", \"veuf/veuve\" do agree."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Un homme dont l'épouse est décédée est :",
      o: ["veuf", "veuve", "célibataire", "séparé"],
      a: 0,
      e: "Veuf au masculin, veuve au féminin. — In English: \"Veuf\" in the masculine (widower), \"veuve\" in the feminine (widow)."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Pour demander le numéro de téléphone :",
      o: ["Quel est votre numéro de téléphone ?", "Quel est votre adresse e-mail ?", "Où habitez-vous ?", "Quel âge avez-vous ?"],
      a: 0,
      e: "On répond : mon numéro de téléphone, c'est 02 43 32 46 71. — In English: We answer: \"mon numéro de téléphone, c'est 02 43 32 46 71\" (\"my phone number is …\")."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "« Mon adresse e-mail, c'est… » répond à :",
      o: ["Quel est votre adresse e-mail ?", "Quel est votre numéro de téléphone ?", "Où habitez-vous ?", "Quelle est votre profession ?"],
      a: 0,
      e: "On peut aussi dire adresse électronique ou courriel. — In English: We can also say \"adresse électronique\" or \"courriel\" (email address)."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Complétez : « Je viens ____ Ghana. »",
      o: ["du", "de la", "des", "au"],
      a: 0,
      e: "Venir de + pays masculin = du Ghana. Féminin : de la ; pluriel : des. — In English: \"Venir de\" + masculine country = \"du Ghana\" (to come from Ghana). Feminine: \"de la\"; plural: \"des\"."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "Complétez : « J'habite à Kasoa ____ la région centrale du Ghana. »",
      o: ["dans", "en", "au", "aux"],
      a: 0,
      e: "Pour une région, on dit dans la région centrale, dans la région d'Ashanti. — In English: For a region, we say \"dans la région centrale\", \"dans la région d'Ashanti\" (\"in the Central Region\", \"in the Ashanti Region\")."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "applied",
      q: "Quelle réponse complète la question « Vous vous appelez comment ? »",
      o: ["Je m'appelle Mme Evelyn Biney.", "J'ai 20 ans.", "J'habite à Accra.", "Je suis infirmière."],
      a: 0,
      e: "La question porte sur le nom : on répond je m'appelle / je me nomme / je suis + nom. — In English: The question is about the name: we answer \"je m'appelle\" / \"je me nomme\" / \"je suis\" + name."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "core",
      q: "« Elle habite en Guinée équatoriale » : pourquoi « en » ?",
      o: ["Parce que le pays est féminin", "Parce que le pays est masculin", "Parce que c'est une ville", "Parce que c'est un continent"],
      a: 0,
      e: "En s'emploie avec les pays féminins : en Guinée équatoriale, en France, en Gambie. — In English: \"En\" is used with feminine countries: \"en Guinée équatoriale\", \"en France\", \"en Gambie\"."
    },

    /* ---------- NATIONALITÉS, LANGUES & MÉTIERS ---------- */
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Une femme de France est :",
      o: ["française", "français", "françoise", "France"],
      a: 0,
      e: "Français / française. La terminaison -ais devient -aise au féminin. — In English: \"Français\" / \"française\". The ending \"-ais\" becomes \"-aise\" in the feminine."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Un homme de Belgique est :",
      o: ["belge", "belgeois", "belgien", "belgique"],
      a: 0,
      e: "Belge est invariable : un Belge, une Belge. — In English: \"Belge\" is invariable: \"un Belge\", \"une Belge\" (a Belgian man / a Belgian woman)."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Les langues officielles de la Suisse sont :",
      o: ["l'allemand, le français et l'italien", "le français seulement", "l'anglais et l'allemand", "l'italien et l'espagnol"],
      a: 0,
      e: "La Suisse a trois langues officielles selon le tableau : allemand, français, italien. — In English: According to the table, Switzerland has three official languages: German, French and Italian."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Au Canada, on parle :",
      o: ["français et anglais", "espagnol et portugais", "allemand et italien", "arabe et français"],
      a: 0,
      e: "Le Canada est bilingue : français et anglais. — In English: Canada is bilingual: French and English."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Au Brésil, on parle :",
      o: ["portugais", "espagnol", "français", "brésilien"],
      a: 0,
      e: "La langue du Brésil est le portugais ; brésilien désigne la nationalité. — In English: The language of Brazil is Portuguese; \"brésilien\" refers to the nationality."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Au Maroc, on parle :",
      o: ["arabe et français", "français seulement", "anglais et arabe", "espagnol"],
      a: 0,
      e: "Le tableau donne l'arabe et le français pour le Maroc. — In English: The table gives Arabic and French for Morocco."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Une femme du Sénégal est :",
      o: ["sénégalaise", "sénégalais", "sénégale", "sénégalienne"],
      a: 0,
      e: "Sénégalais / sénégalaise. — In English: \"Sénégalais\" / \"sénégalaise\" (Senegalese)."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Un homme du Japon est :",
      o: ["japonais", "japonaise", "japonien", "japonnais"],
      a: 0,
      e: "Japonais / japonaise. — In English: \"Japonais\" / \"japonaise\" (Japanese)."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Une femme de Chine est :",
      o: ["chinoise", "chinois", "chinoises", "chine"],
      a: 0,
      e: "Chinois / chinoise. — In English: \"Chinois\" / \"chinoise\" (Chinese)."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Un homme des États-Unis est :",
      o: ["américain", "américaine", "amérique", "étatsunien"],
      a: 0,
      e: "Américain / américaine, d'après le tableau. — In English: \"Américain\" / \"américaine\" (American), according to the table."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Une femme d'Allemagne est :",
      o: ["allemande", "allemand", "allemagne", "allemands"],
      a: 0,
      e: "Allemand / allemande. — In English: \"Allemand\" / \"allemande\" (German)."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Un homme d'Angleterre est :",
      o: ["anglais", "anglaise", "angleterre", "anglien"],
      a: 0,
      e: "Anglais / anglaise. L'Angleterre est le pays, l'anglais la langue. — In English: \"Anglais\" / \"anglaise\" (English). \"L'Angleterre\" is the country, \"l'anglais\" the language."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Une femme de Russie est :",
      o: ["russe", "russienne", "russes", "russie"],
      a: 0,
      e: "Russe est invariable : un Russe, une Russe. — In English: \"Russe\" is invariable: \"un Russe\", \"une Russe\" (a Russian man / a Russian woman)."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Complétez : « Je parle anglais, français et un peu ____ twi. »",
      o: ["de", "du", "le", "des"],
      a: 0,
      e: "Un peu de + langue : un peu de twi, un peu de français. — In English: \"Un peu de\" + language: \"un peu de twi\", \"un peu de français\" (\"a little Twi\", \"a little French\")."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Pour demander les langues parlées :",
      o: ["Quelles langues parlez-vous ?", "Quel âge avez-vous ?", "Où habitez-vous ?", "Quelle est votre profession ?"],
      a: 0,
      e: "On peut aussi dire : quelles langues est-ce que vous parlez ? — In English: We can also say: \"quelles langues est-ce que vous parlez ?\" (\"which languages do you speak?\")."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Une femme qui vend des articles dans un magasin est :",
      o: ["vendeuse", "vendeur", "vendante", "venteuse"],
      a: 0,
      e: "Vendeur / vendeuse. — In English: \"Vendeur\" / \"vendeuse\" (salesman / saleswoman)."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Un homme qui fait le pain est :",
      o: ["boulanger", "pâtissier", "cuisinier", "boucher"],
      a: 0,
      e: "Boulanger / boulangère = baker. — In English: \"Boulanger\" / \"boulangère\" = baker."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Une femme qui soigne les patients et assiste le médecin est :",
      o: ["infirmière", "infirmier", "médecin", "pharmacienne"],
      a: 0,
      e: "Infirmier / infirmière = nurse. — In English: \"Infirmier\" / \"infirmière\" = nurse."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Une femme qui dirige une entreprise est :",
      o: ["directrice", "directeur", "directeuse", "dirigeant"],
      a: 0,
      e: "Directeur / directrice. Les noms en -eur font souvent -rice au féminin. — In English: \"Directeur\" / \"directrice\" (director). Nouns in \"-eur\" often form \"-rice\" in the feminine."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Le féminin de « acteur » est :",
      o: ["actrice", "acteuse", "acteure", "acteuresse"],
      a: 0,
      e: "Acteur / actrice. — In English: \"Acteur\" / \"actrice\" (actor / actress)."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Le féminin de « cuisinier » est :",
      o: ["cuisinière", "cuisinier", "cuisineuse", "cuisinières"],
      a: 0,
      e: "Les noms en -ier font -ière : cuisinier / cuisinière. — In English: Nouns in \"-ier\" form \"-ière\": \"cuisinier\" / \"cuisinière\" (cook)."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Le féminin de « serveur » est :",
      o: ["serveuse", "serveure", "servante", "serveuses"],
      a: 0,
      e: "Serveur / serveuse. — In English: \"Serveur\" / \"serveuse\" (waiter / waitress)."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Complétez : « Elle est ____. » (boulanger)",
      o: ["boulangère", "boulanger", "boulangeuse", "boulangére"],
      a: 0,
      e: "Boulanger / boulangère : le -er devient -ère. — In English: \"Boulanger\" / \"boulangère\": the \"-er\" becomes \"-ère\"."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Quelle profession est invariable au féminin ?",
      o: ["journaliste", "infirmier", "vendeur", "cuisinier"],
      a: 0,
      e: "Journaliste, médecin, architecte, comptable et psychologue ne changent pas. — In English: \"Journaliste\", \"médecin\", \"architecte\", \"comptable\" and \"psychologue\" do not change."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "applied",
      q: "« Il enseigne la musique » décrit :",
      o: ["un professeur de musique", "un musicien", "un chanteur", "un danseur"],
      a: 0,
      e: "Enseigner la musique = être professeur de musique ; un musicien joue, il n'enseigne pas forcément. — In English: Teaching music = being a music teacher (\"professeur de musique\"); a \"musicien\" plays, he does not necessarily teach."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "applied",
      q: "« Elle dirige une entreprise » décrit :",
      o: ["une directrice", "une avocate", "une serveuse", "une architecte"],
      a: 0,
      e: "Diriger une entreprise = être directrice (ou gérante). — In English: Running a company = being a director (\"directrice\", or \"gérante\", manager)."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Une femme de Côte d'Ivoire est :",
      o: ["ivoirienne", "ivoirien", "ivoiréenne", "ivoiriennes"],
      a: 0,
      e: "Ivoirien / ivoirienne. — In English: \"Ivoirien\" / \"ivoirienne\" (Ivorian)."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "Une femme de Corée est :",
      o: ["coréenne", "coréen", "coréene", "coréennes"],
      a: 0,
      e: "Coréen / coréenne. — In English: \"Coréen\" / \"coréenne\" (Korean)."
    },
    {
      t: "Nationalités, langues & métiers", s: "Leçon 2", d: "core",
      q: "« Quelles langues parlez-vous ? » — réponse correcte :",
      o: ["Je parle anglais et français.", "Je suis anglais et français.", "J'habite anglais et français.", "J'ai anglais et français."],
      a: 0,
      e: "On parle une langue : parler + langue, sans article. — In English: We speak a language: \"parler\" + language, with no article."
    },

    /* ---------- PRONOMS & VERBES ESSENTIELS ---------- */
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Quel pronom remplace « Kofi » ?",
      o: ["Il", "Elle", "Ils", "Nous"],
      a: 0,
      e: "Kofi est un homme : il. Bernice serait elle. — In English: Kofi is a man: \"il\" (he). Bernice would be \"elle\"."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Quel pronom remplace « Bernice » ?",
      o: ["Elle", "Il", "Elles", "On"],
      a: 0,
      e: "Bernice est une femme : elle. — In English: Bernice is a woman: \"elle\" (she)."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "« Bernice et Bertha » devient :",
      o: ["Elles", "Ils", "Nous", "Vous"],
      a: 0,
      e: "Deux femmes : elles. Un groupe mixte prendrait ils. — In English: Two women: \"elles\" (they, feminine). A mixed group would take \"ils\"."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "« Bernice et moi » devient :",
      o: ["Nous", "Vous", "Ils", "Elles"],
      a: 0,
      e: "Moi + une autre personne = nous. — In English: Me + another person = \"nous\" (we)."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "« Bernice et toi » devient :",
      o: ["Vous", "Nous", "Ils", "Elles"],
      a: 0,
      e: "Toi + une autre personne = vous (pluriel). — In English: You + another person = \"vous\" (plural)."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "« Kofi et Amina » (un homme et une femme) devient :",
      o: ["Ils", "Elles", "Nous", "Vous"],
      a: 0,
      e: "Le masculin l'emporte : ils pour un groupe mixte. — In English: The masculine wins: \"ils\" for a mixed group."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « ____ m'appelle Nancy. »",
      o: ["Je", "Tu", "Il", "Nous"],
      a: 0,
      e: "Je m'appelle. Le réflexif change avec la personne : tu t'appelles, il s'appelle. — In English: \"Je m'appelle\" (my name is). The reflexive changes with the person: \"tu t'appelles\", \"il s'appelle\"."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « Tu ____ comment ? »",
      o: ["t'appelles", "m'appelle", "s'appelle", "nous appelons"],
      a: 0,
      e: "Tu t'appelles comment ? = what is your name (informal) ? — In English: \"Tu t'appelles comment ?\" = what is your name (informal)?"
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « Ils ____ John et Samuel. »",
      o: ["s'appellent", "s'appelle", "nous appelons", "vous appelez"],
      a: 0,
      e: "Ils s'appellent. Le -ent ne s'entend pas à l'oral. — In English: \"Ils s'appellent\" (their names are). The \"-ent\" is not heard when spoken."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "« Ton père, comment s'appelle-t-il ? » — réponse :",
      o: ["Il s'appelle M. Johnson.", "Elle s'appelle M. Johnson.", "Ils s'appellent M. Johnson.", "Je m'appelle M. Johnson."],
      a: 0,
      e: "Ton père = il. La forme interrogative avec trait d'union reprend le sujet : s'appelle-t-il. — In English: \"Ton père\" (your father) = \"il\". The question form with a hyphen takes up the subject: \"s'appelle-t-il\"."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "« Tes parents, comment s'appellent-ils ? » — réponse :",
      o: ["Ils s'appellent M. et Mme Johnson.", "Elles s'appellent M. et Mme Johnson.", "Il s'appelle M. et Mme Johnson.", "Nous nous appelez M. et Mme Johnson."],
      a: 0,
      e: "Tes parents = ils (pluriel). — In English: \"Tes parents\" (your parents) = \"ils\" (plural)."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « Nous ____ français avec notre professeur. »",
      o: ["parlons", "parlez", "parlent", "parle"],
      a: 0,
      e: "Parler : je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. — In English: \"Parler\" (to speak): je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « Elles ____ à la fille. »",
      o: ["parlent", "parle", "parlez", "parlons"],
      a: 0,
      e: "Elles parlent. La terminaison -ent est muette. — In English: \"Elles parlent\" (they speak, feminine). The \"-ent\" ending is silent."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « Je parle français ____ mes étudiants. »",
      o: ["avec", "au", "aux", "de"],
      a: 0,
      e: "Parler avec quelqu'un = to speak with someone. Parler à = to speak to. — In English: \"Parler avec quelqu'un\" = to speak with someone. \"Parler à\" = to speak to."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « Je parle ____ professeur. »",
      o: ["au", "à le", "à la", "aux"],
      a: 0,
      e: "À + le = au. On ne dit jamais à le. — In English: \"À\" + \"le\" = \"au\". We never say \"à le\"."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « Vous ____ ingénieurs. »",
      o: ["êtes", "sommes", "sont", "est"],
      a: 0,
      e: "Être : je suis, tu es, il/elle/on est, nous sommes, vous êtes, ils/elles sont. — In English: \"Être\" (to be): je suis, tu es, il/elle/on est, nous sommes, vous êtes, ils/elles sont."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « Nous ____ étudiants. »",
      o: ["sommes", "êtes", "sont", "est"],
      a: 0,
      e: "Nous sommes. — In English: \"Nous sommes\" (we are)."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « Elle ____ infirmière. »",
      o: ["est", "es", "êtes", "sont"],
      a: 0,
      e: "Elle est. — In English: \"Elle est\" (she is)."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « Ils ____ pharmaciens. »",
      o: ["sont", "est", "sommes", "êtes"],
      a: 0,
      e: "Ils sont. — In English: \"Ils sont\" (they are)."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « J'____ un stylo. »",
      o: ["ai", "as", "a", "avons"],
      a: 0,
      e: "Avoir : j'ai, tu as, il a, nous avons, vous avez, ils ont. — In English: \"Avoir\" (to have): j'ai, tu as, il a, nous avons, vous avez, ils ont."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « Vous ____ une question. »",
      o: ["avez", "avons", "ont", "as"],
      a: 0,
      e: "Vous avez. — In English: \"Vous avez\" (you have)."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Il est midi et vous n'avez encore rien mangé. Quelle expression avec « avoir » décrit cet état ?",
      o: ["avoir faim", "avoir soif", "avoir chaud", "avoir sommeil"],
      a: 0,
      e: "Avoir faim = to be hungry ; avoir soif = to be thirsty. — In English: \"Avoir faim\" = to be hungry; \"avoir soif\" = to be thirsty."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "« J'ai soif » signifie :",
      o: ["J'ai besoin de boire", "J'ai besoin de manger", "J'ai froid", "J'ai sommeil"],
      a: 0,
      e: "Avoir soif = to be thirsty. — In English: \"Avoir soif\" = to be thirsty."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "« Il a froid » signifie :",
      o: ["Il n'a pas chaud", "Il a faim", "Il a soif", "Il a peur"],
      a: 0,
      e: "Avoir froid = to be cold. — In English: \"Avoir froid\" = to be cold."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « J'ai mal ____ tête. »",
      o: ["à la", "au", "aux", "à"],
      a: 0,
      e: "Avoir mal à + article défini : à la tête, au dos, aux dents. — In English: \"Avoir mal à\" + definite article: \"à la tête\" (headache), \"au dos\" (backache), \"aux dents\" (toothache)."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "« Avoir raison » signifie :",
      o: ["avoir le bon avis", "avoir tort", "avoir faim", "avoir peur"],
      a: 0,
      e: "Avoir raison = to be right ; avoir tort = to be wrong. — In English: \"Avoir raison\" = to be right; \"avoir tort\" = to be wrong."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « Elle est ____. » (féminin de travailleur)",
      o: ["travailleuse", "travailleur", "travailleuses", "travailleure"],
      a: 0,
      e: "Travailleur / travailleuse. Le suffixe -eux devient -euse au féminin. — In English: \"Travailleur\" / \"travailleuse\" (worker). The suffix \"-eux\" becomes \"-euse\" in the feminine."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « Ils sont ____. » (masculin pluriel de content)",
      o: ["contents", "content", "contentes", "contente"],
      a: 0,
      e: "Content / contente / contents / contentes. — In English: \"Content\" / \"contente\" / \"contents\" / \"contentes\" (happy, masculine / feminine / masculine plural / feminine plural)."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « J'ai ____ d'un stylo. »",
      o: ["besoin", "envie", "peur", "soif"],
      a: 0,
      e: "Avoir besoin de = to need. Avoir envie de = to want. — In English: \"Avoir besoin de\" = to need. \"Avoir envie de\" = to want."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « Quand j'ai faim, je ____. »",
      o: ["mange", "bois", "dors", "parle"],
      a: 0,
      e: "Avoir faim appelle manger ; avoir soif appelle boire. — In English: \"Avoir faim\" (to be hungry) calls for eating; \"avoir soif\" (to be thirsty) calls for drinking."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Complétez : « ____ as un cahier. »",
      o: ["Tu", "Il", "Nous", "Ils"],
      a: 0,
      e: "Tu as. Le verbe avoir donne as avec tu. — In English: \"Tu as\" (you have). The verb \"avoir\" gives \"as\" with \"tu\"."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "« On » se conjugue comme :",
      o: ["il / elle", "nous", "vous", "ils"],
      a: 0,
      e: "On est une troisième personne du singulier : on est, on a, on parle. — In English: \"On\" is a third person singular: \"on est\", \"on a\", \"on parle\" (one is, one has, one speaks)."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "Quelle phrase est correcte ?",
      o: ["Je suis étudiant.", "Je suis un étudiant.", "Je suis étudiante pour un homme.", "Je suis les étudiants."],
      a: 0,
      e: "Avec une profession ou un statut, on omet l'article : je suis étudiant. — In English: With a profession or a status, the article is omitted: \"je suis étudiant\" (\"I am a student\")."
    },
    {
      t: "Pronoms & verbes essentiels", s: "Leçon 3", d: "core",
      q: "« Il y a des garçons dans la salle » signifie :",
      o: ["Des garçons sont présents dans la salle", "Les garçons quittent la salle", "Il n'y a personne", "La salle est vide"],
      a: 0,
      e: "Il y a = there is / there are. — In English: \"Il y a\" = there is / there are."
    },

    /* ---------- JOURS, MOIS & DATES ---------- */
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "Quel jour vient après mardi ?",
      o: ["mercredi", "jeudi", "lundi", "vendredi"],
      a: 0,
      e: "L'ordre : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche. — In English: The order: lundi (Monday), mardi, mercredi, jeudi, vendredi, samedi, dimanche (Sunday)."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "Quel jour vient avant vendredi ?",
      o: ["jeudi", "samedi", "mercredi", "mardi"],
      a: 0,
      e: "Jeudi précède vendredi. — In English: Thursday (\"jeudi\") comes before Friday (\"vendredi\")."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "Le premier jour de la semaine (usage français) est :",
      o: ["lundi", "dimanche", "samedi", "mardi"],
      a: 0,
      e: "En France, la semaine commence le lundi. — In English: In France, the week begins on Monday (\"lundi\")."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "Les jours ouvrables sont :",
      o: ["lundi à vendredi", "samedi et dimanche", "lundi à samedi", "dimanche seulement"],
      a: 0,
      e: "Lundi, mardi, mercredi, jeudi et vendredi sont les jours ouvrables. — In English: Monday, Tuesday, Wednesday, Thursday and Friday are the working days (\"jours ouvrables\")."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "Le week-end est :",
      o: ["samedi et dimanche", "vendredi et samedi", "dimanche seulement", "lundi et mardi"],
      a: 0,
      e: "Le week-end comprend samedi et dimanche. — In English: The weekend (\"le week-end\") comprises Saturday (\"samedi\") and Sunday (\"dimanche\")."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "« Aujourd'hui c'est vendredi. Demain sera : »",
      o: ["samedi", "jeudi", "dimanche", "lundi"],
      a: 0,
      e: "Demain = the day after today. — In English: \"Demain\" = the day after today (tomorrow)."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "« Aujourd'hui c'est vendredi. Hier était : »",
      o: ["jeudi", "samedi", "mercredi", "dimanche"],
      a: 0,
      e: "Hier = the day before today. — In English: \"Hier\" = the day before today (yesterday)."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "« Avant-hier » signifie :",
      o: ["il y a deux jours", "hier", "demain", "il y a une semaine"],
      a: 0,
      e: "Avant-hier = the day before yesterday. — In English: \"Avant-hier\" = the day before yesterday."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "« Il y a deux jours » signifie :",
      o: ["avant-hier", "après-demain", "demain", "aujourd'hui"],
      a: 0,
      e: "Il y a + durée marque le passé : il y a deux jours = two days ago. — In English: \"Il y a\" + a duration marks the past: \"il y a deux jours\" = two days ago."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "Combien de mois a l'année ?",
      o: ["douze", "sept", "dix", "vingt"],
      a: 0,
      e: "Douze mois, de janvier à décembre. — In English: Twelve months, from January (\"janvier\") to December (\"décembre\")."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "Le premier mois de l'année est :",
      o: ["janvier", "février", "mars", "décembre"],
      a: 0,
      e: "Le premier mois s'appelle janvier. — In English: The first month is called \"janvier\" (January)."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "Le septième mois de l'année est :",
      o: ["juillet", "juin", "août", "septembre"],
      a: 0,
      e: "Janvier, février, mars, avril, mai, juin, juillet : juillet est le septième. — In English: Janvier, février, mars, avril, mai, juin, juillet: \"juillet\" (July) is the seventh."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "Le dernier mois de l'année est :",
      o: ["décembre", "novembre", "janvier", "octobre"],
      a: 0,
      e: "Le dernier mois s'appelle décembre. — In English: The last month is called \"décembre\" (December)."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "Quel mois a 28 ou 29 jours ?",
      o: ["février", "mars", "avril", "janvier"],
      a: 0,
      e: "Février a 28 jours, et 29 les années bissextiles. — In English: February (\"février\") has 28 days, and 29 in leap years (\"années bissextiles\")."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "Complétez : « Nous sommes dans ____ de mars. »",
      o: ["le mois", "la mois", "les mois", "un mois"],
      a: 0,
      e: "Mois est masculin : dans le mois de mars. — In English: \"Mois\" (month) is masculine: \"dans le mois de mars\" (\"in the month of March\")."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "Pour demander la date :",
      o: ["Quelle est la date d'aujourd'hui ?", "Quel jour est-il né ?", "Quelle heure est-il ?", "Quel âge as-tu ?"],
      a: 0,
      e: "On répond : aujourd'hui c'est mercredi 16 octobre 2024. — In English: We answer: \"aujourd'hui c'est mercredi 16 octobre 2024\" (\"today is Wednesday 16 October 2024\")."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "« Aujourd'hui c'est mercredi 16 octobre 2024 » : le jour est :",
      o: ["mercredi", "16", "octobre", "2024"],
      a: 0,
      e: "Mercredi est le jour ; 16 le quantième ; octobre le mois ; 2024 l'année. — In English: \"Mercredi\" is the day; 16 is the day number (\"quantième\"); \"octobre\" the month; 2024 the year."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "Complétez : « Je suis né le ____ janvier. » (1er)",
      o: ["premier", "un", "une", "prime"],
      a: 0,
      e: "Le 1er du mois se dit le premier ; les autres jours prennent le nombre ordinal. — In English: The 1st of the month is said \"le premier\" (the first); the other days take the cardinal number."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "« le 20 août » : le mois est :",
      o: ["août", "avril", "octobre", "juin"],
      a: 0,
      e: "Août est le huitième mois de l'année. — In English: \"Août\" (August) is the eighth month of the year."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "70 s'écrit :",
      o: ["soixante-dix", "septante", "soixante", "sept cent"],
      a: 0,
      e: "En France : soixante-dix, quatre-vingts, quatre-vingt-dix. Septante et nonante sont belges et suisses. — In English: In France: \"soixante-dix\" (70), \"quatre-vingts\" (80), \"quatre-vingt-dix\" (90). \"Septante\" and \"nonante\" are Belgian and Swiss."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "80 s'écrit :",
      o: ["quatre-vingts", "huitante", "quatre-vingt", "huit cent"],
      a: 0,
      e: "Quatre-vingts prend un s quand il termine le nombre ; quatre-vingt-un n'en prend pas. — In English: \"Quatre-vingts\" takes an \"s\" when it ends the number; \"quatre-vingt-un\" (81) does not take one."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "91 s'écrit :",
      o: ["quatre-vingt-onze", "quatre-vingts-onze", "nonante et un", "neuf cent un"],
      a: 0,
      e: "Quatre-vingt-onze : le s disparaît devant un autre nombre. — In English: \"Quatre-vingt-onze\" (91): the \"s\" disappears before another number."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "21 s'écrit :",
      o: ["vingt et un", "vingt-un", "vingt et une", "vingt premiers"],
      a: 0,
      e: "Vingt et un sans trait d'union entre vingt et et ; 22 = vingt-deux. — In English: \"Vingt et un\" (21) has no hyphen between \"vingt\" and \"et\"; 22 = \"vingt-deux\"."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "1990 s'écrit en lettres :",
      o: ["mil neuf cent quatre-vingt-dix", "mille neuf cent quatre-vingts-dix", "dix-neuf cent quatre-vingt-dix", "mil neuf cents quatre-vingt-dix"],
      a: 0,
      e: "On dit mil (ou mille) neuf cent quatre-vingt-dix. — In English: We say \"mil\" (or \"mille\") \"neuf cent quatre-vingt-dix\" (1990)."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "Combien de lettres a l'alphabet français ?",
      o: ["vingt-six", "vingt-cinq", "vingt-sept", "trente"],
      a: 0,
      e: "Vingt-six lettres, de A à Z. — In English: Twenty-six letters, from A to Z."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "« BINEY s'écrit : »",
      o: ["B-I-N-E-Y", "B-I-N-E-I", "B-I-N-A-Y", "B-E-N-I-Y"],
      a: 0,
      e: "On épelle : B, I, N, E, Y. — In English: We spell: B, I, N, E, Y."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "La lettre « Z » se prononce :",
      o: ["zède", "zeta", "zé", "zedd"],
      a: 0,
      e: "En français, Z se dit zède. — In English: In French, Z is said \"zède\"."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "Complétez : « Le 20 août, c'est mon ____. »",
      o: ["anniversaire", "nationalité", "profession", "adresse"],
      a: 0,
      e: "L'anniversaire = birthday. — In English: \"L'anniversaire\" = birthday."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "« Nous sommes quel jour ? » demande :",
      o: ["le jour de la semaine", "le mois", "l'année", "l'heure"],
      a: 0,
      e: "On répond : nous sommes vendredi / aujourd'hui c'est vendredi. — In English: We answer: \"nous sommes vendredi\" / \"aujourd'hui c'est vendredi\" (\"today is Friday\")."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "core",
      q: "Quelle date est écrite correctement ?",
      o: ["le 14 février 2025", "le 14 Février 2025", "le février 14 2025", "14 le février 2025"],
      a: 0,
      e: "En français : le + jour + mois (minuscule) + année. — In English: In French: \"le\" + day + month (lowercase) + year."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "applied",
      q: "Un professeur vous dit : « Bonjour ! » Vous répondez :",
      ty: {
        accept: ["bonjour monsieur", "bonjour madame", "bonjour"],
        contains: ["bonjour"],
        sample: "Bonjour, Monsieur.",
        hint: "Salutation + titre"
      },
      e: "On répond par une salutation et un titre : « Bonjour, Monsieur » ou « Bonjour, Madame ». — In English: We answer with a greeting and a title: \"Bonjour, Monsieur\" or \"Bonjour, Madame\"."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "applied",
      q: "Votre ami vous dit : « Salut ! » Vous répondez :",
      ty: {
        accept: ["salut", "coucou", "bonjour"],
        contains: ["salut", "coucou", "bonjour"],
        sample: "Salut !",
        hint: "Registre familier"
      },
      e: "Entre amis, on répond « Salut ! » ou « Coucou ! » ; « Bonjour » reste correct. — In English: Between friends, we answer \"Salut !\" or \"Coucou !\"; \"Bonjour\" remains correct."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "applied",
      q: "Il est 20 h et vous entrez chez une dame. Vous dites :",
      ty: {
        accept: ["bonsoir madame", "bonsoir"],
        contains: ["bonsoir"],
        sample: "Bonsoir, Madame.",
        hint: "Le soir"
      },
      e: "Le soir, on dit « Bonsoir » ; « Bonne nuit » ne sert qu'au moment de dormir. — In English: In the evening, we say \"Bonsoir\"; \"Bonne nuit\" is only used at bedtime."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "applied",
      q: "Vous quittez un ami que vous reverrez demain. Vous dites :",
      ty: {
        accept: ["a demain", "a demain !", "salut a demain"],
        contains: ["a demain", "demain"],
        sample: "À demain !",
        hint: "On se revoit demain"
      },
      e: "« À demain » = see you tomorrow ; on peut remplacer demain par lundi, mardi, etc. — In English: \"À demain\" = see you tomorrow; we can replace \"demain\" with lundi, mardi, etc."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "applied",
      q: "Vous quittez un professeur poliment. Vous dites :",
      ty: {
        accept: ["au revoir madame", "au revoir monsieur", "au revoir"],
        contains: ["au revoir", "bonne journee", "a bientot"],
        sample: "Au revoir, Madame.",
        hint: "Une formule de départ"
      },
      e: "Avec un supérieur : « Au revoir, Madame / Monsieur » ; « Salut » est trop familier. — In English: With a superior: \"Au revoir, Madame / Monsieur\"; \"Salut\" is too informal."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "applied",
      q: "Vous voulez demander de ses nouvelles à un professeur. Vous demandez :",
      ty: {
        accept: ["comment allez vous", "comment vous allez"],
        contains: ["comment allez vous", "comment vous allez"],
        sample: "Comment allez-vous ?",
        hint: "Vouvoiement"
      },
      e: "Forme polie : « Comment allez-vous ? » ; « Comment vas-tu ? » est réservé aux proches. — In English: Polite form: \"Comment allez-vous ?\"; \"Comment vas-tu ?\" is reserved for people we are close to."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "applied",
      q: "Vous voulez demander de ses nouvelles à un camarade. Vous demandez :",
      ty: {
        accept: ["comment vas tu", "comment tu vas", "ca va"],
        contains: ["comment vas tu", "comment tu vas", "ca va"],
        sample: "Comment vas-tu ?",
        hint: "Tutoiement"
      },
      e: "Entre camarades : « Comment vas-tu ? » ou « Ça va ? ». — In English: Between classmates: \"Comment vas-tu ?\" or \"Ça va ?\"."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "applied",
      q: "Un professeur vous demande : « Comment allez-vous ? » Vous répondez :",
      ty: {
        accept: ["tres bien merci et vous", "je vais bien merci et vous", "bien merci et vous"],
        contains: ["bien", "ca va", "pas mal", "comme ci comme ca", "on ne peut pas se plaindre", "on est la"],
        reject: ["pas bien", "ne vais pas bien", "ne va pas bien", "ca ne va pas"],
        sample: "Très bien, merci, et vous ?",
        hint: "Une réponse + « et vous ? »"
      },
      e: "On peut répondre : très bien, bien, pas mal, comme ci comme ça, on ne peut pas se plaindre — puis « et vous ? ». — In English: We can answer: \"très bien, bien, pas mal, comme ci comme ça, on ne peut pas se plaindre\" (very well, well, not bad, so-so, can't complain) — then \"et vous ?\" (and you?)."
    },
    {
      t: "Les salutations", s: "Leçon 1", d: "applied",
      q: "Votre ami vous demande : « Comment vas-tu ? » Vous répondez :",
      ty: {
        accept: ["ca va bien merci", "tres bien merci", "bien merci", "pas mal merci"],
        contains: ["bien", "ca va", "pas mal", "comme ci comme ca", "bof", "on ne peut pas se plaindre"],
        reject: ["pas bien", "ne vais pas bien", "ne va pas bien", "ca ne va pas"],
        sample: "Ça va bien, merci.",
        hint: "Réponse familière"
      },
      e: "Réponses possibles : ça va bien, très bien, pas mal, comme ci comme ça, bof — puis « et toi ? ». — In English: Possible answers: \"ça va bien, très bien, pas mal, comme ci comme ça, bof\" (I'm fine, very well, not bad, so-so, meh) — then \"et toi ?\"."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "applied",
      q: "Vous voulez remercier votre professeur. Vous dites :",
      ty: {
        accept: ["merci", "merci beaucoup", "merci beaucoup madame", "merci beaucoup monsieur"],
        contains: ["merci"],
        sample: "Merci beaucoup, Madame.",
        hint: "Un remerciement"
      },
      e: "« Merci » ou « Merci beaucoup » ; avec un supérieur, ajoutez le titre : « Merci, Madame ». — In English: \"Merci\" or \"Merci beaucoup\"; with a superior, add the title: \"Merci, Madame\"."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "applied",
      q: "On vous dit : « Merci beaucoup ! » Vous répondez :",
      ty: {
        accept: ["de rien", "il n y a pas de quoi", "avec plaisir", "je vous en prie", "a votre service"],
        contains: ["de rien", "pas de quoi", "avec plaisir", "je vous en prie", "a votre service", "tout le plaisir est pour moi", "la moindre des choses"],
        sample: "De rien, avec plaisir.",
        hint: "Une formule de réponse"
      },
      e: "On répond : de rien, il n'y a pas de quoi, avec plaisir, je vous en prie, à votre service. — In English: We answer: \"de rien\", \"il n'y a pas de quoi\", \"avec plaisir\", \"je vous en prie\", \"à votre service\" (you're welcome / don't mention it / with pleasure / at your service)."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "applied",
      q: "Vous arrivez en retard. Vous voulez vous excuser. Vous dites :",
      ty: {
        accept: ["excusez moi", "pardon", "je suis desole", "je suis desolee", "desole", "desolee"],
        contains: ["excusez moi", "pardon", "desole"],
        sample: "Excusez-moi, je suis désolé.",
        hint: "Une excuse"
      },
      e: "« Excusez-moi », « Pardon » ou « Je suis désolé(e) » ; « Désolé » s'accorde avec la personne qui parle. — In English: \"Excusez-moi\", \"Pardon\" or \"Je suis désolé(e)\"; \"Désolé\" agrees with the person speaking."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "applied",
      q: "On vous dit : « Excusez-moi ! » Vous répondez :",
      ty: {
        accept: ["ce n est pas grave", "pas de probleme", "il n y a pas de mal"],
        contains: ["ce n est pas grave", "pas de probleme", "il n y a pas de mal", "aucun probleme"],
        sample: "Ce n'est pas grave.",
        hint: "On rassure la personne"
      },
      e: "On rassure : « Ce n'est pas grave », « Pas de problème », « Il n'y a pas de mal ». — In English: We reassure: \"Ce n'est pas grave\" (it's not serious), \"Pas de problème\" (no problem), \"Il n'y a pas de mal\" (no harm done)."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "applied",
      q: "Vous voulez demander un stylo à un professeur. Vous dites :",
      ty: {
        accept: ["s il vous plait", "excusez moi"],
        contains: ["s il vous plait", "excusez moi", "pourriez vous", "pouvez vous"],
        sample: "S'il vous plaît, Monsieur, pourriez-vous me prêter un stylo ?",
        hint: "Une formule de politesse"
      },
      e: "Avec un supérieur : « S'il vous plaît » et « Pourriez-vous… ? » ; « S'il te plaît » est familier. — In English: With a superior: \"S'il vous plaît\" and \"Pourriez-vous… ?\" (\"Could you…?\"); \"S'il te plaît\" is informal."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "applied",
      q: "On vous dit : « Bonne journée ! » Vous répondez :",
      ty: {
        accept: ["merci a vous aussi", "merci bonne journee", "merci"],
        contains: ["merci", "a vous aussi", "bonne journee"],
        sample: "Merci, à vous aussi !",
        hint: "Remercier et rendre le souhait"
      },
      e: "On remercie et on rend le souhait : « Merci, à vous aussi ! » — In English: We thank and return the wish: \"Merci, à vous aussi !\" (\"Thank you, the same to you!\")."
    },
    {
      t: "Politesse & remerciements", s: "Leçon 1", d: "applied",
      q: "On vous dit : « Bon appétit ! » Vous répondez :",
      ty: {
        accept: ["merci a vous aussi", "merci"],
        contains: ["merci", "a vous aussi"],
        sample: "Merci, à vous aussi.",
        hint: "Un remerciement"
      },
      e: "« Bon appétit ! » se répond par « Merci, à vous aussi ». — In English: \"Bon appétit !\" is answered with \"Merci, à vous aussi\" (\"Thank you, the same to you\")."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "applied",
      q: "Vous voulez connaître le nom d'un professeur. Vous demandez :",
      ty: {
        accept: ["comment vous appelez vous", "comment vous vous appelez", "vous vous appelez comment"],
        contains: ["comment vous appelez vous", "comment vous vous appelez", "vous vous appelez comment", "votre nom"],
        sample: "Comment vous appelez-vous ?",
        hint: "Vouvoiement"
      },
      e: "Trois formes polies : Comment vous appelez-vous ? / Comment vous vous appelez ? / Vous vous appelez comment ? — In English: Three polite forms: \"Comment vous appelez-vous ?\" / \"Comment vous vous appelez ?\" / \"Vous vous appelez comment ?\" (What is your name?)."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "applied",
      q: "Vous voulez connaître le nom d'un camarade. Vous demandez :",
      ty: {
        accept: ["comment tu t appelles", "comment t appelles tu", "tu t appelles comment"],
        contains: ["comment tu t appelles", "comment t appelles tu", "tu t appelles comment", "ton nom"],
        sample: "Comment tu t'appelles ?",
        hint: "Tutoiement"
      },
      e: "Formes familières : Comment tu t'appelles ? / Comment t'appelles-tu ? / Tu t'appelles comment ? — In English: Informal forms: \"Comment tu t'appelles ?\" / \"Comment t'appelles-tu ?\" / \"Tu t'appelles comment ?\"."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "applied",
      q: "Un professeur vous demande : « Comment vous appelez-vous ? » Vous répondez :",
      ty: {
        accept: ["je m appelle kofi", "je m appelle"],
        contains: ["je m appelle", "je me nomme", "mon nom", "je suis"],
        sample: "Je m'appelle Kofi Mensah.",
        hint: "Donner son nom"
      },
      e: "On peut dire : « Je m'appelle… », « Je me nomme… » ou « Je suis… ». — In English: We can say: \"Je m'appelle…\", \"Je me nomme…\" or \"Je suis…\" (My name is… / I am…)."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "applied",
      q: "Vous voulez connaître la nationalité d'une dame. Vous demandez :",
      ty: {
        accept: ["quelle est votre nationalite", "vous etes de quelle nationalite"],
        contains: ["quelle est votre nationalite", "vous etes de quelle nationalite", "quelle nationalite"],
        sample: "Quelle est votre nationalité ?",
        hint: "Une question formelle"
      },
      e: "On demande : « Quelle est votre nationalité ? » ou « Vous êtes de quelle nationalité ? » — In English: We ask: \"Quelle est votre nationalité ?\" or \"Vous êtes de quelle nationalité ?\" (What is your nationality?)."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "applied",
      q: "On vous demande : « Quelle est votre nationalité ? » Vous répondez :",
      ty: {
        accept: ["je suis ghaneen", "je suis ghaneenne"],
        contains: ["je suis ghaneen", "je suis ghaneenne", "j ai la nationalite", "ghaneen", "ghaneenne"],
        sample: "Je suis ghanéen.",
        hint: "Masculin ou féminin"
      },
      e: "On répond : « Je suis ghanéen / ghanéenne » ou « J'ai la nationalité ghanéenne ». — In English: We answer: \"Je suis ghanéen / ghanéenne\" or \"J'ai la nationalité ghanéenne\" (I am Ghanaian / I have Ghanaian nationality)."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "applied",
      q: "Vous voulez connaître l'âge d'un professeur. Vous demandez :",
      ty: {
        accept: ["quel age avez vous", "vous avez quel age"],
        contains: ["quel age avez vous", "vous avez quel age"],
        sample: "Quel âge avez-vous ?",
        hint: "Vouvoiement"
      },
      e: "Forme polie : « Quel âge avez-vous ? » ; on utilise avoir, pas être. — In English: Polite form: \"Quel âge avez-vous ?\" (How old are you?); we use \"avoir\", not \"être\"."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "applied",
      q: "On vous demande : « Quel âge avez-vous ? » Vous répondez :",
      ty: {
        accept: ["j ai 20 ans", "j ai ans"],
        contains: ["ans"],
        reject: ["quel age"],
        sample: "J'ai 20 ans.",
        hint: "Avoir + nombre + ans"
      },
      e: "En français on a son âge : « J'ai 20 ans » (et non « Je suis 20 ans »). — In English: In French we \"have\" our age: \"J'ai 20 ans\" (I am 20 years old), not \"Je suis 20 ans\"."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "applied",
      q: "Vous voulez connaître l'adresse d'un voisin. Vous demandez :",
      ty: {
        accept: ["ou habitez vous", "ou est ce que vous habitez"],
        contains: ["ou habitez vous", "ou est ce que vous habitez", "votre adresse"],
        sample: "Où habitez-vous ?",
        hint: "Vouvoiement"
      },
      e: "On demande : « Où habitez-vous ? » ou « Où est-ce que vous habitez ? » — In English: We ask: \"Où habitez-vous ?\" or \"Où est-ce que vous habitez ?\" (Where do you live?)."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "applied",
      q: "On vous demande : « Où habitez-vous ? » Vous répondez :",
      ty: {
        accept: ["j habite a accra", "j habite accra"],
        contains: ["j habite", "je vis a"],
        sample: "J'habite à Accra.",
        hint: "J'habite à…"
      },
      e: "On répond : « J'habite à Accra », « J'habite au Ghana », « J'habite en France ». — In English: We answer: \"J'habite à Accra\", \"J'habite au Ghana\", \"J'habite en France\" (I live in Accra / in Ghana / in France)."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "applied",
      q: "Vous voulez le numéro de téléphone d'un camarade. Vous demandez :",
      ty: {
        accept: ["quel est ton numero de telephone", "quel est votre numero de telephone"],
        contains: ["numero de telephone"],
        sample: "Quel est ton numéro de téléphone ?",
        hint: "Tutoiement"
      },
      e: "Avec un camarade : « Quel est ton numéro de téléphone ? » ; avec un supérieur : « votre numéro ». — In English: With a classmate: \"Quel est ton numéro de téléphone ?\"; with a superior: \"votre numéro\" (your number)."
    },
    {
      t: "Se présenter", s: "Leçon 2", d: "applied",
      q: "Vous voulez connaître la profession d'un monsieur. Vous demandez :",
      ty: {
        accept: ["quelle est votre profession", "quel metier exercez vous", "que faites vous"],
        contains: ["quelle est votre profession", "quel metier", "que faites vous"],
        sample: "Quelle est votre profession ?",
        hint: "Un métier"
      },
      e: "On demande : « Quelle est votre profession ? », « Quel métier exercez-vous ? » ou « Que faites-vous ? » — In English: We ask: \"Quelle est votre profession ?\", \"Quel métier exercez-vous ?\" or \"Que faites-vous ?\" (What is your profession / what do you do?)."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "applied",
      q: "Vous voulez connaître la date. Vous demandez :",
      ty: {
        accept: ["quelle est la date d aujourd hui", "quelle est la date", "quelle date sommes nous"],
        contains: ["quelle est la date", "quelle date"],
        sample: "Quelle est la date d'aujourd'hui ?",
        hint: "La date"
      },
      e: "On demande : « Quelle est la date d'aujourd'hui ? » ou « Nous sommes quelle date ? » — In English: We ask: \"Quelle est la date d'aujourd'hui ?\" or \"Nous sommes quelle date ?\" (What is today's date?)."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "applied",
      q: "On vous demande : « Quelle est la date d'aujourd'hui ? » Vous répondez :",
      ty: {
        accept: ["nous sommes le 28 octobre 2026", "aujourd hui c est le 28 octobre 2026"],
        contains: ["nous sommes le", "aujourd hui c est le", "c est le"],
        sample: "Nous sommes le 28 octobre 2026.",
        hint: "Nous sommes le…"
      },
      e: "On répond : « Nous sommes le + jour + mois + année », avec le mois en minuscule. — In English: We answer: \"Nous sommes le\" + day + month + year, with the month in lowercase."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "applied",
      q: "Vous voulez connaître le jour de la semaine. Vous demandez :",
      ty: {
        accept: ["quel jour sommes nous", "nous sommes quel jour", "quel jour c est aujourd hui"],
        contains: ["quel jour"],
        sample: "Quel jour sommes-nous ?",
        hint: "Le jour"
      },
      e: "On demande : « Quel jour sommes-nous ? » ou « Nous sommes quel jour ? » — In English: We ask: \"Quel jour sommes-nous ?\" or \"Nous sommes quel jour ?\" (What day is it?)."
    },
    {
      t: "Jours, mois & dates", s: "Leçon 4", d: "applied",
      q: "On vous demande : « Quel jour sommes-nous ? » Vous répondez :",
      ty: {
        accept: ["nous sommes mercredi", "aujourd hui c est mercredi"],
        contains: ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"],
        sample: "Nous sommes mercredi.",
        hint: "Un jour de la semaine"
      },
      e: "On répond avec le jour : « Nous sommes mercredi » ou « Aujourd'hui, c'est mercredi ». — In English: We answer with the day: \"Nous sommes mercredi\" or \"Aujourd'hui, c'est mercredi\" (Today is Wednesday)."
    }
  ]
});

/* Spread the correct option across A/B/C/D so the key never sits on one letter. */
(function balanceAnswerPositions() {
  const subject = window.SUBJECTS[window.SUBJECTS.length - 1];
  subject.questions.forEach((question, index) => {
    if (!Array.isArray(question.o)) return;
    const shift = index % 4;
    if (!shift) return;
    question.o = question.o.slice(shift).concat(question.o.slice(0, shift));
    question.a = (question.a - shift + 4) % 4;
  });
})();

/* Gap-fill items are answered by typing, so they lose their option list. */
(function convertGapFillToTyped() {
  const subject = window.SUBJECTS[window.SUBJECTS.length - 1];
  subject.questions.forEach((question) => {
    if (question.ty || !Array.isArray(question.o)) return;
    if (!/_{2,}/.test(question.q)) return;
    const answer = question.o[question.a];
    if (!answer) return;
    const compact = String(answer).replace(/[^0-9A-Za-zÀ-ÿ]/g, "");
    question.ty = {
      accept: [answer],
      contains: compact.length >= 6 ? [answer] : [],
      sample: answer,
      hint: "Complétez la phrase"
    };
    delete question.o;
    delete question.a;
  });
})();
