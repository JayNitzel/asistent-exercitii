/* Genunchi · Ziua B: vârfuri, extensii și ridicări.
 * Sursa: https://www.doctorortoped.ro/recuperare/program-recuperare-genunchi (descrieri reformulate).
 * Programul din sursă (12 exerciții) a fost împărțit în 3 zile și o sesiune scurtă, cu 2 serii de 10 repetări
 * (sursa: 3 serii; abducția și adducția 20 de repetări). Fără greutăți (sursa propune 2-4 kg la gleznă, opțional).
 * Exercițiile cu „legSides" se pot face doar pe piciorul afectat (Setări › Genunchiul afectat). */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "genunchi-zi-b",
  "title": "Genunchi · Ziua B: vârfuri, extensii și ridicări",
  "group": "Exerciții pentru genunchi (din surse online)",
  "subtitle": "4 exerciții: ridicarea pe vârfuri, extensia genunchiului, ridicarea piciorului pe spate și pe burtă",
  "note": "Program din surse online, nu de la terapeutul tău: confirmă-l cu medicul. Parte din cele 3 zile (A, B, C); alternezi zilele.",
  "defaults": {
    "reps": 10,
    "rest": 10,
    "perDay": 1
  },
  "tips": [
    "Încălzește-te 5-10 minute cu mișcare ușoară (mers sau bicicletă) înainte de exerciții.",
    "Programul complet din sursă e împărțit în 3 zile: Ziua A, Ziua B, Ziua C. Le poți alterna sau le poți face la rând, cu pauze lungi între ele.",
    "Sursa recomandă ridicarea pe vârfuri 6-7 zile pe săptămână; celelalte exerciții 4-5 zile pe săptămână.",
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
      "id": "go6",
      "title": "Ridicarea pe vârfuri, pe un picior",
      "sheet": "Reformulat după sursă: în picioare, cu mâna pe un scaun. Ridici piciorul sănătos de pe podea, ca toată greutatea să fie pe piciorul afectat. Ridici călcâiul afectat cât poți de sus, apoi cobori. Greutatea rămâne pe talpa din față. 2 serii de 10 repetări, 6-7 zile pe săptămână.",
      "plain": "În picioare, ține-te de un scaun. Stai pe un singur picior (celălalt e ridicat), ridică călcâiul cât poți de sus, apoi coboară încet. 2 serii de 10 repetări pe piciorul ales.",
      "intro": "Stai în picioare, ținându-te de un scaun. Stai pe un singur picior, iar celălalt ține-l ridicat. Ridică călcâiul cât poți de sus, apoi coboară încet. Două serii de zece repetări.",
      "view": "standing",
      "start": "crDownR",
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
            "cue": "Stai pe piciorul drept. Ridică călcâiul cât poți de sus.",
            "label": "Pe vârful piciorului drept",
            "pose": "crUpR",
            "move": 2.5,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Coboară încet.",
            "label": "Coboară încet",
            "pose": "crDownR",
            "move": 2.5,
            "hl": [
              "legL"
            ]
          }
        ],
        [
          {
            "cue": "Stai pe piciorul stâng. Ridică călcâiul cât poți de sus.",
            "label": "Pe vârful piciorului stâng",
            "pose": "crUpL",
            "move": 2.5,
            "hl": [
              "legR"
            ]
          },
          {
            "cue": "Coboară încet.",
            "label": "Coboară încet",
            "pose": "crDownL",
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
      "id": "go9",
      "title": "Ridicarea piciorului, culcat pe burtă",
      "sheet": "Reformulat după sursă: culcat pe burtă, cu picioarele întinse și capul pe brațe. Încordezi fesa și coapsa și ridici piciorul cât poți de sus, ținând 5 secunde. Cobori și relaxezi 2 secunde. Bazinul rămâne lipit de podea. 3 serii de 10 repetări, 4-5 zile pe săptămână. Aici redus la 2 serii de 10 repetări, ca programul să fie mai scurt (sursa: 3 serii de 10).",
      "plain": "Culcat pe burtă, capul pe brațe. Încordează fesa și coapsa și ridică un picior întins cât poți de sus, cu bazinul lipit de podea. Ține 5 secunde, coboară și relaxează 2 secunde. 2 serii de 10 repetări pe piciorul ales.",
      "intro": "Întinde-te pe burtă, cu capul pe brațe. Încordează fesa și coapsa și ridică un picior întins cât poți de sus, cu bazinul lipit de podea. Ține cinci secunde, apoi coboară și relaxează două secunde. Două serii de zece repetări.",
      "view": "supineTall",
      "start": "prFlat",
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
            "cue": "Încordează fesa și ridică piciorul drept întins. Bazinul rămâne pe podea. Ține cinci secunde.",
            "label": "Piciorul drept sus",
            "pose": "prLegR",
            "move": 3,
            "hold": 5,
            "hl": [
              "legR"
            ]
          },
          {
            "cue": "Coboară și relaxează două secunde.",
            "label": "Coboară și relaxează",
            "pose": "prFlat",
            "move": 2.5,
            "pause": 2,
            "hl": []
          }
        ],
        [
          {
            "cue": "Încordează fesa și ridică piciorul stâng întins. Bazinul rămâne pe podea. Ține cinci secunde.",
            "label": "Piciorul stâng sus",
            "pose": "prLegL",
            "move": 3,
            "hold": 5,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Coboară și relaxează două secunde.",
            "label": "Coboară și relaxează",
            "pose": "prFlat",
            "move": 2.5,
            "pause": 2,
            "hl": []
          }
        ]
      ]
    }
  ]
});
