/* Exerciții cu bastonul (5 exerciții).
 * Fișa lasă necompletat numărul de repetări: se folosește valoarea implicită (6).
 * Respirația: se inspiră la ridicare / depărtare și se expiră la revenire, așa cum scrie în fișă. */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "baston",
  "title": "Exerciții cu bastonul",
  "group": "Programe de kinetoterapie",
  "subtitle": "Mobilitate pentru umeri și spate, cu un baston",
  "note": "Ai nevoie de un baston (sau o coadă de mătură). Fiecare exercițiu se repetă de 5-7 ori. Se ajustează în Setări.",
  "defaults": { "reps": 6, "rest": 10, "perDay": 2 },
  "repsRange": [5, 7],
  "phrases": {
    "repFirst": "Repetarea {n} din {N}.",
    "repN": "Repetarea {n}.",
    "repLast": "Ultima repetare.",
    "exIntro": "Exercițiul {i}. {title}. {intro}",
    "exDone": "Bine! Exercițiul este terminat.",
    "rest": "Pauză, {T} secunde. Urmează: {next}.",
    "phaseDone": "Ai terminat exercițiile cu bastonul. Bravo!",
    "test": "Bună! Eu sunt vocea ta pentru exerciții. Să începem."
  },
  "exercises": [
    {
      "id": "b1",
      "title": "Bastonul deasupra capului",
      "sheet": "Se prinde bastonul cu ambele mâini și se ridică deasupra capului, menținând coatele drepte. Se trage aer în piept când se ridică bastonul, se dă tot aerul afară când revenim în poziția inițială.",
      "plain": "În picioare, ține bastonul cu ambele mâini în fața coapselor. Inspiră și ridică bastonul deasupra capului, cu coatele drepte. Expiră și revino. În desen, bastonul se vede ca un cerc în mâini.",
      "intro": "Stai în picioare, cu bastonul ținut în ambele mâini. Trage aer în piept și ridică bastonul deasupra capului, cu coatele drepte. Dă tot aerul afară când revii.",
      "view": "standingTall",
      "start": "stickDown",
      "steps": [
        { "cue": "Inspiră și ridică bastonul deasupra capului, coatele drepte.", "label": "Inspiră, bastonul sus", "pose": "stickUp", "move": 3.5, "hl": ["armL", "armR"] },
        { "cue": "Expiră și revino.", "label": "Expiră, revino", "pose": "stickDown", "move": 3.5, "hl": ["armL", "armR"] }
      ]
    },
    {
      "id": "b2",
      "title": "Bastonul în lateral, dreapta și stânga",
      "sheet": "Se prinde bastonul de capetele lui și se duce înspre dreapta, ridicând brațul drept (cu cotul întins); apoi facem pe partea stângă. Se trage aer în piept când se ridică bastonul, se dă tot aerul afară când se revine în poziția inițială.",
      "plain": "În picioare, ține bastonul de capete. Inspiră și du bastonul spre dreapta, ridicând brațul drept cu cotul întins; expiră și revino. Apoi la fel spre stânga. Bastonul se ține de capete, pornește de la orizontală și ajunge vertical; brațul de sus rămâne întins, iar mâna lui descrie un arc de cerc; brațul de jos, cu cotul pe lângă corp, împinge bastonul în sus ca o pompă, cu pivotul în cot. Vederea e ca într-o oglindă: stânga ta este în dreapta ecranului.",
      "intro": "Stai în picioare și ține bastonul de capete. Trage aer în piept și du bastonul spre dreapta, ridicând brațul drept cu cotul întins. Dă aerul afară și revino. Apoi fă la fel spre stânga.",
      "view": "backTall",
      "start": "stkLowT",
      "steps": [
        { "cue": "Inspiră și ridică brațul drept, ducând bastonul spre dreapta.", "label": "Inspiră, bastonul spre dreapta", "pose": "stkRT", "via": ["stkRT1", "stkRT2", "stkRT3", "stkRT4", "stkRT5", "stkRT6", "stkRT7"], "move": 3.5, "hl": ["armR"] },
        { "cue": "Expiră și revino.", "label": "Expiră, revino", "pose": "stkLowT", "via": ["stkRT7", "stkRT6", "stkRT5", "stkRT4", "stkRT3", "stkRT2", "stkRT1"], "move": 3, "hl": ["armR"] },
        { "cue": "Inspiră și ridică brațul stâng, ducând bastonul spre stânga.", "label": "Inspiră, bastonul spre stânga", "pose": "stkLT", "via": ["stkLT1", "stkLT2", "stkLT3", "stkLT4", "stkLT5", "stkLT6", "stkLT7"], "move": 3.5, "hl": ["armL"] },
        { "cue": "Expiră și revino.", "label": "Expiră, revino", "pose": "stkLowT", "via": ["stkLT7", "stkLT6", "stkLT5", "stkLT4", "stkLT3", "stkLT2", "stkLT1"], "move": 3, "hl": ["armL"] }
      ]
    },
    {
      "id": "b3",
      "title": "Bastonul la spate, depărtat",
      "sheet": "Se duce bastonul la spate, cu coatele drepte, se depărtează bastonul de spate. Se trage aer în piept când se depărtează bastonul de spate, se dă tot aerul afară când se revine în poziția inițială.",
      "plain": "În picioare, ține bastonul la spate, cu coatele drepte. Inspiră și depărtează bastonul de spate, ridicându-l în spate. Expiră și revino.",
      "intro": "Stai în picioare, cu bastonul ținut la spate, cu coatele drepte. Trage aer în piept și depărtează bastonul de spate. Dă tot aerul afară când revii.",
      "view": "standing2",
      "start": "stickBackLow",
      "steps": [
        { "cue": "Inspiră și depărtează bastonul de spate, coatele drepte.", "label": "Inspiră, bastonul depărtat de spate", "pose": "stickBackUp", "move": 3.5, "hl": ["armL", "armR"] },
        { "cue": "Expiră și revino.", "label": "Expiră, revino", "pose": "stickBackLow", "move": 3.5, "hl": ["armL", "armR"] }
      ]
    },
    {
      "id": "b4",
      "title": "Bastonul la spate, ridicat",
      "sheet": "Cu bastonul la spate, se îndoaie coatele și se ridică bastonul până umerii ajung la 90°. Se trage aer în piept pe ridicare, se scoate aerul afară pe revenire.",
      "plain": "În picioare, cu bastonul la spate. Inspiră, îndoaie coatele și ridică coatele (nu bastonul) până la nivelul umerilor; bastonul rămâne sub nivelul umerilor. Expiră și coboară coatele.",
      "intro": "Stai în picioare, cu bastonul la spate. Trage aer în piept, îndoaie coatele și ridică coatele până la nivelul umerilor; bastonul rămâne mai jos. Dă aerul afară când cobori.",
      "view": "standing2",
      "start": "stickBackLow",
      "steps": [
        { "cue": "Inspiră, îndoaie coatele și ridică coatele până la nivelul umerilor.", "label": "Inspiră, coatele la nivelul umerilor", "pose": "stickBackRaise", "move": 3.5, "hl": ["armL", "armR"] },
        { "cue": "Expiră și coboară coatele.", "label": "Expiră, coboară coatele", "pose": "stickBackLow", "move": 3.5, "hl": ["armL", "armR"] }
      ]
    },
    {
      "id": "b5",
      "title": "Bastonul tras spre piept",
      "sheet": "Se întinde bastonul înainte, cu brațele perfect întinse și se trage bastonul spre piept. Se trage aer în piept în timp ce se trage bastonul, se dă tot aerul afară când se revine.",
      "plain": "În picioare, întinde bastonul înainte, cu brațele perfect întinse, la orizontală. Inspiră și trage bastonul spre piept (nu spre burtă), cu brațele și coatele tot la orizontală, la nivelul umerilor, ca la exercițiul cu bara la piept; mișcarea e de „pompare”. Expiră și întinde din nou brațele înainte.",
      "intro": "Stai în picioare. Întinde bastonul înainte, cu brațele perfect întinse. Trage aer în piept și trage bastonul spre piept. Dă tot aerul afară când revii.",
      "view": "standing",
      "start": "stickFwd",
      "steps": [
        { "cue": "Inspiră și trage bastonul spre piept.", "label": "Inspiră, bastonul spre piept", "pose": "stickPull", "move": 3.5, "hl": ["armL", "armR"] },
        { "cue": "Expiră și întinde brațele înainte.", "label": "Expiră, brațele înainte", "pose": "stickFwd", "move": 3.5, "hl": ["armL", "armR"] }
      ]
    }
  ]
});
