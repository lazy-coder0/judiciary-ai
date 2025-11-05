// Enhanced Legal Knowledge Database for Judiciary AI
window.LEGAL_DATABASE = {
  
  // Indian Penal Code (IPC) Sections
  ipc: {
    "302": {
      section: "302",
      title: "Punishment for murder",
      act: "Indian Penal Code, 1860",
      content: "Whoever commits murder shall be punished with death, or imprisonment for life, and shall also be liable to fine.",
      explanation: "Section 302 IPC deals with the punishment for murder. Murder is defined under Section 300 IPC. This is one of the most serious offenses under Indian law.",
      punishment: "Death penalty or Life imprisonment + Fine",
      cognizable: true,
      bailable: false,
      compoundable: false,
      keywords: ["murder", "death penalty", "life imprisonment", "killing", "homicide"],
      relatedSections: ["299", "300", "301", "304", "307"],
      landmarks: [
        "Bachan Singh vs State of Punjab (1980) - Rarest of rare doctrine",
        "Machhi Singh vs State of Punjab (1983) - Guidelines for death penalty"
      ]
    },
    
    "300": {
      section: "300",
      title: "Murder",
      act: "Indian Penal Code, 1860",
      content: "Except in the cases hereinafter excepted, culpable homicide is murder...",
      explanation: "Defines when culpable homicide becomes murder. Four key situations: (1) Intent to cause death, (2) Intent to cause bodily injury likely to cause death, (3) Intent to cause injury sufficient in ordinary course to cause death, (4) Knowledge act is imminently dangerous",
      keywords: ["murder", "definition", "intent", "culpable homicide"],
      relatedSections: ["299", "301", "302", "304"],
      exceptions: ["Private defence", "Sudden provocation", "Exceeding right of private defence"]
    },

    "420": {
      section: "420",
      title: "Cheating and dishonestly inducing delivery of property",
      act: "Indian Penal Code, 1860",
      content: "Whoever cheats and thereby dishonestly induces the person deceived to deliver any property...",
      explanation: "Deals with cheating and fraudulent inducement. Requires dishonest intention, deception, and delivery of property as a result.",
      punishment: "Imprisonment up to 7 years + Fine",
      cognizable: true,
      bailable: false,
      compoundable: false,
      keywords: ["cheating", "fraud", "dishonest", "deception", "property"],
      relatedSections: ["415", "417", "418", "421"],
      essentialElements: [
        "Cheating (as defined in Section 415)",
        "Dishonest inducement",
        "Delivery of property or valuable security",
        "Deception of the victim"
      ]
    },

    "376": {
      section: "376",
      title: "Punishment for rape",
      act: "Indian Penal Code, 1860",
      content: "Whoever commits rape shall be punished with rigorous imprisonment...",
      explanation: "Defines punishment for rape. Enhanced punishment for certain categories like gang rape, rape of minor, etc.",
      punishment: "Rigorous imprisonment: 7 years to life imprisonment + Fine",
      cognizable: true,
      bailable: false,
      compoundable: false,
      keywords: ["rape", "sexual assault", "consent", "women", "protection"],
      relatedSections: ["375", "376A", "376B", "376C", "376D"],
      amendments: "Criminal Law Amendment Act, 2013 (After Nirbhaya Case)"
    },

    "498A": {
      section: "498A",
      title: "Husband or relative of husband subjecting woman to cruelty",
      act: "Indian Penal Code, 1860",
      content: "Whoever, being the husband or the relative of the husband of a woman, subjects such woman to cruelty shall be punished...",
      explanation: "Protects married women from cruelty by husband or in-laws. Includes mental and physical cruelty, dowry harassment.",
      punishment: "Imprisonment up to 3 years + Fine",
      cognizable: true,
      bailable: false,
      compoundable: false,
      keywords: ["cruelty", "dowry", "harassment", "domestic violence", "women"],
      relatedSections: ["304B", "306", "406"],
      landmarks: ["Sushil Kumar Sharma vs UOI (2005)", "Arnesh Kumar vs State of Bihar (2014)"]
    },

    "307": {
      section: "307",
      title: "Attempt to murder",
      act: "Indian Penal Code, 1860",
      content: "Whoever does any act with such intention or knowledge, and under such circumstances that, if he by that act caused death, he would be guilty of murder...",
      explanation: "Deals with attempt to commit murder. Key requirement: Intent to kill and act done in furtherance of that intent.",
      punishment: "Imprisonment up to 10 years + Fine. If hurt caused: Life imprisonment",
      cognizable: true,
      bailable: false,
      keywords: ["attempt to murder", "intent to kill", "assault"],
      relatedSections: ["302", "326", "324"]
    },

    "304B": {
      section: "304B",
      title: "Dowry death",
      act: "Indian Penal Code, 1860",
      content: "Where the death of a woman is caused by any burns or bodily injury or occurs otherwise than under normal circumstances within seven years of her marriage...",
      explanation: "Addresses deaths of married women within 7 years of marriage due to dowry harassment. Creates presumption against accused.",
      punishment: "Imprisonment: Not less than 7 years, may extend to life imprisonment",
      cognizable: true,
      bailable: false,
      keywords: ["dowry death", "bride burning", "harassment", "women"],
      relatedSections: ["498A", "306", "113B Evidence Act"]
    },

    "506": {
      section: "506",
      title: "Punishment for criminal intimidation",
      act: "Indian Penal Code, 1860",
      content: "Whoever commits criminal intimidation shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both...",
      punishment: "Imprisonment up to 2 years OR Fine OR Both. If threat is death/grievous hurt: up to 7 years",
      cognizable: true,
      bailable: true,
      keywords: ["intimidation", "threat", "fear", "alarm"]
    }
  },

  // Criminal Procedure Code (CrPC) Sections
  crpc: {
    "154": {
      section: "154",
      title: "Information in cognizable cases",
      act: "Criminal Procedure Code, 1973",
      content: "Every information relating to the commission of a cognizable offence, if given orally to an officer in charge of a police station, shall be reduced to writing...",
      explanation: "Deals with First Information Report (FIR). Any person can report a cognizable offense to police. Police must register FIR and cannot refuse.",
      keywords: ["FIR", "police", "complaint", "cognizable"],
      procedure: [
        "Information can be given orally or in writing",
        "Police must reduce to writing if oral",
        "FIR must be signed by informant",
        "Free copy to be given to informant",
        "FIR number must be issued immediately"
      ]
    },

    "437": {
      section: "437",
      title: "When bail may be taken in case of non-bailable offence",
      act: "Criminal Procedure Code, 1973",
      content: "When any person accused of, or suspected of, the commission of any non-bailable offence is arrested or detained...",
      explanation: "Governs bail in non-bailable offenses before trial. Court has discretion to grant or reject bail based on various factors.",
      keywords: ["bail", "non-bailable", "arrest", "detention"],
      factors: [
        "Nature and gravity of offense",
        "Character of accused",
        "Previous criminal record",
        "Likelihood of absconding",
        "Risk of tampering with evidence/witnesses"
      ]
    },

    "438": {
      section: "438",
      title: "Direction for grant of bail to person apprehending arrest",
      act: "Criminal Procedure Code, 1973",
      content: "When any person has reason to believe that he may be arrested on accusation of having committed a non-bailable offence, he may apply to the High Court or the Court of Session for a direction...",
      explanation: "Provides for anticipatory bail. Person can approach High Court or Sessions Court if they fear arrest in non-bailable offense.",
      keywords: ["anticipatory bail", "pre-arrest bail", "protection"],
      limitations: [
        "Not available for offenses punishable with death or life imprisonment (in some states)",
        "Court may impose conditions",
        "Can be cancelled if person misuses freedom"
      ]
    },

    "482": {
      section: "482",
      title: "Saving of inherent powers of High Court",
      act: "Criminal Procedure Code, 1973",
      content: "Nothing in this Code shall be deemed to limit or affect the inherent powers of the High Court to make such orders as may be necessary to give effect to any order under this Code, or to prevent abuse of the process of any Court or otherwise to secure the ends of justice.",
      explanation: "Gives High Courts inherent powers to prevent abuse of legal process and ensure justice. Used to quash FIRs, proceedings, etc.",
      keywords: ["inherent powers", "high court", "quashing", "abuse of process"]
    }
  },

  // Constitution of India
  constitution: {
    "14": {
      article: "14",
      title: "Equality before law",
      part: "Part III - Fundamental Rights",
      content: "The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.",
      explanation: "Guarantees equality before law and equal protection of laws. Prohibits arbitrary discrimination.",
      keywords: ["equality", "fundamental right", "discrimination"]
    },

    "21": {
      article: "21",
      title: "Protection of life and personal liberty",
      part: "Part III - Fundamental Rights",
      content: "No person shall be deprived of his life or personal liberty except according to procedure established by law.",
      explanation: "Most important fundamental right. Right to life includes right to live with dignity, privacy, clean environment, education, etc.",
      keywords: ["life", "liberty", "privacy", "dignity", "fundamental right"],
      landmarks: [
        "Maneka Gandhi vs UOI (1978) - Procedure must be fair, just and reasonable",
        "Puttaswamy vs UOI (2017) - Right to Privacy is fundamental right"
      ]
    },

    "226": {
      article: "226",
      title: "Power of High Courts to issue certain writs",
      part: "Part VI - The States",
      content: "Notwithstanding anything in Article 32, every High Court shall have power to issue to any person or authority, including in appropriate cases, any Government, within its territorial jurisdiction directions, orders or writs...",
      explanation: "Empowers High Courts to issue writs for enforcement of fundamental rights and other legal rights.",
      writs: ["Habeas Corpus", "Mandamus", "Prohibition", "Certiorari", "Quo Warranto"]
    }
  },

  // Legal Procedures
  procedures: {
    "FIR": {
      title: "First Information Report",
      steps: [
        "1. Go to nearest police station (or file Zero FIR anywhere)",
        "2. Give information about cognizable offense orally or in writing",
        "3. Police will reduce to writing and read back to you",
        "4. Sign the FIR",
        "5. Get free copy of FIR with FIR number",
        "6. Keep copy safe for future reference"
      ],
      rights: [
        "Right to file FIR for cognizable offense",
        "Police cannot refuse to register FIR",
        "Free copy must be given",
        "Can be filed electronically in many states",
        "Woman's statement can be recorded at her residence",
        "Can file complaint to SP if police refuses"
      ],
      relatedLaws: ["CrPC Section 154", "CrPC Section 156", "CrPC Section 157"]
    },

    "BAIL": {
      title: "Bail Procedure in India",
      types: {
        "Regular Bail": "Applied after arrest, before or during trial (CrPC 437/439)",
        "Interim Bail": "Temporary bail for short period",
        "Anticipatory Bail": "Pre-arrest bail (CrPC 438)"
      },
      process: [
        "1. File bail application with appropriate court",
        "2. Mention grounds for bail",
        "3. Court issues notice to prosecution",
        "4. Hearing conducted",
        "5. Court grants or rejects bail",
        "6. If granted, furnish bail bond and surety",
        "7. Released from custody"
      ],
      factors: [
        "Nature and severity of crime",
        "Previous criminal record",
        "Risk of absconding",
        "Likelihood of tampering with evidence",
        "Health and age of accused",
        "Prima facie case against accused"
      ]
    }
  },

  // Legal Maxims
  maxims: {
    "audi_alteram_partem": {
      latin: "Audi Alteram Partem",
      meaning: "Hear the other side",
      explanation: "No person should be condemned unheard. Both parties must be given opportunity to present their case."
    },
    "nemo_judex": {
      latin: "Nemo judex in causa sua",
      meaning: "No one should be a judge in their own case",
      explanation: "Prevents bias. Judge having interest in case should recuse themselves."
    },
    "ei_incumbit": {
      latin: "Ei incumbit probatio qui dicit, non qui negat",
      meaning: "Burden of proof lies on the person who asserts, not on person who denies",
      explanation: "Prosecution must prove guilt. Accused doesn't need to prove innocence."
    }
  }
};

console.log('Legal Database loaded successfully!');
console.log('IPC Sections:', Object.keys(window.LEGAL_DATABASE.ipc).length);
console.log('CrPC Sections:', Object.keys(window.LEGAL_DATABASE.crpc).length);
console.log('Constitution Articles:', Object.keys(window.LEGAL_DATABASE.constitution).length);
