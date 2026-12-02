/* Spondilită anchilozantă · coloana lombară.
 * Fișă în spaniolă („Los Ejercicios en la Espondilitis Anquilosante", partea 1, Ejercicios de Columna Lumbar), tradusă în română.
 * Obiective (din fișă): mobilizarea articulației coxo-vertebrale, întărirea mușchilor extensori ai coloanei, a
 * abdominalilor și a fesierilor, corectarea staticii lombare. De două ori pe zi, pe o suprafață dură și plană. */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "sp-lombar",
  "title": "Spondilită · coloana lombară",
  "group": "Spondilită anchilozantă (fișe traduse din spaniolă)",
  "subtitle": "Mobilizarea șoldurilor și a coloanei, întărirea spatelui, abdomenului și fesierilor",
  "note": "Fișă tradusă din spaniolă. De 2 ori pe zi, pe o suprafață dură și plană (podea sau saltea fermă).",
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
    "phaseDone": "Ai terminat exercițiile lombare pentru spondilită. Bravo!",
    "test": "Bună! Eu sunt vocea ta pentru exerciții. Să începem."
  },
  "exercises": [
    {
      "id": "spl1",
      "title": "Abdomenul strâns, genunchii la piept",
      "sheet": "Culcat pe spate, cu genunchii îndoiți, contractați abdominalele, apăsați zona lombară pe podea, aduceți ambii genunchi la piept, reveniți la poziția de plecare și ridicați ușor zona lombară. Repetați acest exercițiu de 10 ori. (Original: „De espaldas con las rodillas dobladas contraer los abdominales, presionar la zona lumbar contra el suelo, doblar ambas rodillas contra el pecho, volver a la posición de partida y levantar ligeramente la zona lumbar. Repetir este ejercicio 10 veces.”)",
      "plain": "Pe spate, genunchii îndoiți. Strânge abdomenul și apasă zona lombară pe podea. Adu ambii genunchi la piept. Revino cu tălpile pe sol și ridică ușor zona lombară. 10 repetări.",
      "intro": "Întins pe spate, cu genunchii îndoiți. Strânge abdomenul și apasă zona lombară pe podea. Adu ambii genunchi la piept. Apoi revino cu tălpile pe sol și ridică ușor zona lombară. Zece repetări.",
      "view": "supine",
      "start": "hookFlat",
      "reps": 10,
      "steps": [
        { "cue": "Strânge abdomenul și apasă zona lombară pe podea.", "label": "Lombara apăsată pe podea", "pose": "hookGlow", "move": 2.5, "hl": ["back"] },
        { "cue": "Adu ambii genunchi la piept.", "label": "Ambii genunchi la piept", "pose": "hookPullBoth", "move": 3, "hl": ["legL", "legR"] },
        { "cue": "Revino cu tălpile pe sol și ridică ușor zona lombară.", "label": "Tălpile pe sol, lombara ușor ridicată", "pose": "hookArch", "move": 3.5, "hl": ["back"] }
      ]
    },
    {
      "id": "spl2",
      "title": "Genunchii la piept și rotație, brațele în cruce",
      "sheet": "Culcat pe spate, cu genunchii îndoiți și brațele în cruce, la înălțimea umerilor. Îndoiți genunchii pe piept, apoi, printr-o rotație a abdomenului, apăsați genunchii uniți pe podea cât mai aproape de braț (fără să desprindeți umărul opus de podea), reveniți cu genunchii pe piept și apoi la poziția de plecare. În ambele sensuri. Repetați de 10 ori. (Original: „De espaldas las rodillas dobladas y los brazos en cruz a la altura de los hombros. Doblarlas rodillas sobre el pecho, después una rotación del abdomen apretar las rodillas juntas contra el suelo lo más cerca posible del brazo (sin despegar el hombro opuesto del suelo), volver las rodillas contra el pecho y después volver a la posición de partida. En ambos sentidos. Repetir 10 veces.”)",
      "plain": "Pe spate, brațele în cruce, genunchii îndoiți. Adu genunchii la piept, apoi rotește abdomenul și lasă genunchii uniți pe podea, cât mai aproape de braț, fără să desprinzi umărul opus. Revino la piept, apoi pe cealaltă parte. 10 repetări. Vederea e de sus: stânga ta este stânga ecranului.",
      "intro": "Întins pe spate, cu brațele în cruce și genunchii îndoiți. Adu genunchii la piept. Apoi rotește abdomenul și lasă genunchii uniți pe podea, cât mai aproape de braț, fără să desprinzi umărul opus de podea. Revino cu genunchii la piept și fă la fel pe cealaltă parte. Zece repetări.",
      "view": "topHook",
      "start": "topHookA",
      "reps": 10,
      "steps": [
        { "cue": "Brațele în cruce. Adu genunchii la piept.", "label": "Genunchii la piept", "pose": "topChestA", "move": 3, "hl": ["legL", "legR"] },
        { "cue": "Rotește abdomenul și lasă genunchii uniți spre stânga, cât mai aproape de braț. Umerii rămân pe podea.", "label": "Genunchii spre stânga", "pose": "topChestRollL", "move": 3.5, "hl": ["legL", "legR"] },
        { "cue": "Revino cu genunchii la piept.", "label": "Revino cu genunchii la piept", "pose": "topChestA", "move": 3, "hl": ["legL", "legR"] },
        { "cue": "Rotește abdomenul și lasă genunchii uniți spre dreapta, cât mai aproape de braț. Umerii rămân pe podea.", "label": "Genunchii spre dreapta", "pose": "topChestRollR", "move": 3.5, "hl": ["legL", "legR"] },
        { "cue": "Revino cu genunchii la piept.", "label": "Revino cu genunchii la piept", "pose": "topChestA", "move": 3, "hl": ["legL", "legR"] },
        { "cue": "Revino cu tălpile pe sol.", "label": "Tălpile pe sol", "pose": "topHookA", "move": 3, "hl": ["legL", "legR"] }
      ]
    },
    {
      "id": "spl3",
      "title": "Ridicarea ambelor picioare, pe burtă",
      "sheet": "Cu fața în jos, cu picioarele întinse și mâinile sub frunte. Ridicați simultan ambele picioare întinse. Repetați de 10 ori ambele mișcări. (Original: „Boca abajo, las piernas extendidas y las manos bajo la frente. Levantar simultáneamente ambas piernas extendidas. Repetir 10 veces ambos movimientos.”)",
      "plain": "Pe burtă, picioarele întinse, mâinile sub frunte. Ridică ambele picioare întinse deodată, apoi coboară-le. 10 repetări.",
      "intro": "Întinde-te pe burtă, cu picioarele întinse și mâinile sub frunte. Ridică ambele picioare întinse în același timp, apoi coboară-le. Zece repetări.",
      "view": "supineTall",
      "start": "prFlat",
      "reps": 10,
      "steps": [
        { "cue": "Ridică ambele picioare întinse.", "label": "Picioarele sus", "pose": "prLegs", "move": 3, "hl": ["legL", "legR"] },
        { "cue": "Coboară picioarele.", "label": "Coboară picioarele", "pose": "prFlat", "move": 3, "hl": ["legL", "legR"] }
      ]
    },
    {
      "id": "spl4",
      "title": "Un braț și piciorul opus, pe burtă",
      "sheet": "Cu fața în jos, cu brațele întinse înainte. Ridicați simultan un braț întins și piciorul opus. Repetați de 10 ori ambele mișcări. (Original: „Boca abajo, los brazos extendidos hacia adelante. Levantar simultáneamente un brazo extendido y la pierna opuesta. Ambos movimientos repetir 10 veces.”)",
      "plain": "Pe burtă, brațele întinse înainte. Ridică în același timp un braț întins și piciorul opus, apoi coboară-le. 10 repetări pentru fiecare combinație (brațul stâng cu piciorul drept, apoi brațul drept cu piciorul stâng).",
      "intro": "Întinde-te pe burtă, cu brațele întinse înainte. Ridică în același timp un braț întins și piciorul opus, apoi coboară-le. Zece repetări pentru fiecare combinație.",
      "view": "supineTall",
      "start": "prArmsFlat",
      "reps": 10,
      "sets": 1,
      "sides": ["Brațul stâng și piciorul drept.", "Brațul drept și piciorul stâng."],
      "variants": [
        [
          { "cue": "Ridică brațul stâng și piciorul drept, întinse.", "label": "Brațul stâng și piciorul drept", "pose": "prArmLLegR", "move": 3, "hl": ["armL", "legR"] },
          { "cue": "Coboară.", "label": "Coboară", "pose": "prArmsFlat", "move": 3, "hl": [] }
        ],
        [
          { "cue": "Ridică brațul drept și piciorul stâng, întinse.", "label": "Brațul drept și piciorul stâng", "pose": "prArmRLegL", "move": 3, "hl": ["armR", "legL"] },
          { "cue": "Coboară.", "label": "Coboară", "pose": "prArmsFlat", "move": 3, "hl": [] }
        ]
      ]
    },
    {
      "id": "spl5",
      "title": "Ridicarea capului și a bustului, pe burtă",
      "sheet": "Cu fața în jos, cu picioarele întinse și mâinile sub cap. Ridicați capul și bustul, cu mâinile mereu pe frunte. Repetați aceste mișcări de 10 ori. (Original: „Boca abajo, las piernas extendidas y las manos bajo la cabeza. Levantar la cabeza y el busto con las manos siempre en la frente. 10 veces repita estos movimientos.”)",
      "plain": "Pe burtă, picioarele întinse, mâinile sub cap. Ridică capul și bustul, cu mâinile mereu pe frunte, apoi coboară. 10 repetări.",
      "intro": "Întinde-te pe burtă, cu picioarele întinse și mâinile sub cap. Ridică capul și bustul, cu mâinile mereu pe frunte, apoi coboară. Zece repetări.",
      "view": "supineTall",
      "start": "prFlat",
      "reps": 10,
      "steps": [
        { "cue": "Ridică capul și bustul, mâinile rămân pe frunte.", "label": "Capul și bustul sus", "pose": "prChest", "move": 3, "hl": ["back", "head"] },
        { "cue": "Coboară.", "label": "Coboară", "pose": "prFlat", "move": 3, "hl": [] }
      ]
    },
    {
      "id": "spl6",
      "title": "Spatele plat, rotund și așezat pe călcâie",
      "sheet": "În patru labe, cu coapsele și brațele în poziție verticală și spatele plat. Strângeți abdomenul, rotunjiți spatele și așezați-vă pe călcâie, apoi reveniți la poziția de plecare, scobind ușor zona lombară. Repetați aceste mișcări de 10 ori. (Original: „A gatas los muslos y los brazos en posición vertical y la espalda plana. Encoger el vientre, encoger la espalda y sentarse sobre los talones, volver a la posición de partida ahuecando ligeramente la zona lumbar. 10 veces repita estos movimientos.”)",
      "plain": "Din patru labe, cu spatele plat. Strânge abdomenul, rotunjește spatele și așază-te pe călcâie. Revino în patru labe, scobind ușor zona lombară. 10 repetări.",
      "intro": "Din patru labe, cu coapsele și brațele verticale și spatele plat. Strânge abdomenul, rotunjește spatele și așază-te pe călcâie. Apoi revino în patru labe, scobind ușor zona lombară. Zece repetări.",
      "view": "quad",
      "start": "quad",
      "reps": 10,
      "steps": [
        { "cue": "Strânge abdomenul și rotunjește spatele.", "label": "Abdomenul strâns, spatele rotund", "pose": "cat", "move": 2.5, "hl": ["back"] },
        { "cue": "Așază-te pe călcâie.", "label": "Așază-te pe călcâie", "pose": "child", "move": 3, "hl": ["back"] },
        { "cue": "Revino în patru labe, scobind ușor zona lombară.", "label": "Patru labe, lombara scobită", "pose": "quadHollow", "move": 3.5, "hl": ["back"] }
      ]
    },
    {
      "id": "spl7",
      "title": "Genunchiul la piept, piciorul în spate",
      "sheet": "În patru labe, îndoiți un genunchi spre piept rotunjind spatele și întindeți piciorul înapoi. Cu ambele picioare, repetați de 10 ori. (Original: „A gatas, doblar una rodilla sobre el pecho encorvando la espalda y extender la pierna hacia atrás. Con ambas piernas repetir 10 veces.”)",
      "plain": "Din patru labe, adu un genunchi spre piept, rotunjind spatele, apoi întinde piciorul înapoi. 10 repetări cu fiecare picior.",
      "intro": "Din patru labe, adu un genunchi spre piept, rotunjind spatele, apoi întinde piciorul înapoi. Zece repetări cu fiecare picior.",
      "view": "quad",
      "start": "quad",
      "reps": 10,
      "sets": 1,
      "sides": ["Piciorul stâng.", "Piciorul drept."],
      "variants": [
        [
          { "cue": "Adu genunchiul stâng spre piept, rotunjind spatele.", "label": "Genunchiul stâng spre piept", "pose": "kcLr", "move": 3, "hl": ["legL", "back"] },
          { "cue": "Întinde piciorul stâng înapoi.", "label": "Piciorul stâng înapoi", "pose": "bdLegL", "move": 3, "hl": ["legL"] },
          { "cue": "Revino în patru labe.", "label": "Revino în patru labe", "pose": "quad", "move": 2.5, "hl": [] }
        ],
        [
          { "cue": "Adu genunchiul drept spre piept, rotunjind spatele.", "label": "Genunchiul drept spre piept", "pose": "kcRr", "move": 3, "hl": ["legR", "back"] },
          { "cue": "Întinde piciorul drept înapoi.", "label": "Piciorul drept înapoi", "pose": "bdLegR", "move": 3, "hl": ["legR"] },
          { "cue": "Revino în patru labe.", "label": "Revino în patru labe", "pose": "quad", "move": 2.5, "hl": [] }
        ]
      ]
    },
    {
      "id": "spl8",
      "title": "Așezat pe podea: spatele rotund, apoi lăsat pe spate",
      "sheet": "Așezat, cu genunchii îndoiți și brațele întinse înainte, la înălțimea umerilor. Rotunjiți spatele și apoi lăsați-vă pe spate cât mai mult posibil, fără să pierdeți echilibrul. Repetați aceste mișcări de 10 ori. (Original: „Sentado, las rodillas dobladas y los brazos extendidos hacia adelante a la altura de los hombros. Encorvar la espalda y después echarse atrás al máximo posible sin perder el equilibrio. 10 veces repita estos movimientos.”)",
      "plain": "Așezat pe podea, genunchii îndoiți, brațele întinse înainte la înălțimea umerilor. Rotunjește spatele, apoi lasă-te pe spate cât poți, fără să pierzi echilibrul. 10 repetări.",
      "intro": "Stai pe podea, cu genunchii îndoiți și brațele întinse înainte, la înălțimea umerilor. Rotunjește spatele, apoi lasă-te pe spate cât poți de mult, fără să pierzi echilibrul. Zece repetări.",
      "view": "floorSit",
      "start": "fsUp",
      "reps": 10,
      "steps": [
        { "cue": "Brațele întinse înainte. Rotunjește spatele.", "label": "Rotunjește spatele", "pose": "fsCurl", "move": 3, "hl": ["back"] },
        { "cue": "Lasă-te pe spate cât poți, fără să pierzi echilibrul.", "label": "Lasă-te pe spate", "pose": "fsBack", "move": 3.5, "hl": ["back"] },
        { "cue": "Revino.", "label": "Revino", "pose": "fsUp", "move": 3, "hl": [] }
      ]
    }
  ]
});
