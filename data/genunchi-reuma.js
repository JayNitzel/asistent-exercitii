/* Genunchi · top 5 exerciții pentru gonartroză (5 exerciții + o variantă ușoară).
 * Sursa: https://reumadiagnostic.ro/recuperare-medicala/top-5-exercitii-de-facut-acasa-pentru-gonartroza-artroza-la-genunchi-la-galati-ghid-practic-de-la-kinetoterapeut/
 * (descrieri reformulate). Dozarea folosită este cea din tabelul programului din sursă (ex. 2 serii x 10), iar
 * pauza de 45-60 de secunde între serii apare la ridicarea piciorului întins. */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "genunchi-reuma",
  "title": "Genunchi · top 5 pentru gonartroză",
  "group": "Exerciții pentru genunchi (din surse online)",
  "subtitle": "5 exerciții de bază + o variantă ușoară (sursa: reumadiagnostic.ro)",
  "note": "Program din surse online, nu de la terapeutul tău: confirmă-l cu medicul. Mișcări lente și controlate.",
  "defaults": {
    "reps": 10,
    "rest": 10,
    "perDay": 1
  },
  "tips": [
    "Frecvența din sursă: 3-5 zile pe săptămână, 15-20 de minute pe ședință. Înainte, 2-4 minute de încălzire; la final, 1-2 minute de mers ușor și respirații profunde.",
    "Un disconfort ușor (până la 3 pe o scară de la 0 la 10) este acceptabil. Durerea ascuțită înseamnă oprire. Dacă genunchiul e clar mai rău a doua zi, fă mai puține repetări sau varianta mai ușoară.",
    "Într-o zi mai grea: doar contracția cvadricepsului, ridicarea piciorului întins și scoica, câte 5-6 repetări pe serie.",
    "Oprește exercițiile și mergi la medic dacă: durerea e bruscă și intensă și ține peste 24 de ore, genunchiul e umflat, roșu sau cald, se blochează, simți instabilitate sau ai căzut recent, sau ai febră.",
    "Dacă genunchiul se irită după exerciții, sursa propune rece aplicat 10-15 minute.",
    "Primele îmbunătățiri apar în 4-6 săptămâni, iar rezultatele bune în 8-12 săptămâni. Dacă nu vezi nicio îmbunătățire după 3-4 săptămâni de exerciții regulate, mergi la un control.",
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
    "phaseDone": "Ai terminat cele cinci exerciții pentru genunchi. Bravo!",
    "test": "Bună! Eu sunt vocea ta pentru exerciții. Să începem."
  },
  "exercises": [
    {
      "id": "gr1",
      "title": "Contracția cvadricepsului",
      "sheet": "Reformulat după sursă: culcat pe spate, cu piciorul relaxat și întins pe podea (opțional, un prosop rulat sub genunchi). Apasă genunchiul în podea și trage ușor rotula în sus, încordând coapsa. Contracție 5-8 secunde (aici: 5), apoi 5 secunde relaxat. 2 serii de 10 repetări; în zilele sensibile, contracții scurte 1-2 minute. Mai greu: ține 10 secunde.",
      "plain": "Culcat pe spate, piciorul întins și relaxat. Apasă genunchiul în podea și încordează coapsa, ca să tragi rotula în sus. Ține 5 secunde, apoi relaxează 5 secunde. 2 serii de 10 repetări pe piciorul ales.",
      "intro": "Întinde-te pe spate, cu piciorul întins și relaxat pe podea. Apasă genunchiul în podea și încordează coapsa, ca să tragi rotula în sus. Ține cinci secunde, apoi relaxează cinci secunde. Două serii de zece repetări.",
      "view": "supine",
      "start": "qsetOff",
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
            "cue": "Apasă genunchiul drept în podea și încordează coapsa. Ține cinci secunde.",
            "label": "Apasă genunchiul, încordează coapsa",
            "pose": "qsetOn",
            "move": 2,
            "hold": 5,
            "hl": [
              "legR"
            ]
          },
          {
            "cue": "Relaxează cinci secunde.",
            "label": "Relaxează",
            "pose": "qsetOff",
            "move": 2,
            "pause": 5,
            "hl": []
          }
        ],
        [
          {
            "cue": "Apasă genunchiul stâng în podea și încordează coapsa. Ține cinci secunde.",
            "label": "Apasă genunchiul, încordează coapsa",
            "pose": "qsetOn",
            "move": 2,
            "hold": 5,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Relaxează cinci secunde.",
            "label": "Relaxează",
            "pose": "qsetOff",
            "move": 2,
            "pause": 5,
            "hl": []
          }
        ]
      ]
    },
    {
      "id": "gr2",
      "title": "Ridicarea piciorului întins",
      "sheet": "Reformulat după sursă: culcat pe spate, cu un genunchi îndoit și talpa pe podea, pentru stabilitate. Piciorul care lucrează rămâne întins. Încordează coapsa și ridică piciorul până la înălțimea genunchiului îndoit (30-45 cm). Coboară încet, fără să lași călcâiul să cadă. 2 serii de 10 repetări pe fiecare picior, cu 45-60 de secunde pauză între serii. Mai ușor sau mai greu: 8-15 repetări, opțional o greutate mică la gleznă (0,5-1 kg).",
      "plain": "Culcat pe spate, un genunchi îndoit cu talpa pe podea, celălalt picior întins. Încordează coapsa și ridică piciorul întins până la înălțimea genunchiului îndoit. Coboară încet, fără să lași călcâiul să cadă. 2 serii de 10 repetări pe fiecare picior, cu pauză de 45 de secunde între serii.",
      "intro": "Întinde-te pe spate, cu un genunchi îndoit și talpa pe podea. Celălalt picior rămâne întins. Încordează coapsa și ridică piciorul întins până la înălțimea genunchiului îndoit. Coboară încet, fără să lași călcâiul să cadă. Două serii de zece repetări pe fiecare picior.",
      "view": "supine",
      "start": "slrRestR",
      "reps": 10,
      "sets": 2,
      "setRest": 45,
      "legSides": true,
      "sides": [
        "Piciorul drept.",
        "Piciorul stâng."
      ],
      "variants": [
        [
          {
            "cue": "Încordează coapsa și ridică piciorul drept întins, până la înălțimea genunchiului îndoit.",
            "label": "Piciorul drept ridicat",
            "pose": "slrKR",
            "move": 3,
            "hl": [
              "legR"
            ]
          },
          {
            "cue": "Coboară încet, fără să lași călcâiul să cadă.",
            "label": "Coboară încet",
            "pose": "slrRestR",
            "move": 3,
            "hl": [
              "legR"
            ]
          }
        ],
        [
          {
            "cue": "Încordează coapsa și ridică piciorul stâng întins, până la înălțimea genunchiului îndoit.",
            "label": "Piciorul stâng ridicat",
            "pose": "slrKL",
            "move": 3,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Coboară încet, fără să lași călcâiul să cadă.",
            "label": "Coboară încet",
            "pose": "slrRestL",
            "move": 3,
            "hl": [
              "legL"
            ]
          }
        ]
      ]
    },
    {
      "id": "gr3",
      "title": "Ridicarea de pe scaun",
      "sheet": "Reformulat după sursă: așezat pe un scaun stabil, cu picioarele la lățimea șoldurilor, puțin în spate. Apleacă ușor trunchiul înainte, împinge în călcâie și ridică-te. Coboară încet, ca și cum ai atinge scaunul, fără să cazi pe el. 2 serii de 8 repetări. Mai greu: scaun mai jos, pauză de 2 secunde jos sau o sticlă cu apă la piept.",
      "plain": "Așezat pe un scaun stabil, picioarele la lățimea șoldurilor. Apleacă ușor trunchiul înainte, împinge în călcâie și ridică-te. Coboară încet, ca și cum ai atinge scaunul, fără să te lași brusc. 2 serii de 8 repetări.",
      "intro": "Stai pe un scaun stabil, cu picioarele la lățimea șoldurilor. Apleacă ușor trunchiul înainte, împinge în călcâie și ridică-te. Coboară încet, ca și cum ai atinge scaunul, fără să te lași brusc. Două serii de opt repetări.",
      "view": "seatedTall",
      "start": "stsSit",
      "reps": 8,
      "sets": 2,
      "steps": [
        {
          "cue": "Apleacă ușor trunchiul înainte, împinge în călcâie și ridică-te.",
          "label": "Împinge în călcâie, ridică-te",
          "pose": "stsStand",
          "move": 3.5,
          "hl": [
            "legL",
            "legR"
          ]
        },
        {
          "cue": "Coboară încet, ca și cum ai atinge scaunul.",
          "label": "Coboară încet pe scaun",
          "pose": "stsSit",
          "move": 3.5,
          "hl": [
            "legL",
            "legR"
          ]
        }
      ]
    },
    {
      "id": "gr4",
      "title": "Urcarea pe o treaptă joasă",
      "sheet": "Reformulat după sursă: în fața unei trepte joase de 10-15 cm (la început ține-te de perete sau de balustradă). Pune piciorul afectat pe treaptă, dacă îl tolerezi; altfel începe cu cel sănătos. Împinge în călcâiul de pe treaptă și urcă, aducând și celălalt picior. Coboară controlat, începând cu piciorul care nu e pe treaptă. 2 serii de 8 repetări pe fiecare picior. Mai greu: treaptă mai înaltă, 3 secunde la urcare și 3 la coborâre.",
      "plain": "În fața unei trepte joase (10-15 cm), ținându-te de perete la început. Pune un picior pe treaptă, împinge în călcâi și urcă. Coboară controlat, începând cu celălalt picior. 2 serii de 8 repetări pe fiecare picior.",
      "intro": "Stai în fața unei trepte joase, de zece sau cincisprezece centimetri, ținându-te de perete la început. Pune un picior pe treaptă, împinge în călcâi și urcă. Apoi coboară controlat, începând cu celălalt picior. Două serii de opt repetări pe fiecare picior.",
      "view": "standingTall",
      "start": "suStart",
      "reps": 8,
      "sets": 2,
      "legSides": true,
      "sides": [
        "Piciorul drept pe treaptă.",
        "Piciorul stâng pe treaptă."
      ],
      "variants": [
        [
          {
            "cue": "Pune piciorul drept pe treaptă și împinge în călcâi.",
            "label": "Piciorul drept pe treaptă",
            "pose": "suMidR",
            "move": 2.5,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Urcă și cu celălalt picior.",
            "label": "Urcă pe treaptă",
            "pose": "suTop",
            "move": 2,
            "hl": [
              "legL",
              "legR"
            ]
          },
          {
            "cue": "Coboară controlat, începând cu celălalt picior.",
            "label": "Coboară controlat",
            "pose": "suStart",
            "move": 3,
            "hl": [
              "legL",
              "legR"
            ]
          }
        ],
        [
          {
            "cue": "Pune piciorul stâng pe treaptă și împinge în călcâi.",
            "label": "Piciorul stâng pe treaptă",
            "pose": "suMidL",
            "move": 2.5,
            "hl": [
              "legR"
            ]
          },
          {
            "cue": "Urcă și cu celălalt picior.",
            "label": "Urcă pe treaptă",
            "pose": "suTop",
            "move": 2,
            "hl": [
              "legL",
              "legR"
            ]
          },
          {
            "cue": "Coboară controlat, începând cu celălalt picior.",
            "label": "Coboară controlat",
            "pose": "suStart",
            "move": 3,
            "hl": [
              "legL",
              "legR"
            ]
          }
        ]
      ]
    },
    {
      "id": "gr5",
      "title": "Ridicări laterale ale piciorului, culcat pe o parte",
      "sheet": "Reformulat după sursă (abducția șoldului, varianta A): culcat pe o parte, cu piciorul de jos ușor îndoit și cel de sus întins. Ține bazinul stabil, fără să te rostogolești înapoi. Ridică piciorul de sus 20-30 cm, cu vârful ușor spre înainte, apoi coboară încet. 2 serii de 10 repetări pe fiecare parte. Mai greu: bandă elastică deasupra genunchilor.",
      "plain": "Culcat pe o parte, piciorul de jos ușor îndoit, cel de sus întins. Ține bazinul stabil. Ridică piciorul de sus 20-30 cm, cu vârful ușor înainte, apoi coboară încet. 2 serii de 10 repetări pe fiecare parte. Vederea e de sus.",
      "intro": "Întinde-te pe o parte, cu piciorul de jos ușor îndoit și cel de sus întins. Ține bazinul stabil, fără să te rostogolești înapoi. Ridică piciorul de sus cam douăzeci sau treizeci de centimetri, cu vârful ușor spre înainte, apoi coboară încet. Două serii de zece repetări pe fiecare parte.",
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
            "cue": "Ține bazinul stabil. Ridică piciorul de sus, întins, cu vârful ușor spre înainte.",
            "label": "Ridică piciorul de sus",
            "pose": "tlAbd",
            "move": 2.5,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Coboară încet.",
            "label": "Coboară încet",
            "pose": "tlRest",
            "move": 2.5,
            "hl": [
              "legL"
            ]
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
            "cue": "Ține bazinul stabil. Ridică piciorul de sus, întins, cu vârful ușor spre înainte.",
            "label": "Ridică piciorul de sus",
            "pose": "tlAbdM",
            "move": 2.5,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Coboară încet.",
            "label": "Coboară încet",
            "pose": "tlRestM",
            "move": 2.5,
            "hl": [
              "legL"
            ]
          }
        ]
      ]
    },
    {
      "id": "gr6",
      "title": "Scoica (clamshell), varianta mai ușoară",
      "sheet": "Reformulat după sursă (abducția șoldului, varianta B, mai ușoară): culcat pe o parte, cu genunchii îndoiți și călcâiele lipite. Deschide genunchiul de sus fără să rotești bazinul, apoi închide-l controlat, cu călcâiele mereu lipite. 2 serii de 12 repetări pe fiecare parte. Mai greu: bandă elastică deasupra genunchilor.",
      "plain": "Culcat pe o parte, genunchii îndoiți, călcâiele lipite. Deschide genunchiul de sus fără să rotești bazinul, apoi închide-l încet, cu călcâiele mereu lipite. 2 serii de 12 repetări pe fiecare parte. Vederea e de sus.",
      "intro": "Întinde-te pe o parte, cu genunchii îndoiți și călcâiele lipite. Deschide genunchiul de sus, fără să rotești bazinul, apoi închide-l încet, cu călcâiele mereu lipite. Două serii de douăsprezece repetări pe fiecare parte.",
      "view": "lyTop",
      "start": "tlClamC",
      "reps": 12,
      "sets": 2,
      "legSides": true,
      "sides": [
        "Culcat pe partea stângă, genunchiul drept sus.",
        "Culcat pe partea dreaptă, genunchiul stâng sus."
      ],
      "variants": [
        [
          {
            "cue": "",
            "label": "Culcat pe partea stângă",
            "pose": "tlClamC",
            "move": 0.01,
            "quiet": true,
            "hl": []
          },
          {
            "cue": "Deschide genunchiul de sus, fără să rotești bazinul.",
            "label": "Deschide genunchiul",
            "pose": "tlClamO",
            "move": 2.5,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Închide încet, cu călcâiele lipite.",
            "label": "Închide încet",
            "pose": "tlClamC",
            "move": 2.5,
            "hl": [
              "legL"
            ]
          }
        ],
        [
          {
            "cue": "",
            "label": "Culcat pe partea dreaptă",
            "pose": "tlClamCM",
            "move": 0.01,
            "quiet": true,
            "hl": []
          },
          {
            "cue": "Deschide genunchiul de sus, fără să rotești bazinul.",
            "label": "Deschide genunchiul",
            "pose": "tlClamOM",
            "move": 2.5,
            "hl": [
              "legL"
            ]
          },
          {
            "cue": "Închide încet, cu călcâiele lipite.",
            "label": "Închide încet",
            "pose": "tlClamCM",
            "move": 2.5,
            "hl": [
              "legL"
            ]
          }
        ]
      ]
    }
  ]
});
