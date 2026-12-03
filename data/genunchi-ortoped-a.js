/* Genunchi · Ziua A: întinderi și genuflexiuni.
 * Sursa: https://www.doctorortoped.ro/recuperare/program-recuperare-genunchi (descrieri reformulate).
 * Programul din sursă (12 exerciții) a fost împărțit în 3 zile și o sesiune scurtă, cu 2 serii de 10 repetări
 * (sursa: 3 serii; abducția și adducția 20 de repetări). Fără greutăți (sursa propune 2-4 kg la gleznă, opțional).
 * Exercițiile cu „legSides" se pot face doar pe piciorul afectat (Setări › Genunchiul afectat). */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "genunchi-zi-a",
  "title": "Genunchi · Ziua A: întinderi și genuflexiuni",
  "group": "Exerciții pentru genunchi (din surse online)",
  "subtitle": "5 exerciții: întinderea Ahile, cvadriceps, ischiogambieri, genuflexiuni, flexia genunchiului",
  "note": "Program din surse online, nu de la terapeutul tău: confirmă-l cu medicul. Parte din cele 3 zile (A, B, C); alternezi zilele.",
  "defaults": {
    "reps": 10,
    "rest": 10,
    "perDay": 1
  },
  "tips": [
    "Încălzește-te 5-10 minute cu mișcare ușoară (mers sau bicicletă) înainte de exerciții.",
    "Programul complet din sursă e împărțit în 3 zile: Ziua A, Ziua B, Ziua C. Le poți alterna (de exemplu A, B, C în zile diferite) sau le poți face la rând, cu pauze lungi între ele.",
    "Sursa recomandă întinderea tendonului lui Ahile 6-7 zile pe săptămână; celelalte exerciții 4-5 zile pe săptămână. Împărțirea în 3 zile scade frecvența: dacă poți, adaugă întinderea Ahile și în celelalte zile.",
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
      "id": "go1",
      "title": "Întinderea tendonului lui Ahile",
      "sheet": "Reformulat după sursă: în picioare, cu fața la perete. Piciorul afectat e întins în spate, cu talpa pe podea și vârful ușor spre interior; celălalt genunchi e ușor îndoit, în față. Împingi șoldurile spre perete, fără să arcuiești spatele. Ții 30 de secunde, apoi relaxezi 30 de secunde. 2 serii a câte 4 repetări, 6-7 zile pe săptămână.",
      "plain": "În picioare, cu fața la perete și mâinile pe perete. Un picior e întins în spate, cu călcâiul pe podea; celălalt genunchi e ușor îndoit în față. Împinge șoldurile spre perete, fără să arcuiești spatele. Ține 30 de secunde, relaxează 30 de secunde. 2 serii de 4 repetări.",
      "intro": "Stai în picioare, cu fața la perete și mâinile pe perete. Un picior este întins în spate, cu călcâiul pe podea, iar celălalt genunchi este ușor îndoit. Împinge șoldurile spre perete, fără să arcuiești spatele. Ține treizeci de secunde, apoi relaxează treizeci de secunde. Două serii de patru repetări.",
      "view": "standing",
      "start": "achRA",
      "reps": 4,
      "sets": 2,
      "legSides": true,
      "sides": [
        "Piciorul drept în spate.",
        "Piciorul stâng în spate."
      ],
      "variants": [
        [
          {
            "cue": "Piciorul drept în spate, călcâiul pe podea. Împinge șoldurile spre perete, fără să arcuiești spatele. Ține treizeci de secunde.",
            "label": "Împinge șoldurile spre perete",
            "pose": "achA",
            "move": 3,
            "hold": 30,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Relaxează treizeci de secunde.",
            "label": "Relaxează",
            "pose": "achRA",
            "move": 2.5,
            "pause": 30,
            "hl": []
          }
        ],
        [
          {
            "cue": "Piciorul stâng în spate, călcâiul pe podea. Împinge șoldurile spre perete, fără să arcuiești spatele. Ține treizeci de secunde.",
            "label": "Împinge șoldurile spre perete",
            "pose": "achB",
            "move": 3,
            "hold": 30,
            "hl": [
              "legR"
            ]
          },
          {
            "cue": "Relaxează treizeci de secunde.",
            "label": "Relaxează",
            "pose": "achRB",
            "move": 2.5,
            "pause": 30,
            "hl": []
          }
        ]
      ]
    },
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
      "id": "go3",
      "title": "Întinderea ischiogambierilor, culcat pe spate",
      "sheet": "Reformulat după sursă: culcat pe spate, cu genunchii îndoiți. Ridici un picior și aduci genunchiul spre piept, prinzi coapsa în spate, sub genunchi, cu ambele mâini. Întinzi încet piciorul spre cap până simți întinderea. Ții 30-60 de secunde (aici: 30), relaxezi 30 de secunde, apoi celălalt picior. Nu trage de articulația genunchiului; dacă nu ajungi cu mâinile, folosește un prosop. 2-3 repetări (aici: 2), 4-5 zile pe săptămână.",
      "plain": "Culcat pe spate, genunchii îndoiți. Ridică un picior, prinde-l cu ambele mâini în spatele coapsei (nu de genunchi) și trage-l ușor spre cap, cu piciorul întins. Ține 30 de secunde, relaxează 30 de secunde. Apoi celălalt picior. 2 repetări pe fiecare picior.",
      "intro": "Întinde-te pe spate, cu genunchii îndoiți. Ridică un picior și prinde-l cu ambele mâini în spatele coapsei, nu de genunchi. Trage-l ușor spre cap, cu piciorul întins. Ține treizeci de secunde, apoi relaxează treizeci de secunde. Apoi celălalt picior. Două repetări pe fiecare picior.",
      "view": "supineTall",
      "start": "hsRest",
      "reps": 2,
      "sets": 1,
      "sides": [
        "Piciorul drept.",
        "Piciorul stâng."
      ],
      "variants": [
        [
          {
            "cue": "Ridică piciorul drept și prinde-l în spatele coapsei. Trage-l ușor spre cap, cu piciorul întins. Ține treizeci de secunde.",
            "label": "Piciorul drept spre cap",
            "pose": "hsR",
            "move": 3.5,
            "hold": 30,
            "hl": [
              "legR"
            ]
          },
          {
            "cue": "Relaxează treizeci de secunde.",
            "label": "Relaxează",
            "pose": "hsRest",
            "move": 2.5,
            "pause": 30,
            "hl": []
          }
        ],
        [
          {
            "cue": "Ridică piciorul stâng și prinde-l în spatele coapsei. Trage-l ușor spre cap, cu piciorul întins. Ține treizeci de secunde.",
            "label": "Piciorul stâng spre cap",
            "pose": "hsL",
            "move": 3.5,
            "hold": 30,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Relaxează treizeci de secunde.",
            "label": "Relaxează",
            "pose": "hsRest",
            "move": 2.5,
            "pause": 30,
            "hl": []
          }
        ]
      ]
    },
    {
      "id": "go4",
      "title": "Genuflexiuni ușoare",
      "sheet": "Reformulat după sursă: în picioare, cu picioarele depărtate. Cu pieptul înainte, cobori coapsele cam 25 cm, ca și cum te-ai așeza pe un scaun, cu greutatea pe călcâie. Ții 5 secunde, apoi te ridici împingând în călcâie, fără să te apleci din trunchi. 3 serii de 10 repetări, 4-5 zile pe săptămână. Aici redus la 2 serii de 10 repetări, ca programul să fie mai scurt (sursa: 3 serii de 10).",
      "plain": "În picioare, picioarele depărtate. Coboară cam 25 cm, ca și cum te-ai așeza pe un scaun, cu greutatea pe călcâie și pieptul înainte. Ține 5 secunde, apoi ridică-te împingând în călcâie, fără să te apleci din trunchi. 2 serii de 10 repetări.",
      "intro": "Stai în picioare, cu picioarele depărtate. Coboară cam douăzeci și cinci de centimetri, ca și cum te-ai așeza pe un scaun, cu greutatea pe călcâie. Ține cinci secunde, apoi ridică-te împingând în călcâie. Două serii de zece repetări.",
      "view": "standing",
      "start": "sqUp",
      "reps": 10,
      "sets": 2,
      "steps": [
        {
          "cue": "Coboară ca și cum te-ai așeza pe un scaun, greutatea pe călcâie. Ține cinci secunde.",
          "label": "Coboară, greutatea pe călcâie",
          "pose": "sqDown",
          "move": 3,
          "hold": 5,
          "hl": [
            "legL",
            "legR"
          ]
        },
        {
          "cue": "Împinge în călcâie și ridică-te.",
          "label": "Ridică-te",
          "pose": "sqUp",
          "move": 3,
          "hl": [
            "legL",
            "legR"
          ]
        }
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
    }
  ]
});
