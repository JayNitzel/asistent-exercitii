/* Genunchi · Ziua C: șold și bandă elastică.
 * Sursa: https://www.doctorortoped.ro/recuperare/program-recuperare-genunchi (descrieri reformulate).
 * Programul din sursă (12 exerciții) a fost împărțit în 3 zile și o sesiune scurtă, cu 2 serii de 10 repetări
 * (sursa: 3 serii; abducția și adducția 20 de repetări). Fără greutăți (sursa propune 2-4 kg la gleznă, opțional).
 * Exercițiile cu „legSides" se pot face doar pe piciorul afectat (Setări › Genunchiul afectat). */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "genunchi-zi-c",
  "title": "Genunchi · Ziua C: șold și bandă elastică",
  "group": "Exerciții pentru genunchi (din surse online)",
  "subtitle": "3 exerciții: abducția și adducția șoldului, presa cu bandă elastică",
  "note": "Program din surse online, nu de la terapeutul tău: confirmă-l cu medicul. Parte din cele 3 zile (A, B, C); alternezi zilele. Ai nevoie de o bandă elastică.",
  "defaults": {
    "reps": 10,
    "rest": 10,
    "perDay": 1
  },
  "tips": [
    "Încălzește-te 5-10 minute cu mișcare ușoară (mers sau bicicletă) înainte de exerciții.",
    "Programul complet din sursă e împărțit în 3 zile: Ziua A, Ziua B, Ziua C. Le poți alterna sau le poți face la rând, cu pauze lungi între ele.",
    "Sursa recomandă aceste exerciții 4-5 zile pe săptămână.",
    "În timpul exercițiilor nu ar trebui să simți durere. Dacă apare durere, oprește-te și cere părerea medicului sau a kinetoterapeutului.",
    "Dacă ai nevoie de mai mult efort, sursa propune greutăți la gleznă: începi cu aproximativ 2 kg și crești treptat spre 4 kg. Aici exercițiile sunt fără greutăți.",
    "Dacă doare doar un genunchi, alege în Setări „Genunchiul afectat”: aplicația face doar piciorul ales, la exercițiile pe un singur picior."
  ],
  "phrases": {
    "repFirst": "Repetarea {n} din {N}.",
    "repN": "Repetarea {n}.",
    "repLast": "Ultima repetare.",
    "setN": "Seria {n} din {N}.",
    "setRest": "Pauză între serii, {T} secunde.",
    "setRestShort": "Pauză între serii.",
    "exIntro": "Exercițiul {i}. {title}. {intro}",
    "exDone": "Bine! Exercițiul este terminat.",
    "rest": "Pauză, {T} secunde. Urmează: {next}.",
    "phaseDone": "Ai terminat programul pentru genunchi. Bravo!",
    "test": "Bună! Eu sunt vocea ta pentru exerciții. Să începem."
  },
  "exercises": [
    {
      "id": "go10",
      "title": "Abducția șoldului, culcat pe o parte",
      "sheet": "Reformulat după sursă: culcat pe o parte, cu piciorul afectat deasupra, iar cel de jos îndoit, ca sprijin. Întinde piciorul de sus și ridică-l la aproximativ 45 de grade. Ține 5 secunde, apoi coboară încet și relaxează 2 secunde. Nu răsuci piciorul ca să urci mai sus. 3 serii de 20 de repetări, 4-5 zile pe săptămână. Aici redus la 2 serii de 10 repetări, ca programul să fie mai scurt (sursa: 3 serii de 20).",
      "plain": "Culcat pe o parte, piciorul ales deasupra, iar cel de jos îndoit. Ridică piciorul de sus, întins, la aproximativ 45 de grade, fără să răsucești piciorul. Ține 5 secunde, coboară încet și relaxează 2 secunde. 2 serii de 10 repetări. Vederea e de sus.",
      "intro": "Întinde-te pe o parte, cu piciorul ales deasupra, iar piciorul de jos îndoit. Ridică piciorul de sus, întins, la aproximativ patruzeci și cinci de grade. Ține cinci secunde, apoi coboară încet și relaxează două secunde. Două serii de zece repetări.",
      "view": "lyTop",
      "start": "tlRest",
      "reps": 10,
      "sets": 2,
      "legSides": true,
      "sides": [
        "Culcat pe partea stângă, piciorul drept sus.",
        "Culcat pe partea dreaptă, piciorul stâng sus."
      ],
      "variants": [
        [
          {
            "cue": "",
            "label": "Culcat pe partea stângă",
            "pose": "tlRest",
            "move": 0.01,
            "quiet": true,
            "hl": []
          },
          {
            "cue": "Ridică piciorul de sus, întins, la patruzeci și cinci de grade. Ține cinci secunde.",
            "label": "Piciorul de sus ridicat",
            "pose": "tlAbd",
            "move": 3,
            "hold": 5,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Coboară încet și relaxează.",
            "label": "Coboară și relaxează",
            "pose": "tlRest",
            "move": 2.5,
            "pause": 2,
            "hl": []
          }
        ],
        [
          {
            "cue": "",
            "label": "Culcat pe partea dreaptă",
            "pose": "tlRestM",
            "move": 0.01,
            "quiet": true,
            "hl": []
          },
          {
            "cue": "Ridică piciorul de sus, întins, la patruzeci și cinci de grade. Ține cinci secunde.",
            "label": "Piciorul de sus ridicat",
            "pose": "tlAbdM",
            "move": 3,
            "hold": 5,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Coboară încet și relaxează.",
            "label": "Coboară și relaxează",
            "pose": "tlRestM",
            "move": 2.5,
            "pause": 2,
            "hl": []
          }
        ]
      ]
    },
    {
      "id": "go11",
      "title": "Adducția șoldului, culcat pe o parte",
      "sheet": "Reformulat după sursă: culcat pe partea piciorului afectat, cu ambele picioare întinse. Îndoaie piciorul de sus și așază-l peste cel de jos. Ridică piciorul afectat (cel de jos) cam 15-20 cm. Ține 5 secunde, coboară încet și relaxează 2 secunde. O mână pe podea în fața abdomenului, ca să nu aluneci înainte. 3 serii de 20 de repetări, 4-5 zile pe săptămână. Aici redus la 2 serii de 10 repetări, ca programul să fie mai scurt (sursa: 3 serii de 20).",
      "plain": "Culcat pe partea piciorului ales (acesta rămâne jos). Îndoaie piciorul de sus și așază-l peste cel de jos, cu o mână pe podea în fața abdomenului. Ridică piciorul de jos cam 15-20 cm. Ține 5 secunde, coboară și relaxează 2 secunde. 2 serii de 10 repetări. Vederea e de sus.",
      "intro": "Întinde-te pe partea piciorului ales, care rămâne jos. Îndoaie piciorul de sus și așază-l peste cel de jos, cu o mână pe podea în fața abdomenului. Ridică piciorul de jos cam cincisprezece sau douăzeci de centimetri. Ține cinci secunde, apoi coboară și relaxează două secunde. Două serii de zece repetări.",
      "view": "lyTop",
      "start": "tlAddRestM",
      "reps": 10,
      "sets": 2,
      "legSides": true,
      "sides": [
        "Culcat pe partea dreaptă, piciorul drept jos.",
        "Culcat pe partea stângă, piciorul stâng jos."
      ],
      "variants": [
        [
          {
            "cue": "",
            "label": "Culcat pe partea dreaptă",
            "pose": "tlAddRestM",
            "move": 0.01,
            "quiet": true,
            "hl": []
          },
          {
            "cue": "Ridică piciorul de jos, întins, cam cincisprezece sau douăzeci de centimetri. Ține cinci secunde.",
            "label": "Piciorul de jos ridicat",
            "pose": "tlAddLiftM",
            "move": 3,
            "hold": 5,
            "hl": [
              "legR"
            ]
          },
          {
            "cue": "Coboară încet și relaxează.",
            "label": "Coboară și relaxează",
            "pose": "tlAddRestM",
            "move": 2.5,
            "pause": 2,
            "hl": []
          }
        ],
        [
          {
            "cue": "",
            "label": "Culcat pe partea stângă",
            "pose": "tlAddRest",
            "move": 0.01,
            "quiet": true,
            "hl": []
          },
          {
            "cue": "Ridică piciorul de jos, întins, cam cincisprezece sau douăzeci de centimetri. Ține cinci secunde.",
            "label": "Piciorul de jos ridicat",
            "pose": "tlAddLift",
            "move": 3,
            "hold": 5,
            "hl": [
              "legR"
            ]
          },
          {
            "cue": "Coboară încet și relaxează.",
            "label": "Coboară și relaxează",
            "pose": "tlAddRest",
            "move": 2.5,
            "pause": 2,
            "hl": []
          }
        ]
      ]
    },
    {
      "id": "go12",
      "title": "Presa cu bandă elastică",
      "sheet": "Reformulat după sursă: așezat pe podea, cu coatele îndoite. Pune mijlocul unei benzi elastice sub talpa piciorului afectat și ține capetele în mâini. Încordează coapsa și adu genunchiul spre piept, apoi întinde piciorul, împingând în bandă. Ține 2 secunde, relaxează și adu talpa pe podea. Abdomenul rămâne încordat. 3 serii de 10 repetări, 4-5 zile pe săptămână (fără greutăți la gleznă pentru acest exercițiu). Aici redus la 2 serii de 10 repetări, ca programul să fie mai scurt (sursa: 3 serii de 10).",
      "plain": "Așezat pe podea, cu banda elastică sub talpa piciorului ales și capetele în mâini. Adu genunchiul spre piept, apoi întinde piciorul împingând în bandă. Ține 2 secunde, relaxează. Abdomenul încordat. 2 serii de 10 repetări. Ai nevoie de o bandă elastică.",
      "intro": "Stai pe podea, cu banda elastică sub talpa piciorului ales și capetele în mâini. Adu genunchiul spre piept, apoi întinde piciorul, împingând în bandă. Ține două secunde, apoi relaxează. Ține abdomenul încordat. Două serii de zece repetări.",
      "view": "floorSit",
      "start": "lpInR",
      "reps": 10,
      "sets": 2,
      "legSides": true,
      "sides": [
        "Piciorul drept.",
        "Piciorul stâng."
      ],
      "variants": [
        [
          {
            "cue": "Adu genunchiul drept spre piept.",
            "label": "Genunchiul spre piept",
            "pose": "lpInR",
            "move": 2.5,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Întinde piciorul, împingând în bandă. Ține două secunde.",
            "label": "Împinge în bandă",
            "pose": "lpOutR",
            "move": 2.5,
            "hold": 2,
            "hl": [
              "legL"
            ]
          }
        ],
        [
          {
            "cue": "Adu genunchiul stâng spre piept.",
            "label": "Genunchiul spre piept",
            "pose": "lpInL",
            "move": 2.5,
            "hl": [
              "legR"
            ]
          },
          {
            "cue": "Întinde piciorul, împingând în bandă. Ține două secunde.",
            "label": "Împinge în bandă",
            "pose": "lpOutL",
            "move": 2.5,
            "hold": 2,
            "hl": [
              "legR"
            ]
          }
        ]
      ]
    }
  ]
});
