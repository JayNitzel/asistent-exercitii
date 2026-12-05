/* Faza 3 – Programul Williams pentru patologia coloanei lombare.
 * Fișa: „Exercițiile se repetă de 8-10 ori fiecare, însoțite de exerciții de respirație" (se folosește 8, reglabil).
 * Duratele de ținere care lipsesc din fișă au valoarea implicită de 10 secunde (ca la Faza 1). */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "williams-faza3",
  "title": "Faza 3",
  "group": "Programul Williams · coloana lombară",
  "subtitle": "Programul Williams · asuplizarea coloanei lombare și tonifierea musculaturii slabe",
  "note": "Fiecare exercițiu se repetă de 6-10 ori, însoțite de respirație lentă. Se ajustează în Setări.",
  "defaults": { "reps": 8, "rest": 10, "perDay": 2 },
  "repsRange": [6, 10],
  "phrases": {
    "repFirst": "Repetarea {n} din {N}.",
    "repN": "Repetarea {n}.",
    "repLast": "Ultima repetare.",
    "exIntro": "Exercițiul {i}. {title}. {intro}",
    "exDone": "Bine! Exercițiul este terminat.",
    "rest": "Pauză, {T} secunde. Urmează: {next}.",
    "phaseDone": "Ai terminat Faza trei. Bravo!",
    "test": "Bună! Eu sunt vocea ta pentru exerciții. Să începem."
  },
  "exercises": [
    {
      "id": "f3e1",
      "title": "Bazinul basculat, cu pernă sub cap",
      "sheet": "Întins pe spate cu o pernă sub cap, șoldurile și genunchii flectați, picioarele pe sol - se presează coloana lombară de podea, contractând mușchii fesieri și abdominali, apoi se basculează bazinul prin ridicarea feselor de pe sol. Treptat se fac aceleași mișcări lombare și ale bazinului cu genunchii tot mai puțin flectați.",
      "plain": "Pe spate, cu o pernă sub cap, genunchii îndoiți, tălpile pe podea. Strânge fesele și abdomenul și lipește zona lombară de podea (10 secunde), apoi ridică fesele de pe podea și ține 5 secunde. Treptat, repetă mișcarea cu genunchii tot mai puțin îndoiți: primele repetări cu genunchii îndoiți, apoi mai întinși, apoi aproape întinși.",
      "intro": "Întins pe spate, cu o pernă sub cap și genunchii îndoiți. Strânge fesele și abdomenul, lipește zona lombară de podea, ține zece secunde, apoi ridică fesele de pe sol și ține cinci secunde. Treptat, repetă cu genunchii tot mai puțin îndoiți.",
      "view": "supine",
      "start": "pad1",
      "variants": [
        [
          { "cue": "Strânge fesele și abdomenul. Lipește zona lombară de podea. Ține zece secunde.", "label": "Lombara lipită de podea", "pose": "pad1Flat", "move": 2.5, "hold": 10, "hl": ["back"] },
          { "cue": "Ridică fesele de pe sol. Ține cinci secunde.", "label": "Ridică fesele de pe sol", "pose": "pad1Lift", "move": 3, "hold": 5, "hl": ["back"] },
          { "cue": "Coboară încet.", "label": "Coboară încet", "pose": "pad1", "move": 3, "hl": [] }
        ],
        [
          { "cue": "Genunchii mai puțin îndoiți. Strânge fesele și abdomenul. Lipește zona lombară de podea. Ține zece secunde.", "label": "Genunchii mai întinși, lombara lipită", "pose": "pad2Flat", "move": 2.5, "hold": 10, "hl": ["back"] },
          { "cue": "Ridică fesele de pe sol. Ține cinci secunde.", "label": "Ridică fesele de pe sol", "pose": "pad2Lift", "move": 3, "hold": 5, "hl": ["back"] },
          { "cue": "Coboară încet.", "label": "Coboară încet", "pose": "pad2", "move": 3, "hl": [] }
        ],
        [
          { "cue": "Genunchii și mai puțin îndoiți. Strânge fesele și abdomenul. Lipește zona lombară de podea. Ține zece secunde.", "label": "Genunchii aproape întinși, lombara lipită", "pose": "pad3Flat", "move": 2.5, "hold": 10, "hl": ["back"] },
          { "cue": "Ridică fesele de pe sol. Ține cinci secunde.", "label": "Ridică fesele de pe sol", "pose": "pad3Lift", "move": 3, "hold": 5, "hl": ["back"] },
          { "cue": "Coboară încet.", "label": "Coboară încet", "pose": "pad3", "move": 3, "hl": [] }
        ]
      ]
    },
    {
      "id": "f3e2",
      "title": "Spatele la perete",
      "sheet": "În ortostatism, cu spatele la perete și călcâiele la 25-30 de cm de acesta, se menține contactul lombei cu peretele și se apropie treptat călcâiele de perete.",
      "plain": "În picioare, cu spatele la perete și călcâiele la 25-30 cm de el. Ține zona lombară lipită de perete și apropie treptat călcâiele de perete.",
      "intro": "Stai în picioare cu spatele la perete. Călcâiele sunt la distanță de douăzeci și cinci sau treizeci de centimetri. Ține zona lombară lipită de perete și apropie treptat călcâiele de perete.",
      "view": "standing",
      "start": "wallA",
      "steps": [
        { "cue": "Lipește zona lombară de perete, călcâiele la treizeci de centimetri. Ține zece secunde.", "label": "Lombara lipită, călcâiele departe", "pose": "wallA", "move": 3, "hold": 10, "hl": ["back"] },
        { "cue": "Apropie călcâiele de perete. Ține zece secunde.", "label": "Apropie călcâiele de perete", "pose": "wallB", "move": 3, "hold": 10, "hl": ["back"] },
        { "cue": "Încă puțin mai aproape. Ține zece secunde.", "label": "Încă puțin mai aproape", "pose": "wallC", "move": 3, "hold": 10, "hl": ["back"] }
      ]
    },
    {
      "id": "f3e3",
      "title": "Bicicleta în aer",
      "sheet": "Din culcat pe spate, se face bicicleta cu pelvisul mult basculat înainte.",
      "plain": "Pe spate, pedalează cu picioarele în aer, ca pe bicicletă, ținând bazinul mult basculat înainte, așa cum ți-a arătat terapeutul. Fiecare repetare durează 6 secunde, apoi cobori picioarele.",
      "intro": "Întins pe spate, pedalează cu picioarele în aer, ca pe bicicletă, ținând bazinul mult basculat înainte. Fiecare repetare durează șase secunde, apoi coboară picioarele.",
      "view": "supineTall",
      "start": "flatTall",
      "steps": [
        { "cue": "Ridică picioarele și pedalează în aer, ca pe bicicletă.", "label": "Pedalează în aer", "pose": "bikeA", "move": 1.5, "hold": 6, "cycle": ["bikeB", "bikeA"], "cycleSec": 1.5, "hl": [] },
        { "cue": "Coboară picioarele.", "label": "Coboară picioarele", "pose": "flatTall", "move": 2, "hl": [] }
      ]
    },
    {
      "id": "f3e4",
      "title": "Ridicarea trunchiului",
      "sheet": "Din culcat pe spate, genunchii flectați, tălpile pe sol, se ridică capul, umerii și trunchiul cu brațele întinse în față, până ajung la nivelul genunchilor, apoi se revine în poziția inițială. Apoi se duc brațele în lateral de genunchi, spre stânga - dreapta.",
      "plain": "Pe spate, genunchii îndoiți, tălpile pe sol. Ridică capul, umerii și trunchiul, cu brațele întinse spre genunchi, apoi coboară. Apoi ridică-te din nou ducând brațele în lateral de genunchi, întâi spre stânga, apoi spre dreapta.",
      "intro": "Întins pe spate, cu genunchii îndoiți și tălpile pe sol. Ridică capul, umerii și trunchiul, cu brațele întinse spre genunchi, apoi coboară. Apoi ridică-te din nou, cu brațele în lateral de genunchi, spre stânga și spre dreapta.",
      "view": "supineTall",
      "start": "crunchStart",
      "steps": [
        { "cue": "Ridică capul, umerii și trunchiul, brațele întinse spre genunchi.", "label": "Ridică trunchiul, brațele spre genunchi", "pose": "crunchUp", "move": 2.5, "hl": ["back"] },
        { "cue": "Coboară încet.", "label": "Coboară încet", "pose": "crunchStart", "move": 2.5, "hl": [] },
        { "cue": "Ridică-te din nou, cu brațele în lateral, spre stânga.", "label": "Ridică-te, brațele spre stânga", "pose": "crunchUpL", "move": 2.5, "hl": ["back"] },
        { "cue": "Coboară încet.", "label": "Coboară încet", "pose": "crunchStart", "move": 2.5, "hl": [] },
        { "cue": "Ridică-te din nou, cu brațele în lateral, spre dreapta.", "label": "Ridică-te, brațele spre dreapta", "pose": "crunchUpR", "move": 2.5, "hl": ["back"] },
        { "cue": "Coboară încet.", "label": "Coboară încet", "pose": "crunchStart", "move": 2.5, "hl": [] }
      ]
    },
    {
      "id": "f3e5",
      "title": "Șezutul pe călcâie, brațele înainte",
      "sheet": "Din 4 labe se lasă șezutul pe călcâie, se întind brațele în față și se menține poziția 10 secunde, apoi se revine la poziția inițială.",
      "plain": "Din patru labe, lasă șezutul pe călcâie și întinde brațele în față pe podea. Ține 10 secunde, apoi revino în patru labe.",
      "intro": "Din patru labe, lasă șezutul pe călcâie, întinde brațele în față și ține zece secunde. Apoi revino în patru labe.",
      "view": "quad",
      "start": "quadK",
      "steps": [
        { "cue": "Lasă șezutul pe călcâie și întinde brațele în față. Ține zece secunde.", "label": "Șezutul pe călcâie, brațele înainte", "pose": "childK", "move": 3.5, "hold": 10, "hl": ["back"] },
        { "cue": "Revino în patru labe.", "label": "Revino în patru labe", "pose": "quadK", "move": 3.5, "hl": [] }
      ]
    },
    {
      "id": "f3e6",
      "title": "Braț și picior opus",
      "sheet": "Din 4 labe se ridică braț - picior opus.",
      "plain": "Din patru labe, ridică brațul stâng întins în față și, în același timp, piciorul drept întins în spate. Ține 5 secunde. Coboară, apoi la fel cu brațul drept și piciorul stâng.",
      "intro": "Din patru labe, ridică brațul stâng întins înainte și piciorul drept întins în spate, în același timp. Ține cinci secunde. Coboară, apoi fă la fel cu brațul drept și piciorul stâng.",
      "view": "quad",
      "start": "quad",
      "steps": [
        { "cue": "Ridică brațul stâng și piciorul drept. Ține cinci secunde.", "label": "Brațul stâng și piciorul drept", "pose": "bdLArmRLeg", "move": 3, "hold": 5, "hl": ["armL", "legR"] },
        { "cue": "Coboară.", "label": "Coboară", "pose": "quad", "move": 3, "hl": [] },
        { "cue": "Ridică brațul drept și piciorul stâng. Ține cinci secunde.", "label": "Brațul drept și piciorul stâng", "pose": "bdRArmLLeg", "move": 3, "hold": 5, "hl": ["armR", "legL"] },
        { "cue": "Coboară.", "label": "Coboară", "pose": "quad", "move": 3, "hl": [] }
      ]
    },
    {
      "id": "f3e7",
      "title": "Un braț întins în față",
      "sheet": "Din 4 labe se ridică câte un braț întins în față.",
      "plain": "Din patru labe, ridică un braț întins în față și ține 5 secunde, apoi coboară-l. La fel cu celălalt braț.",
      "intro": "Din patru labe, ridică un braț întins în față și ține cinci secunde, apoi coboară-l. Apoi fă la fel cu celălalt braț.",
      "view": "quad",
      "start": "quad",
      "steps": [
        { "cue": "Ridică brațul stâng întins în față. Ține cinci secunde.", "label": "Brațul stâng în față", "pose": "bdArmL", "move": 3, "hold": 5, "hl": ["armL"] },
        { "cue": "Coboară.", "label": "Coboară", "pose": "quad", "move": 3, "hl": ["armL"] },
        { "cue": "Ridică brațul drept întins în față. Ține cinci secunde.", "label": "Brațul drept în față", "pose": "bdArmR", "move": 3, "hold": 5, "hl": ["armR"] },
        { "cue": "Coboară.", "label": "Coboară", "pose": "quad", "move": 3, "hl": ["armR"] }
      ]
    },
    {
      "id": "f3e8",
      "title": "Genunchi la piept, piciorul în spate",
      "sheet": "Din 4 labe se trage un genunchi la piept apoi se întinde piciorul în spate.",
      "plain": "Din patru labe, trage un genunchi spre piept și ține 3 secunde, apoi întinde piciorul înapoi, în linie cu spatele, și ține 3 secunde. Revino în patru labe și fă la fel cu celălalt picior.",
      "intro": "Din patru labe, trage un genunchi spre piept și ține trei secunde, apoi întinde piciorul în spate și ține trei secunde. Revino în patru labe și fă la fel cu celălalt picior.",
      "view": "quad",
      "start": "quad",
      "steps": [
        { "cue": "Trage genunchiul stâng spre piept. Ține trei secunde.", "label": "Genunchiul stâng spre piept", "pose": "kcL", "move": 3, "hold": 3, "hl": ["legL"] },
        { "cue": "Întinde piciorul stâng în spate. Ține trei secunde.", "label": "Piciorul stâng în spate", "pose": "bdLegL", "move": 3, "hold": 3, "hl": ["legL"] },
        { "cue": "Revino în patru labe.", "label": "Revino în patru labe", "pose": "quad", "move": 2.5, "hl": [] },
        { "cue": "Trage genunchiul drept spre piept. Ține trei secunde.", "label": "Genunchiul drept spre piept", "pose": "kcR", "move": 3, "hold": 3, "hl": ["legR"] },
        { "cue": "Întinde piciorul drept în spate. Ține trei secunde.", "label": "Piciorul drept în spate", "pose": "bdLegR", "move": 3, "hold": 3, "hl": ["legR"] },
        { "cue": "Revino în patru labe.", "label": "Revino în patru labe", "pose": "quad", "move": 2.5, "hl": [] }
      ]
    },
    {
      "id": "f3e9",
      "title": "Coloana în sus și în jos",
      "sheet": "Din 4 labe se curbează coloana în jos și în sus.",
      "plain": "Din patru labe, curbează coloana în sus, ca o pisică, și ține 3 secunde, apoi curbează-o în jos și ține 3 secunde. Mișcare lentă, cu respirație calmă.",
      "intro": "Din patru labe, curbează coloana în sus, ca o pisică, și ține trei secunde, apoi curbează-o în jos și ține trei secunde. Mișcă-te încet și respiră calm.",
      "view": "quad",
      "start": "quad",
      "steps": [
        { "cue": "Curbează coloana în sus. Ține trei secunde.", "label": "Coloana curbată în sus", "pose": "cat", "move": 3, "hold": 3, "hl": ["back"] },
        { "cue": "Curbează coloana în jos. Ține trei secunde.", "label": "Coloana curbată în jos", "pose": "cow", "move": 3, "hold": 3, "hl": ["back"] }
      ]
    },
    {
      "id": "f3e10",
      "title": "Genunchii spre podea, în lateral",
      "sheet": "Din culcat pe spate, genunchii îndoiți, tălpile pe sol se duc ambii spre sol lateral.",
      "plain": "Pe spate, genunchii îndoiți, tălpile pe sol. Lasă ambii genunchi să cadă spre podea, în lateral: întâi spre stânga, apoi spre dreapta, ținând 5 secunde pe fiecare parte. Vederea e de sus: stânga ta este stânga ecranului.",
      "intro": "Întins pe spate, cu genunchii îndoiți și tălpile pe sol. Lasă ambii genunchi spre podea, în lateral, întâi spre stânga, apoi spre dreapta, ținând cinci secunde pe fiecare parte.",
      "view": "topHook",
      "start": "topHook",
      "steps": [
        { "cue": "Lasă genunchii spre stânga. Ține cinci secunde.", "label": "Genunchii spre stânga", "pose": "topRollL", "move": 3, "hold": 5, "hl": ["legL", "legR"] },
        { "cue": "Revino la mijloc.", "label": "Revino la mijloc", "pose": "topHook", "move": 2.5, "hl": ["legL", "legR"] },
        { "cue": "Lasă genunchii spre dreapta. Ține cinci secunde.", "label": "Genunchii spre dreapta", "pose": "topRollR", "move": 3, "hold": 5, "hl": ["legL", "legR"] },
        { "cue": "Revino la mijloc.", "label": "Revino la mijloc", "pose": "topHook", "move": 2.5, "hl": ["legL", "legR"] }
      ]
    },
    {
      "id": "f3e11",
      "title": "Genunchii la piept, cu mâinile",
      "sheet": "Din culcat pe spate, genunchii îndoiți, pacientul trage câte un genunchi la piept cu mâinile, apoi amândoi și menține 5 secunde după care revine la poziția inițială.",
      "plain": "Pe spate, genunchii îndoiți. Trage cu mâinile un genunchi la piept și ține 5 secunde, apoi celălalt, apoi amândoi genunchii, tot 5 secunde. Revino cu tălpile pe sol.",
      "intro": "Întins pe spate, cu genunchii îndoiți. Trage cu mâinile câte un genunchi la piept și ține cinci secunde. Apoi trage amândoi genunchii la piept, tot cinci secunde.",
      "view": "supine",
      "start": "hookFlat",
      "steps": [
        { "cue": "Trage genunchiul stâng la piept cu mâinile. Ține cinci secunde.", "label": "Genunchiul stâng la piept", "pose": "hookPullL", "move": 3, "hold": 5, "hl": ["legL"] },
        { "cue": "Revino cu talpa pe sol.", "label": "Revino, talpa pe sol", "pose": "hookFlat", "move": 3, "hl": ["legL"] },
        { "cue": "Trage genunchiul drept la piept cu mâinile. Ține cinci secunde.", "label": "Genunchiul drept la piept", "pose": "hookPullR", "move": 3, "hold": 5, "hl": ["legR"] },
        { "cue": "Revino cu talpa pe sol.", "label": "Revino, talpa pe sol", "pose": "hookFlat", "move": 3, "hl": ["legR"] },
        { "cue": "Trage amândoi genunchii la piept cu mâinile. Ține cinci secunde.", "label": "Amândoi genunchii la piept", "pose": "hookPullBoth", "move": 3.5, "hold": 5, "hl": ["legL", "legR"] },
        { "cue": "Revino cu tălpile pe sol.", "label": "Revino, tălpile pe sol", "pose": "hookFlat", "move": 3.5, "hl": ["legL", "legR"] }
      ]
    }
  ]
});
