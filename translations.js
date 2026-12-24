/**
 * Ārt Language - Central Translation System
 * Languages: Dutch (nl), English (en), Spanish (es)
 * Every single UI string, explanation, example caption, exercise, tooltip,
 * error message, and notification is translated here.
 * Ārt words themselves are NEVER translated or modified.
 */

window.I18N = {
  nl: {
    langName: "Nederlands",
    siteTitle: "Ārt — Taalplatform",
    siteSubtitle: "Leer- en naslagplatform voor de geconstrueerde taal Ārt",
    skipToContent: "Ga naar inhoud",
    nav: {
      home: "Home",
      pronunciation: "Uitspraak",
      dictionary: "Woordenboek",
      grammar: "Grammatica",
      langLabel: "Taal"
    },
    home: {
      title: "Welkom bij Ārt",
      subtitle: "Kies een sector in de cirkel om te beginnen.",
      sectorPronunciation: "Uitspraak",
      sectorPronunciationDesc: "Ontdek het Ārt-alfabet, klinkers, medeklinkers en uitspraakregels.",
      sectorDictionary: "Woordenboek",
      sectorDictionaryDesc: "Zoek en ontdek Nederlands–Ārt-woordenschat.",
      sectorGrammar: "Grammatica",
      sectorGrammarDesc: "Begrijp de regels voor Ārt-woorden en zinnen.",
      hint: "Klik op een van de drie sectoren of gebruik het menu bovenaan.",
      surpriseBadge: "Speciale functie",
      surpriseTitle: "Ārt Zins- & Afkortingsbouwer",
      surpriseDesc: "Bouw direct geldige Ārt-zinnen met juiste punctuatie, tijdmarkeerder en hoofdletters, of test een één-woordafkorting op basis van lettergrepen."
    },
    pronunciation: {
      pageTitle: "Uitspraakgids",
      pageIntro: "Leer Ārt vanaf de basis uitspreken. Elke klinker draagt een accent grave (kort) of een macron (lang).",
      sections: {
        vowelsTitle: "1. Het klinkersysteem",
        vowelsIntro: "Ārt heeft vijf klinkerfamilies, elk met een korte vorm (accent grave) en een lange vorm (macron). De lange vormen worden langer aangehouden dan de korte vormen.",
        vowelsRule1: "Elke klinker in een Ārt-woord moet óf een accent grave óf een macron dragen.",
        vowelsRule2: "Een handgeschreven accent grave kan op een stip lijken, maar staat nog steeds voor de korte klinker.",
        tableFamily: "Familie",
        tableShort: "Kort (grave)",
        tableLong: "Lang (macron)",
        tableSound: "Uitspraak (lezer)",
        tableNote: "Opmerking",
        vowelNotes: {
          a: "Lang à = ā wordt langer aangehouden.",
          e: "Lang è = ē wordt langer aangehouden.",
          i: "Lang ì = ī wordt langer aangehouden.",
          o: "Lang ò = ō wordt langer aangehouden.",
          u: "Lang ù = ū wordt langer aangehouden."
        },
        examplesTitle: "2. Echte uitspraakvoorbeelden",
        examplesIntro: "Bekijk deze echte Ārt-woorden en grammaticale vormen. De klinkers zijn gemarkeerd per klinkerfamilie.",
        colWord: "Ārt-woord",
        colVowels: "Klinkers om te demonstreren",
        colBreakdown: "Klinkerfamilie & lengte",
        shortLabel: "kort",
        longLabel: "lang",
        compareTitle: "3. Vergelijking: kort versus lang",
        compareIntro: "Vergelijk elke klinkerfamilie visueel. Let op: we noemen twee woorden alleen een minimaal paar als ze uitsluitend in klinkerlengte verschillen.",
        compareDurationShort: "Korte duur",
        compareDurationLong: "Lange duur (langer aangehouden)",
        thornTitle: "4. De speciale medeklinker þ",
        thornIntro: "De letter þ wordt uitgesproken als een klik aan de zijkant van de mond (side-mouth click).",
        thornWarning: "Let op: þ wordt NIET uitgesproken als de Engelse TH-klank.",
        thornMouthTitle: "Mondpositie (vereenvoudigd schema)",
        thornMouthCaption: "Plaats de zijkant van de tong tegen de bovenkiezen/wang en maak een korte klikklank aan de zijkant van de mond. Geen verdere fonetische speculatie is vastgelegd.",
        thornExamplesLabel: "Voorbeelden met þ:",
        alphabetTitle: "5. Volledig alfabet",
        alphabetIntro: "Hieronder staan alle vastgelegde letters van Ārt. Medeklinkers waarvoor de uitspraakregels nog niet zijn aangeleverd, worden gemarkeerd als 'niet gespecificeerd'.",
        alphaColLetter: "Letter (Hoofdletter / Kleine letter)",
        alphaColPron: "Uitspraak",
        alphaColHow: "Hoe de klank wordt gemaakt",
        alphaColEx: "Voorbeeldwoord",
        unspecified: "Niet gespecificeerd (wacht op aanvullende regels)",
        vowelShortDesc: "Korte klinker (accent grave)",
        vowelLongDesc: "Lange klinker (macron, langer aangehouden)",
        thornPron: "Klik aan de zijkant van de mond (side-mouth click)",
        thornHow: "Zijkant van de mond; niet zoals Engelse 'th'.",
        combosTitle: "6. Medeklinkercombinaties",
        combosIntro: "De specifieke combinatieregels (welke medeklinkers samen mogen, verboden combinaties, begin- en eindposities) worden hier automatisch getoond zodra je de aanvullende spellingsregels aanlevert.",
        combosPending: "Nog geen aanvullende combinatieregels aangeleverd. Voeg ze later toe in de data zonder de site te herschrijven.",
        syllablesTitle: "7. Lettergrepen & afkortingen",
        syllablesIntro: "Lettergreepverdeling is direct gekoppeld aan het afkortingssysteem: voor een afkorting van één woord neem je de eerste letter van elke lettergreep. Klemtoonregels zijn niet vastgelegd.",
        syllableExLabel: "Voorbeeld:",
        practiceTitle: "8. Interactieve uitspraakoefeningen",
        practiceIntro: "Test je kennis met directe feedback. Er is geen nep-audio toegevoegd.",
        ex1Title: "Oefening 1: Kort of lang?",
        ex1Q: "Is de gemarkeerde klinker kort (grave) of lang (macron)?",
        exShortBtn: "Kort (grave)",
        exLongBtn: "Lang (macron)",
        ex2Title: "Oefening 2: Herken de klinkerfamilie",
        ex2Q: "Bij welke klinkerfamilie hoort deze klinker?",
        ex3Title: "Oefening 3: Herken de þ-klank",
        ex3Q: "Hoe wordt de letter þ in Ārt uitgesproken?",
        ex3OptA: "Als een klik aan de zijkant van de mond",
        ex3OptB: "Als de Engelse 'th' in 'think'",
        ex3OptC: "Als een Nederlandse 't'",
        ex4Title: "Oefening 4: Klinkers in volledige woorden",
        ex4Q: "Welke klinkers zitten er in dit Ārt-woord? (Typ ze gescheiden door een spatie, of klik op de knoppen)",
        exCheckBtn: "Controleer",
        exNextBtn: "Volgende vraag",
        exCorrect: "Correct!",
        exWrong: "Niet helemaal.",
        exScore: "Score",
        exCompleted: "Oefening afgerond! Probeer het opnieuw om je score te verbeteren."
      }
    },
    dictionary: {
      pageTitle: "Woordenboek",
      pageIntro: "Zoek direct op Nederlands, Ārt, Engels of Spaans. Diakritische tekens in Ārt worden exact bewaard.",
      searchPlaceholder: "Zoek op Nederlands, Ārt, Engels of Spaans…",
      searchLabel: "Zoekterm",
      filterAll: "Alle categorieën",
      categories: {
        nouns: "Zelfstandige naamwoorden",
        adjectives: "Bijvoeglijke naamwoorden",
        verbs: "Werkwoorden",
        adverbs_function: "Bijwoorden & functiewoorden"
      },
      colDutch: "Nederlands",
      colArt: "Ārt",
      colEnglish: "Engels",
      colSpanish: "Spaans",
      colCategory: "Categorie",
      unavailable: "Niet beschikbaar",
      resultsCount: "{count} resultaat/resultaten gevonden",
      statusBanner: "Opmerking: momenteel zijn {count} bevestigde kern- en voorbeelditems uit de specificatie geladen. Volledige geautoriseerde woordenlijst geïmporteerd zonder exacte duplicaten.",
      noResults: "Geen overeenkomstige woorden gevonden.",
      clearSearch: "Wis zoekopdracht"
    },
    grammar: {
      pageTitle: "Grammatica",
      pageIntro: "Alle elf hoofdstukken van de Ārt-grammatica, exact volgens de officiële regels.",
      summaryLabel: "Samenvatting",
      chapters: [
        {
          id: "verbs",
          title: "1. Werkwoorden",
          body: "Ārt-werkwoorden hebben geen vervoegingen. De infinitief wordt gebruikt voor elk onderwerp en elke grammaticale persoon.",
          exampleLabel: "Regel",
          example: "Eén vorm (infinitief) voor fī, fāp, zèk, zèg, tūp, wūn, làr, wāþò, wāþā en rēþō.",
          summary: "Geen vervoegingen — altijd de infinitief."
        },
        {
          id: "plurals",
          title: "2. Meervoud",
          body: "Voeg het achtervoegsel -òn toe aan een zelfstandig naamwoord om het meervoud te vormen.",
          exampleLabel: "Vorm",
          example: "woord + òn → meervoud",
          summary: "Meervoud = stam + òn."
        },
        {
          id: "articles",
          title: "3. Lidwoorden en woordgeslacht",
          body: "Ārt heeft één lidwoord: lā. Zelfstandige naamwoorden hebben geen mannelijk, vrouwelijk of onzijdig grammaticaal geslacht.",
          exampleLabel: "Lidwoord",
          example: "lā",
          summary: "Eén lidwoord (lā); geen grammaticaal geslacht."
        },
        {
          id: "pronouns",
          title: "4. Voornaamwoorden",
          body: "Hieronder staan alle persoonlijke voornaamwoorden en het verwijzingswoord òlgà.",
          isPronounTable: true,
          summary: "Vijf personen (inclusief vierde persoon); òlgà is het verwijzingswoord."
        },
        {
          id: "possession",
          title: "5. Bezit",
          body: "Bezit wordt uitgedrukt met behulp van de gewone voornaamwoorden in plaats van aparte bezittelijke voornaamwoorden.",
          exampleLabel: "Voorbeeld",
          example: "Gebruik fī, fāp, zèk, zèg, tūp, wūn, làr, wāþò, wāþā of rēþō.",
          summary: "Geen aparte bezittelijke vormen; gebruik voornaamwoorden."
        },
        {
          id: "adjectives",
          title: "6. Bijvoeglijke naamwoorden en trappen van vergelijking",
          body: "Er zijn drie graden: stellende trap (basisvorm), vergrotende trap (+ st) en overtreffende trap (+ stù).",
          exampleLabel: "Voorbeeld",
          example: "drùf → drùfst → drùfstù",
          summary: "Positief: basis · Vergrotend: + st · Overtreffend: + stù."
        },
        {
          id: "tense",
          title: "7. Tijd",
          body: "Tijdmarkeerders staan na de zinstype-punctuatie aan het begin van de zin. De tijd blijft actief in volgende zinnen totdat een andere tijdmarkeerder die verandert.",
          exampleLabel: "Markeerders",
          example: "Verleden: Fèrt · Tegenwoordig: Trèf · Toekomend: Trēf",
          summary: "Fèrt (verleden) · Trèf (heden) · Trēf (toekomst). Blijft actief tot gewijzigd."
        },
        {
          id: "syntax",
          title: "8. Zinsbouw",
          body: "De standaard woordvolgorde in Ārt is SVO: Onderwerp – Werkwoord – Lijdend voorwerp.",
          exampleLabel: "Volgorde",
          example: "[Punctuatie] [Tijd] Onderwerp – Werkwoord – Object",
          summary: "Standaardvolgorde is altijd SVO."
        },
        {
          id: "punctuation",
          title: "9. Punctuatie",
          body: "Punctuatie staat aan het begin van de zin. Het zinstype blijft actief totdat een ander leesteken het verandert. Een komma geeft een pauze van ongeveer 0,50–1,00 seconde aan. Bij vragen zeg je wāw en gaat de toon aan het einde omhoog.",
          exampleLabel: "Leestekens",
          example: ". = bewering · ? = vraag (zeg wāw + stijgende toon) · ! = uitroep · , = pauze (0,50–1,00 s)",
          summary: "Leesteken staat vooraan; zinstype blijft actief."
        },
        {
          id: "capitalization",
          title: "10. Hoofdlettergebruik",
          body: "Schrijf het eerste woord van een zin en namen van personen met een hoofdletter.",
          exampleLabel: "Voorbeeld",
          example: "Fèrt … / Trèf … / Trēf …",
          summary: "Hoofdletter voor eerste woord van een zin en persoonsnamen."
        },
        {
          id: "abbreviations",
          title: "11. Afkortingen",
          body: "Voor een afkorting van één woord gebruik je de eerste letter van elke lettergreep. Voor namen uit meerdere woorden gebruik je de eerste letters van de belangrijke woorden in hoofdletters.",
          exampleLabel: "Voorbeelden",
          example: "gìþèzūz → gì.þè.zūz → g.þ.z. · MFC · BJJ",
          summary: "Eén woord: eerste letter per lettergreep. Meerdere woorden: hoofdletters (bv. MFC, BJJ)."
        }
      ],
      pronounTable: {
        person: "Persoon",
        singular: "Enkelvoud",
        plural: "Meervoud",
        rows: [
          ["Eerste persoon", "fī", "wūn"],
          ["Tweede persoon", "fāp", "làr"],
          ["Derde mannelijk", "zèk", "wāþò"],
          ["Derde vrouwelijk", "zèg", "wāþā"],
          ["Vierde persoon", "tūp", "rēþō"]
        ],
        refNote: "Verwijzingswoord: òlgà"
      }
    },
    lab: {
      title: "Ārt Zins- & Afkortingsbouwer",
      intro: "Een extra hulpmiddel om direct de officiële Ārt-regels voor punctuatie, tijd, SVO en afkortingen te testen.",
      builderTitle: "Zinsbouwer",
      punctLabel: "Zinstype (vooraan)",
      punctStatement: ". (bewering)",
      punctQuestion: "? (vraag — zeg wāw + stijgende toon)",
      punctExcl: "! (uitroep)",
      tenseLabel: "Tijdmarkeerder",
      tensePast: "Fèrt (verleden)",
      tensePresent: "Trèf (heden)",
      tenseFuture: "Trēf (toekomst)",
      subjLabel: "Onderwerp (S)",
      verbLabel: "Werkwoord (V — infinitief)",
      objLabel: "Object (O)",
      resultLabel: "Gegenereerde Ārt-zin",
      questionTip: "Let op: bij een vraag zeg je wāw en verhoog je de toon aan het einde.",
      abbrTitle: "Afkortingshulp (lettergrepen)",
      abbrLabel: "Voer een woord in met punten tussen de lettergrepen",
      abbrPlaceholder: "bv. gì.þè.zūz",
      abbrBtn: "Maak afkorting",
      abbrOutput: "Afkorting"
    },
    footer: {
      text: "Ārt Taalplatform — Werkt volledig offline. Geen externe afhankelijkheden."
    }
  },

  en: {
    langName: "English",
    siteTitle: "Ārt — Language Platform",
    siteSubtitle: "Learning and reference platform for the constructed language Ārt",
    skipToContent: "Skip to content",
    nav: {
      home: "Home",
      pronunciation: "Pronunciation",
      dictionary: "Dictionary",
      grammar: "Grammar",
      langLabel: "Language"
    },
    home: {
      title: "Welcome to Ārt",
      subtitle: "Select a sector in the circle to begin.",
      sectorPronunciation: "Pronunciation",
      sectorPronunciationDesc: "Explore the Ārt alphabet, vowel sounds, consonants and pronunciation rules.",
      sectorDictionary: "Dictionary",
      sectorDictionaryDesc: "Search and discover Dutch–Ārt vocabulary.",
      sectorGrammar: "Grammar",
      sectorGrammarDesc: "Understand the rules governing Ārt words and sentences.",
      hint: "Click one of the three sectors or use the navigation bar above.",
      surpriseBadge: "Bonus Feature",
      surpriseTitle: "Ārt Sentence & Abbreviation Builder",
      surpriseDesc: "Instantly construct valid Ārt sentences with leading punctuation, tense markers and capitalization, or test syllable-based abbreviations."
    },
    pronunciation: {
      pageTitle: "Pronunciation Guide",
      pageIntro: "Learn how to pronounce Ārt from scratch. Every vowel carries either a grave accent (short) or a macron (long).",
      sections: {
        vowelsTitle: "1. The Vowel System",
        vowelsIntro: "Ārt has five vowel families, each with a short form (grave accent) and a long form (macron). Long forms are held longer than their short equivalents.",
        vowelsRule1: "Every vowel in an Ārt word must carry either a grave accent or a macron.",
        vowelsRule2: "A handwritten grave accent may look like a dot, but it still represents the short vowel.",
        tableFamily: "Family",
        tableShort: "Short (grave)",
        tableLong: "Long (macron)",
        tableSound: "Learner Sound",
        tableNote: "Note",
        vowelNotes: {
          a: "Long ā is held longer than short à.",
          e: "Long ē is held longer than short è.",
          i: "Long ī is held longer than short ì.",
          o: "Long ō is held longer than short ò.",
          u: "Long ū is held longer than short ù."
        },
        examplesTitle: "2. Real Pronunciation Examples",
        examplesIntro: "Inspect these actual Ārt words and grammatical forms. Vowels are visually highlighted by vowel family.",
        colWord: "Ārt Word",
        colVowels: "Vowels to Demonstrate",
        colBreakdown: "Vowel Family & Length",
        shortLabel: "short",
        longLabel: "long",
        compareTitle: "3. Short vs. Long Vowel Comparisons",
        compareIntro: "Visual length comparison for every vowel pair. Two words are only claimed to be a minimal pair if they differ solely in vowel length.",
        compareDurationShort: "Short duration",
        compareDurationLong: "Long duration (held longer)",
        thornTitle: "4. The Special Consonant þ",
        thornIntro: "The letter þ is pronounced as a side-mouth click.",
        thornWarning: "Important: þ is NOT pronounced like the English TH sound.",
        thornMouthTitle: "Mouth Position (Simplified Diagram)",
        thornMouthCaption: "Produce a short click at the side of the mouth. No more specific phonetic claim is invented beyond the established rule.",
        thornExamplesLabel: "Examples with þ:",
        alphabetTitle: "5. Complete Alphabet",
        alphabetIntro: "All documented letters of Ārt are listed below. Consonants whose pronunciation rules have not yet been supplied are marked as unspecified.",
        alphaColLetter: "Letter (Upper / Lower)",
        alphaColPron: "Pronunciation",
        alphaColHow: "How the sound is produced",
        alphaColEx: "Example word",
        unspecified: "Unspecified (awaiting additional rules)",
        vowelShortDesc: "Short vowel (grave accent)",
        vowelLongDesc: "Long vowel (macron, held longer)",
        thornPron: "Side-mouth click",
        thornHow: "Click at the side of the mouth; NOT English 'th'.",
        combosTitle: "6. Consonant Combinations",
        combosIntro: "Authoritative rules for allowed and forbidden consonant combinations, as well as initial and final positions, will appear here once supplied.",
        combosPending: "No additional consonant combination rules have been supplied yet. They can be added cleanly without changing the site code.",
        syllablesTitle: "7. Syllables & Abbreviations",
        syllablesIntro: "Syllable division drives the one-word abbreviation system: use the first letter of each syllable. No stress rules are assumed.",
        syllableExLabel: "Example:",
        practiceTitle: "8. Interactive Pronunciation Practice",
        practiceIntro: "Practise with immediate feedback. No fake audio recordings are included.",
        ex1Title: "Exercise 1: Short or Long?",
        ex1Q: "Is the highlighted vowel short (grave) or long (macron)?",
        exShortBtn: "Short (grave)",
        exLongBtn: "Long (macron)",
        ex2Title: "Exercise 2: Recognise the Vowel Family",
        ex2Q: "Which vowel family does this vowel belong to?",
        ex3Title: "Exercise 3: Identify the þ Sound",
        ex3Q: "How is the letter þ pronounced in Ārt?",
        ex3OptA: "As a side-mouth click",
        ex3OptB: "Like the English 'th' in 'think'",
        ex3OptC: "Like a plain 't'",
        ex4Title: "Exercise 4: Vowels in Complete Words",
        ex4Q: "Which vowels appear in this Ārt word? (Enter them separated by spaces)",
        exCheckBtn: "Check",
        exNextBtn: "Next Question",
        exCorrect: "Correct!",
        exWrong: "Not quite.",
        exScore: "Score",
        exCompleted: "Exercise completed! Try again to improve your score."
      }
    },
    dictionary: {
      pageTitle: "Dictionary",
      pageIntro: "Search instantly by Dutch, Ārt, English or Spanish. All Ārt diacritics are preserved exactly.",
      searchPlaceholder: "Search in Dutch, Ārt, English or Spanish…",
      searchLabel: "Search term",
      filterAll: "All categories",
      categories: {
        nouns: "Nouns (Zelfstandige naamwoorden)",
        adjectives: "Adjectives (Bijvoeglijke naamwoorden)",
        verbs: "Verbs (Werkwoorden)",
        adverbs_function: "Adverbs & Function words"
      },
      colDutch: "Dutch",
      colArt: "Ārt",
      colEnglish: "English",
      colSpanish: "Spanish",
      colCategory: "Category",
      unavailable: "Unavailable",
      resultsCount: "{count} result(s) found",
      statusBanner: "Note: {count} confirmed core and example entries from the specification are currently loaded. Complete authoritative vocabulary list imported with exact deduplication.",
      noResults: "No matching entries found.",
      clearSearch: "Clear search"
    },
    grammar: {
      pageTitle: "Grammar",
      pageIntro: "All eleven chapters of Ārt grammar, presented strictly according to the authoritative rules.",
      summaryLabel: "Summary",
      chapters: [
        {
          id: "verbs",
          title: "1. Verbs",
          body: "Ārt verbs have no conjugations. The infinitive is used for every subject and grammatical person.",
          exampleLabel: "Rule",
          example: "One infinitive form for fī, fāp, zèk, zèg, tūp, wūn, làr, wāþò, wāþā and rēþō.",
          summary: "No conjugations — always use the infinitive."
        },
        {
          id: "plurals",
          title: "2. Plurals",
          body: "Add the suffix òn to form a plural.",
          exampleLabel: "Pattern",
          example: "noun + òn → plural",
          summary: "Plural = base + òn."
        },
        {
          id: "articles",
          title: "3. Articles and Gender",
          body: "There is one article: lā. Nouns have no masculine, feminine or neuter grammatical gender.",
          exampleLabel: "Article",
          example: "lā",
          summary: "One article (lā); no grammatical gender."
        },
        {
          id: "pronouns",
          title: "4. Pronouns",
          body: "Below is the complete pronoun table along with the reference word òlgà.",
          isPronounTable: true,
          summary: "Five grammatical persons (including fourth person); òlgà is the reference word."
        },
        {
          id: "possession",
          title: "5. Possession",
          body: "Possession is expressed through pronouns rather than separate possessive forms.",
          exampleLabel: "Rule",
          example: "Use fī, fāp, zèk, zèg, tūp, wūn, làr, wāþò, wāþā or rēþō.",
          summary: "No separate possessive pronouns."
        },
        {
          id: "adjectives",
          title: "6. Adjectives and Comparison",
          body: "Three degrees: positive (base form), comparative (+ st) and superlative (+ stù).",
          exampleLabel: "Example",
          example: "drùf → drùfst → drùfstù",
          summary: "Positive: base · Comparative: + st · Superlative: + stù."
        },
        {
          id: "tense",
          title: "7. Tense",
          body: "Tense markers appear after sentence-type punctuation at the beginning of a sentence. Tense remains active across following sentences until another tense marker changes it.",
          exampleLabel: "Markers",
          example: "Past: Fèrt · Present: Trèf · Future: Trēf",
          summary: "Fèrt (past) · Trèf (present) · Trēf (future). Persists until changed."
        },
        {
          id: "syntax",
          title: "8. Sentence Structure",
          body: "Standard word order is SVO: Subject–Verb–Object.",
          exampleLabel: "Order",
          example: "[Punctuation] [Tense] Subject–Verb–Object",
          summary: "Standard word order is SVO."
        },
        {
          id: "punctuation",
          title: "9. Punctuation",
          body: "Punctuation appears at the beginning of a sentence. Sentence type remains active until another punctuation marker changes it. A comma represents a pause of approximately 0.50–1.00 seconds. For questions, say wāw and raise the pitch at the end.",
          exampleLabel: "Markers",
          example: ". = statement · ? = question (say wāw + rising pitch) · ! = exclamation · , = pause (0.50–1.00 s)",
          summary: "Leading punctuation; active until changed."
        },
        {
          id: "capitalization",
          title: "10. Capitalization",
          body: "Capitalize the first word of a sentence and people's names.",
          exampleLabel: "Example",
          example: "Fèrt … / Trèf … / Trēf …",
          summary: "Capitalize sentence-initial word and personal names."
        },
        {
          id: "abbreviations",
          title: "11. Abbreviations",
          body: "For a one-word abbreviation, use the first letter of each syllable. For multiword names, use the first letters of important words in uppercase.",
          exampleLabel: "Examples",
          example: "gìþèzūz → gì.þè.zūz → g.þ.z. · MFC · BJJ",
          summary: "Single word: first letter per syllable. Multiword: uppercase initials (e.g. MFC, BJJ)."
        }
      ],
      pronounTable: {
        person: "Person",
        singular: "Singular",
        plural: "Plural",
        rows: [
          ["First person", "fī", "wūn"],
          ["Second person", "fāp", "làr"],
          ["Third masculine", "zèk", "wāþò"],
          ["Third feminine", "zèg", "wāþā"],
          ["Fourth person", "tūp", "rēþō"]
        ],
        refNote: "Reference word: òlgà"
      }
    },
    lab: {
      title: "Ārt Sentence & Abbreviation Builder",
      intro: "A bonus interactive tool to apply the official Ārt punctuation, tense, SVO and abbreviation rules.",
      builderTitle: "Sentence Builder",
      punctLabel: "Sentence Type (leading)",
      punctStatement: ". (statement)",
      punctQuestion: "? (question — say wāw + rising pitch)",
      punctExcl: "! (exclamation)",
      tenseLabel: "Tense Marker",
      tensePast: "Fèrt (past)",
      tensePresent: "Trèf (present)",
      tenseFuture: "Trēf (future)",
      subjLabel: "Subject (S)",
      verbLabel: "Verb (V — infinitive)",
      objLabel: "Object (O)",
      resultLabel: "Generated Ārt Sentence",
      questionTip: "Reminder: for a question, say wāw and raise your pitch at the end.",
      abbrTitle: "Abbreviation Helper (syllables)",
      abbrLabel: "Enter a word with dots between syllables",
      abbrPlaceholder: "e.g. gì.þè.zūz",
      abbrBtn: "Build abbreviation",
      abbrOutput: "Abbreviation"
    },
    footer: {
      text: "Ārt Language Platform — Works fully offline. No external dependencies."
    }
  },

  es: {
    langName: "Español",
    siteTitle: "Ārt — Plataforma lingüística",
    siteSubtitle: "Plataforma de aprendizaje y referencia para la lengua construida Ārt",
    skipToContent: "Ir al contenido",
    nav: {
      home: "Inicio",
      pronunciation: "Pronunciación",
      dictionary: "Diccionario",
      grammar: "Gramática",
      langLabel: "Idioma"
    },
    home: {
      title: "Bienvenido a Ārt",
      subtitle: "Elige un sector del círculo para comenzar.",
      sectorPronunciation: "Pronunciación",
      sectorPronunciationDesc: "Explora el alfabeto Ārt, las vocales, las consonantes y las reglas de pronunciación.",
      sectorDictionary: "Diccionario",
      sectorDictionaryDesc: "Busca y descubre el vocabulario neerlandés–Ārt.",
      sectorGrammar: "Gramática",
      sectorGrammarDesc: "Comprende las reglas que rigen las palabras y oraciones en Ārt.",
      hint: "Haz clic en uno de los tres sectores o usa el menú superior.",
      surpriseBadge: "Función adicional",
      surpriseTitle: "Constructor de oraciones y abreviaturas Ārt",
      surpriseDesc: "Construye al instante oraciones válidas en Ārt con puntuación inicial, marcador de tiempo y mayúsculas, o prueba abreviaturas por sílabas."
    },
    pronunciation: {
      pageTitle: "Guía de pronunciación",
      pageIntro: "Aprende a pronunciar Ārt desde cero. Cada vocal lleva acento grave (corta) o macrón (larga).",
      sections: {
        vowelsTitle: "1. El sistema vocálico",
        vowelsIntro: "Ārt tiene cinco familias vocálicas, cada una con una forma corta (acento grave) y una larga (macrón). Las largas se mantienen más tiempo que las cortas.",
        vowelsRule1: "Cada vocal en una palabra Ārt debe llevar acento grave o macrón.",
        vowelsRule2: "Un acento grave escrito a mano puede parecer un punto, pero sigue representando la vocal corta.",
        tableFamily: "Familia",
        tableShort: "Corta (grave)",
        tableLong: "Larga (macrón)",
        tableSound: "Sonido aproximado",
        tableNote: "Nota",
        vowelNotes: {
          a: "La ā larga se mantiene más tiempo que la à corta.",
          e: "La ē larga se mantiene más tiempo que la è corta.",
          i: "La ī larga se mantiene más tiempo que la ì corta.",
          o: "La ō larga se mantiene más tiempo que la ò corta.",
          u: "La ū larga se mantiene más tiempo que la ù corta."
        },
        examplesTitle: "2. Ejemplos reales de pronunciación",
        examplesIntro: "Observa estas palabras y formas gramaticales reales en Ārt. Las vocales están resaltadas según su familia.",
        colWord: "Palabra Ārt",
        colVowels: "Vocales a demostrar",
        colBreakdown: "Familia vocálica y duración",
        shortLabel: "corta",
        longLabel: "larga",
        compareTitle: "3. Comparación: vocal corta vs. larga",
        compareIntro: "Comparación visual de duración para cada par. Solo se afirma un par mínimo si dos palabras difieren únicamente en la duración vocálica.",
        compareDurationShort: "Duración corta",
        compareDurationLong: "Duración larga (más sostenida)",
        thornTitle: "4. La consonante especial þ",
        thornIntro: "La letra þ se pronuncia como un chasquido lateral en la boca (side-mouth click).",
        thornWarning: "Atención: þ NO se pronuncia como la TH del inglés.",
        thornMouthTitle: "Posición de la boca (diagrama simplificado)",
        thornMouthCaption: "Produce un chasquido breve en el lateral de la boca. No se añade ninguna descripción fonética no confirmada.",
        thornExamplesLabel: "Ejemplos con þ:",
        alphabetTitle: "5. Alfabeto completo",
        alphabetIntro: "A continuación se muestran todas las letras documentadas de Ārt. Las consonantes sin reglas aportadas todavía aparecen marcadas como no especificadas.",
        alphaColLetter: "Letra (Mayúscula / Minúscula)",
        alphaColPron: "Pronunciación",
        alphaColHow: "Cómo se produce el sonido",
        alphaColEx: "Palabra de ejemplo",
        unspecified: "No especificado (esperando reglas adicionales)",
        vowelShortDesc: "Vocal corta (acento grave)",
        vowelLongDesc: "Vocal larga (macrón, más sostenida)",
        thornPron: "Chasquido lateral en la boca (side-mouth click)",
        thornHow: "Chasquido en el lateral de la boca; NO es 'th' inglés.",
        combosTitle: "6. Combinaciones de consonantes",
        combosIntro: "Las reglas oficiales sobre combinaciones permitidas y prohibidas, así como posiciones iniciales y finales, aparecerán aquí cuando se proporcionen.",
        combosPending: "Aún no se han proporcionado reglas adicionales de combinación de consonantes.",
        syllablesTitle: "7. Sílabas y abreviaturas",
        syllablesIntro: "La división silábica determina el sistema de abreviaturas de una palabra: se toma la primera letra de cada sílaba. No se inventan reglas de acentuación.",
        syllableExLabel: "Ejemplo:",
        practiceTitle: "8. Práctica interactiva de pronunciación",
        practiceIntro: "Practica con retroalimentación inmediata. No se incluye audio falso.",
        ex1Title: "Ejercicio 1: ¿Corta o larga?",
        ex1Q: "¿La vocal resaltada es corta (grave) o larga (macrón)?",
        exShortBtn: "Corta (grave)",
        exLongBtn: "Larga (macrón)",
        ex2Title: "Ejercicio 2: Reconoce la familia vocálica",
        ex2Q: "¿A qué familia vocálica pertenece esta vocal?",
        ex3Title: "Ejercicio 3: Identifica el sonido þ",
        ex3Q: "¿Cómo se pronuncia la letra þ en Ārt?",
        ex3OptA: "Como un chasquido lateral en la boca",
        ex3OptB: "Como la 'th' inglesa en 'think'",
        ex3OptC: "Como una 't' normal",
        ex4Title: "Ejercicio 4: Vocales en palabras completas",
        ex4Q: "¿Qué vocales aparecen en esta palabra Ārt? (Escríbelas separadas por espacios)",
        exCheckBtn: "Comprobar",
        exNextBtn: "Siguiente pregunta",
        exCorrect: "¡Correcto!",
        exWrong: "No exactamente.",
        exScore: "Puntuación",
        exCompleted: "¡Ejercicio completado! Inténtalo de nuevo para mejorar tu puntuación."
      }
    },
    dictionary: {
      pageTitle: "Diccionario",
      pageIntro: "Busca al instante en neerlandés, Ārt, inglés o español. Todos los diacríticos de Ārt se conservan con exactitud.",
      searchPlaceholder: "Buscar en neerlandés, Ārt, inglés o español…",
      searchLabel: "Término de búsqueda",
      filterAll: "Todas las categorías",
      categories: {
        nouns: "Sustantivos (Zelfstandige naamwoorden)",
        adjectives: "Adjetivos (Bijvoeglijke naamwoorden)",
        verbs: "Verbos (Werkwoorden)",
        adverbs_function: "Adverbios y palabras funcionales"
      },
      colDutch: "Neerlandés",
      colArt: "Ārt",
      colEnglish: "Inglés",
      colSpanish: "Español",
      colCategory: "Categoría",
      unavailable: "No disponible",
      resultsCount: "{count} resultado(s) encontrado(s)",
      statusBanner: "Nota: actualmente están cargadas {count} entradas básicas confirmadas de la especificación. Vocabulario completo autorizado importado sin duplicados exactos.",
      noResults: "No se encontraron resultados.",
      clearSearch: "Limpiar búsqueda"
    },
    grammar: {
      pageTitle: "Gramática",
      pageIntro: "Los once capítulos de la gramática Ārt, presentados exactamente según las reglas oficiales.",
      summaryLabel: "Resumen",
      chapters: [
        {
          id: "verbs",
          title: "1. Verbos",
          body: "Los verbos en Ārt no tienen conjugaciones. Se usa el infinitivo para todos los sujetos y personas gramaticales.",
          exampleLabel: "Regla",
          example: "Una forma (infinitivo) para fī, fāp, zèk, zèg, tūp, wūn, làr, wāþò, wāþā y rēþō.",
          summary: "Sin conjugaciones: siempre el infinitivo."
        },
        {
          id: "plurals",
          title: "2. Plurales",
          body: "Añade el sufijo òn para formar el plural.",
          exampleLabel: "Patrón",
          example: "sustantivo + òn → plural",
          summary: "Plural = base + òn."
        },
        {
          id: "articles",
          title: "3. Artículos y género",
          body: "Hay un solo artículo: lā. Los sustantivos no tienen género gramatical masculino, femenino ni neutro.",
          exampleLabel: "Artículo",
          example: "lā",
          summary: "Un solo artículo (lā); sin género gramatical."
        },
        {
          id: "pronouns",
          title: "4. Pronombres",
          body: "A continuación se muestra la tabla completa de pronombres junto con la palabra de referencia òlgà.",
          isPronounTable: true,
          summary: "Cinco personas (incluida cuarta persona); òlgà es la palabra de referencia."
        },
        {
          id: "possession",
          title: "5. Posesión",
          body: "La posesión se expresa mediante los pronombres personales en lugar de formas posesivas separadas.",
          exampleLabel: "Regla",
          example: "Usa fī, fāp, zèk, zèg, tūp, wūn, làr, wāþò, wāþā o rēþō.",
          summary: "Sin formas posesivas separadas."
        },
        {
          id: "adjectives",
          title: "6. Adjetivos y comparación",
          body: "Tres grados: positivo (forma base), comparativo (+ st) y superlativo (+ stù).",
          exampleLabel: "Ejemplo",
          example: "drùf → drùfst → drùfstù",
          summary: "Positivo: base · Comparativo: + st · Superlativo: + stù."
        },
        {
          id: "tense",
          title: "7. Tiempo verbal",
          body: "Los marcadores de tiempo van después de la puntuación inicial de la oración. El tiempo permanece activo en las oraciones siguientes hasta que otro marcador lo cambie.",
          exampleLabel: "Marcadores",
          example: "Pasado: Fèrt · Presente: Trèf · Futuro: Trēf",
          summary: "Fèrt (pasado) · Trèf (presente) · Trēf (futuro). Permanece activo hasta cambiar."
        },
        {
          id: "syntax",
          title: "8. Estructura de la oración",
          body: "El orden estándar es SVO: Sujeto–Verbo–Objeto.",
          exampleLabel: "Orden",
          example: "[Puntuación] [Tiempo] Sujeto–Verbo–Objeto",
          summary: "El orden estándar es SVO."
        },
        {
          id: "punctuation",
          title: "9. Puntuación",
          body: "La puntuación aparece al principio de la oración. El tipo de oración sigue activo hasta que otro signo lo cambie. Una coma indica una pausa de aproximadamente 0,50–1,00 segundos. Para las preguntas, di wāw y eleva el tono al final.",
          exampleLabel: "Signos",
          example: ". = enunciado · ? = pregunta (di wāw + tono ascendente) · ! = exclamación · , = pausa (0,50–1,00 s)",
          summary: "Puntuación inicial; activa hasta cambiar."
        },
        {
          id: "capitalization",
          title: "10. Mayúsculas",
          body: "Se escribe con mayúscula la primera palabra de una oración y los nombres de personas.",
          exampleLabel: "Ejemplo",
          example: "Fèrt … / Trèf … / Trēf …",
          summary: "Mayúscula en la primera palabra y nombres propios."
        },
        {
          id: "abbreviations",
          title: "11. Abreviaturas",
          body: "Para abreviar una sola palabra, usa la primera letra de cada sílaba. Para nombres de varias palabras, usa las iniciales en mayúsculas.",
          exampleLabel: "Ejemplos",
          example: "gìþèzūz → gì.þè.zūz → g.þ.z. · MFC · BJJ",
          summary: "Una palabra: primera letra por sílaba. Varias palabras: iniciales en mayúsculas."
        }
      ],
      pronounTable: {
        person: "Persona",
        singular: "Singular",
        plural: "Plural",
        rows: [
          ["Primera persona", "fī", "wūn"],
          ["Segunda persona", "fāp", "làr"],
          ["Tercera masculina", "zèk", "wāþò"],
          ["Tercera femenina", "zèg", "wāþā"],
          ["Cuarta persona", "tūp", "rēþō"]
        ],
        refNote: "Palabra de referencia: òlgà"
      }
    },
    lab: {
      title: "Constructor de oraciones y abreviaturas Ārt",
      intro: "Una herramienta interactiva adicional para aplicar las reglas oficiales de puntuación, tiempo, SVO y abreviaturas.",
      builderTitle: "Constructor de oraciones",
      punctLabel: "Tipo de oración (inicial)",
      punctStatement: ". (enunciado)",
      punctQuestion: "? (pregunta — di wāw + tono ascendente)",
      punctExcl: "! (exclamación)",
      tenseLabel: "Marcador de tiempo",
      tensePast: "Fèrt (pasado)",
      tensePresent: "Trèf (presente)",
      tenseFuture: "Trēf (futuro)",
      subjLabel: "Sujeto (S)",
      verbLabel: "Verbo (V — infinitivo)",
      objLabel: "Objeto (O)",
      resultLabel: "Oración Ārt generada",
      questionTip: "Recordatorio: en una pregunta, di wāw y eleva el tono al final.",
      abbrTitle: "Ayudante de abreviaturas (sílabas)",
      abbrLabel: "Escribe una palabra con puntos entre las sílabas",
      abbrPlaceholder: "ej. gì.þè.zūz",
      abbrBtn: "Crear abreviatura",
      abbrOutput: "Abreviatura"
    },
    footer: {
      text: "Plataforma lingüística Ārt — Funciona totalmente sin conexión. Sin dependencias externas."
    }
  }
};
