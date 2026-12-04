/* Exerciții pentru coloana toracală (fișă tipărită, 5 exerciții).
 * Repetările, seriile și duratele sunt cele din fișă. */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "toracala",
  "title": "Coloana toracală",
  "group": "Exerciții pe segmente ale coloanei (fișe)",
  "subtitle": "Mobilizări și stretching pentru spatele superior",
  "note": "Repetările, seriile și timpii sunt cele din fișă.",
  "defaults": { "reps": 10, "rest": 10, "perDay": 2 },
  "phrases": {
    "repFirst": "Repetarea {n} din {N}.",
    "repN": "Repetarea {n}.",
    "repLast": "Ultima repetare.",
    "setN": "Seria {n} din {N}.",
    "setRest": "Pauză între serii, {T} secunde.",
    "exIntro": "Exercițiul {i}. {title}. {intro}",
    "exDone": "Bine! Exercițiul este terminat.",
    "rest": "Pauză, {T} secunde. Urmează: {next}.",
    "phaseDone": "Ai terminat exercițiile pentru coloana toracală. Bravo!",
    "test": "Bună! Eu sunt vocea ta pentru exerciții. Să începem."
  },
  "exercises": [
    {
      "id": "th1",
      "title": "Mobilizări de coloană toracală din șezut",
      "sheet": "Rolul acestui exercițiu este de a reduce durerile de coloană toracală. Din poziția așezat pe un scaun cu spătar redus, se poziționează mâinile la ceafă și se efectuează o inspirație în aplecare ușoară spre înainte. Apoi se vor face extensii de trunchi cu șezutul lipit de spătarul scaunului, pe durata unei expirații. Coatele se vor conduce permanent în direcția înapoi-sus. (2 serii x 10 repetări)",
      "plain": "Așezat pe un scaun cu spătar redus, mâinile la ceafă. Inspiră și apleacă-te ușor înainte. Apoi expiră și extinde trunchiul înapoi, cu șezutul lipit de spătar. Coatele merg mereu înapoi și în sus. 2 serii de 10 repetări.",
      "intro": "Stai pe un scaun cu spătar redus, cu mâinile la ceafă. Inspiră și apleacă-te ușor înainte. Apoi expiră și extinde trunchiul înapoi, cu șezutul lipit de spătar. Coatele merg mereu înapoi și în sus. Două serii de zece repetări.",
      "view": "seated",
      "start": "nUpright",
      "reps": 10,
      "sets": 2,
      "steps": [
        { "cue": "Mâinile la ceafă. Inspiră și apleacă-te ușor înainte.", "label": "Inspiră, apleacă-te ușor", "pose": "nFwd", "move": 3, "hl": ["back"] },
        { "cue": "Expiră și extinde trunchiul înapoi. Coatele în spate și în sus.", "label": "Expiră, extinde trunchiul", "pose": "nExt", "move": 3.5, "hl": ["back"] }
      ]
    },
    {
      "id": "th2",
      "title": "Mobilizări de omoplat din poziție verticală",
      "sheet": "Rolul acestui exercițiu este de a reduce durerile toracice și de a îmbunătăți postura. Cu brațele ridicate la 90 de grade, inspirând, se realizează împingerea ansamblului brațelor spre înainte, depărtând în același timp omoplatul de coloană. Apoi se efectuează mișcarea inversă, cu brațele întinse spre înainte, încercând apropierea omoplaților de coloană, pe parcursul unei expirații. (2 serii x 5 repetări)",
      "plain": "În picioare, brațele ridicate înainte la 90 de grade. Inspiră și împinge brațele înainte, depărtând omoplații de coloană. Apoi expiră și apropie omoplații de coloană, cu brațele tot întinse. 2 serii de 5 repetări.",
      "intro": "Stai în picioare, cu brațele ridicate înainte, la nouăzeci de grade. Inspiră și împinge brațele înainte, depărtând omoplații de coloană. Apoi expiră și apropie omoplații de coloană, cu brațele tot întinse. Două serii de cinci repetări.",
      "view": "standing",
      "start": "scapIn",
      "reps": 5,
      "sets": 2,
      "steps": [
        { "cue": "Inspiră și împinge brațele înainte, depărtând omoplații de coloană.", "label": "Inspiră, brațele înainte", "pose": "scapOut", "move": 3.5, "hl": ["armL", "armR", "back"] },
        { "cue": "Expiră și apropie omoplații de coloană, brațele rămân întinse.", "label": "Expiră, omoplații împreună", "pose": "scapIn", "move": 3.5, "hl": ["armL", "armR", "back"] }
      ]
    },
    {
      "id": "th3",
      "title": "Stretching pentru marele dorsal",
      "sheet": "Rolul acestui exercițiu este de a reduce durerile de coloană toracală. Din poziția așezat pe un scaun cu spătar redus, se poziționează mâinile la ceafă și se efectuează o inspirație în aplecare ușoară spre înainte. Apoi se vor face extensii de trunchi cu șezutul lipit de spătarul scaunului, pe durata unei expirații. Coatele se vor conduce permanent în direcția înapoi-sus. (1 serie x 5 repetări pe partea dreaptă, 1 serie x 5 repetări pe partea stângă; 5 secunde / repetare)",
      "plain": "ATENȚIE: textul tipărit în fișă la acest exercițiu repetă exercițiul 1. Aici am urmat titlul și desenele: așezat, ridică un braț deasupra capului și înclină trunchiul spre partea opusă, ca să întinzi mușchiul mare dorsal. Ține 5 secunde. 5 repetări pe fiecare parte. Confirmă varianta cu terapeutul. Vederea e din spate: stânga ta este stânga ecranului.",
      "intro": "Stai pe un scaun. Ridică un braț deasupra capului și înclină trunchiul spre partea opusă, ca să întinzi mușchiul mare dorsal. Ține cinci secunde. Cinci repetări pe fiecare parte.",
      "view": "backSeatTall",
      "start": "bsLatStrC",
      "reps": 5,
      "sets": 1,
      "sides": ["Partea dreaptă.", "Partea stângă."],
      "variants": [
        [
          { "cue": "Ridică brațul drept deasupra capului și înclină trunchiul spre stânga, inspirând. Ține cinci secunde, expirând.", "label": "Brațul drept sus, înclină spre stânga", "pose": "bsLatStrR", "via": ["bsStrR1", "bsStrR2", "bsStrR3"], "move": 3.5, "hold": 5, "hl": ["armR", "back"] },
          { "cue": "Revino.", "label": "Revino", "pose": "bsLatStrC", "via": ["bsStrR3", "bsStrR2", "bsStrR1"], "move": 3, "hl": [] }
        ],
        [
          { "cue": "Ridică brațul stâng deasupra capului și înclină trunchiul spre dreapta, inspirând. Ține cinci secunde, expirând.", "label": "Brațul stâng sus, înclină spre dreapta", "pose": "bsLatStrL", "via": ["bsStrL1", "bsStrL2", "bsStrL3"], "move": 3.5, "hold": 5, "hl": ["armL", "back"] },
          { "cue": "Revino.", "label": "Revino", "pose": "bsLatStrC", "via": ["bsStrL3", "bsStrL2", "bsStrL1"], "move": 3, "hl": [] }
        ]
      ]
    },
    {
      "id": "th4",
      "title": "Rotații de trunchi din alungire laterală",
      "sheet": "Rolul acestui exercițiu este acela de a îmbunătăți mobilitatea și de a reduce durerile toracice. Din poziția de alungire laterală pe partea stângă, sprijinind piciorul drept cu o pernă, se vor apropia palmele în flexie, la 90 de grade. Se va ridica palma dreaptă și se va deschide, privind-o cu capul până la nivelul maxim permis al mobilității. Se va bloca bazinul cu palma stângă, în timpul realizării mișcării de rotație spre dreapta. (2 serii x 10 repetări pe partea dreaptă, 2 serii x 10 repetări pe partea stângă)",
      "plain": "Întins pe o parte, cu genunchii îndoiți și o pernă între ei, brațele întinse înainte cu palmele împreunate. Ridică palma de sus și deschide brațul în spate, privind-o cu capul, cât permite mobilitatea. Cu cealaltă palmă ții bazinul pe loc. Vederea e de sus. 2 serii de 10 repetări pe fiecare parte.",
      "intro": "Întinde-te pe o parte, cu genunchii îndoiți și o pernă între ei, cu brațele întinse înainte, palmele împreunate. Ridică palma de sus și deschide brațul în spate, privind-o cu capul, cât permite mobilitatea. Cu cealaltă palmă ții bazinul pe loc. Două serii de zece repetări pe fiecare parte.",
      "view": "lieView",
      "start": "lieClosedR",
      "reps": 10,
      "sets": 2,
      "sides": ["Pe partea stângă, rotație spre dreapta.", "Pe partea dreaptă, rotație spre stânga."],
      "variants": [
        [
          { "cue": "Ridică palma dreaptă și deschide brațul spre dreapta, privind-o cu capul. Expiră.", "label": "Brațul drept se deschide", "pose": "lieOpenR", "move": 4, "hl": ["armL", "head"] },
          { "cue": "Revino, palmele împreunate.", "label": "Revino, palmele împreunate", "pose": "lieClosedR", "move": 3.5, "hl": [] }
        ],
        [
          { "cue": "Ridică palma stângă și deschide brațul spre stânga, privind-o cu capul. Expiră.", "label": "Brațul stâng se deschide", "pose": "lieOpenL", "move": 4, "hl": ["armL", "head"] },
          { "cue": "Revino, palmele împreunate.", "label": "Revino, palmele împreunate", "pose": "lieClosedL", "move": 3.5, "hl": [] }
        ]
      ]
    },
    {
      "id": "th5",
      "title": "Mobilizări din alungire dorsală, cu rulou",
      "sheet": "Rolul acestui exercițiu este de a îmbunătăți postura. Se rulează un prosop mare și se formează un sul care se așază sub omoplați. Din poziția alungit pe spate, cu ambele tălpi sprijinite pe sol și picioarele flexate, se ridică brațele, se realizează extensii ale acestora, păstrând cât mai mult zona lombară așezată pe suprafața de sprijin. Pe parcursul derulării brațelor pe spate, se efectuează o expirație. (2 serii x 10 repetări)",
      "plain": "Rulează un prosop mare într-un sul și pune-l sub omoplați. Culcat pe spate, genunchii îndoiți, tălpile pe sol: ridică brațele, apoi du-le în spate, deasupra capului, expirând, cu zona lombară pe podea. 2 serii de 10 repetări.",
      "intro": "Rulează un prosop mare într-un sul și pune-l sub omoplați. Întins pe spate, cu genunchii îndoiți și tălpile pe sol, ridică brațele. Apoi du-le în spate, deasupra capului, expirând. Păstrează zona lombară pe podea. Două serii de zece repetări.",
      "view": "supineTall",
      "start": "rollUp",
      "reps": 10,
      "sets": 2,
      "steps": [
        { "cue": "Expiră și du brațele în spate, deasupra capului.", "label": "Expiră, brațele în spate", "pose": "rollOver", "move": 4, "hl": ["armL", "armR"] },
        { "cue": "Inspiră și revino cu brațele sus.", "label": "Inspiră, brațele sus", "pose": "rollUp", "move": 3.5, "hl": ["armL", "armR"] }
      ]
    }
  ]
});
