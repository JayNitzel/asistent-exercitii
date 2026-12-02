/* Faza 2 – Programul Williams pentru patologia coloanei lombare.
 * Exercițiile 6 și 7 din fișă (din atârnat, la spalier) nu sunt incluse: utilizatorul nu are spalier.
 * Fișa nu precizează numărul de repetări pentru Faza 2; se folosește setarea comună (5-7). */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "williams-faza2",
  "title": "Faza 2",
  "group": "Programul Williams · coloana lombară",
  "subtitle": "Programul Williams · coloana lombară",
  "note": "Fișa nu precizează numărul de repetări la Faza 2; folosim aceeași setare ca la Faza 1 (se schimbă în Setări).",
  "defaults": { "reps": 6, "rest": 10, "perDay": 2 },
  "repsRange": [5, 7],
  "phrases": {
    "repFirst": "Repetarea {n} din {N}.",
    "repN": "Repetarea {n}.",
    "repLast": "Ultima repetare.",
    "exIntro": "Exercițiul {i}. {title}. {intro}",
    "exDone": "Bine! Exercițiul este terminat.",
    "rest": "Pauză, {T} secunde. Urmează: {next}.",
    "phaseDone": "Ai terminat Faza doi. Bravo!",
    "test": "Bună! Eu sunt vocea ta pentru exerciții. Să începem."
  },
  "exercises": [
    {
      "id": "f2e1",
      "title": "Rotația bazinului",
      "sheet": "Întins pe spate cu genunchii îndoiți și tălpile pe podea, se rotește bazinul spre stânga/dreapta.",
      "plain": "Pe spate, genunchii îndoiți, tălpile pe podea. Lasă genunchii uniți să cadă încet spre stânga, apoi revino la mijloc și lasă-i spre dreapta. Umerii rămân pe podea. Vederea e de sus: stânga ta este stânga ecranului.",
      "intro": "Întins pe spate, cu genunchii îndoiți și tălpile pe podea. Lasă genunchii uniți să cadă încet spre stânga, apoi revino la mijloc și lasă-i spre dreapta. Umerii rămân pe podea.",
      "view": "topHook",
      "start": "topHook",
      "steps": [
        { "cue": "Lasă genunchii spre stânga.", "label": "Genunchii spre stânga", "pose": "topRollL", "move": 3, "hl": ["legL", "legR"] },
        { "cue": "Revino la mijloc.", "label": "Revino la mijloc", "pose": "topHook", "move": 2.5, "hl": ["legL", "legR"] },
        { "cue": "Lasă genunchii spre dreapta.", "label": "Genunchii spre dreapta", "pose": "topRollR", "move": 3, "hl": ["legL", "legR"] },
        { "cue": "Revino la mijloc.", "label": "Revino la mijloc", "pose": "topHook", "move": 2.5, "hl": ["legL", "legR"] }
      ]
    },
    {
      "id": "f2e2",
      "title": "Călcâiul pe genunchiul opus",
      "sheet": "Întins pe spate cu membrele inferioare întinse, se pune călcâiul pe genunchiul piciorului opus și se lasă coapsa spre podea apoi se revine la poziția inițială.",
      "plain": "Pe spate, picioarele întinse. Pune călcâiul stâng pe genunchiul drept, apoi lasă coapsa stângă să coboare spre podea, în lateral. Revino cu piciorul întins. Apoi la fel cu celălalt picior. Vederea e de sus: stânga ta este stânga ecranului.",
      "intro": "Întins pe spate, cu picioarele întinse. Pune călcâiul stâng pe genunchiul drept, apoi lasă coapsa stângă să coboare spre podea. Revino, apoi fă la fel cu celălalt picior.",
      "view": "top",
      "start": "topFlat",
      "steps": [
        { "cue": "Pune călcâiul stâng pe genunchiul drept.", "label": "Călcâiul stâng pe genunchiul drept", "pose": "topFig4L", "move": 3, "hl": ["legL"] },
        { "cue": "Lasă coapsa stângă spre podea.", "label": "Coapsa stângă spre podea", "pose": "topFig4LDrop", "move": 3, "hl": ["legL"] },
        { "cue": "Revino cu piciorul întins.", "label": "Revino, piciorul întins", "pose": "topFlat", "move": 3, "hl": ["legL"] },
        { "cue": "Pune călcâiul drept pe genunchiul stâng.", "label": "Călcâiul drept pe genunchiul stâng", "pose": "topFig4R", "move": 3, "hl": ["legR"] },
        { "cue": "Lasă coapsa dreaptă spre podea.", "label": "Coapsa dreaptă spre podea", "pose": "topFig4RDrop", "move": 3, "hl": ["legR"] },
        { "cue": "Revino cu piciorul întins.", "label": "Revino, piciorul întins", "pose": "topFlat", "move": 3, "hl": ["legR"] }
      ]
    },
    {
      "id": "f2e3",
      "title": "Ridicarea piciorului întins",
      "sheet": "Întins pe spate se ridică câte un picior întins deasupra solului, se menține 10 secunde apoi se revine.",
      "plain": "Pe spate, ridică un picior cu genunchiul întins deasupra podelei și ține 10 secunde, apoi coboară-l. La fel cu celălalt picior.",
      "intro": "Întins pe spate, ridică un picior întins deasupra podelei și ține zece secunde. Apoi coboară-l și fă la fel cu celălalt picior.",
      "view": "supineTall",
      "start": "flatTall",
      "steps": [
        { "cue": "Ridică piciorul stâng, cu genunchiul întins. Ține zece secunde.", "label": "Piciorul stâng ridicat", "pose": "legRaiseL", "move": 3, "hold": 10, "hl": ["legL"] },
        { "cue": "Coboară piciorul.", "label": "Coboară piciorul", "pose": "flatTall", "move": 3, "hl": ["legL"] },
        { "cue": "Ridică piciorul drept, cu genunchiul întins. Ține zece secunde.", "label": "Piciorul drept ridicat", "pose": "legRaiseR", "move": 3, "hold": 10, "hl": ["legR"] },
        { "cue": "Coboară piciorul.", "label": "Coboară piciorul", "pose": "flatTall", "move": 3, "hl": ["legR"] }
      ]
    },
    {
      "id": "f2e4",
      "title": "Genuflexiuni cu sprijin",
      "sheet": "În ortostatism se fac genuflexiuni cu sprijin de spătarul scaunului, spatele drept, tălpile pe sol.",
      "plain": "În picioare, în spatele unui scaun, cu mâinile pe spătar. Cu spatele drept și tălpile pe podea, îndoaie genunchii și coboară încet, apoi revino în picioare.",
      "intro": "Stai în picioare în spatele unui scaun, cu mâinile pe spătar, spatele drept și tălpile pe podea. Coboară încet îndoind genunchii, apoi revino în picioare.",
      "view": "standing",
      "start": "chairStand",
      "steps": [
        { "cue": "Coboară încet, cu spatele drept.", "label": "Coboară, spatele drept", "pose": "chairSquat", "move": 3.5, "hl": ["legL", "legR"] },
        { "cue": "Revino în picioare.", "label": "Revino în picioare", "pose": "chairStand", "move": 3.5, "hl": ["legL", "legR"] }
      ]
    },
    {
      "id": "f2e5",
      "title": "Aplecare în față, în picioare",
      "sheet": "În ortostatism se apleacă trunchiul din șolduri cu genunchii întinși, se încearcă atingerea solului cu degetele mâinilor.",
      "plain": "În picioare, apleacă-te în față din șolduri, cu genunchii întinși, și încearcă să atingi podeaua cu degetele. Revino încet în picioare.",
      "intro": "Stai în picioare. Apleacă-te în față din șolduri, cu genunchii întinși, și încearcă să atingi podeaua cu degetele. Apoi revino încet în picioare.",
      "view": "standing",
      "start": "stand",
      "steps": [
        { "cue": "Apleacă-te din șolduri, cu genunchii întinși. Încearcă să atingi podeaua.", "label": "Apleacă-te, genunchii întinși", "pose": "bendFwd", "move": 4, "hl": ["back"] },
        { "cue": "Revino încet în picioare.", "label": "Revino în picioare", "pose": "stand", "move": 4, "hl": ["back"] }
      ]
    }
  ]
});
