/* Spondilită anchilozantă · exerciții respiratorii.
 * Fișă în spaniolă („Los Ejercicios en la Espondilitis Anquilosante", partea a 2-a, Respiratorios / Ejercicios), tradusă în română.
 * Obiective (din fișă): ajută la îmbunătățirea capacității respiratorii, contribuie la evitarea bolilor bronșice
 * și pulmonare și a anchilozei vertebrelor toracice. De două ori pe zi, aproximativ cincisprezece minute; variați
 * exercițiile ca să nu devină monotone. Inspirația: lentă, pe nas. Expirația: lentă, pe gură. */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "sp-resp",
  "title": "Spondilită · exerciții respiratorii",
  "group": "Spondilită anchilozantă (fișe traduse din spaniolă)",
  "subtitle": "Capacitate respiratorie și mobilitatea cutiei toracice",
  "note": "Fișă tradusă din spaniolă. De 2 ori pe zi, cam 15 minute; inspiră lent pe nas, expiră lent pe gură. Poți varia exercițiile ca să nu devină monotone.",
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
    "phaseDone": "Ai terminat exercițiile respiratorii. Bravo!",
    "test": "Bună! Eu sunt vocea ta pentru exerciții. Să începem."
  },
  "exercises": [
    {
      "id": "spr1",
      "title": "Coatele înapoi și înainte",
      "sheet": "Inspirați pe nas, cu gura închisă, mișcând încet coatele înapoi; când ajung în spate, aduceți coatele înainte, expirând încet pe gură. Repetați aceste mișcări de 10 ori. (Original: „Inspire por la nariz, con la boca cerrada, moviendo lentamente los codos hacia atrás, cuando llegue atrás traiga los codos hacia delante, espirando lentamente por la boca. 10 veces repita estos movimientos.”)",
      "plain": "Așezat, cu mâinile la ceafă. Inspiră pe nas, cu gura închisă, ducând încet coatele înapoi. Apoi adu coatele înainte, expirând încet pe gură. 10 repetări.",
      "intro": "Stai pe scaun, cu mâinile la ceafă. Inspiră pe nas, cu gura închisă, ducând încet coatele înapoi. Apoi adu coatele înainte, expirând încet pe gură. Zece repetări.",
      "view": "seated",
      "start": "rElbFwd",
      "reps": 10,
      "steps": [
        { "cue": "Inspiră pe nas, cu gura închisă, ducând încet coatele înapoi.", "label": "Inspiră, coatele înapoi", "pose": "rElbBack", "move": 3.5, "hl": ["armL", "armR"] },
        { "cue": "Adu coatele înainte, expirând încet pe gură.", "label": "Expiră, coatele înainte", "pose": "rElbFwd", "move": 3.5, "hl": ["armL", "armR"] }
      ]
    },
    {
      "id": "spr2",
      "title": "Aplecare înainte, coatele la genunchi",
      "sheet": "Aplecați corpul înainte, apropiind coatele până ating genunchii, expirând profund; apoi duceți coatele înapoi și inspirați încet. Repetați aceste mișcări de 10 ori. (Original: „Flexione el cuerpo hacia adelante aproximando los codos hasta lograr contactar con las rodillas, espirando profundamente, luego eche los codos hacia atrás e inspire lentamente. 10 veces repita estos movimientos.”)",
      "plain": "Așezat, mâinile la ceafă. Apleacă-te înainte, apropiind coatele de genunchi, și expiră profund. Apoi du coatele înapoi și inspiră încet. 10 repetări.",
      "intro": "Stai pe scaun, cu mâinile la ceafă. Apleacă-te înainte, apropiind coatele de genunchi, și expiră profund. Apoi du coatele înapoi și inspiră încet. Zece repetări.",
      "view": "seated",
      "start": "rElbBack",
      "reps": 10,
      "steps": [
        { "cue": "Apleacă-te înainte, coatele spre genunchi, expirând profund.", "label": "Expiră, coatele la genunchi", "pose": "rBendElb", "move": 4, "hl": ["armL", "armR", "back"] },
        { "cue": "Du coatele înapoi și inspiră încet.", "label": "Inspiră, coatele înapoi", "pose": "rElbBack", "move": 4, "hl": ["armL", "armR"] }
      ]
    },
    {
      "id": "spr3",
      "title": "O mână la ceafă, cealaltă la talie",
      "sheet": "Așezat, cu o mână la ceafă și cealaltă la talie, inspirați profund, duceți cotul înainte și expirați; apoi schimbați brațele și repetați aceeași operație. Repetați aceste mișcări de 10 ori cu ambele brațe. (Original: „Sentado con una mano detrás de la nuca y la otra en la cintura inspire profundamente, eche el codo hacia delante y espire, luego cambie de brazos y repita la misma operación. 10 veces con ambos brazos repita estos movimientos.”)",
      "plain": "Așezat, o mână la ceafă, cealaltă la talie. Inspiră profund, adu cotul înainte și expiră. Apoi schimbă brațele. 10 repetări pentru fiecare braț. Vederea e din lateral, dinspre dreapta.",
      "intro": "Stai pe scaun, cu o mână la ceafă și cealaltă la talie. Inspiră profund, adu cotul înainte și expiră. Apoi schimbă brațele și repetă. Zece repetări cu fiecare braț.",
      "view": "seated",
      "start": "rOneNape",
      "reps": 10,
      "sets": 1,
      "sides": ["Mâna dreaptă la ceafă.", "Mâna stângă la ceafă."],
      "variants": [
        [
          { "cue": "Inspiră profund.", "label": "Inspiră profund", "pose": "rOneNape", "move": 2.5, "hl": ["armL"] },
          { "cue": "Adu cotul înainte și expiră.", "label": "Cotul înainte, expiră", "pose": "rOneNapeFwd", "move": 3, "hl": ["armL"] }
        ],
        [
          { "cue": "Inspiră profund.", "label": "Inspiră profund", "pose": "rOneNape2", "move": 2.5, "hl": ["armR"] },
          { "cue": "Adu cotul înainte și expiră.", "label": "Cotul înainte, expiră", "pose": "rOneNapeFwd2", "move": 3, "hl": ["armR"] }
        ]
      ]
    },
    {
      "id": "spr4",
      "title": "Cotul spre genunchiul opus",
      "sheet": "Aplecați corpul înainte, atingeți cu cotul genunchiul opus, expirând în același timp; deplasați cotul înapoi și inspirați încet; apoi schimbați brațele și repetați aceeași operație. Repetați aceste mișcări de 10 ori cu ambele brațe. (Original: „Flexione el cuerpo hacia delante, tocar con el codo la rodilla opuesta, espirando al mismo tiempo, desplace el codo hacia atrás e inspire lentamente, luego cambie de brazos y repita la misma operación. 10 veces con ambos brazos repita estos movimientos.”)",
      "plain": "Așezat, cu ambele mâini la ceafă. Apleacă-te înainte și atinge cu cotul genunchiul opus, expirând. Du cotul înapoi și inspiră încet. Apoi schimbă brațele. 10 repetări pentru fiecare braț. Vederea e din lateral: rotirea trunchiului nu se vede.",
      "intro": "Stai pe scaun, cu ambele mâini la ceafă. Apleacă-te înainte și atinge cu cotul genunchiul opus, expirând. Du cotul înapoi și inspiră încet. Apoi schimbă brațele. Zece repetări cu fiecare braț.",
      "view": "seated",
      "start": "rTwRest",
      "reps": 10,
      "sets": 1,
      "sides": ["Cotul drept spre genunchiul stâng.", "Cotul stâng spre genunchiul drept."],
      "variants": [
        [
          { "cue": "Apleacă-te înainte, cotul spre genunchiul opus, expirând.", "label": "Expiră, cotul spre genunchi", "pose": "rTwA", "move": 4, "hl": ["armL", "back"] },
          { "cue": "Du cotul înapoi și inspiră încet.", "label": "Inspiră, cotul înapoi", "pose": "rTwRest", "move": 3.5, "hl": ["armL"] }
        ],
        [
          { "cue": "Apleacă-te înainte, cotul spre genunchiul opus, expirând.", "label": "Expiră, cotul spre genunchi", "pose": "rTwB", "move": 4, "hl": ["armR", "back"] },
          { "cue": "Du cotul înapoi și inspiră încet.", "label": "Inspiră, cotul înapoi", "pose": "rTwRest", "move": 3.5, "hl": ["armR"] }
        ]
      ]
    },
    {
      "id": "spr5",
      "title": "Brațele în cruce, coborâte expirând",
      "sheet": "Cu brațele în cruce, inspirați profund și lent, apoi coborâți treptat brațele, expirând. Repetați aceste mișcări de 10 ori. (Original: „Con los brazos en cruz inspire profundamente y lentamente vaya bajando los brazos espirando. 10 veces repita estos movimientos.”)",
      "plain": "Așezat, cu brațele în cruce (lateral, la înălțimea umerilor). Inspiră profund și lent, apoi coboară treptat brațele, expirând. 10 repetări. Vederea e ca într-o oglindă.",
      "intro": "Stai pe scaun, cu brațele în cruce, lateral, la înălțimea umerilor. Inspiră profund și lent, apoi coboară treptat brațele, expirând. Zece repetări.",
      "view": "backSeatTall",
      "start": "bsOutT",
      "reps": 10,
      "steps": [
        { "cue": "Brațele în cruce. Inspiră profund și lent.", "label": "Brațele în cruce, inspiră", "pose": "bsOutT", "move": 3, "hl": ["armL", "armR"] },
        { "cue": "Coboară treptat brațele, expirând.", "label": "Coboară brațele, expiră", "pose": "bsDownT", "move": 4, "hl": ["armL", "armR"] }
      ]
    },
    {
      "id": "spr6",
      "title": "Un braț deasupra capului, mâna la talie",
      "sheet": "Puneți o mână la talie și cealaltă întinsă deasupra capului și inspirați profund, coborâți mâna lent și expirați; apoi schimbați brațele și repetați aceeași operație. Repetați aceste mișcări de 10 ori cu ambele brațe. (Original: „Coloque una mano en la cintura y la otra estirada por encima de la cabeza e inspire profundamente, baje la mano lentamente y espire, luego cambie de brazos y repita la misma operación. 10 veces con ambos brazos repita estos movimientos.”)",
      "plain": "Așezat, o mână la talie, cealaltă întinsă deasupra capului. Inspiră profund, apoi coboară mâna lent și expiră. Schimbă brațele. 10 repetări cu fiecare braț. Vederea e ca într-o oglindă: stânga ta este în dreapta ecranului.",
      "intro": "Stai pe scaun, cu o mână la talie și cealaltă întinsă deasupra capului. Inspiră profund, apoi coboară mâna lent și expiră. Schimbă brațele și repetă. Zece repetări cu fiecare braț.",
      "view": "backSeatTall",
      "start": "bsDownT",
      "reps": 10,
      "sets": 1,
      "sides": ["Brațul drept sus.", "Brațul stâng sus."],
      "variants": [
        [
          { "cue": "Mâna stângă la talie, brațul drept întins deasupra capului. Inspiră profund.", "label": "Brațul drept sus, inspiră", "pose": "bsArmUpR", "via": ["bsUpR1", "bsUpR2", "bsUpR3"], "move": 3, "hl": ["armR"] },
          { "cue": "Coboară mâna lent și expiră.", "label": "Coboară mâna, expiră", "pose": "bsArmDownR", "via": ["bsUpR3", "bsUpR2", "bsUpR1"], "move": 4, "hl": ["armR"] }
        ],
        [
          { "cue": "Mâna dreaptă la talie, brațul stâng întins deasupra capului. Inspiră profund.", "label": "Brațul stâng sus, inspiră", "pose": "bsArmUpL", "via": ["bsUpL1", "bsUpL2", "bsUpL3"], "move": 3, "hl": ["armL"] },
          { "cue": "Coboară mâna lent și expiră.", "label": "Coboară mâna, expiră", "pose": "bsArmDownL", "via": ["bsUpL3", "bsUpL2", "bsUpL1"], "move": 4, "hl": ["armL"] }
        ]
      ]
    },
    {
      "id": "spr7",
      "title": "Un braț întins spre podea, mâna la talie",
      "sheet": "Puneți o mână la talie și cealaltă întinsă spre podea, expirând profund; ridicați mâna spre șold și inspirați; apoi schimbați brațele și repetați aceeași operație. Repetați aceste mișcări de 10 ori cu ambele brațe. (Original: „Coloque una mano en la cintura y la otra estirada hacia el suelo espirando profundamente, suba la mano hacia la cadera e inspire, luego cambie de brazos y repita la misma operación. 10 veces con ambos brazos repita estos movimientos.”)",
      "plain": "Așezat, o mână la talie, cealaltă întinsă spre podea (înclină trunchiul lateral), expirând profund. Ridică mâna spre șold și inspiră. Schimbă brațele. 10 repetări cu fiecare braț. Vederea e ca într-o oglindă.",
      "intro": "Stai pe scaun, cu o mână la talie și cealaltă întinsă spre podea, expirând profund. Ridică mâna spre șold și inspiră. Schimbă brațele și repetă. Zece repetări cu fiecare braț.",
      "view": "backSeatTall",
      "start": "bsDownT",
      "reps": 10,
      "sets": 1,
      "sides": ["Mâna dreaptă spre podea.", "Mâna stângă spre podea."],
      "variants": [
        [
          { "cue": "Mâna stângă la talie, mâna dreaptă întinsă spre podea. Expiră profund.", "label": "Mâna dreaptă spre podea, expiră", "pose": "bsFloorR", "move": 4, "hl": ["armR", "back"] },
          { "cue": "Ridică mâna spre șold și inspiră.", "label": "Mâna la șold, inspiră", "pose": "bsDownT", "move": 3.5, "hl": ["armR"] }
        ],
        [
          { "cue": "Mâna dreaptă la talie, mâna stângă întinsă spre podea. Expiră profund.", "label": "Mâna stângă spre podea, expiră", "pose": "bsFloorL", "move": 4, "hl": ["armL", "back"] },
          { "cue": "Ridică mâna spre șold și inspiră.", "label": "Mâna la șold, inspiră", "pose": "bsDownT", "move": 3.5, "hl": ["armL"] }
        ]
      ]
    }
  ]
});
