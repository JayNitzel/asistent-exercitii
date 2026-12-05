/* Exerciții pentru coloana cervicală (fișă tipărită, 5 exerciții).
 * Repetările, seriile și duratele sunt cele din fișă (serii × repetări, pe fiecare parte unde e cazul).
 * Fișa: „1 serie x 5 repetări pe partea dreaptă / pe partea stângă" = 5 repetări pe dreapta, apoi 5 pe stânga. */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "cervicala",
  "title": "Coloana cervicală",
  "group": "Exerciții pe segmente ale coloanei (fișe)",
  "subtitle": "Întindere și mobilizări pentru gât și umeri",
  "note": "Repetările, seriile și timpii sunt cele din fișă.",
  "defaults": { "reps": 5, "rest": 10, "perDay": 2 },
  "phrases": {
    "repFirst": "Repetarea {n} din {N}.",
    "repN": "Repetarea {n}.",
    "repLast": "Ultima repetare.",
    "setN": "Seria {n} din {N}.",
    "setRest": "Pauză între serii, {T} secunde.",
    "exIntro": "Exercițiul {i}. {title}. {intro}",
    "exDone": "Bine! Exercițiul este terminat.",
    "rest": "Pauză, {T} secunde. Urmează: {next}.",
    "phaseDone": "Ai terminat exercițiile pentru coloana cervicală. Bravo!",
    "test": "Bună! Eu sunt vocea ta pentru exerciții. Să începem."
  },
  "exercises": [
    {
      "id": "cv1",
      "title": "Întindere pentru trapez",
      "sheet": "Rolul acestui exercițiu este de a combate durerea resimțită la nivelul umerilor și cefei. Din poziția așezat pe scaun, se împinge spre sol cu mâna stângă întinsă pe lângă corp. Capul se înclină spre dreapta, iar cu palma dreaptă se va tracționa ușor capul spre umărul drept. Se păstrează această tensiune pentru 5 secunde, dând aerul afară. (1 serie x 5 repetări pe partea dreaptă, 1 serie x 5 repetări pe partea stângă; 5 secunde / repetare)",
      "plain": "Așezat pe scaun, împinge spre podea cu mâna întinsă pe lângă corp. Înclină capul spre partea opusă și trage-l ușor cu palma. Ține 5 secunde și expiră. 5 repetări pe o parte, apoi 5 pe cealaltă. Vederea e ca într-o oglindă: stânga ta este în dreapta ecranului.",
      "intro": "Stai pe scaun. Împinge spre podea cu o mână întinsă pe lângă corp. Înclină capul spre partea opusă și trage-l ușor cu palma spre umăr. Ține cinci secunde, expirând. Cinci repetări pe o parte, apoi cinci pe cealaltă.",
      "view": "backSeatWide",
      "start": "bsUpP",
      "reps": 5,
      "sets": 1,
      "sides": ["Partea dreaptă.", "Partea stângă."],
      "variants": [
        [
          { "cue": "Împinge spre podea cu mâna stângă. Înclină capul spre dreapta și trage-l ușor cu palma dreaptă. Ține cinci secunde, expirând.", "label": "Capul spre dreapta, mâna trage", "pose": "bsTrapR", "via": ["bsTrapR5", "bsTrapR4", "bsTrapR3", "bsTrapR2", "bsTrapR1"], "move": 3, "hold": 5, "hl": ["head", "armR"] },
          { "cue": "Revino.", "label": "Revino", "pose": "bsUpP", "via": ["bsTrapR1", "bsTrapR2", "bsTrapR3", "bsTrapR4", "bsTrapR5"], "move": 2.5, "hl": [] }
        ],
        [
          { "cue": "Împinge spre podea cu mâna dreaptă. Înclină capul spre stânga și trage-l ușor cu palma stângă. Ține cinci secunde, expirând.", "label": "Capul spre stânga, mâna trage", "pose": "bsTrapL", "via": ["bsTrapL5", "bsTrapL4", "bsTrapL3", "bsTrapL2", "bsTrapL1"], "move": 3, "hold": 5, "hl": ["head", "armL"] },
          { "cue": "Revino.", "label": "Revino", "pose": "bsUpP", "via": ["bsTrapL1", "bsTrapL2", "bsTrapL3", "bsTrapL4", "bsTrapL5"], "move": 2.5, "hl": [] }
        ]
      ]
    },
    {
      "id": "cv2",
      "title": "Sertarul",
      "sheet": "Rolul acestui exercițiu este de a corecta postura cervicală. Din poziția așezat, se pun 2 degete pe bărbie, se inspiră și apoi se derulează capul și gâtul simultan spre spate. Se păstrează poziția de final pentru 3 secunde, dând aerul afară. (2 serii x 5 repetări; 3 secunde / repetare)",
      "plain": "Așezat, pune două degete pe bărbie, inspiră și trage capul și gâtul înapoi, ca pe un sertar care se închide. Ține 3 secunde și expiră. 2 serii de 5 repetări.",
      "intro": "Stai pe scaun. Pune două degete pe bărbie, inspiră și trage capul și gâtul înapoi, ca pe un sertar. Ține trei secunde, expirând. Două serii de cinci repetări.",
      "view": "seated",
      "start": "tuckStart",
      "reps": 5,
      "sets": 2,
      "steps": [
        { "cue": "Două degete pe bărbie. Inspiră și trage capul și gâtul înapoi, ca pe un sertar. Ține trei secunde, expirând.", "label": "Capul și gâtul înapoi", "pose": "tuckBack", "move": 3.5, "hold": 3, "hl": ["head", "armL"] },
        { "cue": "Revino.", "label": "Revino", "pose": "tuckStart", "move": 2.5, "hl": [] }
      ]
    },
    {
      "id": "cv3",
      "title": "Întindere pentru mușchii ridicători ai omoplatului",
      "sheet": "Rolul acestui exercițiu este de a combate durerea de cap și de ceafă. Din poziția așezat, palma dreaptă se poziționează sub șezut, iar palma stângă se așază în partea laterală stângă a capului. Se începe rotația capului spre dreapta, până la jumătatea cursei disponibile, pe parcursul unei inspirații. Apoi se duce bărbia spre claviculă, continuând mișcarea cu ajutorul tracțiunii realizate de palma stângă. Se păstrează poziția de întindere pentru 5 secunde, dând aerul afară. (1 serie x 5 repetări pe partea dreaptă, 1 serie x 5 repetări pe partea stângă; 5 secunde / repetare)",
      "plain": "Așezat, o palmă sub șezut, cealaltă pe partea laterală a capului. Rotește capul până la jumătate (inspiră), apoi adu bărbia spre claviculă, ajutat de palmă. Ține 5 secunde și expiră. 5 repetări pe fiecare parte. Vederea e din față: stânga ecranului este dreapta ta.",
      "intro": "Stai pe scaun, cu o palmă sub șezut și cealaltă pe lateralul capului. Rotește capul spre partea palmei de sub șezut, inspirând. Apoi adu bărbia spre claviculă, trăgând ușor cu palma. Ține cinci secunde, expirând. Cinci repetări pe fiecare parte.",
      "view": "frontSeatWide",
      "start": "frUpW",
      "reps": 5,
      "sets": 1,
      "sides": ["Partea dreaptă.", "Partea stângă."],
      "variants": [
        [
          { "cue": "Palma dreaptă sub șezut, palma stângă pe lateralul capului. Rotește capul spre dreapta, inspirând.", "label": "Rotește capul spre dreapta", "pose": "frLevR1", "via": ["frLevRc1", "frLevRc2", "frLevRc3", "frLevRc4", "frLevRc5"], "move": 4, "hl": ["head", "armL"] },
          { "cue": "Adu bărbia spre claviculă, trăgând ușor cu palma stângă. Ține cinci secunde, expirând.", "label": "Bărbia spre claviculă", "pose": "frLevR2", "move": 3, "hold": 5, "hl": ["head", "armR"] },
          { "cue": "Revino.", "label": "Revino", "pose": "frUpW", "via": ["frLevRc5", "frLevRc4", "frLevRc3", "frLevRc2", "frLevRc1"], "move": 3, "hl": [] }
        ],
        [
          { "cue": "Palma stângă sub șezut, palma dreaptă pe lateralul capului. Rotește capul spre stânga, inspirând.", "label": "Rotește capul spre stânga", "pose": "frLevL1", "via": ["frLevLc1", "frLevLc2", "frLevLc3", "frLevLc4", "frLevLc5"], "move": 4, "hl": ["head", "armR"] },
          { "cue": "Adu bărbia spre claviculă, trăgând ușor cu palma dreaptă. Ține cinci secunde, expirând.", "label": "Bărbia spre claviculă", "pose": "frLevL2", "move": 3, "hold": 5, "hl": ["head", "armL"] },
          { "cue": "Revino.", "label": "Revino", "pose": "frUpW", "via": ["frLevLc5", "frLevLc4", "frLevLc3", "frLevLc2", "frLevLc1"], "move": 3, "hl": [] }
        ]
      ]
    },
    {
      "id": "cv4",
      "title": "Întindere pentru mușchii scaleni",
      "sheet": "Rolul acestui exercițiu este de a combate a posturii de cap și gât anteriorizate, produsă de orele petrecute în fața calculatorului. Din poziția așezat cu spatele drept, se pune mâna dreaptă pe bărbie. Se realizează o coborâre a bărbiei spre clavicula stângă, pe durata unei inspirații, iar apoi se ridică capul în diagonală, împingând bărbia cu ajutorul palmei, în finalul mișcării. Se păstrează poziția de întindere pentru 5 secunde, dând aerul afară. (2 serii x 5 repetări pe partea dreaptă, 2 serii x 5 repetări pe partea stângă; 5 secunde / repetare)",
      "plain": "Așezat cu spatele drept, pune mâna pe bărbie. Coboară bărbia spre claviculă de partea opusă, inspirând, apoi ridică capul în diagonală, împingând bărbia cu palma. Ține 5 secunde și expiră. 2 serii de 5 repetări pe fiecare parte. Vederea e din față: stânga ecranului este dreapta ta.",
      "intro": "Stai pe scaun, cu spatele drept, cu mâna pe bărbie. Coboară bărbia spre claviculă de partea opusă, inspirând. Apoi ridică capul în diagonală, împingând bărbia cu palma. Ține cinci secunde, expirând. Două serii de cinci repetări pe fiecare parte.",
      "view": "frontSeatWide",
      "start": "frUpW",
      "reps": 5,
      "sets": 2,
      "sides": ["Partea dreaptă.", "Partea stângă."],
      "variants": [
        [
          { "cue": "Mâna dreaptă pe bărbie. Coboară bărbia spre clavicula stângă, inspirând.", "label": "Bărbia spre clavicula stângă", "pose": "frScR1", "via": ["frScRc1", "frScRc2", "frScRc3", "frScRc4", "frScRc5"], "move": 4, "hl": ["head", "armL"] },
          { "cue": "Ridică încet capul în diagonală, împingând bărbia cu palma. Ține cinci secunde, expirând.", "label": "Capul în diagonală", "pose": "frScR2", "move": 3.5, "hold": 5, "hl": ["head", "armL"] },
          { "cue": "Revino.", "label": "Revino", "pose": "frUpW", "via": ["frScRc5", "frScRc4", "frScRc3", "frScRc2", "frScRc1"], "move": 3, "hl": [] }
        ],
        [
          { "cue": "Mâna stângă pe bărbie. Coboară bărbia spre clavicula dreaptă, inspirând.", "label": "Bărbia spre clavicula dreaptă", "pose": "frScL1", "via": ["frScLc1", "frScLc2", "frScLc3", "frScLc4", "frScLc5"], "move": 4, "hl": ["head", "armR"] },
          { "cue": "Ridică încet capul în diagonală, împingând bărbia cu palma. Ține cinci secunde, expirând.", "label": "Capul în diagonală", "pose": "frScL2", "move": 3.5, "hold": 5, "hl": ["head", "armR"] },
          { "cue": "Revino.", "label": "Revino", "pose": "frUpW", "via": ["frScLc5", "frScLc4", "frScLc3", "frScLc2", "frScLc1"], "move": 3, "hl": [] }
        ]
      ]
    },
    {
      "id": "cv5",
      "title": "Igienă articulară cervicală",
      "sheet": "Rolul acestui exercițiu este de accelerare metabolică locală și reducere a senzației de tensiune la nivelul cefei. Din poziția așezat, se va poziționa bărbia spre piept și se va realiza o rotație în sus spre dreapta, respectiv stânga, respectând spațiul de mișcare ce nu produce durere. (1 serie x 10 repetări)",
      "plain": "Așezat, adu bărbia spre piept, apoi rotește capul în sus, spre dreapta, și la fel spre stânga. Mișcă-te doar cât nu doare. 10 repetări. Vederea e din față: stânga ecranului este dreapta ta.",
      "intro": "Stai pe scaun. Adu bărbia spre piept, apoi rotește capul în sus, spre dreapta, și la fel spre stânga. Mișcă-te doar cât nu produce durere. Zece repetări.",
      "view": "frontSeatWide",
      "start": "frUpW",
      "reps": 10,
      "sets": 1,
      "steps": [
        { "cue": "Bărbia spre piept.", "label": "Bărbia spre piept", "pose": "frHyDown", "move": 3, "hl": ["head"] },
        { "cue": "Rotește capul în sus, spre dreapta, fără durere.", "label": "Capul în sus, spre dreapta", "pose": "frHyR", "move": 3.5, "hl": ["head"] },
        { "cue": "Bărbia din nou spre piept.", "label": "Bărbia spre piept", "pose": "frHyDown", "move": 3, "hl": ["head"] },
        { "cue": "Rotește capul în sus, spre stânga, fără durere.", "label": "Capul în sus, spre stânga", "pose": "frHyL", "move": 3.5, "hl": ["head"] }
      ]
    }
  ]
});
