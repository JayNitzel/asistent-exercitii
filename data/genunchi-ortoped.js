/* Genunchi · program de recuperare (12 exerciții).
 * Sursa: https://www.doctorortoped.ro/recuperare/program-recuperare-genunchi (descrieri reformulate).
 * Serii, repetări, ținere și pauze sunt cele din sursă. Fără greutăți (sursa propune 2-4 kg la gleznă, opțional).
 * Exercițiile cu „legSides" se pot face doar pe piciorul afectat (Setări › Genunchiul afectat). */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "genunchi-ortoped",
  "title": "Genunchi · program de recuperare",
  "group": "Exerciții pentru genunchi (din surse online)",
  "subtitle": "12 exerciții: 3 de întindere și 9 de întărire (sursa: doctorortoped.ro)",
  "note": "Program din surse online, nu de la terapeutul tău: confirmă-l cu medicul. Durează mult; poți face și exerciții separate.",
  "defaults": { "reps": 10, "rest": 10, "perDay": 1 },
  "tips": [
    "Încălzește-te 5-10 minute cu mișcare ușoară (mers sau bicicletă) înainte de exerciții.",
    "Ordinea din sursă: mai întâi întinderile, apoi exercițiile de întărire, iar la final repeți întinderile.",
    "În timpul exercițiilor nu ar trebui să simți durere. Dacă apare durere, oprește-te și cere părerea medicului sau a kinetoterapeutului.",
    "Dacă ai nevoie de mai mult efort, sursa propune greutăți la gleznă: începi cu aproximativ 2 kg și crești treptat spre 4 kg. Aici exercițiile sunt fără greutăți.",
    "Frecvența din sursă: întinderea tendonului lui Ahile și ridicarea pe vârfuri, 6-7 zile pe săptămână; celelalte exerciții, 4-5 zile pe săptămână.",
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
      "sides": ["Piciorul drept în spate.", "Piciorul stâng în spate."],
      "variants": [
        [
          { "cue": "Piciorul drept în spate, călcâiul pe podea. Împinge șoldurile spre perete, fără să arcuiești spatele. Ține treizeci de secunde.", "label": "Împinge șoldurile spre perete", "pose": "achA", "move": 3, "hold": 30, "hl": ["legL"] },
          { "cue": "Relaxează treizeci de secunde.", "label": "Relaxează", "pose": "achRA", "move": 2.5, "pause": 30, "hl": [] }
        ],
        [
          { "cue": "Piciorul stâng în spate, călcâiul pe podea. Împinge șoldurile spre perete, fără să arcuiești spatele. Ține treizeci de secunde.", "label": "Împinge șoldurile spre perete", "pose": "achB", "move": 3, "hold": 30, "hl": ["legR"] },
          { "cue": "Relaxează treizeci de secunde.", "label": "Relaxează", "pose": "achRB", "move": 2.5, "pause": 30, "hl": [] }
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
      "sides": ["Piciorul drept.", "Piciorul stâng."],
      "variants": [
        [
          { "cue": "Adu călcâiul drept spre fese și prinde glezna. Cealaltă mână pe spătar. Ține treizeci de secunde.", "label": "Călcâiul drept spre fese", "pose": "qsR", "move": 3.5, "hold": 30, "hl": ["legL", "armL"] },
          { "cue": "Eliberează piciorul.", "label": "Eliberează piciorul", "pose": "chairStand", "move": 2.5, "hl": [] }
        ],
        [
          { "cue": "Adu călcâiul stâng spre fese și prinde glezna. Cealaltă mână pe spătar. Ține treizeci de secunde.", "label": "Călcâiul stâng spre fese", "pose": "qsL", "move": 3.5, "hold": 30, "hl": ["legR", "armR"] },
          { "cue": "Eliberează piciorul.", "label": "Eliberează piciorul", "pose": "chairStand", "move": 2.5, "hl": [] }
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
      "sides": ["Piciorul drept.", "Piciorul stâng."],
      "variants": [
        [
          { "cue": "Ridică piciorul drept și prinde-l în spatele coapsei. Trage-l ușor spre cap, cu piciorul întins. Ține treizeci de secunde.", "label": "Piciorul drept spre cap", "pose": "hsR", "move": 3.5, "hold": 30, "hl": ["legR"] },
          { "cue": "Relaxează treizeci de secunde.", "label": "Relaxează", "pose": "hsRest", "move": 2.5, "pause": 30, "hl": [] }
        ],
        [
          { "cue": "Ridică piciorul stâng și prinde-l în spatele coapsei. Trage-l ușor spre cap, cu piciorul întins. Ține treizeci de secunde.", "label": "Piciorul stâng spre cap", "pose": "hsL", "move": 3.5, "hold": 30, "hl": ["legL"] },
          { "cue": "Relaxează treizeci de secunde.", "label": "Relaxează", "pose": "hsRest", "move": 2.5, "pause": 30, "hl": [] }
        ]
      ]
    },
    {
      "id": "go4",
      "title": "Genuflexiuni ușoare",
      "sheet": "Reformulat după sursă: în picioare, cu picioarele depărtate. Cu pieptul înainte, cobori coapsele cam 25 cm, ca și cum te-ai așeza pe un scaun, cu greutatea pe călcâie. Ții 5 secunde, apoi te ridici împingând în călcâie, fără să te apleci din trunchi. 3 serii de 10 repetări, 4-5 zile pe săptămână.",
      "plain": "În picioare, picioarele depărtate. Coboară cam 25 cm, ca și cum te-ai așeza pe un scaun, cu greutatea pe călcâie și pieptul înainte. Ține 5 secunde, apoi ridică-te împingând în călcâie, fără să te apleci din trunchi. 3 serii de 10 repetări.",
      "intro": "Stai în picioare, cu picioarele depărtate. Coboară cam douăzeci și cinci de centimetri, ca și cum te-ai așeza pe un scaun, cu greutatea pe călcâie. Ține cinci secunde, apoi ridică-te împingând în călcâie. Trei serii de zece repetări.",
      "view": "standing",
      "start": "sqUp",
      "reps": 10,
      "sets": 3,
      "steps": [
        { "cue": "Coboară ca și cum te-ai așeza pe un scaun, greutatea pe călcâie. Ține cinci secunde.", "label": "Coboară, greutatea pe călcâie", "pose": "sqDown", "move": 3, "hold": 5, "hl": ["legL", "legR"] },
        { "cue": "Împinge în călcâie și ridică-te.", "label": "Ridică-te", "pose": "sqUp", "move": 3, "hl": ["legL", "legR"] }
      ]
    },
    {
      "id": "go5",
      "title": "Flexia genunchiului, în picioare",
      "sheet": "Reformulat după sursă: în picioare, cu mâna pe spătarul unui scaun. Îndoaie genunchiul piciorului afectat și ridică călcâiul spre tavan cât poți de sus, fără durere. Ține 5 secunde, apoi relaxează. Genunchii apropiați. 3 serii de 10 repetări, 4-5 zile pe săptămână.",
      "plain": "În picioare, ține-te de un scaun. Îndoaie genunchiul și ridică călcâiul spre tavan cât poți de sus, fără durere, cu genunchii apropiați. Ține 5 secunde, apoi coboară. 3 serii de 10 repetări pe piciorul ales.",
      "intro": "Stai în picioare, ținându-te de spătarul scaunului. Îndoaie genunchiul și ridică călcâiul spre tavan cât poți de sus, fără durere, cu genunchii apropiați. Ține cinci secunde, apoi coboară. Trei serii de zece repetări.",
      "view": "standing",
      "start": "hcRestR",
      "reps": 10,
      "sets": 3,
      "legSides": true,
      "sides": ["Piciorul drept.", "Piciorul stâng."],
      "variants": [
        [
          { "cue": "Îndoaie genunchiul drept și ridică călcâiul cât poți de sus. Ține cinci secunde.", "label": "Călcâiul drept sus", "pose": "hcR", "move": 3, "hold": 5, "hl": ["legL"] },
          { "cue": "Coboară piciorul.", "label": "Coboară piciorul", "pose": "hcRestR", "move": 2.5, "hl": ["legL"] }
        ],
        [
          { "cue": "Îndoaie genunchiul stâng și ridică călcâiul cât poți de sus. Ține cinci secunde.", "label": "Călcâiul stâng sus", "pose": "hcL", "move": 3, "hold": 5, "hl": ["legR"] },
          { "cue": "Coboară piciorul.", "label": "Coboară piciorul", "pose": "hcRestR", "move": 2.5, "hl": ["legR"] }
        ]
      ]
    },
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
      "sides": ["Piciorul drept.", "Piciorul stâng."],
      "variants": [
        [
          { "cue": "Stai pe piciorul drept. Ridică călcâiul cât poți de sus.", "label": "Pe vârful piciorului drept", "pose": "crUpR", "move": 2.5, "hl": ["legL"] },
          { "cue": "Coboară încet.", "label": "Coboară încet", "pose": "crDownR", "move": 2.5, "hl": ["legL"] }
        ],
        [
          { "cue": "Stai pe piciorul stâng. Ridică călcâiul cât poți de sus.", "label": "Pe vârful piciorului stâng", "pose": "crUpL", "move": 2.5, "hl": ["legR"] },
          { "cue": "Coboară încet.", "label": "Coboară încet", "pose": "crDownL", "move": 2.5, "hl": ["legR"] }
        ]
      ]
    },
    {
      "id": "go7",
      "title": "Extensia genunchiului, așezat",
      "sheet": "Reformulat după sursă: așezat pe un scaun, cu spatele drept. Încordează mușchii coapsei și ridică piciorul afectat cât poți de sus, ținând mușchii încordați 5 secunde. Relaxează și coboară piciorul pe podea. Nu legăna piciorul și nu-l forța dincolo de limita fără durere. 3 serii de 10 repetări, 4-5 zile pe săptămână.",
      "plain": "Așezat pe scaun, cu spatele drept. Încordează coapsa și ridică un picior întins cât poți de sus, fără să-l legeni. Ține 5 secunde, apoi coboară. 3 serii de 10 repetări pe piciorul ales.",
      "intro": "Stai pe scaun, cu spatele drept. Încordează coapsa și ridică un picior cât poți de sus, fără să-l legeni. Ține cinci secunde, apoi coboară-l pe podea. Trei serii de zece repetări.",
      "view": "seatedWide",
      "start": "seW",
      "reps": 10,
      "sets": 3,
      "legSides": true,
      "sides": ["Piciorul drept.", "Piciorul stâng."],
      "variants": [
        [
          { "cue": "Încordează coapsa și ridică piciorul drept întins. Ține cinci secunde.", "label": "Piciorul drept sus", "pose": "seExtR", "move": 3, "hold": 5, "hl": ["legL"] },
          { "cue": "Coboară piciorul pe podea.", "label": "Coboară piciorul", "pose": "seW", "move": 2.5, "hl": [] }
        ],
        [
          { "cue": "Încordează coapsa și ridică piciorul stâng întins. Ține cinci secunde.", "label": "Piciorul stâng sus", "pose": "seExtL", "move": 3, "hold": 5, "hl": ["legR"] },
          { "cue": "Coboară piciorul pe podea.", "label": "Coboară piciorul", "pose": "seW", "move": 2.5, "hl": [] }
        ]
      ]
    },
    {
      "id": "go8",
      "title": "Ridicarea piciorului întins, culcat pe spate",
      "sheet": "Reformulat după sursă (titlul spune culcat pe spate, descrierea de pe pagină vorbește despre sprijin pe coate; aici am ales varianta culcat pe spate): piciorul afectat e întins, celălalt genunchi e îndoit cu talpa pe podea. Încordezi coapsa și ridici piciorul vreo 15-20 cm. Ții 5 secunde, apoi cobori și relaxezi. Fără să încordezi gâtul sau umerii. 3 serii de 10 repetări, 4-5 zile pe săptămână.",
      "plain": "Culcat pe spate, un picior întins și celălalt genunchi îndoit, cu talpa pe podea. Încordează coapsa și ridică piciorul întins cam 15-20 cm. Ține 5 secunde, apoi coboară. 3 serii de 10 repetări pe piciorul ales.",
      "intro": "Întinde-te pe spate, cu un picior întins și celălalt genunchi îndoit, cu talpa pe podea. Încordează coapsa și ridică piciorul întins cam cincisprezece, douăzeci de centimetri. Ține cinci secunde, apoi coboară și relaxează. Trei serii de zece repetări.",
      "view": "supine",
      "start": "slrRestR",
      "reps": 10,
      "sets": 3,
      "legSides": true,
      "sides": ["Piciorul drept.", "Piciorul stâng."],
      "variants": [
        [
          { "cue": "Încordează coapsa și ridică piciorul drept întins, la cincisprezece, douăzeci de centimetri. Ține cinci secunde.", "label": "Piciorul drept ridicat", "pose": "slrR", "move": 3, "hold": 5, "hl": ["legR"] },
          { "cue": "Coboară și relaxează.", "label": "Coboară și relaxează", "pose": "slrRestR", "move": 3, "hl": [] }
        ],
        [
          { "cue": "Încordează coapsa și ridică piciorul stâng întins, la cincisprezece, douăzeci de centimetri. Ține cinci secunde.", "label": "Piciorul stâng ridicat", "pose": "slrL", "move": 3, "hold": 5, "hl": ["legL"] },
          { "cue": "Coboară și relaxează.", "label": "Coboară și relaxează", "pose": "slrRestL", "move": 3, "hl": [] }
        ]
      ]
    },
    {
      "id": "go9",
      "title": "Ridicarea piciorului, culcat pe burtă",
      "sheet": "Reformulat după sursă: culcat pe burtă, cu picioarele întinse și capul pe brațe. Încordezi fesa și coapsa și ridici piciorul cât poți de sus, ținând 5 secunde. Cobori și relaxezi 2 secunde. Bazinul rămâne lipit de podea. 3 serii de 10 repetări, 4-5 zile pe săptămână.",
      "plain": "Culcat pe burtă, capul pe brațe. Încordează fesa și coapsa și ridică un picior întins cât poți de sus, cu bazinul lipit de podea. Ține 5 secunde, coboară și relaxează 2 secunde. 3 serii de 10 repetări pe piciorul ales.",
      "intro": "Întinde-te pe burtă, cu capul pe brațe. Încordează fesa și coapsa și ridică un picior întins cât poți de sus, cu bazinul lipit de podea. Ține cinci secunde, apoi coboară și relaxează două secunde. Trei serii de zece repetări.",
      "view": "supineTall",
      "start": "prFlat",
      "reps": 10,
      "sets": 3,
      "legSides": true,
      "sides": ["Piciorul drept.", "Piciorul stâng."],
      "variants": [
        [
          { "cue": "Încordează fesa și ridică piciorul drept întins. Bazinul rămâne pe podea. Ține cinci secunde.", "label": "Piciorul drept sus", "pose": "prLegR", "move": 3, "hold": 5, "hl": ["legR"] },
          { "cue": "Coboară și relaxează două secunde.", "label": "Coboară și relaxează", "pose": "prFlat", "move": 2.5, "pause": 2, "hl": [] }
        ],
        [
          { "cue": "Încordează fesa și ridică piciorul stâng întins. Bazinul rămâne pe podea. Ține cinci secunde.", "label": "Piciorul stâng sus", "pose": "prLegL", "move": 3, "hold": 5, "hl": ["legL"] },
          { "cue": "Coboară și relaxează două secunde.", "label": "Coboară și relaxează", "pose": "prFlat", "move": 2.5, "pause": 2, "hl": [] }
        ]
      ]
    },
    {
      "id": "go10",
      "title": "Abducția șoldului, culcat pe o parte",
      "sheet": "Reformulat după sursă: culcat pe o parte, cu piciorul afectat deasupra, iar cel de jos îndoit, ca sprijin. Întinde piciorul de sus și ridică-l la aproximativ 45 de grade. Ține 5 secunde, apoi coboară încet și relaxează 2 secunde. Nu răsuci piciorul ca să urci mai sus. 3 serii de 20 de repetări, 4-5 zile pe săptămână.",
      "plain": "Culcat pe o parte, piciorul ales deasupra, iar cel de jos îndoit. Ridică piciorul de sus, întins, la aproximativ 45 de grade, fără să răsucești piciorul. Ține 5 secunde, coboară încet și relaxează 2 secunde. 3 serii de 20 de repetări. Vederea e din fața sau din spatele persoanei.",
      "intro": "Întinde-te pe o parte, cu piciorul ales deasupra, iar piciorul de jos îndoit. Ridică piciorul de sus, întins, la aproximativ patruzeci și cinci de grade. Ține cinci secunde, apoi coboară încet și relaxează două secunde. Trei serii de douăzeci de repetări.",
      "view": "supineTall",
      "start": "lsRest",
      "reps": 20,
      "sets": 3,
      "legSides": true,
      "sides": ["Culcat pe partea stângă, piciorul drept sus.", "Culcat pe partea dreaptă, piciorul stâng sus."],
      "variants": [
        [
          { "cue": "Ridică piciorul de sus, întins, la patruzeci și cinci de grade. Ține cinci secunde.", "label": "Piciorul de sus ridicat", "pose": "lsAbd", "move": 3, "hold": 5, "hl": ["legL"] },
          { "cue": "Coboară încet și relaxează.", "label": "Coboară și relaxează", "pose": "lsRest", "move": 2.5, "pause": 2, "hl": [] }
        ],
        [
          { "cue": "Ridică piciorul de sus, întins, la patruzeci și cinci de grade. Ține cinci secunde.", "label": "Piciorul de sus ridicat", "pose": "lsAbd", "move": 3, "hold": 5, "hl": ["legL"] },
          { "cue": "Coboară încet și relaxează.", "label": "Coboară și relaxează", "pose": "lsRest", "move": 2.5, "pause": 2, "hl": [] }
        ]
      ]
    },
    {
      "id": "go11",
      "title": "Adducția șoldului, culcat pe o parte",
      "sheet": "Reformulat după sursă: culcat pe partea piciorului afectat, cu ambele picioare întinse. Îndoaie piciorul de sus și așază-l peste cel de jos. Ridică piciorul afectat (cel de jos) cam 15-20 cm. Ține 5 secunde, coboară încet și relaxează 2 secunde. O mână pe podea în fața abdomenului, ca să nu aluneci înainte. 3 serii de 20 de repetări, 4-5 zile pe săptămână.",
      "plain": "Culcat pe partea piciorului ales (acesta rămâne jos). Îndoaie piciorul de sus și așază-l peste cel de jos, cu o mână pe podea în fața abdomenului. Ridică piciorul de jos cam 15-20 cm. Ține 5 secunde, coboară și relaxează 2 secunde. 3 serii de 20 de repetări.",
      "intro": "Întinde-te pe partea piciorului ales, care rămâne jos. Îndoaie piciorul de sus și așază-l peste cel de jos, cu o mână pe podea în fața abdomenului. Ridică piciorul de jos cam cincisprezece, douăzeci de centimetri. Ține cinci secunde, apoi coboară și relaxează două secunde. Trei serii de douăzeci de repetări.",
      "view": "supineTall",
      "start": "lsAdd0",
      "reps": 20,
      "sets": 3,
      "legSides": true,
      "sides": ["Culcat pe partea dreaptă, piciorul drept jos.", "Culcat pe partea stângă, piciorul stâng jos."],
      "variants": [
        [
          { "cue": "Ridică piciorul de jos, întins, cam cincisprezece, douăzeci de centimetri. Ține cinci secunde.", "label": "Piciorul de jos ridicat", "pose": "lsAdd1", "move": 3, "hold": 5, "hl": ["legR"] },
          { "cue": "Coboară încet și relaxează.", "label": "Coboară și relaxează", "pose": "lsAdd0", "move": 2.5, "pause": 2, "hl": [] }
        ],
        [
          { "cue": "Ridică piciorul de jos, întins, cam cincisprezece, douăzeci de centimetri. Ține cinci secunde.", "label": "Piciorul de jos ridicat", "pose": "lsAdd1", "move": 3, "hold": 5, "hl": ["legR"] },
          { "cue": "Coboară încet și relaxează.", "label": "Coboară și relaxează", "pose": "lsAdd0", "move": 2.5, "pause": 2, "hl": [] }
        ]
      ]
    },
    {
      "id": "go12",
      "title": "Presa cu bandă elastică",
      "sheet": "Reformulat după sursă: așezat pe podea, cu coatele îndoite. Pune mijlocul unei benzi elastice sub talpa piciorului afectat și ține capetele în mâini. Încordează coapsa și adu genunchiul spre piept, apoi întinde piciorul, împingând în bandă. Ține 2 secunde, relaxează și adu talpa pe podea. Abdomenul rămâne încordat. 3 serii de 10 repetări, 4-5 zile pe săptămână (fără greutăți la gleznă pentru acest exercițiu).",
      "plain": "Așezat pe podea, cu banda elastică sub talpa piciorului ales și capetele în mâini. Adu genunchiul spre piept, apoi întinde piciorul împingând în bandă. Ține 2 secunde, relaxează. Abdomenul încordat. 3 serii de 10 repetări. Ai nevoie de o bandă elastică.",
      "intro": "Stai pe podea, cu banda elastică sub talpa piciorului ales și capetele în mâini. Adu genunchiul spre piept, apoi întinde piciorul, împingând în bandă. Ține două secunde, apoi relaxează. Ține abdomenul încordat. Trei serii de zece repetări.",
      "view": "floorSit",
      "start": "lpInR",
      "reps": 10,
      "sets": 3,
      "legSides": true,
      "sides": ["Piciorul drept.", "Piciorul stâng."],
      "variants": [
        [
          { "cue": "Adu genunchiul drept spre piept.", "label": "Genunchiul spre piept", "pose": "lpInR", "move": 2.5, "hl": ["legL"] },
          { "cue": "Întinde piciorul, împingând în bandă. Ține două secunde.", "label": "Împinge în bandă", "pose": "lpOutR", "move": 2.5, "hold": 2, "hl": ["legL"] }
        ],
        [
          { "cue": "Adu genunchiul stâng spre piept.", "label": "Genunchiul spre piept", "pose": "lpInL", "move": 2.5, "hl": ["legR"] },
          { "cue": "Întinde piciorul, împingând în bandă. Ține două secunde.", "label": "Împinge în bandă", "pose": "lpOutL", "move": 2.5, "hold": 2, "hl": ["legR"] }
        ]
      ]
    }
  ]
});
