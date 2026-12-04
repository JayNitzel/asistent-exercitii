/* Program de kinetoterapie pentru reeducarea coloanei cervico-dorsale (11 exerciții).
 * Fișa lasă necompletat numărul de repetări: se folosește valoarea implicită (6).
 * Duratele „2-3 secunde" din fișă sunt aplicate ca 3 secunde. */
window.PROGRAMS = window.PROGRAMS || [];
window.PROGRAMS.push({
  "id": "cervico-dorsal",
  "title": "Program cervico-dorsal",
  "group": "Programe de kinetoterapie",
  "subtitle": "Kinetoterapie pentru reeducarea coloanei cervico-dorsale",
  "note": "Fișa nu precizează numărul de repetări; folosim 6 (se schimbă în Setări). Mișcările se fac lent.",
  "defaults": { "reps": 6, "rest": 10, "perDay": 2 },
  "repsRange": [4, 10],
  "phrases": {
    "repFirst": "Repetarea {n} din {N}.",
    "repN": "Repetarea {n}.",
    "repLast": "Ultima repetare.",
    "exIntro": "Exercițiul {i}. {title}. {intro}",
    "exDone": "Bine! Exercițiul este terminat.",
    "rest": "Pauză, {T} secunde. Urmează: {next}.",
    "phaseDone": "Ai terminat programul cervico-dorsal. Bravo!",
    "test": "Bună! Eu sunt vocea ta pentru exerciții. Să începem."
  },
  "exercises": [
    {
      "id": "c1",
      "title": "Capul înainte și înapoi",
      "sheet": "Din șezut pe scaun, se apleacă capul înainte (apropiindu-se bărbia de piept), apoi se înclină ușor pe spate. Mișcarea se realizează lent și cu ochii deschiși.",
      "plain": "Așezat pe scaun, apleacă încet capul înainte, cu bărbia spre piept, apoi înclină ușor capul pe spate. Mișcare lentă, cu ochii deschiși.",
      "intro": "Stai pe scaun. Apleacă încet capul înainte, cu bărbia spre piept, apoi înclină ușor capul pe spate. Mișcă-te lent, cu ochii deschiși.",
      "view": "seated",
      "start": "seatedUp",
      "steps": [
        { "cue": "Apleacă încet capul înainte, bărbia spre piept.", "label": "Bărbia spre piept", "pose": "neckFlex", "move": 3.5, "hl": ["head"] },
        { "cue": "Revino, apoi înclină ușor capul pe spate.", "label": "Capul ușor pe spate", "pose": "neckExt", "move": 5, "hl": ["head"] },
        { "cue": "Revino în poziția dreaptă.", "label": "Revino drept", "pose": "seatedUp", "move": 2.5, "hl": ["head"] }
      ]
    },
    {
      "id": "c2",
      "title": "Capul înclinat spre umăr",
      "sheet": "Din șezut pe scaun, se înclină capul spre stânga și apoi spre dreapta. Se menține 2-3 secunde pe fiecare parte.",
      "plain": "Așezat pe scaun, înclină capul spre umărul stâng și ține 3 secunde, apoi spre umărul drept și ține 3 secunde. Umerii rămân jos. Vederea e din spate: stânga ta este stânga ecranului.",
      "intro": "Stai pe scaun. Înclină capul spre umărul stâng și ține trei secunde, apoi spre umărul drept și ține trei secunde. Umerii rămân relaxați.",
      "view": "backSeat",
      "start": "bsUp",
      "steps": [
        { "cue": "Înclină capul spre stânga, fără să ridici umerii. Ține trei secunde.", "label": "Capul spre stânga, umerii jos", "pose": "bsTiltL", "move": 2.5, "hold": 3, "hl": ["head"] },
        { "cue": "Revino la mijloc.", "label": "Revino la mijloc", "pose": "bsUp", "move": 2.5, "hl": ["head"] },
        { "cue": "Înclină capul spre dreapta, fără să ridici umerii. Ține trei secunde.", "label": "Capul spre dreapta, umerii jos", "pose": "bsTiltR", "move": 2.5, "hold": 3, "hl": ["head"] },
        { "cue": "Revino la mijloc.", "label": "Revino la mijloc", "pose": "bsUp", "move": 2.5, "hl": ["head"] }
      ]
    },
    {
      "id": "c3",
      "title": "Rotirea capului",
      "sheet": "Din șezut pe scaun, se rotește capul ușor spre stânga și apoi spre dreapta, se menține 2-3 secunde pe fiecare mișcare.",
      "plain": "Așezat pe scaun, rotește ușor capul spre stânga și ține 3 secunde, apoi spre dreapta și ține 3 secunde. Umerii rămân nemișcați. Vederea e de sus: stânga ta este stânga ecranului.",
      "intro": "Stai pe scaun. Rotește ușor capul spre stânga și ține trei secunde, apoi spre dreapta și ține trei secunde. Umerii rămân nemișcați.",
      "view": "topSeat",
      "start": "tsFront",
      "steps": [
        { "cue": "Rotește capul spre stânga. Ține trei secunde.", "label": "Capul spre stânga", "pose": "tsHeadL", "move": 2.5, "hold": 3, "hl": ["head"] },
        { "cue": "Revino cu privirea înainte.", "label": "Privirea înainte", "pose": "tsFront", "move": 2.5, "hl": ["head"] },
        { "cue": "Rotește capul spre dreapta. Ține trei secunde.", "label": "Capul spre dreapta", "pose": "tsHeadR", "move": 2.5, "hold": 3, "hl": ["head"] },
        { "cue": "Revino cu privirea înainte.", "label": "Privirea înainte", "pose": "tsFront", "move": 2.5, "hl": ["head"] }
      ]
    },
    {
      "id": "c4",
      "title": "Apăsări cu palmele",
      "sheet": "Din șezut pe scaun, se împreunează palmele pe frunte și se apasă cu fruntea în palme timp de 5 secunde; se duc apoi palmele la ceafă și se apasă cu ceafa în palme (5 secunde), apoi se duc pe partea laterală a capului și se apasă cu capul în palme timp de 5 secunde pe fiecare parte.",
      "plain": "Așezat pe scaun: palmele pe frunte, apasă cu fruntea în palme 5 secunde; palmele la ceafă, apasă cu ceafa în palme 5 secunde; apoi palma pe lateralul capului, apasă cu capul în palmă 5 secunde, pe fiecare parte. Capul nu se mișcă. Pentru părțile laterale, vederea e din spate: stânga ta este stânga ecranului.",
      "intro": "Stai pe scaun. Pune palmele pe frunte și apasă cu fruntea în palmă, cinci secunde. Apoi palmele la ceafă și apasă cu ceafa în palmă, cinci secunde. Apoi palma pe lateralul capului, și apasă cu capul în palmă, cinci secunde pe fiecare parte.",
      "view": "seated",
      "start": "seatedRest",
      "steps": [
        { "cue": "Palmele pe frunte. Apasă cu fruntea în palmă. Ține cinci secunde.", "label": "Fruntea în palme", "pose": "pressFore", "via": ["pressLift1", "pressLift2", "pressLift3"], "move": 2.5, "hold": 5, "hl": ["armL", "armR", "head"] },
        { "cue": "Palmele la ceafă. Apasă cu ceafa în palmă. Ține cinci secunde.", "label": "Ceafa în palme", "pose": "pressNape", "move": 2.5, "hold": 5, "hl": ["armL", "armR", "head"] },
        { "cue": "Palma stângă pe partea stângă a capului. Apasă cu capul în palmă. Ține cinci secunde.", "label": "Capul spre stânga, în palmă", "pose": "bsLatL", "move": 3, "hold": 5, "hl": ["armL", "head"] },
        { "cue": "Palma dreaptă pe partea dreaptă a capului. Apasă cu capul în palmă. Ține cinci secunde.", "label": "Capul spre dreapta, în palmă", "pose": "bsLatR", "via": ["bsLatV1", "bsLatV2", "bsLatV3"], "move": 3, "hold": 5, "hl": ["armR", "head"] }
      ]
    },
    {
      "id": "c5",
      "title": "Bărbia trasă înapoi",
      "sheet": "Din șezut pe scaun, se aduce capul înainte, fără a mișca umerii, apoi apăsând ușor pe bărbie, se trage înapoi și se menține poziția 5 secunde.",
      "plain": "Așezat pe scaun, adu capul înainte fără să miști umerii, apoi apasă ușor cu degetul pe bărbie și trage capul înapoi. Ține 5 secunde.",
      "intro": "Stai pe scaun. Adu capul înainte, fără să miști umerii. Apoi apasă ușor pe bărbie și trage capul înapoi. Ține cinci secunde.",
      "view": "seated",
      "start": "seatedUp",
      "steps": [
        { "cue": "Adu capul înainte, fără să miști umerii.", "label": "Capul înainte, umerii fixi", "pose": "tuckFwd", "move": 2.5, "hl": ["head"] },
        { "cue": "Apasă ușor pe bărbie și trage capul înapoi. Ține cinci secunde.", "label": "Trage capul înapoi", "pose": "tuckBack", "via": ["tuckLift1", "tuckLift2", "tuckLift3"], "move": 3, "hold": 5, "hl": ["head", "armL"] },
        { "cue": "Relaxează.", "label": "Relaxează", "pose": "seatedUp", "via": ["tuckRel1", "tuckRel2", "tuckRel3"], "move": 2.5, "hl": [] }
      ]
    },
    {
      "id": "c6",
      "title": "Rotirea trunchiului",
      "sheet": "Din șezut pe scaun, se rotește trunchiul înspre posterior, capul privește peste umăr, iar brațele se rotesc odată cu trunchiul. Se execută atât pe partea dreaptă cât și pe partea stângă.",
      "plain": "Așezat pe scaun, rotește trunchiul spre stânga, cu capul privind peste umăr și brațele rotindu-se odată cu trunchiul. Revino în față, apoi la fel spre dreapta. Vederea e de sus: stânga ta este stânga ecranului.",
      "intro": "Stai pe scaun. Rotește trunchiul spre stânga, cu capul privind peste umăr și brațele rotindu-se odată cu trunchiul. Revino în față, apoi fă la fel spre dreapta.",
      "view": "topSeat",
      "start": "tsStart",
      "steps": [
        { "cue": "Rotește trunchiul spre stânga, privește peste umăr.", "label": "Trunchiul spre stânga", "pose": "tsTwistL", "move": 3.5, "hl": ["back", "head"] },
        { "cue": "Revino în față.", "label": "Revino în față", "pose": "tsStart", "move": 3, "hl": ["back", "head"] },
        { "cue": "Rotește trunchiul spre dreapta, privește peste umăr.", "label": "Trunchiul spre dreapta", "pose": "tsTwistR", "move": 3.5, "hl": ["back", "head"] },
        { "cue": "Revino în față.", "label": "Revino în față", "pose": "tsStart", "move": 3, "hl": ["back", "head"] }
      ]
    },
    {
      "id": "c7",
      "title": "Brațele sus, apoi la glezne",
      "sheet": "Din șezut pe scaun, se trage aer în piept și se ridică brațele întinse deasupra capului apoi se apleacă trunchiul spre înainte prinzând gleznele cu mâinile și se dă tot aerul afară.",
      "plain": "Așezat pe scaun, inspiră și ridică brațele întinse deasupra capului, apoi apleacă trunchiul înainte, prinde gleznele cu mâinile și expiră complet.",
      "intro": "Stai pe scaun. Trage aer în piept și ridică brațele întinse deasupra capului. Apoi apleacă trunchiul înainte, prinde gleznele cu mâinile și dă tot aerul afară.",
      "view": "seatedTall",
      "start": "seatedUpT",
      "steps": [
        { "cue": "Inspiră și ridică brațele întinse deasupra capului.", "label": "Inspiră, brațele sus", "pose": "seatedArmsUp", "move": 3.5, "hl": ["armL", "armR"] },
        { "cue": "Expiră și apleacă-te, prinde gleznele cu mâinile.", "label": "Expiră, mâinile la glezne", "pose": "seatedAnkles", "move": 4, "hl": ["back"] },
        { "cue": "Revino în poziție dreaptă.", "label": "Revino drept", "pose": "seatedUpT", "move": 3.5, "hl": [] }
      ]
    },
    {
      "id": "c8",
      "title": "Brațele deschise",
      "sheet": "Din șezut pe scaun, cu brațele întinse înainte, se trage aer în piept și se depărtează brațele ducându-se în spate; se revine în poziția inițială în timpul expirului.",
      "plain": "Așezat pe scaun, cu brațele întinse înainte. Inspiră și depărtează brațele, ducându-le în spate. Expiră și revino cu brațele în față. Vederea e de sus: stânga ta este stânga ecranului.",
      "intro": "Stai pe scaun, cu brațele întinse înainte. Trage aer în piept și depărtează brațele, ducându-le în spate. Revino în poziția inițială în timp ce expiri.",
      "view": "topSeatWide",
      "start": "tsArmsFwd",
      "steps": [
        { "cue": "Inspiră și depărtează brațele, ducându-le în spate.", "label": "Inspiră, brațele în spate", "pose": "tsArmsBack", "move": 3.5, "hl": ["armL", "armR"] },
        { "cue": "Expiră și revino cu brațele în față.", "label": "Expiră, brațele în față", "pose": "tsArmsFwd", "move": 3.5, "hl": ["armL", "armR"] }
      ]
    },
    {
      "id": "c9",
      "title": "Spatele bombat, din patru labe",
      "sheet": "Din genunchi și cu sprijin pe palme, se trage aer în piept și se bombează spatele, apropiind bărbia de piept (se menține 2-3 secunde); apoi se relaxează spatele, se dă tot aerul afară și se aduce privirea înainte.",
      "plain": "Din patru labe, inspiră și bombează spatele, cu bărbia spre piept, ținând 3 secunde. Apoi relaxează spatele, expiră complet și privește înainte.",
      "intro": "Din patru labe, trage aer în piept și bombează spatele, cu bărbia spre piept, trei secunde. Apoi relaxează spatele, dă tot aerul afară și privește înainte.",
      "view": "quad",
      "start": "quad",
      "steps": [
        { "cue": "Inspiră și bombează spatele, bărbia spre piept. Ține trei secunde.", "label": "Spatele bombat, bărbia la piept", "pose": "cat", "move": 3, "hold": 3, "hl": ["back", "head"] },
        { "cue": "Expiră, relaxează spatele și privește înainte.", "label": "Relaxează, privirea înainte", "pose": "quad", "move": 3, "hl": ["back"] }
      ]
    },
    {
      "id": "c10",
      "title": "Șezutul pe călcâie, brațele înainte",
      "sheet": "Din genunchi, cu șezutul pe călcâie, se întind brațele înainte și se apleacă trunchiul fără să se ridice șezutul de pe călcâie. Se menține 5 secunde pe fiecare mișcare.",
      "plain": "Pe genunchi, cu șezutul pe călcâie, întinde brațele înainte și ține 5 secunde. Apoi apleacă trunchiul înainte, fără să ridici șezutul de pe călcâie, și ține 5 secunde.",
      "intro": "Stai pe genunchi, cu șezutul pe călcâie. Întinde brațele înainte și ține cinci secunde. Apoi apleacă trunchiul înainte, fără să ridici șezutul de pe călcâie, și ține cinci secunde.",
      "view": "quadTall",
      "start": "kneelSit",
      "steps": [
        { "cue": "Șezutul pe călcâie, brațele întinse înainte. Ține cinci secunde.", "label": "Brațele întinse înainte", "pose": "kneelSit", "move": 2.5, "hold": 5, "hl": ["armL", "armR"] },
        { "cue": "Apleacă trunchiul înainte, șezutul rămâne pe călcâie. Ține cinci secunde.", "label": "Aplecat înainte, șezutul pe călcâie", "pose": "childT", "move": 3.5, "hold": 5, "hl": ["back"] }
      ]
    },
    {
      "id": "c11",
      "title": "Ridicarea capului și a omoplaților",
      "sheet": "Din culcat pe spate, cu mâinile la ceafă și genunchii îndoiți, se ridică capul și omoplații de pe sol și apoi se revine în poziția inițială.",
      "plain": "Pe spate, mâinile la ceafă, genunchii îndoiți. Ridică capul și omoplații de pe podea, apoi coboară încet.",
      "intro": "Întins pe spate, cu mâinile la ceafă și genunchii îndoiți. Ridică capul și omoplații de pe podea, apoi revino încet.",
      "view": "supineTall",
      "start": "hookT",
      "steps": [
        { "cue": "Ridică capul și omoplații de pe podea.", "label": "Ridică capul și omoplații", "pose": "hookCurl", "move": 2.5, "hl": ["back", "head"] },
        { "cue": "Coboară încet.", "label": "Coboară încet", "pose": "hookT", "move": 2.5, "hl": [] }
      ]
    }
  ]
});
