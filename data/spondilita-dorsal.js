/* Spondilită anchilozantă · coloana dorsală.
 * Fișă în spaniolă („Los Ejercicios en la Espondilitis Anquilosante", partea a 2-a, Ejercicios de Columna Dorsal), tradusă în română.
 * Obiective (din fișă): atenuarea rigidității segmentului dorsal, întărirea mușchilor extensori ai spatelui și a
 * musculaturii omoplatului. De două ori pe zi, pe o suprafață dură și plană. */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "sp-dorsal",
  "title": "Spondilită · coloana dorsală",
  "group": "Spondilită anchilozantă (fișe traduse din spaniolă)",
  "subtitle": "Atenuarea rigidității dorsale, întărirea extensorilor spatelui și a mușchilor omoplatului",
  "note": "Fișă tradusă din spaniolă. De 2 ori pe zi, pe o suprafață dură și plană.",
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
    "phaseDone": "Ai terminat exercițiile dorsale pentru spondilită. Bravo!",
    "test": "Bună! Eu sunt vocea ta pentru exerciții. Să începem."
  },
  "exercises": [
    {
      "id": "spd1",
      "title": "Capul, brațele și bustul sus, pe burtă",
      "sheet": "Cu fața în jos, cu brațele întinse la înălțimea umerilor și fruntea pe podea. Ridicați capul, brațele și partea de sus a bustului. Repetați aceste mișcări de 10 ori. (Original: „Boca abajo, los brazos extendidos a la altura de los hombros y la frente sobre el suelo. Levantar la cabeza, los brazos y la parte alta del busto. 10 veces repita estos movimientos.”)",
      "plain": "Pe burtă, brațele întinse, fruntea pe podea. Ridică capul, brațele și partea de sus a bustului, apoi coboară. 10 repetări. (În desenul de lateral, brațele apar întinse înainte.)",
      "intro": "Întinde-te pe burtă, cu brațele întinse și fruntea pe podea. Ridică capul, brațele și partea de sus a bustului, apoi coboară. Zece repetări.",
      "view": "supineTall",
      "start": "prArmsFlat",
      "reps": 10,
      "steps": [
        { "cue": "Ridică capul, brațele și partea de sus a bustului.", "label": "Capul, brațele și bustul sus", "pose": "prLiftAll", "move": 3, "hl": ["armL", "armR", "back", "head"] },
        { "cue": "Coboară.", "label": "Coboară", "pose": "prArmsFlat", "move": 3, "hl": [] }
      ]
    },
    {
      "id": "spd2",
      "title": "Brațele ridicate pe rând, pe burtă",
      "sheet": "Cu fața în jos, cu brațele întinse și fruntea pe podea. Ridicați alternativ brațele, fără să mișcați capul sau picioarele. Repetați aceste mișcări de 10 ori. (Original: „Boca abajo, los brazos extendidos y la frente sobre el suelo. Levantar alternativamente los brazos sin mover la cabeza ni las piernas. 10 veces repita estos movimientos.”)",
      "plain": "Pe burtă, brațele întinse, fruntea pe podea. Ridică pe rând câte un braț, fără să miști capul sau picioarele. 10 repetări (stâng + drept).",
      "intro": "Întinde-te pe burtă, cu brațele întinse și fruntea pe podea. Ridică pe rând câte un braț, fără să miști capul sau picioarele. Zece repetări.",
      "view": "supineTall",
      "start": "prArmsFlat",
      "reps": 10,
      "steps": [
        { "cue": "Ridică brațul stâng.", "label": "Brațul stâng sus", "pose": "prArmL", "move": 2.5, "hl": ["armL"] },
        { "cue": "Coboară și ridică brațul drept.", "label": "Brațul drept sus", "pose": "prArmR", "move": 3, "hl": ["armR"] },
        { "cue": "Coboară.", "label": "Coboară", "pose": "prArmsFlat", "move": 2.5, "hl": [] }
      ]
    },
    {
      "id": "spd3",
      "title": "Ambele brațe ridicate, pe burtă",
      "sheet": "Cu fața în jos, cu brațele întinse și fruntea pe podea. Ridicați ambele brațe în același timp, fără să mișcați capul sau picioarele. Repetați de 10 ori. (Original: „Boca abajo los brazos extendidos y la frente sobre el suelo. Levantar los dos brazos a la vez sin mover la cabeza ni las piernas. Repetir 10 veces.”)",
      "plain": "Pe burtă, brațele întinse, fruntea pe podea. Ridică ambele brațe deodată, fără să miști capul sau picioarele, apoi coboară. 10 repetări.",
      "intro": "Întinde-te pe burtă, cu brațele întinse și fruntea pe podea. Ridică ambele brațe în același timp, fără să miști capul sau picioarele. Zece repetări.",
      "view": "supineTall",
      "start": "prArmsFlat",
      "reps": 10,
      "steps": [
        { "cue": "Ridică ambele brațe în același timp.", "label": "Ambele brațe sus", "pose": "prBothArms", "move": 3, "hl": ["armL", "armR"] },
        { "cue": "Coboară.", "label": "Coboară", "pose": "prArmsFlat", "move": 3, "hl": [] }
      ]
    },
    {
      "id": "spd4",
      "title": "Brațele, capul și bustul sus, picioarele pe loc",
      "sheet": "Cu fața în jos, cu brațele întinse și fruntea pe podea. Ridicați brațele, capul și partea de sus a bustului, fără să mișcați picioarele. Repetați aceste mișcări de 10 ori. (Original: „Boca abajo, los brazos extendidos y la frente sobre el suelo. Levantar los brazos, la cabeza y la parte alta del busto sin mover las piernas. 10 veces repita estos movimientos.”)",
      "plain": "Pe burtă, brațele întinse, fruntea pe podea. Ridică brațele, capul și partea de sus a bustului, cu picioarele pe podea. 10 repetări.",
      "intro": "Întinde-te pe burtă, cu brațele întinse și fruntea pe podea. Ridică brațele, capul și partea de sus a bustului, fără să miști picioarele. Zece repetări.",
      "view": "supineTall",
      "start": "prArmsFlat",
      "reps": 10,
      "steps": [
        { "cue": "Ridică brațele, capul și partea de sus a bustului. Picioarele rămân jos.", "label": "Brațele, capul și bustul sus", "pose": "prLiftAll", "move": 3, "hl": ["armL", "armR", "back", "head"] },
        { "cue": "Coboară.", "label": "Coboară", "pose": "prArmsFlat", "move": 3, "hl": [] }
      ]
    },
    {
      "id": "spd5",
      "title": "Cerc cu brațul, din patru labe",
      "sheet": "În patru labe, ridicați brațul și mișcați-l în cerc, dinainte spre înapoi, urmărind cu privirea traseul brațului; la sfârșitul traseului inversați sensul. Repetați de 10 ori cu ambele brațe. (Original: „A gatas, levantar el brazo y moverlo en círculo de adelante hacia atrás siguiendo el recorrido del brazo con la mirada, al final del recorrido invertir el sentido. 10 veces repetir con ambos brazos.”)",
      "plain": "Din patru labe, ridică un braț și du-l în cerc, de la înainte spre sus și înapoi, urmărindu-l cu privirea. La capăt, inversează sensul. 10 repetări cu fiecare braț.",
      "intro": "Din patru labe, ridică un braț și du-l în cerc, dinainte, în sus, apoi înapoi, urmărindu-l cu privirea. La capătul traseului, inversează sensul. Zece repetări cu fiecare braț.",
      "view": "quadTall",
      "start": "quadT",
      "reps": 10,
      "sets": 1,
      "sides": ["Brațul stâng.", "Brațul drept."],
      "variants": [
        [
          { "cue": "Ridică brațul stâng înainte, apoi în sus și înapoi, cu privirea pe mână.", "label": "Brațul stâng în cerc", "pose": "qaL180", "move": 1.2, "hl": ["armL"] },
          { "cue": "Cerc.", "label": "Brațul stâng în cerc", "pose": "qaL135", "move": 0.9, "hl": ["armL"], "quiet": true },
          { "cue": "Cerc.", "label": "Brațul stâng în cerc", "pose": "qaL90", "move": 0.9, "hl": ["armL"], "quiet": true },
          { "cue": "Cerc.", "label": "Brațul stâng în cerc", "pose": "qaL45", "move": 0.9, "hl": ["armL"], "quiet": true },
          { "cue": "Cerc.", "label": "Brațul stâng în cerc", "pose": "qaL0", "move": 0.9, "hl": ["armL"], "quiet": true },
          { "cue": "Inversează sensul.", "label": "Inversează sensul", "pose": "qaL45", "move": 1.1, "hl": ["armL"] },
          { "cue": "Cerc.", "label": "Brațul stâng în cerc", "pose": "qaL90", "move": 0.9, "hl": ["armL"], "quiet": true },
          { "cue": "Cerc.", "label": "Brațul stâng în cerc", "pose": "qaL135", "move": 0.9, "hl": ["armL"], "quiet": true },
          { "cue": "Cerc.", "label": "Brațul stâng în cerc", "pose": "qaL180", "move": 0.9, "hl": ["armL"], "quiet": true },
          { "cue": "Coboară brațul.", "label": "Coboară brațul", "pose": "quadT", "move": 1.5, "hl": [] }
        ],
        [
          { "cue": "Ridică brațul drept înainte, apoi în sus și înapoi, cu privirea pe mână.", "label": "Brațul drept în cerc", "pose": "qaR180", "move": 1.2, "hl": ["armR"] },
          { "cue": "Cerc.", "label": "Brațul drept în cerc", "pose": "qaR135", "move": 0.9, "hl": ["armR"], "quiet": true },
          { "cue": "Cerc.", "label": "Brațul drept în cerc", "pose": "qaR90", "move": 0.9, "hl": ["armR"], "quiet": true },
          { "cue": "Cerc.", "label": "Brațul drept în cerc", "pose": "qaR45", "move": 0.9, "hl": ["armR"], "quiet": true },
          { "cue": "Cerc.", "label": "Brațul drept în cerc", "pose": "qaR0", "move": 0.9, "hl": ["armR"], "quiet": true },
          { "cue": "Inversează sensul.", "label": "Inversează sensul", "pose": "qaR45", "move": 1.1, "hl": ["armR"] },
          { "cue": "Cerc.", "label": "Brațul drept în cerc", "pose": "qaR90", "move": 0.9, "hl": ["armR"], "quiet": true },
          { "cue": "Cerc.", "label": "Brațul drept în cerc", "pose": "qaR135", "move": 0.9, "hl": ["armR"], "quiet": true },
          { "cue": "Cerc.", "label": "Brațul drept în cerc", "pose": "qaR180", "move": 0.9, "hl": ["armR"], "quiet": true },
          { "cue": "Coboară brațul.", "label": "Coboară brațul", "pose": "quadT", "move": 1.5, "hl": [] }
        ]
      ]
    },
    {
      "id": "spd6",
      "title": "Înclinări laterale, mâinile la ceafă",
      "sheet": "Așezat, cu mâinile împreunate la ceafă și picioarele depărtate cam cincizeci de centimetri. Înclinați bustul lateral spre stânga și apoi spre dreapta, cu spatele drept. Repetați aceste mișcări de 10 ori. (Original: „Sentado, las manos juntas detrás de la cabeza y los pies separados unos cincuenta centímetros. Inclinar el busto en lateral hacia la izquierda y después hacia la derecha con la espalda recta. 10 veces repita estos movimientos.”)",
      "plain": "Așezat, mâinile împreunate la ceafă, picioarele depărtate cam 50 cm. Înclină trunchiul lateral spre stânga, apoi spre dreapta, cu spatele drept. 10 repetări. Vederea e ca într-o oglindă: stânga ta este în dreapta ecranului.",
      "intro": "Stai pe un scaun, cu mâinile împreunate la ceafă și picioarele depărtate, cam cincizeci de centimetri. Înclină trunchiul lateral spre stânga, apoi spre dreapta, cu spatele drept. Zece repetări.",
      "view": "backSeatWide",
      "start": "bsLeanHands0",
      "reps": 10,
      "steps": [
        { "cue": "Înclină trunchiul lateral spre stânga, cu spatele drept.", "label": "Trunchiul spre stânga", "pose": "bsLeanHandsL", "move": 3, "hl": ["back"] },
        { "cue": "Revino la mijloc și înclină spre dreapta.", "label": "Trunchiul spre dreapta", "pose": "bsLeanHandsR", "move": 4, "hl": ["back"] },
        { "cue": "Revino la mijloc.", "label": "Revino la mijloc", "pose": "bsLeanHands0", "move": 2.5, "hl": [] }
      ]
    }
  ]
});
