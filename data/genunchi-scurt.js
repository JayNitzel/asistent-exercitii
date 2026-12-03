/* Genunchi · sesiune scurtă.
 * Sursa: https://www.doctorortoped.ro/recuperare/program-recuperare-genunchi (descrieri reformulate).
 * Programul din sursă (12 exerciții) a fost împărțit în 3 zile și o sesiune scurtă, cu 2 serii de 10 repetări
 * (sursa: 3 serii; abducția și adducția 20 de repetări). Fără greutăți (sursa propune 2-4 kg la gleznă, opțional).
 * Exercițiile cu „legSides" se pot face doar pe piciorul afectat (Setări › Genunchiul afectat). */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "genunchi-scurt",
  "title": "Genunchi · sesiune scurtă",
  "group": "Exerciții pentru genunchi (din surse online)",
  "subtitle": "6 exerciții alese din programul de recuperare (sursa: doctorortoped.ro), cam 30 de minute pe un picior",
  "note": "Program din surse online, nu de la terapeutul tău: confirmă-l cu medicul. Variantă scurtă: cu un singur picior ales în Setări ține cam 30 de minute.",
  "defaults": {
    "reps": 10,
    "rest": 10,
    "perDay": 1
  },
  "tips": [
    "Încălzește-te 5-10 minute cu mișcare ușoară (mers sau bicicletă) înainte de exerciții.",
    "Aceasta e o selecție de 6 exerciții din programul complet, cu 2 serii de 10 repetări. Celelalte exerciții sunt în programele „Ziua A”, „Ziua B” și „Ziua C”.",
    "În timpul exercițiilor nu ar trebui să simți durere. Dacă apare durere, oprește-te și cere părerea medicului sau a kinetoterapeutului.",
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
      "id": "go2",
      "title": "Întinderea cvadricepsului, în picioare",
      "sheet": "Reformulat după sursă: în picioare, cu mâna pe spătarul unui scaun sau pe perete. Îndoaie genunchiul și adu călcâiul spre fese, prinzând glezna cu mâna și trăgând ușor. Ține 30-60 de secunde (aici: 30), apoi celălalt picior. Fără să arcuiești sau să rotești spatele. 2-3 repetări (aici: 2), 4-5 zile pe săptămână.",
      "plain": "În picioare, cu o mână pe spătarul scaunului. Îndoaie genunchiul și adu călcâiul spre fese, prinzând glezna cu mâna. Ține 30 de secunde, fără să arcuiești spatele. Apoi celălalt picior. 2 repetări pe fiecare picior.",
      "intro": "Stai în picioare, cu o mână pe spătarul scaunului. Îndoaie genunchiul și adu călcâiul spre fese, prinzând glezna cu mâna. Ține treizeci de secunde, fără să arcuiești spatele. Apoi fă la fel cu celălalt picior. Două repetări pe fiecare picior.",
      "view": "standing",
      "start": "chairStand",
      "reps": 2,
      "sets": 1,
      "sides": [
        "Piciorul drept.",
        "Piciorul stâng."
      ],
      "variants": [
        [
          {
            "cue": "Adu călcâiul drept spre fese și prinde glezna. Cealaltă mână pe spătar. Ține treizeci de secunde.",
            "label": "Călcâiul drept spre fese",
            "pose": "qsR",
            "move": 3.5,
            "hold": 30,
            "hl": [
              "legL",
              "armL"
            ]
          },
          {
            "cue": "Eliberează piciorul.",
            "label": "Eliberează piciorul",
            "pose": "chairStand",
            "move": 2.5,
            "hl": []
          }
        ],
        [
          {
            "cue": "Adu călcâiul stâng spre fese și prinde glezna. Cealaltă mână pe spătar. Ține treizeci de secunde.",
            "label": "Călcâiul stâng spre fese",
            "pose": "qsL",
            "move": 3.5,
            "hold": 30,
            "hl": [
              "legR",
              "armR"
            ]
          },
          {
            "cue": "Eliberează piciorul.",
            "label": "Eliberează piciorul",
            "pose": "chairStand",
            "move": 2.5,
            "hl": []
          }
        ]
      ]
    },
    {
      "id": "go5",
      "title": "Flexia genunchiului, în picioare",
      "sheet": "Reformulat după sursă: în picioare, cu mâna pe spătarul unui scaun. Îndoaie genunchiul piciorului afectat și ridică călcâiul spre tavan cât poți de sus, fără durere. Ține 5 secunde, apoi relaxează. Genunchii apropiați. 3 serii de 10 repetări, 4-5 zile pe săptămână. Aici redus la 2 serii de 10 repetări, ca programul să fie mai scurt (sursa: 3 serii de 10).",
      "plain": "În picioare, ține-te de un scaun. Îndoaie genunchiul și ridică călcâiul spre tavan cât poți de sus, fără durere, cu genunchii apropiați. Ține 5 secunde, apoi coboară. 2 serii de 10 repetări pe piciorul ales.",
      "intro": "Stai în picioare, ținându-te de spătarul scaunului. Îndoaie genunchiul și ridică călcâiul spre tavan cât poți de sus, fără durere, cu genunchii apropiați. Ține cinci secunde, apoi coboară. Două serii de zece repetări.",
      "view": "standing",
      "start": "hcRestR",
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
            "cue": "Îndoaie genunchiul drept și ridică călcâiul cât poți de sus. Ține cinci secunde.",
            "label": "Călcâiul drept sus",
            "pose": "hcR",
            "move": 3,
            "hold": 5,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Coboară piciorul.",
            "label": "Coboară piciorul",
            "pose": "hcRestR",
            "move": 2.5,
            "hl": [
              "legL"
            ]
          }
        ],
        [
          {
            "cue": "Îndoaie genunchiul stâng și ridică călcâiul cât poți de sus. Ține cinci secunde.",
            "label": "Călcâiul stâng sus",
            "pose": "hcL",
            "move": 3,
            "hold": 5,
            "hl": [
              "legR"
            ]
          },
          {
            "cue": "Coboară piciorul.",
            "label": "Coboară piciorul",
            "pose": "hcRestR",
            "move": 2.5,
            "hl": [
              "legR"
            ]
          }
        ]
      ]
    },
    {
      "id": "go7",
      "title": "Extensia genunchiului, așezat",
      "sheet": "Reformulat după sursă: așezat pe un scaun, cu spatele drept. Încordează mușchii coapsei și ridică piciorul afectat cât poți de sus, ținând mușchii încordați 5 secunde. Relaxează și coboară piciorul pe podea. Nu legăna piciorul și nu-l forța dincolo de limita fără durere. 3 serii de 10 repetări, 4-5 zile pe săptămână. Aici redus la 2 serii de 10 repetări, ca programul să fie mai scurt (sursa: 3 serii de 10).",
      "plain": "Așezat pe scaun, cu spatele drept. Încordează coapsa și ridică un picior întins cât poți de sus, fără să-l legeni. Ține 5 secunde, apoi coboară. 2 serii de 10 repetări pe piciorul ales.",
      "intro": "Stai pe scaun, cu spatele drept. Încordează coapsa și ridică un picior cât poți de sus, fără să-l legeni. Ține cinci secunde, apoi coboară-l pe podea. Două serii de zece repetări.",
      "view": "seatedWide",
      "start": "seW",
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
            "cue": "Încordează coapsa și ridică piciorul drept întins. Ține cinci secunde.",
            "label": "Piciorul drept sus",
            "pose": "seExtR",
            "move": 3,
            "hold": 5,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Coboară piciorul pe podea.",
            "label": "Coboară piciorul",
            "pose": "seW",
            "move": 2.5,
            "hl": []
          }
        ],
        [
          {
            "cue": "Încordează coapsa și ridică piciorul stâng întins. Ține cinci secunde.",
            "label": "Piciorul stâng sus",
            "pose": "seExtL",
            "move": 3,
            "hold": 5,
            "hl": [
              "legR"
            ]
          },
          {
            "cue": "Coboară piciorul pe podea.",
            "label": "Coboară piciorul",
            "pose": "seW",
            "move": 2.5,
            "hl": []
          }
        ]
      ]
    },
    {
      "id": "go8",
      "title": "Ridicarea piciorului întins, culcat pe spate",
      "sheet": "Reformulat după sursă (titlul spune culcat pe spate, descrierea de pe pagină vorbește despre sprijin pe coate; aici am ales varianta culcat pe spate): piciorul afectat e întins, celălalt genunchi e îndoit cu talpa pe podea. Încordezi coapsa și ridici piciorul vreo 15-20 cm. Ții 5 secunde, apoi cobori și relaxezi. Fără să încordezi gâtul sau umerii. 3 serii de 10 repetări, 4-5 zile pe săptămână. Aici redus la 2 serii de 10 repetări, ca programul să fie mai scurt (sursa: 3 serii de 10).",
      "plain": "Culcat pe spate, un picior întins și celălalt genunchi îndoit, cu talpa pe podea. Încordează coapsa și ridică piciorul întins cam 15-20 cm. Ține 5 secunde, apoi coboară. 2 serii de 10 repetări pe piciorul ales.",
      "intro": "Întinde-te pe spate, cu un picior întins și celălalt genunchi îndoit, cu talpa pe podea. Încordează coapsa și ridică piciorul întins cam cincisprezece, douăzeci de centimetri. Ține cinci secunde, apoi coboară și relaxează. Două serii de zece repetări.",
      "view": "supine",
      "start": "slrRestR",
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
            "cue": "Încordează coapsa și ridică piciorul drept întins, la cincisprezece, douăzeci de centimetri. Ține cinci secunde.",
            "label": "Piciorul drept ridicat",
            "pose": "slrR",
            "move": 3,
            "hold": 5,
            "hl": [
              "legR"
            ]
          },
          {
            "cue": "Coboară și relaxează.",
            "label": "Coboară și relaxează",
            "pose": "slrRestR",
            "move": 3,
            "hl": []
          }
        ],
        [
          {
            "cue": "Încordează coapsa și ridică piciorul stâng întins, la cincisprezece, douăzeci de centimetri. Ține cinci secunde.",
            "label": "Piciorul stâng ridicat",
            "pose": "slrL",
            "move": 3,
            "hold": 5,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Coboară și relaxează.",
            "label": "Coboară și relaxează",
            "pose": "slrRestL",
            "move": 3,
            "hl": []
          }
        ]
      ]
    },
    {
      "id": "go10",
      "title": "Abducția șoldului, culcat pe o parte",
      "sheet": "Reformulat după sursă: culcat pe o parte, cu piciorul afectat deasupra, iar cel de jos îndoit, ca sprijin. Întinde piciorul de sus și ridică-l la aproximativ 45 de grade. Ține 5 secunde, apoi coboară încet și relaxează 2 secunde. Nu răsuci piciorul ca să urci mai sus. 3 serii de 20 de repetări, 4-5 zile pe săptămână. Aici redus la 2 serii de 10 repetări, ca programul să fie mai scurt (sursa: 3 serii de 20).",
      "plain": "Culcat pe o parte, piciorul ales deasupra, iar cel de jos îndoit. Ridică piciorul de sus, întins, la aproximativ 45 de grade, fără să răsucești piciorul. Ține 5 secunde, coboară încet și relaxează 2 secunde. 2 serii de 10 repetări. Vederea e din fața sau din spatele persoanei.",
      "intro": "Întinde-te pe o parte, cu piciorul ales deasupra, iar piciorul de jos îndoit. Ridică piciorul de sus, întins, la aproximativ patruzeci și cinci de grade. Ține cinci secunde, apoi coboară încet și relaxează două secunde. Două serii de zece repetări.",
      "view": "supineTall",
      "start": "lsRest",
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
            "cue": "Ridică piciorul de sus, întins, la patruzeci și cinci de grade. Ține cinci secunde.",
            "label": "Piciorul de sus ridicat",
            "pose": "lsAbd",
            "move": 3,
            "hold": 5,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Coboară încet și relaxează.",
            "label": "Coboară și relaxează",
            "pose": "lsRest",
            "move": 2.5,
            "pause": 2,
            "hl": []
          }
        ],
        [
          {
            "cue": "Ridică piciorul de sus, întins, la patruzeci și cinci de grade. Ține cinci secunde.",
            "label": "Piciorul de sus ridicat",
            "pose": "lsAbd",
            "move": 3,
            "hold": 5,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Coboară încet și relaxează.",
            "label": "Coboară și relaxează",
            "pose": "lsRest",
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
