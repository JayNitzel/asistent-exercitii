/* Faza 1 – Programul Williams pentru patologia coloanei lombare.
 * Fișier de date pur (JSON atribuit unei variabile), citit și de scriptul care generează vocea.
 * Pozele (pose) sunt definite în js/figure.js. Timpii (move, hold) sunt în secunde. */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "williams-faza1",
  "title": "Faza 1",
  "group": "Programul Williams · coloana lombară",
  "subtitle": "Programul Williams · coloana lombară",
  "note": "Fiecare exercițiu se repetă de 5-7 ori, de 2 ori pe zi.",
  "defaults": { "reps": 6, "rest": 10, "perDay": 2 },
  "repsRange": [5, 7],
  "phrases": {
    "repFirst": "Repetarea {n} din {N}.",
    "repN": "Repetarea {n}.",
    "repLast": "Ultima repetare.",
    "exIntro": "Exercițiul {i}. {title}. {intro}",
    "exDone": "Bine! Exercițiul este terminat.",
    "rest": "Pauză, {T} secunde. Urmează: {next}.",
    "phaseDone": "Ai terminat Faza unu. Bravo!",
    "test": "Bună! Eu sunt vocea ta pentru exerciții. Să începem."
  },
  "exercises": [
    {
      "id": "e1",
      "title": "Genunchi îndoiți pe rând",
      "sheet": "Întins pe spate, se flectează și se extind genunchii alternativ.",
      "plain": "Stai întins pe spate. Îndoaie genunchiul stâng (talpa alunecă pe saltea spre fese), apoi întinde piciorul la loc. Apoi la fel cu piciorul drept. O repetare = stâng + drept.",
      "intro": "Întins pe spate, îndoaie și întinde genunchii pe rând. Începe cu piciorul stâng, apoi cel drept. O repetare înseamnă ambele picioare.",
      "view": "supine",
      "start": "flat",
      "steps": [
        { "cue": "Îndoaie genunchiul stâng.", "label": "Îndoaie genunchiul stâng", "pose": "bendL", "move": 2.5, "hl": ["legL"] },
        { "cue": "Întinde piciorul stâng.", "label": "Întinde piciorul stâng", "pose": "flat", "move": 2.5, "hl": ["legL"] },
        { "cue": "Îndoaie genunchiul drept.", "label": "Îndoaie genunchiul drept", "pose": "bendR", "move": 2.5, "hl": ["legR"] },
        { "cue": "Întinde piciorul drept.", "label": "Întinde piciorul drept", "pose": "flat", "move": 2.5, "hl": ["legR"] }
      ]
    },
    {
      "id": "e2",
      "title": "Genunchii la piept",
      "sheet": "Întins pe spate, se trage la piept câte un genunchi, se menține 10 sec., apoi se revine la poziția cu membrele inferioare întinse, apoi se trag amândoi genunchii la piept.",
      "plain": "Pe spate, tragi cu mâinile genunchiul stâng spre piept și ții 10 secunde. Revii cu piciorul întins. La fel cu genunchiul drept. La final tragi amândoi genunchii la piept, 10 secunde.",
      "intro": "Întins pe spate, trage cu mâinile câte un genunchi la piept și ține zece secunde. Apoi celălalt genunchi, apoi amândoi.",
      "view": "supine",
      "start": "flat",
      "steps": [
        { "cue": "Trage genunchiul stâng la piept. Ține zece secunde.", "label": "Genunchiul stâng la piept", "pose": "kneeL", "move": 3, "hold": 10, "hl": ["legL"] },
        { "cue": "Întinde piciorul.", "label": "Întinde piciorul", "pose": "flat", "move": 3, "hl": ["legL"] },
        { "cue": "Trage genunchiul drept la piept. Ține zece secunde.", "label": "Genunchiul drept la piept", "pose": "kneeR", "move": 3, "hold": 10, "hl": ["legR"] },
        { "cue": "Întinde piciorul.", "label": "Întinde piciorul", "pose": "flat", "move": 3, "hl": ["legR"] },
        { "cue": "Trage amândoi genunchii la piept. Ține zece secunde.", "label": "Amândoi genunchii la piept", "pose": "kneeBoth", "move": 3.5, "hold": 10, "hl": ["legL", "legR"] },
        { "cue": "Întinde picioarele și relaxează-te.", "label": "Întinde picioarele, relaxează-te", "pose": "flat", "move": 3.5, "hl": ["legL", "legR"] }
      ]
    },
    {
      "id": "e3",
      "title": "Genunchi la piept, mâinile la ceafă",
      "sheet": "Întins pe spate cu mâinile la ceafă, tălpile pe sol, se ridică câte un genunchi la piept - se menține 10 secunde apoi se relaxează.",
      "plain": "Pe spate, mâinile la ceafă, genunchii îndoiți, tălpile pe sol. Ridici un genunchi spre piept și ții 10 secunde, apoi relaxezi și pui talpa jos. La fel cu celălalt genunchi.",
      "intro": "Întins pe spate, mâinile la ceafă, genunchii îndoiți, tălpile pe sol. Ridică pe rând câte un genunchi spre piept și ține zece secunde.",
      "view": "supine",
      "start": "hook",
      "steps": [
        { "cue": "Ridică genunchiul stâng spre piept. Ține zece secunde.", "label": "Genunchiul stâng spre piept", "pose": "hookKneeL", "move": 3, "hold": 10, "hl": ["legL"] },
        { "cue": "Relaxează. Pune talpa pe sol.", "label": "Relaxează, talpa pe sol", "pose": "hook", "move": 3, "hl": ["legL"] },
        { "cue": "Ridică genunchiul drept spre piept. Ține zece secunde.", "label": "Genunchiul drept spre piept", "pose": "hookKneeR", "move": 3, "hold": 10, "hl": ["legR"] },
        { "cue": "Relaxează. Pune talpa pe sol.", "label": "Relaxează, talpa pe sol", "pose": "hook", "move": 3, "hl": ["legR"] }
      ]
    },
    {
      "id": "e4",
      "title": "Zona lombară lipită de podea",
      "sheet": "Întins pe spate cu brațele întinse deasupra capului și genunchii îndoiți, se încearcă să se lipească zona lombară de podea contractând musculatura abdominală.",
      "plain": "Pe spate, brațele întinse deasupra capului, genunchii îndoiți. Strânge abdomenul și apasă partea de jos a spatelui în podea. Ține 10 secunde, apoi relaxează.",
      "intro": "Întins pe spate, brațele deasupra capului, genunchii îndoiți. Strânge abdomenul și lipește partea de jos a spatelui de podea. Ține zece secunde.",
      "view": "supine",
      "start": "tiltStart",
      "steps": [
        { "cue": "Strânge abdomenul. Lipește spatele de podea. Ține zece secunde.", "label": "Spatele lipit de podea", "pose": "tiltFlat", "move": 2.5, "hold": 10, "hl": ["back"] },
        { "cue": "Relaxează.", "label": "Relaxează", "pose": "tiltStart", "move": 3, "hl": [] }
      ]
    },
    {
      "id": "e5",
      "title": "Aplecare în față, pe scaun",
      "sheet": "În șezând pe scaun cu mâinile pe lângă corp, se apleacă trunchiul în față cu capul între picioare și palmele ating podeaua, se menține 3 secunde și apoi se revine la poziția inițială.",
      "plain": "Stai pe scaun, mâinile pe lângă corp. Apleacă-te în față, cu capul între picioare, până atingi podeaua cu palmele. Ține 3 secunde, apoi revino drept.",
      "intro": "Stai pe scaun, cu mâinile pe lângă corp. Apleacă-te în față, cu capul între picioare, până atingi podeaua cu palmele. Ține trei secunde.",
      "view": "seated",
      "start": "seatedUp",
      "steps": [
        { "cue": "Apleacă-te în față, palmele pe podea. Ține trei secunde.", "label": "Apleacă-te, palmele pe podea", "pose": "seatedBent", "move": 3.5, "hold": 3, "hl": ["back"] },
        { "cue": "Revino încet în poziție dreaptă.", "label": "Revino drept", "pose": "seatedUp", "move": 3.5, "hl": ["back"] }
      ]
    }
  ]
});
