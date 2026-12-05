/* Exerciții pentru coloana lombară (fișă tipărită, 5 exerciții).
 * Repetările, seriile și duratele sunt cele din fișă. */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "lombara",
  "title": "Coloana lombară",
  "group": "Exerciții pe segmente ale coloanei (fișe)",
  "subtitle": "Întindere și mobilizări pentru zona lombară",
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
    "phaseDone": "Ai terminat exercițiile pentru coloana lombară. Bravo!",
    "test": "Bună! Eu sunt vocea ta pentru exerciții. Să începem."
  },
  "exercises": [
    {
      "id": "lb1",
      "title": "Întindere pentru mușchii flexori ai coapsei",
      "sheet": "Rolul acestui exercițiu este de a reduce durerile lombare. Din menținerea corpului în poziție verticală, se va realiza o fandare spre înainte pe piciorul stâng, cu vârfurile picioarelor paralele. Din această poziție, urmează 3 faze: a. brațul drept se ridică până la 180 de grade și începe procesul de inspirație; b. trunchiul se înclină spre partea stângă, în timp ce începe procesul de expirație; c. se realizează o rotație moderată și se păstrează această poziție 5 secunde, dând aerul afară. (2 serii x 5 repetări pe partea dreaptă, 2 serii x 5 repetări pe partea stângă; 5 secunde / repetare)",
      "plain": "În picioare, fă o fandare înainte cu un picior. Ridică brațul de partea piciorului din spate deasupra capului (inspiră), înclină trunchiul spre partea piciorului din față (expiră) și rotește-l moderat. Ține 5 secunde. Vederea e din lateral, deci înclinarea laterală nu se vede.",
      "intro": "Stai în picioare. Fă o fandare înainte cu piciorul stâng, cu vârfurile picioarelor paralele. Ridică brațul drept deasupra capului, inspirând. Înclină trunchiul spre stânga, expirând, cu o rotație moderată. Ține cinci secunde. Două serii de cinci repetări pe fiecare parte.",
      "view": "lunge",
      "view2": "backUpper",
      "hlSwap2": true,
      "poses2": { "lStand": "bkLS0", "lgA1": "bkLS1", "lgA2": "bkLS2", "lgA3": "bkLS3", "lgA4": "bkLS4", "lungeA": "bkLSD", "lungeAUp": "bkLSUpA", "lungeAU1": "bkLSUpAc1", "lungeAU2": "bkLSUpAc2", "lungeAU3": "bkLSUpAc3", "lungeAHold": "bkLSHoldA", "lgB1": "bkLS1", "lgB2": "bkLS2", "lgB3": "bkLS3", "lgB4": "bkLS4", "lungeB": "bkLSD", "lungeBUp": "bkLSUpB", "lungeBU1": "bkLSUpBc1", "lungeBU2": "bkLSUpBc2", "lungeBU3": "bkLSUpBc3", "lungeBHold": "bkLSHoldB" },
      "start": "lStand",
      "reps": 5,
      "sets": 2,
      "sides": ["Partea dreaptă.", "Partea stângă."],
      "variants": [
        [
          { "cue": "Fandare înainte pe piciorul stâng, vârfurile picioarelor paralele.", "label": "Fandare pe piciorul stâng", "pose": "lungeA", "via": ["lgA1", "lgA2", "lgA3", "lgA4"], "move": 4.5, "hl": ["legL", "legR"] },
          { "cue": "Ridică brațul drept deasupra capului, inspirând.", "label": "Brațul drept sus, inspiră", "pose": "lungeAUp", "via": ["lungeAU1", "lungeAU2", "lungeAU3"], "move": 3.5, "hl": ["armL"] },
          { "cue": "Înclină trunchiul spre stânga și rotește-l moderat, expirând. Ține cinci secunde.", "label": "Înclină spre stânga, ține", "pose": "lungeAHold", "move": 3, "hold": 5, "hl": ["armL", "back"] },
          { "cue": "Revino în picioare.", "label": "Revino în picioare", "pose": "lStand", "via": ["lungeAU3", "lungeAU2", "lungeAU1", "lgA4", "lgA3", "lgA2", "lgA1"], "move": 4.5, "hl": [] }
        ],
        [
          { "cue": "Fandare înainte pe piciorul drept, vârfurile picioarelor paralele.", "label": "Fandare pe piciorul drept", "pose": "lungeB", "via": ["lgB1", "lgB2", "lgB3", "lgB4"], "move": 4.5, "hl": ["legL", "legR"] },
          { "cue": "Ridică brațul stâng deasupra capului, inspirând.", "label": "Brațul stâng sus, inspiră", "pose": "lungeBUp", "via": ["lungeBU1", "lungeBU2", "lungeBU3"], "move": 3.5, "hl": ["armR"] },
          { "cue": "Înclină trunchiul spre dreapta și rotește-l moderat, expirând. Ține cinci secunde.", "label": "Înclină spre dreapta, ține", "pose": "lungeBHold", "move": 3, "hold": 5, "hl": ["armR", "back"] },
          { "cue": "Revino în picioare.", "label": "Revino în picioare", "pose": "lStand", "via": ["lungeBU3", "lungeBU2", "lungeBU1", "lgB4", "lgB3", "lgB2", "lgB1"], "move": 4.5, "hl": [] }
        ]
      ]
    },
    {
      "id": "lb2",
      "title": "Întindere pentru mușchii fesieri",
      "sheet": "Rolul acestui exercițiu este de a relaxa musculatura fesierilor și de a reduce durerile lombare. Din poziția așezat, se prinde glezna dreaptă cu mâna stângă și se așază peste genunchiul stâng, cu palma dreaptă peste genunchiul drept. Din această poziție, se va efectua o aplecare a trunchiului înainte, păstrând coloana lombară dreaptă. Se păstrează poziția de tensiune maximă pentru 5 secunde. (2 serii x 5 repetări pe partea dreaptă, 2 serii x 5 repetări pe partea stângă; 5 secunde / repetare)",
      "plain": "Așezat, prinde glezna unui picior și așaz-o peste genunchiul opus. Apleacă trunchiul înainte, cu coloana lombară dreaptă, până simți întinderea în fese. Ține 5 secunde. Apoi cealaltă parte. Vederea e din față: stânga ecranului este dreapta ta.",
      "intro": "Stai pe scaun. Prinde glezna dreaptă cu mâna stângă și așaz-o peste genunchiul stâng, cu palma dreaptă pe genunchiul drept. Apleacă trunchiul înainte, cu coloana lombară dreaptă. Ține cinci secunde. Două serii de cinci repetări pe fiecare parte.",
      "view": "frontSeat",
      "start": "frUp",
      "reps": 5,
      "sets": 2,
      "sides": ["Partea dreaptă.", "Partea stângă."],
      "variants": [
        [
          { "cue": "Glezna dreaptă peste genunchiul stâng, cu mâna stângă. Palma dreaptă pe genunchiul drept.", "label": "Glezna peste genunchiul opus", "pose": "frCrossA", "move": 3.5, "hl": ["legL"] },
          { "cue": "Apleacă trunchiul înainte, cu coloana lombară dreaptă. Ține cinci secunde.", "label": "Apleacă-te, spatele drept", "pose": "frCrossBend", "move": 3.5, "hold": 5, "hl": ["legL", "back"] },
          { "cue": "Revino drept.", "label": "Revino drept", "pose": "frUp", "move": 3, "hl": [] }
        ],
        [
          { "cue": "Glezna stângă peste genunchiul drept, cu mâna dreaptă. Palma stângă pe genunchiul stâng.", "label": "Glezna peste genunchiul opus", "pose": "frCrossB", "move": 3.5, "hl": ["legR"] },
          { "cue": "Apleacă trunchiul înainte, cu coloana lombară dreaptă. Ține cinci secunde.", "label": "Apleacă-te, spatele drept", "pose": "frCrossBendB", "move": 3.5, "hold": 5, "hl": ["legR", "back"] },
          { "cue": "Revino drept.", "label": "Revino drept", "pose": "frUp", "move": 3, "hl": [] }
        ]
      ]
    },
    {
      "id": "lb3",
      "title": "Pisica furioasă",
      "sheet": "Rolul acestui exercițiu este de a reduce durerile de coloană vertebrală produse de munca în poziția așezat. Din poziție de patrupedie, se va realiza o flexie globală de coloană vertebrală, corelată cu procesul de inspirație, iar apoi se va efectua o extensie globală, corelată cu procesul de expirație. (2 serii x 10 repetări)",
      "plain": "Din patru labe, inspiră și curbează coloana în sus (spatele rotund), apoi expiră și curbează-o în jos. 2 serii de 10 repetări.",
      "intro": "Din patru labe, inspiră și curbează coloana în sus, ca o pisică furioasă. Apoi expiră și curbează coloana în jos. Două serii de zece repetări.",
      "view": "quad",
      "start": "quad",
      "reps": 10,
      "sets": 2,
      "steps": [
        { "cue": "Inspiră și curbează coloana în sus.", "label": "Inspiră, spatele rotund", "pose": "cat", "move": 3.5, "hl": ["back"] },
        { "cue": "Expiră și curbează coloana în jos.", "label": "Expiră, spatele arcuit", "pose": "cow", "move": 3.5, "hl": ["back"] }
      ]
    },
    {
      "id": "lb4",
      "title": "Super man",
      "sheet": "Rolul acestui exercițiu este de a crește forța musculaturii profunde ce stabilizează coloana vertebrală. Din poziția de patrupedie, se realizează întinderea brațului drept spre înainte și a piciorului stâng înapoi, în mod simultan. În tot acest timp, trunchiul se va menține paralel cu solul, fără a se arcui zona lombară. (2 serii x 5 repetări: piciorul drept și mâna stângă / piciorul stâng și mâna dreaptă)",
      "plain": "Din patru labe, întinde în același timp un braț înainte și piciorul opus înapoi. Trunchiul rămâne paralel cu solul, fără să arcuiești zona lombară. Apoi cu brațul și piciorul opuse.",
      "intro": "Din patru labe, întinde în același timp un braț înainte și piciorul opus înapoi. Ține trunchiul paralel cu solul, fără să arcuiești zona lombară. Două serii de cinci repetări pentru fiecare combinație.",
      "view": "quad",
      "start": "quad",
      "reps": 5,
      "sets": 2,
      "sides": ["Piciorul drept și mâna stângă.", "Piciorul stâng și mâna dreaptă."],
      "variants": [
        [
          { "cue": "Întinde brațul stâng înainte și piciorul drept înapoi, în același timp. Trunchiul rămâne paralel cu solul.", "label": "Brațul stâng și piciorul drept", "pose": "bdLArmRLeg", "move": 3, "hl": ["armL", "legR"] },
          { "cue": "Revino în patru labe.", "label": "Revino în patru labe", "pose": "quad", "move": 3, "hl": [] }
        ],
        [
          { "cue": "Întinde brațul drept înainte și piciorul stâng înapoi, în același timp. Trunchiul rămâne paralel cu solul.", "label": "Brațul drept și piciorul stâng", "pose": "bdRArmLLeg", "move": 3, "hl": ["armR", "legL"] },
          { "cue": "Revino în patru labe.", "label": "Revino în patru labe", "pose": "quad", "move": 3, "hl": [] }
        ]
      ]
    },
    {
      "id": "lb5",
      "title": "Detensionări lombare",
      "sheet": "Rolul acestui exercițiu este de a reduce durerile lombare. Poziția de start este de alungire pe partea dorsală, cu capul sprijinit pe o pernă și tălpile așezate pe sol. Un picior rămâne sprijinit pe sol, în timp ce piciorul opus se va prinde cu ambele brațe, pe parcursul unei inspirații. Piciorul se va trage către piept, expirând pe parcursul cursei. (2 serii x 5 repetări pe partea dreaptă, 2 serii x 5 repetări pe partea stângă)",
      "plain": "Pe spate, cu capul pe o pernă și tălpile pe sol. Inspiră și prinde un genunchi cu ambele mâini; trage-l spre piept, expirând. Celălalt picior rămâne pe sol. Apoi cu celălalt picior.",
      "intro": "Întins pe spate, cu capul pe o pernă și tălpile pe sol. Inspiră și prinde un genunchi cu ambele mâini. Trage-l spre piept, expirând. Celălalt picior rămâne pe sol. Două serii de cinci repetări pe fiecare parte.",
      "view": "supine",
      "start": "hookFlat",
      "reps": 5,
      "sets": 2,
      "sides": ["Partea dreaptă.", "Partea stângă."],
      "variants": [
        [
          { "cue": "Inspiră și prinde genunchiul drept cu ambele mâini. Trage-l spre piept, expirând.", "label": "Genunchiul drept spre piept", "pose": "hookPullR", "move": 4, "hl": ["legR"] },
          { "cue": "Revino cu talpa pe sol.", "label": "Revino, talpa pe sol", "pose": "hookFlat", "move": 3, "hl": ["legR"] }
        ],
        [
          { "cue": "Inspiră și prinde genunchiul stâng cu ambele mâini. Trage-l spre piept, expirând.", "label": "Genunchiul stâng spre piept", "pose": "hookPullL", "move": 4, "hl": ["legL"] },
          { "cue": "Revino cu talpa pe sol.", "label": "Revino, talpa pe sol", "pose": "hookFlat", "move": 3, "hl": ["legL"] }
        ]
      ]
    }
  ]
});
