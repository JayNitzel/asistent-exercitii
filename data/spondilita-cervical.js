/* Spondilită anchilozantă · coloana cervicală.
 * Fișă în spaniolă („Los Ejercicios en la Espondilitis Anquilosante", partea 1, Columna Cervical), tradusă în română.
 * Obiective (din fișă): mobilizarea segmentului cervical și corectarea posturii defectuoase, relaxarea
 * musculaturii cefei și a centurii scapulare. Se repetă de două ori pe zi, așezat pe un taburet, dacă se
 * poate în fața unei oglinzi. Exercițiul 6 nu are număr de repetări în fișă: se folosește valoarea implicită (6). */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "sp-cervical",
  "title": "Spondilită · coloana cervicală",
  "group": "Spondilită anchilozantă (fișe traduse din spaniolă)",
  "subtitle": "Mobilizarea segmentului cervical și relaxarea cefei și a umerilor",
  "note": "Fișă tradusă din spaniolă. Se repetă de 2 ori pe zi, așezat pe un taburet, dacă se poate în fața unei oglinzi.",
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
    "phaseDone": "Ai terminat exercițiile cervicale pentru spondilită. Bravo!",
    "test": "Bună! Eu sunt vocea ta pentru exerciții. Să începem."
  },
  "exercises": [
    {
      "id": "spc1",
      "title": "Capul înainte și înapoi",
      "sheet": "Lăsați capul să cadă înainte, cu bărbia atingând pieptul (gura închisă), apoi lăsați capul să cadă înapoi. Repetați de 10 ori în ambele sensuri. (Original: „Dejar caer la cabeza hacia adelante, con la barbilla tocando el pecho (boca cerrada) después dejar caer la cabeza hacia atrás. Repetir 10 veces en ambos sentidos.”)",
      "plain": "Așezat pe un taburet, lasă capul să cadă înainte, cu bărbia pe piept și gura închisă, apoi lasă-l să cadă înapoi. 10 repetări (înainte și înapoi = o repetare).",
      "intro": "Stai pe un taburet. Lasă capul să cadă înainte, cu bărbia pe piept și gura închisă, apoi lasă-l să cadă înapoi. Zece repetări.",
      "view": "seated",
      "start": "seatedUp",
      "reps": 10,
      "steps": [
        { "cue": "Lasă capul să cadă înainte, bărbia pe piept, gura închisă.", "label": "Capul înainte, bărbia pe piept", "pose": "neckFlex", "move": 3.5, "hl": ["head"] },
        { "cue": "Lasă capul să cadă înapoi.", "label": "Capul înapoi", "pose": "neckExt", "move": 4.5, "hl": ["head"] }
      ]
    },
    {
      "id": "spc2",
      "title": "Capul înclinat spre stânga și spre dreapta",
      "sheet": "Înclinați alternativ capul spre stânga, apoi spre dreapta (fără să-l rotiți, cu privirea înainte tot timpul). Repetați de 10 ori în ambele sensuri. (Original: „Inclinar alternativamente la cabeza hacia la izquierda, después hacia la derecha (sin girarla, con la vista al frente durante todo el tiempo). Repetir 10 veces en ambos sentidos.”)",
      "plain": "Așezat, înclină capul spre umărul stâng, apoi spre cel drept, fără să-l rotești, cu privirea înainte tot timpul. 10 repetări. Vederea e din spate: stânga ta este stânga ecranului.",
      "intro": "Stai pe un taburet. Înclină capul spre stânga, apoi spre dreapta, fără să-l rotești, cu privirea înainte tot timpul. Zece repetări.",
      "view": "backSeat",
      "start": "bsUp",
      "reps": 10,
      "steps": [
        { "cue": "Înclină capul spre stânga, privirea înainte.", "label": "Capul spre stânga", "pose": "bsTiltL", "move": 3, "hl": ["head"] },
        { "cue": "Înclină capul spre dreapta, privirea înainte.", "label": "Capul spre dreapta", "pose": "bsTiltR", "move": 4, "hl": ["head"] }
      ]
    },
    {
      "id": "spc3",
      "title": "Rotirea capului peste umăr",
      "sheet": "Rotiți alternativ capul spre stânga, apoi spre dreapta (privind în spate, peste umăr). Repetați de 10 ori în ambele sensuri. (Original: „Girar alternativamente la cabeza hacia la izquierda, después hacia la derecha (mirar hacia atrás por encima del hombro). Repetir 10 veces en ambos sentidos.”)",
      "plain": "Așezat, rotește capul spre stânga, apoi spre dreapta, ca și cum ai privi în spate peste umăr. 10 repetări. Vederea e de sus: stânga ta este stânga ecranului.",
      "intro": "Stai pe un taburet. Rotește capul spre stânga, apoi spre dreapta, privind în spate, peste umăr. Zece repetări.",
      "view": "topSeat",
      "start": "tsFront",
      "reps": 10,
      "steps": [
        { "cue": "Rotește capul spre stânga, privește peste umăr.", "label": "Capul spre stânga", "pose": "tsTurnL", "move": 3, "hl": ["head"] },
        { "cue": "Rotește capul spre dreapta, privește peste umăr.", "label": "Capul spre dreapta", "pose": "tsTurnR", "move": 4.5, "hl": ["head"] }
      ]
    },
    {
      "id": "spc4",
      "title": "Cerc lent cu capul",
      "sheet": "Executați un cerc foarte lent cu capul, în ambele sensuri. Repetați de 5 ori în ambele sensuri, faceți o pauză între un sens și celălalt. (Original: „Ejecutar un círculo muy lentamente con la cabeza en ambos sentidos. Repetir 5 veces en ambos sentidos, hacer una pausa entre un sentido y otro.”)",
      "plain": "Așezat, fă cercuri foarte lente cu capul: bărbia pe piept, spre un umăr, capul pe spate, spre celălalt umăr. 5 cercuri într-un sens, pauză, apoi 5 în sens opus.",
      "intro": "Stai pe un taburet. Fă cercuri foarte lente cu capul: bărbia pe piept, spre un umăr, capul pe spate, spre celălalt umăr. Cinci cercuri într-un sens, apoi o pauză, și cinci în sensul opus.",
      "view": "seated",
      "start": "seatedUp",
      "reps": 5,
      "sets": 1,
      "sides": ["Primul sens.", "Pauză scurtă, apoi sensul opus."],
      "variants": [
        [
          { "cue": "Bărbia pe piept.", "label": "Bărbia pe piept", "pose": "neckFlex", "move": 3, "hl": ["head"] },
          { "cue": "Spre dreapta.", "label": "Spre dreapta", "pose": "bsTiltR", "move": 3, "hl": ["head"] },
          { "cue": "Capul pe spate.", "label": "Capul pe spate", "pose": "neckExt", "move": 3, "hl": ["head"] },
          { "cue": "Spre stânga.", "label": "Spre stânga", "pose": "bsTiltL", "move": 3, "hl": ["head"] }
        ],
        [
          { "cue": "Bărbia pe piept.", "label": "Bărbia pe piept", "pose": "neckFlex", "move": 3, "hl": ["head"] },
          { "cue": "Spre stânga.", "label": "Spre stânga", "pose": "bsTiltL", "move": 3, "hl": ["head"] },
          { "cue": "Capul pe spate.", "label": "Capul pe spate", "pose": "neckExt", "move": 3, "hl": ["head"] },
          { "cue": "Spre dreapta.", "label": "Spre dreapta", "pose": "bsTiltR", "move": 3, "hl": ["head"] }
        ]
      ]
    },
    {
      "id": "spc5",
      "title": "Cercuri cu brațele",
      "sheet": "Balansați brațele înainte, în sus și înapoi, efectuând cercuri; cercurile se fac în sensul acelor de ceasornic și apoi în sens invers. Repetați de 10 ori în ambele sensuri. (Original: „Balancear los brazos hacia adelante, hacia arriba y hacia atrás, efectuando círculos, los círculos se efectúan en sentido de las manillas del reloj y luego al contrario. Repetir 10 veces en ambos sentidos.”)",
      "plain": "Așezat, învârte brațele în cercuri mari: înainte, în sus, înapoi, în jos. 10 cercuri, apoi 10 în sens invers.",
      "intro": "Stai pe un taburet. Învârte brațele în cercuri mari: înainte, în sus, înapoi și în jos. Zece cercuri, apoi zece în sens invers.",
      "view": "seatedWideTall",
      "start": "scRest",
      "reps": 10,
      "sets": 1,
      "sides": ["Cercuri înainte, în sus și înapoi.", "Cercuri în sens invers."],
      "variants": [
        [
          { "cue": "Învârte brațele: înainte, în sus, înapoi.", "label": "Brațele în cerc", "pose": "sc0", "move": 0.8, "hl": ["armL", "armR"] },
          { "cue": "Brațele în cerc.", "label": "Brațele în cerc", "pose": "sc1", "move": 0.7, "hl": ["armL", "armR"], "quiet": true },
          { "cue": "Brațele în cerc.", "label": "Brațele în cerc", "pose": "sc2", "move": 0.7, "hl": ["armL", "armR"], "quiet": true },
          { "cue": "Brațele în cerc.", "label": "Brațele în cerc", "pose": "sc3", "move": 0.7, "hl": ["armL", "armR"], "quiet": true },
          { "cue": "Brațele în cerc.", "label": "Brațele în cerc", "pose": "sc4", "move": 0.7, "hl": ["armL", "armR"], "quiet": true },
          { "cue": "Brațele în cerc.", "label": "Brațele în cerc", "pose": "sc5", "move": 0.7, "hl": ["armL", "armR"], "quiet": true },
          { "cue": "Brațele în cerc.", "label": "Brațele în cerc", "pose": "sc6", "move": 0.7, "hl": ["armL", "armR"], "quiet": true },
          { "cue": "Brațele în cerc.", "label": "Brațele în cerc", "pose": "sc7", "move": 0.7, "hl": ["armL", "armR"], "quiet": true }
        ],
        [
          { "cue": "Acum în sens invers: înapoi, în sus, înainte.", "label": "Brațele în cerc, sens invers", "pose": "sc0", "move": 0.8, "hl": ["armL", "armR"] },
          { "cue": "Brațele în cerc.", "label": "Brațele în cerc, sens invers", "pose": "sc7", "move": 0.7, "hl": ["armL", "armR"], "quiet": true },
          { "cue": "Brațele în cerc.", "label": "Brațele în cerc, sens invers", "pose": "sc6", "move": 0.7, "hl": ["armL", "armR"], "quiet": true },
          { "cue": "Brațele în cerc.", "label": "Brațele în cerc, sens invers", "pose": "sc5", "move": 0.7, "hl": ["armL", "armR"], "quiet": true },
          { "cue": "Brațele în cerc.", "label": "Brațele în cerc, sens invers", "pose": "sc4", "move": 0.7, "hl": ["armL", "armR"], "quiet": true },
          { "cue": "Brațele în cerc.", "label": "Brațele în cerc, sens invers", "pose": "sc3", "move": 0.7, "hl": ["armL", "armR"], "quiet": true },
          { "cue": "Brațele în cerc.", "label": "Brațele în cerc, sens invers", "pose": "sc2", "move": 0.7, "hl": ["armL", "armR"], "quiet": true },
          { "cue": "Brațele în cerc.", "label": "Brațele în cerc, sens invers", "pose": "sc1", "move": 0.7, "hl": ["armL", "armR"], "quiet": true }
        ]
      ]
    },
    {
      "id": "spc6",
      "title": "Brațele ridicate lateral, la nivelul umerilor",
      "sheet": "Ambele brațe ridicate lateral, la înălțimea umerilor. (Original: „Ambos brazos elevados lateralmente, a la altura de los hombros.” Fișa nu precizează numărul de repetări: se folosește valoarea implicită, 6.)",
      "plain": "Așezat, ridică ambele brațe lateral până la înălțimea umerilor, apoi coboară-le. Fișa nu spune câte repetări: 6. Vederea e din spate.",
      "intro": "Stai pe un taburet. Ridică ambele brațe lateral, până la înălțimea umerilor, apoi coboară-le.",
      "view": "backSeatWide",
      "start": "bsDownW",
      "reps": 6,
      "steps": [
        { "cue": "Ridică ambele brațe lateral, până la înălțimea umerilor.", "label": "Brațele lateral, la umeri", "pose": "bsOutW", "move": 3, "hl": ["armL", "armR"] },
        { "cue": "Coboară brațele.", "label": "Coboară brațele", "pose": "bsDownW", "move": 3, "hl": ["armL", "armR"] }
      ]
    },
    {
      "id": "spc7",
      "title": "Brațele energic în sus, spatele la perete",
      "sheet": "Deplasați energic brațele în sus și apoi reveniți din nou cu brațele în jos. Repetați acest exercițiu de 10 ori. (Original: „Desplazar enérgicamente los brazos hacia arriba y luego volver otra vez a brazos hacia abajo. Repetir este ejercicio 10 veces.”)",
      "plain": "În picioare, cu spatele lipit de perete, ridică energic brațele deasupra capului, apoi coboară-le din nou. 10 repetări.",
      "intro": "Stai în picioare, cu spatele lipit de perete. Ridică energic brațele deasupra capului, apoi coboară-le din nou. Zece repetări.",
      "view": "standingTall",
      "start": "wallDown",
      "reps": 10,
      "steps": [
        { "cue": "Ridică energic brațele deasupra capului.", "label": "Brațele sus, energic", "pose": "wallUpArms", "move": 1.5, "hl": ["armL", "armR"] },
        { "cue": "Coboară brațele.", "label": "Coboară brațele", "pose": "wallDown", "move": 1.8, "hl": ["armL", "armR"] }
      ]
    }
  ]
});
