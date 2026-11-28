'use strict';

/* ╔══════════════════════════════════════════════════════════════════╗
   ║  1) PERSÖNLICHE EINSTELLUNGEN  –  HIER ANPASSEN                  ║
   ╚══════════════════════════════════════════════════════════════════╝ */
const SETTINGS = {
  name: 'Schatz',                 // ← Name deiner Freundin
  from: 'Dein Liebster',          // ← deine Unterschrift unter jeder Botschaft
  year: 2026,                     // ← Jahr des Kalenders (für die Datums-Sperre)
  intro:
    'Auch wenn uns gerade viele Kilometer trennen, sollst du jeden Tag im Advent ein Stückchen von mir bei dir haben. ' +
    'Ich habe dir 24 kleine Türchen gebaut – hinter jedem wartet ein Mini-Spiel. ' +
    'Gewinnst du, schaltest du eine Botschaft, ein Foto oder einen Gutschein von mir frei. ' +
    'Jeden Tag darfst du ein neues öffnen. Viel Spaß, ich hab dich lieb! ❤️',
  musicFile: null,                // ← optional z. B. 'audio/musik.mp3' – sonst spielt eine sanfte Spieluhr
};

/* ╔══════════════════════════════════════════════════════════════════╗
   ║  2) DIE 24 TÜRCHEN  –  Titel, Mini-Game & Belohnung              ║
   ║                                                                  ║
   ║  day     : Dezembertag (ab diesem Tag lässt sich die Tür öffnen) ║
   ║  title   : Überschrift im Pop-up                                 ║
   ║  icon    : Emoji, das hinter der geöffneten Tür zu sehen ist     ║
   ║  intro   : kurze Spielanleitung                                  ║
   ║  game    : { type: '...', ...Parameter }  (Typen siehe unten)    ║
   ║  reward  : { title, text, image?, voucher? }                     ║
   ║             image   → z. B. 'images/tag2.jpg' (fehlt das Bild,   ║
   ║                        wird es einfach ausgeblendet)              ║
   ║             voucher → { title, detail, label? }  (Ticket;         ║
   ║                        label z. B. 'Deine Mission')               ║
   ║                                                                  ║
   ║  Spiel-Typen: catch, memory, quiz, tictactoe, scramble, tap,     ║
   ║  simon, slider, wordguess, dodge, oddone, order, whack,          ║
   ║  lightsout, stack, flappy, shell, pump                           ║
   ╚══════════════════════════════════════════════════════════════════╝ */
const DAYS = [
  {
    day: 1, title: 'Herzchen-Regen', icon: '💝',
    intro: 'Fang 12 Herzen mit dem Körbchen! Mit dem Finger wischen, Maus bewegen oder Pfeiltasten ← → nutzen.',
    game: { type: 'catch', item: '❤️', basket: '🧺', goal: 12, time: 30 },
    reward: {
      title: 'Der Anfang von 24 Tagen Liebe',
      text: 'Ab heute bekommst du jeden Tag ein kleines Stück Liebe von mir.\n24 Tage, 24 Gründe zum Lächeln – und der allerwichtigste Grund bist du.',
    },
  },
  {
    day: 2, title: 'Winter-Memory', icon: '🧤',
    intro: 'Finde alle Pärchen! Tippe zwei Karten an – passen sie zusammen, bleiben sie offen.',
    game: { type: 'memory', symbols: ['❄️', '⛄', '🧤', '☕', '🎿', '🦌'], cols: 4 },
    reward: {
      title: 'Ein kleines Geheimnis 🤫',
      text: 'Ich denke viel öfter an dich, als du glaubst. Zum Beispiel genau jetzt.',
      voucher: { label: 'Deine Mission', title: 'Kakao-Moment ☕', detail: 'Mach dir heute einen heißen Kakao mit Sahne, kuschel dich in eine Decke und genieß ihn ganz in Ruhe. Das ist ein Befehl! 😌' },
    },
  },
  {
    day: 3, title: 'Weihnachts-Quiz', icon: '🎓',
    intro: 'Vier Fragen rund um Weihnachten – mindestens 3 richtige und das Türchen gehört dir!',
    game: {
      type: 'quiz', minCorrect: 3,
      questions: [
        { q: 'Wo wurde der erste Adventskranz aufgehängt?', options: ['In Hamburg', 'In Rom', 'Am Nordpol', 'In Paris'], answer: 0 },
        { q: 'Wie viele Rentiere ziehen den Schlitten (ohne Rudolph)?', options: ['6', '8', '10', '12'], answer: 1 },
        { q: 'Unter welchem Zweig küsst man sich an Weihnachten?', options: ['Tannenzweig', 'Mistelzweig', 'Stechpalme', 'Lametta'], answer: 1 },
        { q: 'Welches Gewürz gehört unbedingt in Zimtsterne?', options: ['Kardamom', 'Nelke', 'Zimt', 'Anis'], answer: 2 },
      ],
    },
    reward: {
      title: 'Klug UND wunderschön',
      text: 'Du hast es echt drauf! Als Belohnung gibt’s:',
      voucher: { title: 'Ein Wunsch frei 🌟', detail: 'Du darfst dir eine Sache von mir wünschen – egal was (na ja, fast 😏).' },
    },
  },
  {
    day: 4, title: 'Stern gegen Schneemann', icon: '⭐',
    intro: 'Tic-Tac-Toe! Du bist der Stern ⭐ und spielst gegen den freundlichen Schneemann ⛄. Schaffst du drei in einer Reihe?',
    game: { type: 'tictactoe', player: '⭐', ai: '⛄', smart: 0.5 },
    reward: {
      title: 'Gewonnen!',
      text: 'Egal ob ich gewinne oder verliere – mit dir an meiner Seite hab ich sowieso schon das große Los gezogen. ⭐',
    },
  },
  {
    day: 5, title: 'Buchstabensalat', icon: '🛋️',
    intro: 'Bring die Buchstaben in die richtige Reihenfolge! Antippen zum Einsetzen, oben antippen zum Entfernen.',
    game: { type: 'scramble', word: 'KUSCHELN', hint: 'Das machen wir an kalten Abenden am allerliebsten.' },
    reward: {
      title: 'Richtig geraten 🥰',
      text: 'Kuscheln ist gerade etwas schwierig – deshalb bekommst du einen Ersatz:',
      voucher: { label: 'Deine Mission', title: 'Kuschel-Abend deluxe 🛋️', detail: 'Decke, Tee, Kerzen und deine Lieblingsserie. Stell dir einfach vor, ich sitz daneben und klau dir die Snacks.' },
    },
  },
  {
    day: 6, title: 'Nikolaus-Naschen', icon: '🥾',
    intro: 'Der Nikolaus hat Schokolade verstreut! Tippe 18 Stück an, bevor die 15 Sekunden um sind.',
    game: { type: 'tap', item: '🍫', goal: 18, time: 15, life: 1200, interval: 380 },
    reward: {
      title: 'Frohen Nikolaus!',
      text: 'Süßer als jede Nikolaus-Schokolade bist nur du. 🍫\nIch würde dir so gern was in die Schuhe stecken – stell dir einfach vor, da liegt ganz viel Liebe von mir drin. 😉',
    },
  },
  {
    day: 7, title: 'Glöckchen-Melodie', icon: '🔔',
    intro: 'Merk dir die Reihenfolge, in der die Glöckchen leuchten, und spiel sie nach! (Ton an für mehr Spaß 🔊)',
    game: { type: 'simon', rounds: 5, lives: 2 },
    reward: {
      title: 'Du triffst jeden Ton',
      text: 'Du bist die schönste Melodie in meinem Leben. 🎶',
      voucher: { label: 'Deine Mission', title: 'Tanz-Alarm 💃', detail: 'Dreh heute dein Lieblingslied richtig laut auf und tanz durchs Zimmer, als würde keiner zuschauen.' },
    },
  },
  {
    day: 8, title: 'Schiebepuzzle', icon: '🧩',
    intro: 'Schiebe die Kugeln in die richtige Reihenfolge 1–8. Tippe ein Feld neben der Lücke an (oder nutze die Pfeiltasten).',
    game: { type: 'slider', size: 3, shuffleMoves: 30 },
    reward: {
      title: 'Wir zwei passen zusammen',
      text: 'Wie zwei Puzzleteile – das wusste ich vom ersten Moment an. 🧩',
    },
  },
  {
    day: 9, title: 'Rate das Wort', icon: '🌿',
    intro: 'Errate das Wort Buchstabe für Buchstabe, bevor der Schneemann schmilzt!',
    game: { type: 'wordguess', word: 'MISTELZWEIG', hint: 'Darunter wird geküsst 💋', maxMistakes: 6 },
    reward: {
      title: 'Kussalarm!',
      text: 'Die sammle ich schon mal für dich, bis wir uns wiedersehen:',
      voucher: { title: '10 Küsse 💋', detail: 'Einlösbar beim nächsten Wiedersehen – auch ohne Mistelzweig. Ich zähle mit!' },
    },
  },
  {
    day: 10, title: 'Schlittenfahrt', icon: '🛷',
    intro: 'Steuere den Schlitten 25 Sekunden lang an Tannen und Schneemännern vorbei! Geschenke 🎁 darfst du einsammeln.',
    game: { type: 'dodge', time: 25, lives: 3 },
    reward: {
      title: 'Sicher angekommen',
      text: 'Mit dir würde ich jede Schlittenfahrt wagen – egal wie steil der Berg ist. 🛷',
      voucher: { label: 'Deine Mission', title: 'Lach-Mission 😂', detail: 'Schau dir heute lustige Videos an, bis du laut lachen musst. Dein Lachen ist nämlich das Schönste, was es gibt.' },
    },
  },
  {
    day: 11, title: 'Finde den Unterschied', icon: '🔎',
    intro: 'In jedem Feld versteckt sich ein Emoji, das anders ist. Finde es in 5 Runden – falsche Tipps kosten Zeit!',
    game: { type: 'oddone', rounds: 5, time: 45 },
    reward: {
      title: 'Adlerauge 👀',
      text: 'Unter Millionen Menschen würde ich dich immer sofort wiederfinden. 💫',
    },
  },
  {
    day: 12, title: 'Unsere Geschichte', icon: '📖',
    intro: 'Tippe unsere gemeinsamen Momente in der richtigen Reihenfolge an – vom ersten bis zum neuesten.',
    game: {
      type: 'order',
      items: ['Wir lernen uns kennen 👀', 'Unser erstes Telefonat 📞', 'Das erste „Ich liebe dich“ 💞', 'Unsere erste Adventszeit zusammen 🎄', 'Unser nächstes Wiedersehen ✈️'],
    },
    reward: {
      title: 'Und das ist erst der Anfang',
      text: 'Jedes Kapitel mit dir ist schöner als das davor. Ich freu mich auf alle, die noch kommen. 📖',
    },
  },
  {
    day: 13, title: 'Rentier-Rodeo', icon: '🦌',
    intro: 'Die Rentiere spielen Verstecken! Tippe 12 Rentiere an, wenn sie aus dem Schnee schauen – aber keine Kohle 🪨!',
    game: { type: 'whack', item: '🦌', bad: '🪨', goal: 12, time: 25 },
    reward: {
      title: 'Rentier-Profi',
      text: 'Für so viel Einsatz hast du dir das hier verdient:',
      voucher: { label: 'Deine Mission', title: 'Ausschlafen deluxe 🥐', detail: 'Gönn dir am Wochenende ein richtig gemütliches Frühstück im Bett – mit allem, worauf du Lust hast.' },
    },
  },
  {
    day: 14, title: 'Liebes-Memory', icon: '💌',
    intro: 'Noch ein Memory – diesmal etwas größer und ganz romantisch. Finde alle 8 Pärchen!',
    game: { type: 'memory', symbols: ['💖', '💌', '🌹', '🧸', '🥂', '🍫', '💋', '🌙'], cols: 4 },
    reward: {
      title: 'Halbzeit! 🎉',
      text: 'Schon mehr als die Hälfte geschafft. Und ich bin jeden einzelnen Tag ein bisschen verliebter in dich.',
      voucher: { title: 'Halbzeit-Naschen 🍫', detail: 'Kauf dir heute deine Lieblingssüßigkeit – die geht auf mich! Schick mir einfach den Kassenbon. 😄' },
    },
  },
  {
    day: 15, title: 'Kerzenzauber', icon: '🕯️',
    intro: 'Zünde alle Kerzen an! Tippst du eine an, wechseln sie und ihre direkten Nachbarn zwischen an und aus.',
    game: { type: 'lightsout', size: 3, clicks: 3 },
    reward: {
      title: 'Es werde Licht',
      text: 'Du bringst Licht in meine dunkelsten Tage – ganz ohne Streichhölzer. 🕯️✨',
    },
  },
  {
    day: 16, title: 'Geschenke-Turm', icon: '🎁',
    intro: 'Staple 7 Geschenke übereinander! Tippe (oder drücke Leertaste), um das schwebende Paket fallen zu lassen.',
    game: { type: 'stack', goal: 7 },
    reward: {
      title: 'Hoch hinaus!',
      text: 'So ein stabiler Turm – fast so stabil wie wir zwei. Dafür gibt’s:',
      voucher: { label: 'Deine Mission', title: 'Naschen erlaubt 🍪', detail: 'Heute darfst du so viele Plätzchen essen, wie du willst. Kalorien zählen im Advent nicht – wissenschaftlich bewiesen.' },
    },
  },
  {
    // TIPP: Ersetze diese Fragen durch eure eigenen Insider & Erinnerungen!
    day: 17, title: 'Das Liebes-Quiz', icon: '💘',
    intro: 'Drei ganz wichtige Fragen über uns. Mindestens 2 richtig – das schaffst du! 😉',
    game: {
      type: 'quiz', minCorrect: 2,
      questions: [
        { q: 'Wer ist für mich der schönste Mensch der Welt?', options: ['Du 😍', 'Du, ganz klar 💖', 'Natürlich du 🥰', 'Wer sonst als du? 😘'], answer: 'any' },
        { q: 'Wie sehr hab ich dich lieb?', options: ['Ein bisschen', 'Geht so', 'Bis zum Mond und zurück 🌙', 'Unendlich und ein Stückchen mehr ♾️'], answer: [2, 3] },
        { q: 'Was mache ich am liebsten mit dir?', options: ['Stundenlang telefonieren', 'Lachen', 'Quatsch erzählen', 'Einfach alles 💕'], answer: 3 },
      ],
    },
    reward: {
      title: 'Mit Auszeichnung bestanden',
      text: 'Du kennst mich einfach. Und ich liebe es, dass du mich so gut kennst. 💘',
    },
  },
  {
    day: 18, title: 'Rudolphs Flugstunde', icon: '🌟',
    intro: 'Hilf Rudolph durch 6 Lücken zwischen den Tannen! Tippen (oder Leertaste) lässt ihn nach oben flattern.',
    game: { type: 'flappy', goal: 6, gap: 0.4 },
    reward: {
      title: 'Abgehoben!',
      text: 'Mit dir fühlt sich jeder Tag an wie fliegen. 🦌✨',
      voucher: { label: 'Deine Mission', title: 'Himmels-Mission 🌠', detail: 'Schau heute Abend kurz aus dem Fenster in den Himmel. Irgendwo da oben schickt dir gerade jemand einen Kuss.' },
    },
  },
  {
    day: 19, title: 'Noch mehr Buchstabensalat', icon: '⭐',
    intro: 'Wieder durcheinander geraten! Bring die Buchstaben in die richtige Reihenfolge.',
    game: { type: 'scramble', word: 'ZIMTSTERN', hint: 'Duftet nach Weihnachten und hat fünf Zacken.' },
    reward: {
      title: 'Lecker!',
      text: 'Weil du so schlau bist:',
      voucher: { label: 'Deine Mission', title: 'Punsch & Lichterglanz ✨', detail: 'Mach dir einen Glühwein oder Kinderpunsch, schalte die Lichterkette an und lass es dir richtig gut gehen.' },
    },
  },
  {
    day: 20, title: 'Sternenfänger', icon: '🌠',
    intro: 'Fang 15 Sterne – aber Vorsicht vor der Kohle 🪨, die kostet dich Punkte!',
    game: { type: 'catch', item: '⭐', bad: '🪨', basket: '🧺', goal: 15, time: 32, speed: 1.2 },
    reward: {
      title: 'Mein schönster Stern',
      text: 'Du hast alle Sterne gefangen – dabei bist du der hellste von allen. 🌟',
      voucher: { label: 'Deine Mission', title: 'Spiegel-Mission 🪞', detail: 'Stell dich vor den Spiegel und sag laut: „Ich bin wunderschön.“ Stimmt nämlich.' },
    },
  },
  {
    day: 21, title: 'Wo ist das Herz?', icon: '🎀',
    intro: 'Unter einem Geschenk liegt ein Herz. Pass gut auf, wenn sie gemischt werden – und tippe dann auf das richtige!',
    game: { type: 'shell', cups: 3, swaps: 6, speed: 520, rounds: 2 },
    reward: {
      title: 'Gefunden!',
      text: 'Du hast mein Herz gefunden. Na ja – eigentlich hast du es schon lange. ❤️',
    },
  },
  {
    day: 22, title: 'Schneeflocken-Fänger', icon: '❄️',
    intro: 'Es schneit! Tippe 22 Schneeflocken an, bevor die 18 Sekunden um sind.',
    game: { type: 'tap', item: '❄️', goal: 22, time: 18, life: 1100, interval: 340 },
    reward: {
      title: 'Schneeflöckchen',
      text: 'Jede Schneeflocke ist einzigartig – genau wie du.',
      voucher: { label: 'Deine Mission', title: 'Schneeflocken-Spaziergang ❄️', detail: 'Dreh heute eine kleine Runde an der frischen Luft. Die schönste Schneeflocke (oder der schönste Regentropfen 😅) ist von mir.' },
    },
  },
  {
    day: 23, title: 'Das letzte Rätselwort', icon: '✨',
    intro: 'Ein letztes Wort-Rätsel, bevor es so weit ist. Errate es, bevor der Schneemann schmilzt!',
    game: { type: 'wordguess', word: 'KERZENSCHEIN', hint: 'Macht jeden Winterabend gemütlich ✨', maxMistakes: 6 },
    reward: {
      title: 'Morgen ist es so weit …',
      text: 'Noch einmal schlafen! Auch wenn uns gerade viele Kilometer trennen – an Weihnachten bin ich mit meinen Gedanken ganz bei dir. 🎄',
    },
  },
  {
    day: 24, title: 'Mein Herz für dich', icon: '❤️',
    intro: 'Das große Finale! Tippe so schnell du kannst auf das Herz und lass es in 12 Sekunden ganz voll werden.',
    game: { type: 'pump', time: 12, perTap: 7, drain: 10 },
    reward: {
      title: 'Frohe Weihnachten, mein Herz 🎄',
      text: '24 Türchen sind geschafft – aber meine Liebe zu dir hat kein letztes Türchen.\nKein Weg ist mir zu weit für dich. Danke für jedes Lachen, jedes Telefonat und jede Nachricht. Du bist mein schönstes Geschenk.',
      voucher: { title: 'Unser Wiedersehen ✈️', detail: 'Der allerwichtigste Gutschein: ganz viele Umarmungen, Küsse und endlich unser erstes gemeinsames Foto.' },
    },
  },
];

/* Anordnung der Türchen im Raster (leicht durcheinander) & Sonder-Größen */
const DOOR_ORDER = [7, 24, 15, 2, 19, 11, 4, 21, 9, 16, 1, 13, 22, 6, 18, 3, 10, 23, 14, 8, 20, 5, 17, 12];
const DOOR_SIZES = { 24: 'big', 6: 'big', 1: 'tall', 18: 'wide', 9: 'wide', 15: 'tall', 20: 'wide', 3: 'wide' };
const DOOR_DECOS = ['❄️', '✨', '🎄', '⭐', '🎀', '❄️', '🕯️', '🍪'];

const LOCKED_MESSAGES = [
  'Noch nicht schummeln! 😏 Geduld bis zum {date}.',
  'Na na na! Türchen {day} schläft noch bis zum {date}. 💤',
  'Erwischt! 🕵️‍♀️ Der Weihnachtself sagt: erst am {date}.',
  'Vorfreude ist die schönste Freude 💛 – bis zum {date}!',
  'Dieses Türchen ist noch mit Zuckerguss verklebt 🍬 – ab dem {date}.',
  'Der Weihnachtsmann hat den Schlüssel noch bis zum {date}. 🎅',
];

/* ╔══════════════════════════════════════════════════════════════════╗
   ║  Ab hier beginnt die Technik – muss normalerweise nicht          ║
   ║  angepasst werden.                                               ║
   ╚══════════════════════════════════════════════════════════════════╝ */

/* ---------- Hilfsfunktionen ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'text') el.textContent = v;
    else if (k === 'style') el.style.cssText = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) if (c != null) el.append(c.nodeType ? c : document.createTextNode(String(c)));
  return el;
}
const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rand = (a, b) => a + Math.random() * (b - a);
const randInt = (a, b) => Math.floor(rand(a, b + 1));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
const MONTH = 11; // Dezember (JS zählt Monate ab 0)

/* ---------- URL-Parameter, Datum & Speicher ---------- */
const params = new URLSearchParams(location.search);
const PREVIEW = ['true', '1', 'ja', ''].includes((params.get('preview') ?? 'x').toLowerCase());
const STORAGE_KEY = `adventskalender-${SETTINGS.year}`;
if (params.get('reset') === 'true') { try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* egal */ } }

function getNow() {
  // Zum Testen: ?datum=2026-12-05 simuliert ein Datum
  const d = params.get('datum');
  if (d && /^\d{4}-\d{2}-\d{2}$/.test(d)) { const [y, m, dd] = d.split('-').map(Number); return new Date(y, m - 1, dd, 12); }
  return new Date();
}
const isUnlocked = (day) => PREVIEW || getNow() >= new Date(SETTINGS.year, MONTH, day);
const formatDate = (day) => `${day}. Dezember`;

const store = (() => {
  let data = { opened: [], solved: [] };
  try { const raw = localStorage.getItem(STORAGE_KEY); if (raw) data = { ...data, ...JSON.parse(raw) }; } catch (e) { /* privat / blockiert */ }
  const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) { /* egal */ } };
  return {
    isOpened: (d) => data.opened.includes(d),
    isSolved: (d) => data.solved.includes(d),
    open(d) { if (!data.opened.includes(d)) { data.opened.push(d); save(); } },
    solve(d) { this.open(d); if (!data.solved.includes(d)) { data.solved.push(d); save(); } },
    get solvedCount() { return data.solved.length; },
  };
})();

/* ---------- Audio (Spieluhr-Musik & Töne) ---------- */
let audioCtx = null;
function getAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}
function noteFreq(n) {
  const m = n.match(/^([A-G])(#?)(\d)$/);
  const base = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] ? 1 : 0);
  return 440 * Math.pow(2, ((Number(m[3]) + 1) * 12 + base - 69) / 12);
}
function bell(ac, dest, freq, when, vol = 0.18, length = 1.6) {
  [[1, 1], [2, 0.28], [3.01, 0.08]].forEach(([mult, g]) => {
    const o = ac.createOscillator(); const gain = ac.createGain();
    o.type = 'sine'; o.frequency.value = freq * mult;
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(vol * g, when + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + length / mult);
    o.connect(gain).connect(dest); o.start(when); o.stop(when + length + 0.1);
  });
}
function beep(freq, dur = 0.3) {
  const ac = getAudio(); if (!ac) return;
  bell(ac, ac.destination, freq, ac.currentTime + 0.01, 0.22, dur + 0.6);
}
function chime() {
  if (!Music.playing) return;
  const ac = getAudio(); if (!ac) return;
  ['C6', 'E6', 'G6', 'C7'].forEach((n, i) => bell(ac, ac.destination, noteFreq(n), ac.currentTime + i * 0.09, 0.12, 1.2));
}

// „Stille Nacht“ (gemeinfrei) als Spieluhr – Dauer in Achteln
const MELODY = [
  ['G4', 3], ['A4', 1], ['G4', 2], ['E4', 6], ['G4', 3], ['A4', 1], ['G4', 2], ['E4', 6],
  ['D5', 4], ['D5', 2], ['B4', 6], ['C5', 4], ['C5', 2], ['G4', 6],
  ['A4', 4], ['A4', 2], ['C5', 3], ['B4', 1], ['A4', 2], ['G4', 3], ['A4', 1], ['G4', 2], ['E4', 6],
  ['A4', 4], ['A4', 2], ['C5', 3], ['B4', 1], ['A4', 2], ['G4', 3], ['A4', 1], ['G4', 2], ['E4', 6],
  ['D5', 4], ['D5', 2], ['F5', 3], ['D5', 1], ['B4', 2], ['C5', 6], ['E5', 6],
  ['C5', 3], ['G4', 1], ['E4', 2], ['G4', 3], ['F4', 1], ['D4', 2], ['C4', 12], [null, 6],
];
const Music = {
  playing: false, timer: null, idx: 0, next: 0, master: null, audioEl: null,
  start() {
    this.playing = true;
    if (SETTINGS.musicFile) {
      if (!this.audioEl) { this.audioEl = new Audio(SETTINGS.musicFile); this.audioEl.loop = true; this.audioEl.volume = 0.35; }
      this.audioEl.play().catch(() => {});
      return;
    }
    const ac = getAudio(); if (!ac) return;
    if (!this.master) {
      this.master = ac.createGain();
      const delay = ac.createDelay(); delay.delayTime.value = 0.36;
      const fb = ac.createGain(); fb.gain.value = 0.3;
      const wet = ac.createGain(); wet.gain.value = 0.35;
      this.master.connect(ac.destination);
      this.master.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(ac.destination);
    }
    this.master.gain.cancelScheduledValues(ac.currentTime);
    this.master.gain.setTargetAtTime(0.55, ac.currentTime, 0.4);
    this.next = ac.currentTime + 0.15;
    const eighth = 0.3;
    const tick = () => {
      while (this.next < ac.currentTime + 0.5) {
        const [note, len] = MELODY[this.idx];
        if (note) bell(ac, this.master, noteFreq(note) * 2, this.next, 0.09, 2.2);
        this.next += len * eighth;
        this.idx = (this.idx + 1) % MELODY.length;
      }
    };
    tick(); this.timer = setInterval(tick, 120);
  },
  stop() {
    this.playing = false;
    if (this.audioEl) this.audioEl.pause();
    clearInterval(this.timer); this.timer = null;
    if (this.master && audioCtx) this.master.gain.setTargetAtTime(0, audioCtx.currentTime, 0.15);
  },
  toggle() { this.playing ? this.stop() : this.start(); return this.playing; },
};

/* ---------- Game-Laufzeit: Timer, Events & Aufräumen ---------- */
function createRuntime(onWin, onLose) {
  const cleanups = [];
  let done = false;
  const finish = () => { done = true; while (cleanups.length) { try { cleanups.pop()(); } catch (e) { /* egal */ } } };
  return {
    get done() { return done; },
    after(ms, fn) { const id = setTimeout(() => { if (!done) fn(); }, ms); cleanups.push(() => clearTimeout(id)); },
    every(ms, fn) { const id = setInterval(() => { if (!done) fn(); }, ms); cleanups.push(() => clearInterval(id)); },
    loop(fn) {
      let last = performance.now(); let id;
      const step = (t) => { if (done) return; const dt = Math.min(0.05, (t - last) / 1000); last = t; fn(dt, t); if (!done) id = requestAnimationFrame(step); };
      id = requestAnimationFrame(step);
      cleanups.push(() => cancelAnimationFrame(id));
    },
    on(target, type, fn, opts) { target.addEventListener(type, fn, opts); cleanups.push(() => target.removeEventListener(type, fn, opts)); },
    win() { if (done) return; finish(); onWin(); },
    lose(msg) { if (done) return; finish(); onLose(msg); },
    dispose: finish,
  };
}

function makeHud(stage, items) {
  const bar = h('div', { class: 'hud' }); const refs = {};
  for (const [key, label] of Object.entries(items)) {
    const val = h('b'); bar.append(h('span', { class: 'hud-item' }, h('span', { class: 'emoji' }, label), ' ', val)); refs[key] = val;
  }
  stage.append(bar);
  return (key, value) => { refs[key].textContent = value; };
}

function makeCanvas(stage, api, ratio = 0.8) {
  const wrap = h('div', { class: 'canvas-wrap' });
  const canvas = h('canvas', { class: 'game-canvas' });
  wrap.append(canvas); stage.append(wrap);
  const ctx = canvas.getContext('2d');
  const view = { canvas, ctx, wrap, w: 300, h: 240 };
  const resize = () => {
    const w = wrap.clientWidth || 300;
    const hh = Math.round(Math.min(w * ratio, window.innerHeight * 0.5, 460));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(hh * dpr); canvas.style.height = hh + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    view.w = w; view.h = hh;
  };
  resize(); api.on(window, 'resize', resize);
  view.emoji = (e, x, y, size, rot = 0, alpha = 1) => {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); if (rot) ctx.rotate(rot);
    ctx.font = `${size}px ${EMOJI_FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(e, 0, 0); ctx.restore();
  };
  view.pointerX = (ev) => ev.clientX - canvas.getBoundingClientRect().left;
  view.tip = (text) => { const t = h('div', { class: 'canvas-tip', text }); wrap.append(t); return t; };
  return view;
}

/* Kleine Hintergrund-Flocken für Canvas-Spiele */
function canvasFlakes(view, n = 30) {
  const flakes = Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), r: rand(0.8, 2.2), s: rand(0.03, 0.09) }));
  return (dt) => {
    const { ctx, w, h: hh } = view;
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    for (const f of flakes) {
      f.y += f.s * dt; if (f.y > 1) { f.y = 0; f.x = Math.random(); }
      ctx.beginPath(); ctx.arc(f.x * w, f.y * hh, f.r, 0, Math.PI * 2); ctx.fill();
    }
  };
}

/* ╔══════════════════════════════════════════════════════════════════╗
   ║  3) DIE MINI-GAMES                                               ║
   ║  Jedes Spiel bekommt: stage (DOM-Element), p (Parameter aus der  ║
   ║  Konfiguration) und api (win/lose/Timer).                        ║
   ╚══════════════════════════════════════════════════════════════════╝ */
const GAMES = {

  /* --- Herzen/Sterne mit dem Korb fangen --- */
  catch(stage, p, api) {
    const goal = p.goal ?? 12, item = p.item ?? '❤️', bad = p.bad ?? null, basket = p.basket ?? '🧺', speed = p.speed ?? 1;
    let left = p.time ?? 30, score = 0;
    const set = makeHud(stage, { score: item, time: '⏱' });
    const v = makeCanvas(stage, api, 0.85);
    const tip = v.tip('👆 Wischen oder ← → ');
    const flakes = canvasFlakes(v);
    let x = v.w / 2, targetX = x, spawn = 0.3, shakeT = 0;
    const keys = {}; const objs = []; const pops = [];
    const move = (e) => { targetX = v.pointerX(e); tip.remove(); };
    api.on(v.canvas, 'pointermove', move); api.on(v.canvas, 'pointerdown', move);
    api.on(window, 'keydown', (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { keys[e.key] = true; e.preventDefault(); tip.remove(); } });
    api.on(window, 'keyup', (e) => { keys[e.key] = false; });
    set('score', `0/${goal}`); set('time', `${left}s`);

    api.loop((dt) => {
      const { ctx, w, h: H } = v;
      left -= dt; set('time', `${Math.max(0, Math.ceil(left))}s`);
      if (keys.ArrowLeft) targetX -= 460 * dt;
      if (keys.ArrowRight) targetX += 460 * dt;
      targetX = clamp(targetX, 24, w - 24);
      x += (targetX - x) * Math.min(1, dt * 16);
      spawn -= dt;
      if (spawn <= 0) {
        spawn = rand(0.42, 0.8) / speed;
        const isBad = !!bad && Math.random() < 0.28;
        objs.push({ x: rand(20, w - 20), y: -20, vy: rand(105, 165) * speed * (H / 380), e: isBad ? bad : item, bad: isBad, r: rand(-0.4, 0.4) });
      }
      ctx.clearRect(0, 0, w, H); flakes(dt);
      const by = H - 30;
      for (let i = objs.length - 1; i >= 0; i--) {
        const o = objs[i]; o.y += o.vy * dt;
        if (o.y > by - 22 && o.y < by + 10 && Math.abs(o.x - x) < 36) {
          objs.splice(i, 1);
          if (o.bad) { score = Math.max(0, score - 2); shakeT = 0.3; pops.push({ x: o.x, y: by - 30, t: 0.8, txt: '−2' }); }
          else { score++; pops.push({ x: o.x, y: by - 30, t: 0.8, txt: '+1' }); }
          set('score', `${score}/${goal}`);
          if (score >= goal) { api.win(); return; }
          continue;
        }
        if (o.y > H + 30) { objs.splice(i, 1); continue; }
        v.emoji(o.e, o.x, o.y, 30, o.r);
      }
      for (let i = pops.length - 1; i >= 0; i--) {
        const pp = pops[i]; pp.t -= dt; pp.y -= 40 * dt;
        if (pp.t <= 0) { pops.splice(i, 1); continue; }
        ctx.globalAlpha = Math.min(1, pp.t * 2); ctx.fillStyle = pp.txt.startsWith('+') ? '#f6e0a6' : '#f59aaa';
        ctx.font = 'bold 18px Nunito, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(pp.txt, pp.x, pp.y); ctx.globalAlpha = 1;
      }
      shakeT = Math.max(0, shakeT - dt);
      v.emoji(basket, x + (shakeT ? Math.sin(shakeT * 60) * 5 : 0), by, 46);
      if (left <= 0) api.lose(`Zeit um! ${score} von ${goal} gefangen – du warst schon ganz nah dran 💕`);
    });
  },

  /* --- Memory --- */
  memory(stage, p, api) {
    const symbols = p.symbols; const cards = shuffle([...symbols, ...symbols]);
    const set = makeHud(stage, { pairs: '💞', moves: '👆' });
    const grid = h('div', { class: 'memory-grid', style: `--cols:${p.cols || 4}` });
    let first = null, lock = false, found = 0, moves = 0;
    set('pairs', `0/${symbols.length}`); set('moves', 0);
    cards.forEach((s) => {
      const card = h('button', { class: 'mem-card', type: 'button', 'aria-label': 'Verdeckte Karte' },
        h('span', { class: 'mem-inner' }, h('span', { class: 'mem-front', text: '❄' }), h('span', { class: 'mem-back', text: s })));
      card.addEventListener('click', () => {
        if (api.done || lock || card.classList.contains('flipped')) return;
        card.classList.add('flipped');
        if (!first) { first = card; return; }
        moves++; set('moves', moves);
        const a = first; first = null;
        if (a.dataset.s === s) {
          a.classList.add('matched'); card.classList.add('matched'); found++;
          set('pairs', `${found}/${symbols.length}`);
          if (found === symbols.length) api.after(600, () => api.win());
        } else {
          lock = true;
          api.after(850, () => { a.classList.remove('flipped'); card.classList.remove('flipped'); lock = false; });
        }
      });
      card.dataset.s = s;
      grid.append(card);
    });
    stage.append(grid);
  },

  /* --- Quiz --- */
  quiz(stage, p, api) {
    const qs = p.questions; const need = p.minCorrect ?? qs.length;
    let i = 0, correct = 0;
    const set = makeHud(stage, { q: '❓', ok: '✅' });
    const box = h('div', { class: 'quiz' }); stage.append(box);
    const isRight = (q, idx) => q.answer === 'any' || (Array.isArray(q.answer) ? q.answer.includes(idx) : q.answer === idx);
    const show = () => {
      const q = qs[i]; let answered = false;
      set('q', `${i + 1}/${qs.length}`); set('ok', correct);
      box.innerHTML = '';
      box.append(h('p', { class: 'quiz-q', text: q.q }));
      const opts = h('div', { class: 'quiz-opts' });
      const buttons = q.options.map((o, idx) => {
        const b = h('button', { class: 'btn-opt', type: 'button', text: o });
        b.addEventListener('click', () => {
          if (answered || api.done) return; answered = true;
          const right = isRight(q, idx);
          b.classList.add(right ? 'right' : 'wrong');
          if (!right) buttons.forEach((bb, j) => { if (isRight(q, j)) bb.classList.add('right'); });
          if (right) correct++;
          set('ok', correct);
          api.after(1150, () => {
            i++;
            if (i < qs.length) show();
            else if (correct >= need) api.win();
            else api.lose(`${correct} von ${qs.length} richtig – ${need} brauchst du. Nochmal? 😘`);
          });
        });
        opts.append(b); return b;
      });
      box.append(opts);
    };
    show();
  },

  /* --- Tic-Tac-Toe gegen freundliche KI --- */
  tictactoe(stage, p, api) {
    const me = p.player || '⭐', ai = p.ai || '⛄', smart = p.smart ?? 0.5;
    const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    const info = h('p', { class: 'game-msg' });
    const board = h('div', { class: 'ttt' });
    const b = Array(9).fill(null); const cells = []; let busy = false;
    const winner = (bb) => {
      for (const l of LINES) { const [x, y, z] = l; if (bb[x] && bb[x] === bb[y] && bb[x] === bb[z]) return { w: bb[x], l }; }
      return bb.every(Boolean) ? { w: 'draw' } : null;
    };
    const aiMove = () => {
      const free = b.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
      if (Math.random() < smart) {
        for (const who of [ai, me]) for (const i of free) { const t = [...b]; t[i] = who; if (winner(t)?.w === who) return i; }
        if (!b[4]) return 4;
      }
      return free[randInt(0, free.length - 1)];
    };
    const check = () => {
      const r = winner(b); if (!r) return false;
      if (r.l) r.l.forEach((i) => cells[i].classList.add('win'));
      if (r.w === me) { info.textContent = 'Drei in einer Reihe – gewonnen! 🌟'; api.after(800, () => api.win()); }
      else if (r.w === 'draw') { info.textContent = 'Unentschieden! Neue Runde … 🤝'; api.after(1400, reset); }
      else api.after(900, () => api.lose(`Der Schneemann hat diesmal gewonnen ${ai} – Revanche?`));
      return true;
    };
    const reset = () => {
      b.fill(null); cells.forEach((c) => { c.textContent = ''; c.className = 'ttt-cell'; });
      busy = false; info.textContent = `Du bist ${me} – du fängst an!`;
    };
    for (let i = 0; i < 9; i++) {
      const c = h('button', { class: 'ttt-cell', type: 'button', 'aria-label': `Feld ${i + 1}` });
      c.addEventListener('click', () => {
        if (busy || b[i] || api.done) return;
        b[i] = me; c.textContent = me; c.classList.add('me'); busy = true;
        if (check()) return;
        info.textContent = `${ai} überlegt …`;
        api.after(600, () => {
          const m = aiMove(); b[m] = ai; cells[m].textContent = ai; cells[m].classList.add('ai');
          if (!check()) { busy = false; info.textContent = 'Du bist dran!'; }
        });
      });
      cells.push(c); board.append(c);
    }
    stage.append(info, board); reset();
  },

  /* --- Buchstabensalat --- */
  scramble(stage, p, api) {
    const word = p.word.toUpperCase(); const letters = [...word];
    let order;
    do { order = shuffle(letters.map((_, i) => i)); } while (letters.length > 2 && order.map((i) => letters[i]).join('') === word);
    if (p.hint) stage.append(h('p', { class: 'game-hint', text: `💡 ${p.hint}` }));
    const slotsEl = h('div', { class: 'scr-slots' }); const pool = h('div', { class: 'scr-pool' });
    const picked = [];
    const slots = letters.map((_, idx) => { const s = h('button', { class: 'scr-slot', type: 'button', 'aria-label': `Platz ${idx + 1}` }); s.addEventListener('click', () => unpick(idx)); slotsEl.append(s); return s; });
    const tiles = order.map((i) => { const t = h('button', { class: 'scr-tile', type: 'button', text: letters[i] }); t.addEventListener('click', () => pick(t)); pool.append(t); return t; });
    const render = () => slots.forEach((s, idx) => { s.textContent = picked[idx] ? picked[idx].textContent : ''; s.classList.toggle('filled', !!picked[idx]); });
    const pick = (t) => {
      if (api.done || t.classList.contains('used') || picked.length >= letters.length) return;
      picked.push(t); t.classList.add('used'); render();
      if (picked.length === letters.length) check();
    };
    const unpick = (idx) => {
      if (api.done || idx >= picked.length || slotsEl.classList.contains('shake')) return;
      const [t] = picked.splice(idx, 1); t.classList.remove('used'); render();
    };
    const check = () => {
      if (picked.map((t) => t.textContent).join('') === word) { slotsEl.classList.add('solved'); api.after(800, () => api.win()); return; }
      slotsEl.classList.add('shake');
      api.after(650, () => { slotsEl.classList.remove('shake'); picked.splice(0).forEach((t) => t.classList.remove('used')); render(); });
    };
    api.on(window, 'keydown', (e) => {
      if (e.key === 'Backspace') { unpick(picked.length - 1); return; }
      const k = e.key.toUpperCase(); const t = tiles.find((tt) => !tt.classList.contains('used') && tt.textContent === k);
      if (t) pick(t);
    });
    const resetBtn = h('button', { class: 'btn ghost', type: 'button', text: '↺ Zurücksetzen' });
    resetBtn.addEventListener('click', () => { if (api.done) return; picked.splice(0).forEach((t) => t.classList.remove('used')); render(); });
    stage.append(slotsEl, pool, h('div', { class: 'btn-row' }, resetBtn));
  },

  /* --- Schnell antippen (Schokolade, Schneeflocken …) --- */
  tap(stage, p, api) {
    const goal = p.goal ?? 20, item = p.item ?? '❤️', life = p.life ?? 1100;
    let left = p.time ?? 15, score = 0;
    const set = makeHud(stage, { score: item, time: '⏱' });
    const area = h('div', { class: 'tap-area' }); stage.append(area);
    set('score', `0/${goal}`); set('time', `${left}s`);
    const spawn = () => {
      const el = h('button', { class: 'tap-item', type: 'button', text: item, 'aria-label': 'Antippen' });
      el.style.left = `${rand(10, 90)}%`; el.style.top = `${rand(12, 86)}%`; el.style.fontSize = `${rand(2.1, 2.9)}rem`;
      const hit = (e) => {
        e.preventDefault();
        if (api.done || el.classList.contains('popped') || el.classList.contains('gone')) return;
        el.classList.add('popped'); score++; set('score', `${score}/${goal}`);
        setTimeout(() => el.remove(), 320);
        if (score >= goal) api.win();
      };
      el.addEventListener('pointerdown', hit); el.addEventListener('click', hit);
      area.append(el);
      api.after(life, () => { if (!el.classList.contains('popped')) { el.classList.add('gone'); setTimeout(() => el.remove(), 320); } });
    };
    spawn(); api.every(p.interval ?? 400, spawn);
    api.every(100, () => {
      left -= 0.1; set('time', `${Math.max(0, Math.ceil(left))}s`);
      if (left <= 0) api.lose(`Zeit um! ${score} von ${goal} – gleich nochmal? 💪`);
    });
  },

  /* --- Glöckchen-Melodie (Simon Says) --- */
  simon(stage, p, api) {
    const rounds = p.rounds ?? 5; let lives = p.lives ?? 2;
    const PADS = [
      { e: '🔔', n: 'C5', c: '#e9c46a' }, { e: '🎄', n: 'E5', c: '#4caf7a' },
      { e: '⭐', n: 'G5', c: '#8fb6ff' }, { e: '🎁', n: 'C6', c: '#ef8fa1' },
    ];
    const set = makeHud(stage, { round: '🎵', lives: '💗' });
    const info = h('p', { class: 'game-msg' }); const grid = h('div', { class: 'simon' });
    let seq = [randInt(0, 3)], pos = 0, listening = false;
    const btns = PADS.map((pd, i) => {
      const b = h('button', { class: 'simon-pad', type: 'button', text: pd.e, style: `--c:${pd.c}`, 'aria-label': `Glocke ${i + 1}` });
      b.addEventListener('click', () => press(i)); grid.append(b); return b;
    });
    const showLives = () => set('lives', lives > 0 ? '💗'.repeat(lives) : '–');
    const flash = (i, dur = 380) => { btns[i].classList.add('lit'); beep(noteFreq(PADS[i].n), dur / 1000); setTimeout(() => btns[i].classList.remove('lit'), dur); };
    const play = () => {
      listening = false; info.textContent = 'Gut aufpassen … 👀';
      set('round', `${seq.length}/${rounds}`);
      seq.forEach((s, k) => api.after(650 + k * 620, () => flash(s)));
      api.after(650 + seq.length * 620, () => { listening = true; pos = 0; info.textContent = 'Jetzt du! ✨'; });
    };
    const press = (i) => {
      if (!listening || api.done) return;
      flash(i, 240);
      if (i === seq[pos]) {
        pos++;
        if (pos === seq.length) {
          listening = false;
          if (seq.length >= rounds) { info.textContent = 'Perfekt gespielt! 🎶'; api.after(700, () => api.win()); }
          else { info.textContent = 'Super! Es wird länger …'; seq.push(randInt(0, 3)); api.after(900, play); }
        }
      } else {
        lives--; showLives(); listening = false;
        if (lives <= 0) api.after(500, () => api.lose('Die Glöckchen waren etwas zu schnell 🔔 – nochmal?'));
        else { info.textContent = 'Ups! Ich zeig’s dir nochmal 💫'; api.after(1100, play); }
      }
    };
    seq.push(randInt(0, 3));
    showLives(); stage.append(info, grid); api.after(500, play);
  },

  /* --- Schiebepuzzle --- */
  slider(stage, p, api) {
    const n = p.size ?? 3, total = n * n;
    const DECO = ['🎄', '⭐', '🎁', '❄️', '🔔', '🕯️', '🍪', '🦌', '☃️', '🎀', '🍭', '🧦', '💝', '🌟', '🎅'];
    const tiles = [...Array(total).keys()].map((i) => (i + 1) % total);
    let empty = total - 1, moves = 0;
    const neighbors = (i) => { const r = Math.floor(i / n), c = i % n, res = []; if (r > 0) res.push(i - n); if (r < n - 1) res.push(i + n); if (c > 0) res.push(i - 1); if (c < n - 1) res.push(i + 1); return res; };
    const solved = () => tiles.every((t, i) => t === (i + 1) % total);
    do {
      let prev = -1;
      for (let k = 0; k < (p.shuffleMoves ?? 30); k++) {
        const opts = neighbors(empty).filter((x) => x !== prev); const m = opts[randInt(0, opts.length - 1)];
        [tiles[empty], tiles[m]] = [tiles[m], tiles[empty]]; prev = empty; empty = m;
      }
    } while (solved());
    const set = makeHud(stage, { moves: '👆' }); set('moves', 0);
    const grid = h('div', { class: 'slider', style: `--n:${n}` });
    stage.append(grid, h('p', { class: 'game-hint', text: `Ziel: 1 bis ${total - 1}, die Lücke unten rechts.` }));
    const render = () => {
      grid.innerHTML = '';
      tiles.forEach((t, i) => {
        const b = h('button', { class: `slide-tile${t ? '' : ' empty'}`, type: 'button', 'aria-label': t ? `Kugel ${t}` : 'Lücke' });
        if (t) { b.append(h('span', { class: 'st-num', text: t }), h('span', { class: 'st-emo', text: DECO[(t - 1) % DECO.length] })); b.addEventListener('click', () => move(i)); }
        grid.append(b);
      });
    };
    const move = (i) => {
      if (api.done || i < 0 || i >= total || !neighbors(i).includes(empty)) return;
      [tiles[empty], tiles[i]] = [tiles[i], tiles[empty]]; empty = i; moves++; set('moves', moves); render();
      if (solved()) { grid.classList.add('solved'); api.after(700, () => api.win()); }
    };
    api.on(window, 'keydown', (e) => {
      const map = { ArrowUp: empty + n, ArrowDown: empty - n, ArrowLeft: empty % n < n - 1 ? empty + 1 : -1, ArrowRight: empty % n > 0 ? empty - 1 : -1 };
      if (e.key in map) { e.preventDefault(); move(map[e.key]); }
    });
    render();
  },

  /* --- Wort raten (Galgenmännchen mit Schneemann) --- */
  wordguess(stage, p, api) {
    const word = p.word.toUpperCase(); const max = p.maxMistakes ?? 6; let mistakes = 0;
    const guessed = new Set();
    const set = makeHud(stage, { lives: '⛄' });
    if (p.hint) stage.append(h('p', { class: 'game-hint', text: `💡 ${p.hint}` }));
    const snowman = h('div', { class: 'wg-snowman', text: '⛄' });
    const wordEl = h('div', { class: 'wg-word' }); const kb = h('div', { class: 'wg-kb' });
    const LETTERS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ'];
    const keys = {};
    LETTERS.forEach((L) => { const b = h('button', { class: 'wg-key', type: 'button', text: L }); b.addEventListener('click', () => guess(L)); keys[L] = b; kb.append(b); });
    const render = () => {
      wordEl.innerHTML = '';
      [...word].forEach((ch) => wordEl.append(h('span', { class: `wg-letter${ch === ' ' ? ' space' : ''}`, text: ch === ' ' || guessed.has(ch) || !LETTERS.includes(ch) ? ch : '' })));
      set('lives', '❤️'.repeat(max - mistakes) + '🤍'.repeat(mistakes));
      const f = mistakes / max;
      snowman.style.transform = `scale(${1 - f * 0.55}) translateY(${f * 24}px)`;
      snowman.style.opacity = String(1 - f * 0.6);
    };
    const guess = (L) => {
      if (api.done || guessed.has(L)) return;
      guessed.add(L); keys[L].disabled = true;
      if (word.includes(L)) keys[L].classList.add('hit'); else { keys[L].classList.add('miss'); mistakes++; }
      render();
      if ([...word].every((ch) => ch === ' ' || guessed.has(ch) || !LETTERS.includes(ch))) api.after(800, () => api.win());
      else if (mistakes >= max) api.after(500, () => api.lose('Oh nein, der Schneemann ist geschmolzen 💧 – neuer Versuch?'));
    };
    api.on(window, 'keydown', (e) => { const k = e.key.toUpperCase(); if (LETTERS.includes(k)) guess(k); });
    stage.append(snowman, wordEl, kb); render();
  },

  /* --- Schlitten-Ausweichspiel --- */
  dodge(stage, p, api) {
    const total = p.time ?? 25; let left = total, lives = p.lives ?? 3, gifts = 0;
    const set = makeHud(stage, { lives: '💗', time: '⏱', gifts: '🎁' });
    const v = makeCanvas(stage, api, 1.05);
    const tip = v.tip('👆 Wischen oder ← →');
    const flakes = canvasFlakes(v, 40);
    let x = v.w / 2, targetX = x, spawn = 0.6, inv = 0, elapsed = 0, roadY = 0;
    const keys = {}; const objs = [];
    const move = (e) => { targetX = v.pointerX(e); tip.remove(); };
    api.on(v.canvas, 'pointermove', move); api.on(v.canvas, 'pointerdown', move);
    api.on(window, 'keydown', (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { keys[e.key] = true; e.preventDefault(); tip.remove(); } });
    api.on(window, 'keyup', (e) => { keys[e.key] = false; });
    const showLives = () => set('lives', lives > 0 ? '💗'.repeat(lives) : '–');
    showLives(); set('gifts', 0); set('time', `${left}s`);

    api.loop((dt) => {
      const { ctx, w, h: H } = v;
      left -= dt; elapsed += dt; set('time', `${Math.max(0, Math.ceil(left))}s`);
      const pace = (1 + (elapsed / total) * 0.7) * (H / 400);
      if (keys.ArrowLeft) targetX -= 420 * dt;
      if (keys.ArrowRight) targetX += 420 * dt;
      targetX = clamp(targetX, 22, w - 22);
      const dx = targetX - x; x += dx * Math.min(1, dt * 12);
      spawn -= dt;
      if (spawn <= 0) {
        spawn = rand(0.45, 0.8) / (1 + elapsed / total * 0.6);
        const roll = Math.random();
        objs.push({ x: rand(20, w - 20), y: -30, e: roll < 0.22 ? '🎁' : roll < 0.62 ? '🌲' : '⛄', gift: roll < 0.22 });
      }
      ctx.clearRect(0, 0, w, H);
      roadY = (roadY + 160 * pace * dt) % 60;
      ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 3;
      for (let yy = -60 + roadY; yy < H; yy += 60) { ctx.beginPath(); ctx.moveTo(w * 0.33, yy); ctx.lineTo(w * 0.33, yy + 26); ctx.moveTo(w * 0.66, yy); ctx.lineTo(w * 0.66, yy + 26); ctx.stroke(); }
      flakes(dt);
      const py = H - 46;
      for (let i = objs.length - 1; i >= 0; i--) {
        const o = objs[i]; o.y += 170 * pace * dt;
        if (Math.hypot(o.x - x, o.y - py) < 32) {
          if (o.gift) { gifts++; set('gifts', gifts); objs.splice(i, 1); continue; }
          if (inv <= 0) { lives--; inv = 1.3; showLives(); objs.splice(i, 1); if (lives <= 0) { api.lose('Bumms! Der Schlitten steckt im Schnee fest ❄️ – nochmal?'); return; } continue; }
        }
        if (o.y > H + 40) { objs.splice(i, 1); continue; }
        v.emoji(o.e, o.x, o.y, o.gift ? 30 : 38);
      }
      inv = Math.max(0, inv - dt);
      const alpha = inv > 0 && Math.floor(inv * 10) % 2 ? 0.35 : 1;
      const tilt = clamp(dx / 200, -0.35, 0.35);
      v.emoji('🛷', x, py + 8, 44, tilt, alpha);
      v.emoji('🎅', x, py - 12, 28, tilt, alpha);
      if (left <= 0) api.win();
    });
  },

  /* --- Finde das andere Emoji --- */
  oddone(stage, p, api) {
    const rounds = p.rounds ?? 5; let left = p.time ?? 45, round = 0;
    const pairs = shuffle(p.pairs ?? [['🎄', '🌲'], ['⭐', '🌟'], ['❤️', '🧡'], ['⛄', '☃️'], ['🍪', '🥠'], ['🎁', '🎀'], ['❄️', '💧'], ['🔔', '🔕'], ['😊', '🙂']]);
    const set = makeHud(stage, { round: '🔎', time: '⏱' });
    const grid = h('div', { class: 'odd-grid' }); stage.append(grid);
    const next = () => {
      round++;
      if (round > rounds) { api.win(); return; }
      set('round', `${round}/${rounds}`);
      const n = Math.min(2 + round, 6);
      let [a, b] = pairs[(round - 1) % pairs.length]; if (Math.random() < 0.5) [a, b] = [b, a];
      const odd = randInt(0, n * n - 1);
      grid.style.setProperty('--n', n); grid.innerHTML = '';
      for (let i = 0; i < n * n; i++) {
        const c = h('button', { class: 'odd-cell', type: 'button', text: i === odd ? b : a });
        c.addEventListener('click', () => {
          if (api.done) return;
          if (i === odd) { c.classList.add('found'); api.after(350, next); }
          else { left = Math.max(0, left - 3); c.classList.remove('wrong'); void c.offsetWidth; c.classList.add('wrong'); }
        });
        grid.append(c);
      }
    };
    next();
    api.every(100, () => { left -= 0.1; set('time', `${Math.max(0, Math.ceil(left))}s`); if (left <= 0) api.lose('Die Zeit ist um ⏰ – deine Adleraugen brauchen nur eine zweite Chance!'); });
  },

  /* --- Erinnerungen in Reihenfolge bringen --- */
  order(stage, p, api) {
    const items = p.items; let nextIdx = 0;
    const set = makeHud(stage, { step: '📜' }); set('step', `0/${items.length}`);
    const info = h('p', { class: 'game-msg', text: 'Was kam zuerst?' });
    const timeline = h('ol', { class: 'order-timeline' }); const pool = h('div', { class: 'order-pool' });
    shuffle(items.map((t, i) => ({ t, i }))).forEach(({ t, i }) => {
      const b = h('button', { class: 'btn-opt order-item', type: 'button', text: t });
      b.addEventListener('click', () => {
        if (api.done) return;
        if (i === nextIdx) {
          nextIdx++; b.remove(); timeline.append(h('li', { text: t })); set('step', `${nextIdx}/${items.length}`);
          info.textContent = nextIdx < items.length ? 'Genau! Und dann?' : 'Perfekt – genau so war’s! 💞';
          if (nextIdx === items.length) api.after(900, () => api.win());
        } else {
          info.textContent = 'Hmm, kam das wirklich schon jetzt? 🤔';
          b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong');
        }
      });
      pool.append(b);
    });
    stage.append(info, timeline, pool);
  },

  /* --- Hau-den-Rentier (Whack-a-Mole) --- */
  whack(stage, p, api) {
    const goal = p.goal ?? 12, item = p.item ?? '🦌', bad = p.bad ?? '🪨';
    let left = p.time ?? 25, score = 0;
    const set = makeHud(stage, { score: item, time: '⏱' });
    set('score', `0/${goal}`); set('time', `${left}s`);
    const grid = h('div', { class: 'whack-grid' }); stage.append(grid);
    const holes = Array.from({ length: 9 }, (_, i) => {
      const mole = h('span', { class: 'mole' });
      const hole = h('button', { class: 'hole', type: 'button', 'aria-label': `Loch ${i + 1}` }, mole);
      hole.state = null;
      const hit = (e) => {
        e.preventDefault();
        if (api.done || !hole.state || hole.hit) return;
        hole.hit = true;
        if (hole.state === 'good') { score++; hole.classList.add('bonk'); }
        else { score = Math.max(0, score - 1); hole.classList.add('ouch'); }
        set('score', `${score}/${goal}`);
        setTimeout(() => hide(hole), 220);
        if (score >= goal) api.after(300, () => api.win());
      };
      hole.addEventListener('pointerdown', hit); hole.addEventListener('click', hit);
      grid.append(hole); hole.mole = mole; return hole;
    });
    const hide = (hole) => { hole.classList.remove('up', 'bonk', 'ouch'); hole.state = null; };
    const popUp = () => {
      const free = holes.filter((ho) => !ho.state); if (!free.length) return;
      const hole = free[randInt(0, free.length - 1)];
      const isBad = Math.random() < 0.22;
      hole.state = isBad ? 'bad' : 'good'; hole.hit = false;
      hole.mole.textContent = isBad ? bad : item; hole.classList.add('up');
      const stay = rand(750, 1150);
      setTimeout(() => { if (!hole.hit) hide(hole); }, stay);
    };
    api.every(560, popUp);
    api.after(300, popUp);
    api.every(100, () => { left -= 0.1; set('time', `${Math.max(0, Math.ceil(left))}s`); if (left <= 0) api.lose(`Zeit um! ${score} von ${goal} Rentieren – die waren aber auch flink 🦌`); });
  },

  /* --- Kerzen anzünden (Lights Out) --- */
  lightsout(stage, p, api) {
    const n = p.size ?? 3; const clicks = p.clicks ?? 3;
    const lit = Array(n * n).fill(true); let moves = 0;
    const toggleAt = (i) => {
      const r = Math.floor(i / n), c = i % n;
      [[r, c], [r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].forEach(([rr, cc]) => { if (rr >= 0 && rr < n && cc >= 0 && cc < n) lit[rr * n + cc] = !lit[rr * n + cc]; });
    };
    const scramble = () => { do { lit.fill(true); shuffle([...lit.keys()]).slice(0, clicks).forEach(toggleAt); } while (lit.every(Boolean)); };
    scramble();
    const set = makeHud(stage, { moves: '👆' }); set('moves', 0);
    const grid = h('div', { class: 'candles', style: `--n:${n}` });
    const cells = lit.map((_, i) => {
      const b = h('button', { class: 'candle', type: 'button', 'aria-label': `Kerze ${i + 1}` }, h('span', { text: '🕯️' }));
      b.addEventListener('click', () => {
        if (api.done) return;
        toggleAt(i); moves++; set('moves', moves); render();
        if (lit.every(Boolean)) api.after(700, () => api.win());
      });
      grid.append(b); return b;
    });
    const render = () => cells.forEach((c, i) => { c.classList.toggle('lit', lit[i]); c.setAttribute('aria-pressed', String(lit[i])); });
    const again = h('button', { class: 'btn ghost', type: 'button', text: '↺ Neu mischen' });
    again.addEventListener('click', () => { if (api.done) return; scramble(); moves = 0; set('moves', 0); render(); });
    stage.append(grid, h('div', { class: 'btn-row' }, again)); render();
  },

  /* --- Geschenke stapeln --- */
  stack(stage, p, api) {
    const goal = p.goal ?? 7;
    const set = makeHud(stage, { height: '🎁' }); set('height', `0/${goal}`);
    const v = makeCanvas(stage, api, 1.1);
    const tip = v.tip('👆 Tippen zum Fallenlassen');
    const COLORS = ['#c94c64', '#2f8f68', '#3d63b8', '#c9932f', '#8a4fb0', '#d0675a', '#2c7f8f'];
    const bh = () => Math.min(40, (v.h - 30) / (goal + 1.5));
    const placed = [{ x: v.w * 0.25, w: v.w * 0.5, c: '#e9c46a' }];
    let cur = null, falling = [], speed = 150;
    const spawnBlock = () => {
      const last = placed[placed.length - 1];
      const fromLeft = placed.length % 2 === 1;
      cur = { x: fromLeft ? 0 : v.w - last.w, w: last.w, dir: fromLeft ? 1 : -1, c: COLORS[(placed.length - 1) % COLORS.length] };
      speed = 150 + placed.length * 22;
    };
    spawnBlock();
    const drop = () => {
      if (api.done || !cur) return; tip.remove();
      const last = placed[placed.length - 1];
      let l = Math.max(cur.x, last.x), r = Math.min(cur.x + cur.w, last.x + last.w);
      if (Math.abs(cur.x - last.x) < 7) { l = last.x; r = last.x + last.w; }
      const ow = r - l;
      if (ow <= 2) { falling.push({ ...cur, y: v.h - 10 - placed.length * bh() - bh(), vy: 0 }); cur = null; api.after(700, () => api.lose('Plumps! Das Geschenk ist danebengefallen 🎁 – nochmal stapeln?')); return; }
      if (cur.x < l) falling.push({ x: cur.x, w: l - cur.x, c: cur.c, y: v.h - 10 - placed.length * bh() - bh(), vy: 0 });
      if (cur.x + cur.w > r) falling.push({ x: r, w: cur.x + cur.w - r, c: cur.c, y: v.h - 10 - placed.length * bh() - bh(), vy: 0 });
      placed.push({ x: l, w: ow, c: cur.c });
      set('height', `${placed.length - 1}/${goal}`);
      if (placed.length - 1 >= goal) { cur = null; api.after(500, () => api.win()); return; }
      spawnBlock();
    };
    api.on(v.canvas, 'pointerdown', (e) => { e.preventDefault(); drop(); });
    api.on(window, 'keydown', (e) => { if (e.code === 'Space' || e.key === 'Enter') { e.preventDefault(); drop(); } });
    const drawBox = (b, y) => {
      const { ctx } = v; const H = bh();
      ctx.fillStyle = b.c; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(b.x, y, b.w, H - 2, 6) : ctx.rect(b.x, y, b.w, H - 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(b.x + 3, y + 3, Math.max(0, b.w - 6), 4);
      if (b.w > 14) { ctx.fillStyle = '#f6e0a6'; ctx.fillRect(b.x + b.w / 2 - 3, y, 6, H - 2); }
    };
    api.loop((dt) => {
      const { ctx, w, h: H } = v;
      ctx.clearRect(0, 0, w, H);
      ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillRect(0, H - 10, w, 10);
      placed.forEach((b, i) => drawBox(b, H - 10 - (i + 1) * bh()));
      const top = placed[placed.length - 1];
      if (placed.length > 1 && top.w > 20) v.emoji('🎀', top.x + top.w / 2, H - 10 - placed.length * bh() - 6, 20);
      if (cur) {
        cur.x += cur.dir * speed * dt;
        if (cur.x < 0) { cur.x = 0; cur.dir = 1; }
        if (cur.x + cur.w > w) { cur.x = w - cur.w; cur.dir = -1; }
        drawBox(cur, H - 10 - (placed.length + 1) * bh() - 8);
      }
      for (let i = falling.length - 1; i >= 0; i--) {
        const f = falling[i]; f.vy += 900 * dt; f.y += f.vy * dt; ctx.globalAlpha = 0.8; drawBox(f, f.y); ctx.globalAlpha = 1;
        if (f.y > H + 50) falling.splice(i, 1);
      }
    });
  },

  /* --- Rudolph fliegt durch die Tannen --- */
  flappy(stage, p, api) {
    const goal = p.goal ?? 6; const gapFrac = p.gap ?? 0.4;
    const set = makeHud(stage, { score: '🌲' }); set('score', `0/${goal}`);
    const v = makeCanvas(stage, api, 0.95);
    const tip = v.tip('👆 Tippen zum Starten');
    const flakes = canvasFlakes(v, 36);
    const bird = { x: v.w * 0.28, y: v.h * 0.45, vy: 0 };
    let started = false, score = 0, spawnT = 0; const pipes = [];
    const PW = 52;
    const flap = () => { if (api.done) return; if (!started) { started = true; tip.remove(); } bird.vy = -v.h * 0.78; };
    api.on(v.canvas, 'pointerdown', (e) => { e.preventDefault(); flap(); });
    api.on(window, 'keydown', (e) => { if (e.code === 'Space' || e.key === 'ArrowUp') { e.preventDefault(); flap(); } });
    const drawTreeColumn = (x, y0, y1, fromTop) => {
      const { ctx } = v;
      const grd = ctx.createLinearGradient(x, 0, x + PW, 0); grd.addColorStop(0, '#1d5c45'); grd.addColorStop(1, '#0f3a2c');
      ctx.fillStyle = grd; ctx.fillRect(x, y0, PW, y1 - y0);
      ctx.fillStyle = '#f2f6ff';
      const capY = fromTop ? y1 - 10 : y0;
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - 5, capY, PW + 10, 10, 5) : ctx.rect(x - 5, capY, PW + 10, 10); ctx.fill();
      ctx.fillStyle = 'rgba(233,196,106,0.9)';
      for (let yy = y0 + 18; yy < y1 - 14; yy += 26) { ctx.beginPath(); ctx.arc(x + PW * (((yy / 26) | 0) % 2 ? 0.3 : 0.7), yy, 3, 0, Math.PI * 2); ctx.fill(); }
    };
    api.loop((dt) => {
      const { ctx, w, h: H } = v;
      ctx.clearRect(0, 0, w, H); flakes(dt);
      if (started) {
        bird.vy += H * 2.3 * dt; bird.y += bird.vy * dt;
        spawnT -= dt;
        if (spawnT <= 0) { spawnT = 1.75; const gap = H * gapFrac; pipes.push({ x: w + 10, top: rand(H * 0.12, H * 0.88 - gap), gap, passed: false }); }
      } else {
        bird.y = H * 0.45 + Math.sin(performance.now() / 300) * 6;
      }
      const sp = w * 0.36;
      for (let i = pipes.length - 1; i >= 0; i--) {
        const pp = pipes[i]; pp.x -= sp * dt;
        drawTreeColumn(pp.x, 0, pp.top, true);
        drawTreeColumn(pp.x, pp.top + pp.gap, H, false);
        if (!pp.passed && pp.x + PW < bird.x - 14) { pp.passed = true; score++; set('score', `${score}/${goal}`); if (score >= goal) { api.win(); return; } }
        const r = 14;
        if (bird.x + r > pp.x && bird.x - r < pp.x + PW && (bird.y - r < pp.top || bird.y + r > pp.top + pp.gap)) {
          api.lose(`Autsch, Rudolph hat eine Tanne gestreift 🌲 (${score}/${goal}) – nochmal fliegen?`); return;
        }
        if (pp.x < -PW - 10) pipes.splice(i, 1);
      }
      if (bird.y < 14) { bird.y = 14; bird.vy = Math.max(0, bird.vy); }
      if (bird.y > H - 14) { api.lose(`Rudolph ist im Schnee gelandet ❄️ (${score}/${goal}) – nochmal fliegen?`); return; }
      v.emoji('🦌', bird.x, bird.y, 34, clamp(bird.vy / (H * 2), -0.5, 0.6));
    });
  },

  /* --- Hütchenspiel mit Geschenken --- */
  shell(stage, p, api) {
    const cupsN = p.cups ?? 3, rounds = p.rounds ?? 2; let speed = p.speed ?? 520, round = 0;
    const set = makeHud(stage, { round: '🎀' });
    const info = h('p', { class: 'game-msg' });
    const area = h('div', { class: 'shell-area' });
    stage.append(info, area);
    const slotLeft = (slot) => `${((slot + 0.5) / cupsN) * 100}%`;
    let pos = [], prize = 0, choosing = false;
    const shells = Array.from({ length: cupsN }, (_, i) => {
      const b = h('button', { class: 'shell', type: 'button', 'aria-label': `Geschenk ${i + 1}` }, h('span', { class: 'prize', text: '❤️' }), h('span', { class: 'box', text: '🎁' }));
      b.addEventListener('click', () => choose(i)); area.append(b); return b;
    });
    const place = (dur) => shells.forEach((s, i) => { s.style.transitionDuration = `${dur}ms`; s.style.left = slotLeft(pos[i]); });
    const startRound = () => {
      round++; set('round', `${round}/${rounds}`);
      pos = shells.map((_, i) => i); prize = randInt(0, cupsN - 1);
      shells.forEach((s, i) => { s.disabled = true; s.classList.remove('up', 'down', 'reveal'); s.querySelector('.prize').textContent = i === prize ? '❤️' : ''; });
      place(0);
      info.textContent = 'Merk dir, wo das Herz liegt …';
      api.after(300, () => shells[prize].classList.add('reveal'));
      api.after(1700, () => { shells[prize].classList.remove('reveal'); api.after(500, () => doSwaps(p.swaps ?? 6)); });
    };
    const doSwaps = (left) => {
      if (left <= 0) { shells.forEach((s) => { s.classList.remove('up', 'down'); s.disabled = false; }); choosing = true; info.textContent = 'Wo ist das Herz? Tippe auf ein Geschenk!'; return; }
      info.textContent = 'Mischen … 🌀';
      const a = randInt(0, cupsN - 1); let b = randInt(0, cupsN - 2); if (b >= a) b++;
      const ia = pos.indexOf(a), ib = pos.indexOf(b);
      pos[ia] = b; pos[ib] = a;
      shells.forEach((s) => s.classList.remove('up', 'down'));
      shells[ia].classList.add('up'); shells[ib].classList.add('down');
      place(speed);
      api.after(speed + 40, () => doSwaps(left - 1));
    };
    const choose = (i) => {
      if (!choosing || api.done) return; choosing = false;
      shells.forEach((s) => { s.disabled = true; });
      shells[i].classList.add('reveal');
      if (i === prize) {
        info.textContent = 'Gefunden! ❤️';
        if (round >= rounds) api.after(900, () => api.win());
        else { speed = Math.round(speed * 0.75); api.after(1300, startRound); }
      } else {
        api.after(500, () => shells[prize].classList.add('reveal'));
        info.textContent = 'Knapp daneben …';
        api.after(1500, () => api.lose('Das Herz war woanders versteckt 🎁 – nochmal hinschauen?'));
      }
    };
    startRound();
  },

  /* --- Herz voll pumpen (Finale) --- */
  pump(stage, p, api) {
    const perTap = p.perTap ?? 7, drain = p.drain ?? 10; let left = p.time ?? 12, fill = 0;
    const set = makeHud(stage, { fill: '💗', time: '⏱' });
    const heartInner = h('span', { text: '❤️' });
    const heart = h('button', { class: 'pump-heart', type: 'button', 'aria-label': 'Herz antippen' }, heartInner);
    const bar = h('div'); const meter = h('div', { class: 'meter' }, bar);
    stage.append(h('div', { class: 'pump-wrap' }, heart, meter));
    let bump = 0;
    const tapIt = (e) => {
      if (e) e.preventDefault();
      if (api.done) return;
      fill = Math.min(100, fill + perTap); bump = 1;
      const fh = h('span', { class: 'float-heart', text: ['💖', '💕', '💗', '💓'][randInt(0, 3)] });
      fh.style.left = `${rand(25, 75)}%`; fh.style.top = '40%'; fh.style.fontSize = `${rand(1, 1.8)}rem`;
      heart.append(fh); setTimeout(() => fh.remove(), 900);
      if (fill >= 100) api.win();
    };
    heart.addEventListener('pointerdown', tapIt);
    heart.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') tapIt(e); });
    api.loop((dt) => {
      left -= dt; fill = Math.max(0, fill - drain * dt); bump = Math.max(0, bump - dt * 8);
      heartInner.style.transform = `scale(${0.7 + (fill / 100) * 0.9 + bump * 0.12})`;
      bar.style.width = `${fill}%`;
      set('fill', `${Math.round(fill)}%`); set('time', `${Math.max(0, Math.ceil(left))}s`);
      if (left <= 0) api.lose('Fast! Mein Herz war schon ganz voll – nochmal ganz schnell tippen? 💓');
    });
  },
};

/* ╔══════════════════════════════════════════════════════════════════╗
   ║  4) APP: Türchen, Pop-up, Belohnungen                            ║
   ╚══════════════════════════════════════════════════════════════════╝ */
const els = {
  doors: $('#doors'), modal: $('#modal'), stage: $('#game-stage'), reward: $('#reward-area'),
  title: $('#modal-title'), eyebrow: $('#modal-eyebrow'), intro: $('#modal-intro'), toast: $('#toast'),
};
let runtime = null, currentDay = null, lastFocus = null, toastTimer = null;
const dayConfig = (d) => DAYS.find((x) => x.day === d);

function renderHeader() {
  document.title = `Adventskalender für ${SETTINGS.name} ❤️`;
  $('#her-name').textContent = SETTINGS.name;
  $('#hero-eyebrow').textContent = `Adventskalender ${SETTINGS.year}`;
  $('#intro').textContent = SETTINGS.intro;
  $('#footer-text').textContent = `Mit ganz viel ❤️ gemacht für ${SETTINGS.name} – ${SETTINGS.from}`;
  $('#stat-solved').textContent = store.solvedCount;
  const now = getNow();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const eve = new Date(SETTINGS.year, MONTH, 24);
  const first = new Date(SETTINGS.year, MONTH, 1);
  const days = (a, b) => Math.round((b - a) / 86400000);
  let value, label;
  if (today < first) { value = days(today, first); label = value === 1 ? 'Tag bis zum ersten Türchen' : 'Tage bis zum ersten Türchen'; }
  else if (today < eve) { value = days(today, eve); label = value === 1 ? 'Tag bis Heiligabend' : 'Tage bis Heiligabend'; }
  else if (days(eve, today) === 0) { value = '🎄'; label = 'Heute ist Heiligabend!'; }
  else { value = '✨'; label = 'Frohe Weihnachten!'; }
  $('#stat-countdown').textContent = value;
  $('#stat-countdown-label').textContent = label;
  $('#preview-banner').hidden = !PREVIEW;
}

function renderDoors() {
  const now = getNow();
  const todayDay = now.getFullYear() === SETTINGS.year && now.getMonth() === MONTH ? now.getDate() : null;
  els.doors.innerHTML = '';
  DOOR_ORDER.forEach((day, idx) => {
    const cfg = dayConfig(day); if (!cfg) return;
    const unlocked = isUnlocked(day), opened = store.isOpened(day), solved = store.isSolved(day);
    const classes = ['door-card', `tone-${(day * 7 + idx) % 4}`, DOOR_SIZES[day] || '',
      unlocked ? 'unlocked' : 'locked', opened ? 'opened' : '', solved ? 'solved' : '', day === todayDay ? 'today' : ''].filter(Boolean).join(' ');
    const rot = (((day * 37) % 7) - 3) * 0.55;
    const label = `Türchen ${day}${unlocked ? '' : ' (noch verschlossen)'}${solved ? ' – gelöst' : ''}`;
    const btn = h('button', { class: classes, type: 'button', style: `--rot:${rot}deg`, 'aria-label': label, 'data-day': day },
      h('span', { class: 'door-inside' }, h('span', { class: 'icon', text: solved ? cfg.icon : opened ? '🎮' : cfg.icon }), h('span', { class: 'mini-num', text: day })),
      h('span', { class: 'door-front' },
        h('span', { class: 'door-num', text: day }),
        h('span', { class: 'door-deco', text: unlocked ? (day === 24 ? '🎀' : DOOR_DECOS[day % DOOR_DECOS.length]) : '🔒' })));
    btn.addEventListener('click', () => handleDoor(day, btn));
    els.doors.append(btn);
  });
}

function showToast(html) {
  els.toast.innerHTML = html; els.toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => els.toast.classList.remove('show'), 3600);
}

function handleDoor(day, btn) {
  if (!isUnlocked(day)) {
    const msg = LOCKED_MESSAGES[randInt(0, LOCKED_MESSAGES.length - 1)].replace('{day}', day).replace('{date}', formatDate(day));
    const now = getNow(); const target = new Date(SETTINGS.year, MONTH, day);
    const diff = Math.ceil((target - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
    showToast(`${msg}<small>${diff === 1 ? 'Nur noch 1 Mal schlafen! 😴' : `Noch ${diff} Tage … 🗓️`}</small>`);
    btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake');
    return;
  }
  lastFocus = btn;
  if (!store.isOpened(day)) {
    store.open(day);
    btn.classList.add('opened');
    setTimeout(() => openModal(day), 750);
  } else openModal(day);
}

function openModal(day) {
  const cfg = dayConfig(day); currentDay = day;
  els.eyebrow.textContent = `Türchen ${day} · ${formatDate(day)}`;
  els.title.textContent = cfg.title;
  els.modal.hidden = false; document.body.classList.add('modal-open');
  if (store.isSolved(day)) {
    els.intro.hidden = true; els.stage.hidden = true; els.stage.innerHTML = '';
    showReward(cfg, false);
  } else startGame();
  $('.modal-close', els.modal).focus({ preventScroll: true });
}

function closeModal() {
  if (runtime) { runtime.dispose(); runtime = null; }
  els.modal.hidden = true; document.body.classList.remove('modal-open');
  els.stage.innerHTML = ''; els.reward.innerHTML = ''; els.reward.hidden = true;
  currentDay = null;
  renderHeader(); renderDoors();
  if (lastFocus) { const again = els.doors.querySelector(`[data-day="${lastFocus.dataset.day}"]`); if (again) again.focus({ preventScroll: true }); }
}

function startGame() {
  const cfg = dayConfig(currentDay);
  if (runtime) runtime.dispose();
  els.reward.hidden = true; els.reward.innerHTML = '';
  els.intro.hidden = false; els.intro.textContent = cfg.intro || '';
  els.stage.hidden = false; els.stage.classList.remove('fade-out'); els.stage.innerHTML = '';
  const day = currentDay;
  runtime = createRuntime(() => onWin(day), (msg) => onLose(msg));
  const engine = GAMES[cfg.game?.type];
  if (!engine) { els.stage.append(h('p', { class: 'game-msg', text: `Unbekannter Spiel-Typ „${cfg.game?.type}“ – bitte in script.js prüfen.` })); return; }
  try { engine(els.stage, cfg.game, runtime); }
  catch (err) { console.error(err); els.stage.append(h('p', { class: 'game-msg', text: 'Hoppla, hier ist etwas schiefgelaufen. Bitte die Konfiguration in script.js prüfen.' })); }
}

function onWin(day) {
  if (day !== currentDay) return;
  store.solve(day);
  chime(); confetti();
  const cfg = dayConfig(day);
  setTimeout(() => {
    if (currentDay !== day) return;
    els.stage.classList.add('fade-out');
    setTimeout(() => {
      if (currentDay !== day) return;
      els.stage.hidden = true; els.stage.innerHTML = ''; els.intro.hidden = true;
      showReward(cfg, true);
    }, 450);
  }, 500);
}

function onLose(msg) {
  const retry = h('button', { class: 'btn', type: 'button', text: 'Nochmal versuchen 💪' });
  retry.addEventListener('click', startGame);
  els.stage.append(h('div', { class: 'game-over' },
    h('div', { class: 'big-emoji', text: ['🙈', '🥺', '😅', '🫶'][randInt(0, 3)] }),
    h('p', { text: msg || 'Fast geschafft! Nochmal?' }), retry));
  retry.focus({ preventScroll: true });
}

function showReward(cfg, fresh) {
  const r = cfg.reward || {};
  const box = h('div', { class: 'reward' }, h('span', { class: 'reward-badge', text: fresh ? '💌 Freigeschaltet!' : '💌 Deine Überraschung' }));
  if (r.title) box.append(h('h3', { text: r.title }));
  if (r.image) {
    const img = h('img', { class: 'reward-photo', src: r.image, alt: r.title || `Foto zu Türchen ${cfg.day}`, loading: 'lazy' });
    img.addEventListener('error', () => img.remove());
    box.append(img);
  }
  if (r.text) box.append(h('p', { class: 'reward-text', text: r.text }));
  if (r.voucher) box.append(h('div', { class: 'voucher' }, h('span', { class: 'voucher-label', text: r.voucher.label || 'Gutschein' }), h('strong', { text: r.voucher.title }), r.voucher.detail ? h('small', { text: r.voucher.detail }) : null));
  box.append(h('p', { class: 'signature', text: `— ${SETTINGS.from}` }));
  const replay = h('button', { class: 'btn ghost', type: 'button', text: '🔁 Nochmal spielen' });
  replay.addEventListener('click', startGame);
  const close = h('button', { class: 'btn', type: 'button', text: 'Schließen ❤️' });
  close.addEventListener('click', closeModal);
  box.append(h('div', { class: 'btn-row' }, replay, close));
  els.reward.innerHTML = ''; els.reward.append(box); els.reward.hidden = false;
  $('.modal-panel').scrollTo({ top: 0, behavior: 'smooth' });
  if (cfg.day === 24 && fresh) setTimeout(() => confetti(260), 600);
}

/* ---------- Konfetti & Herzchen ---------- */
function confetti(count = 160) {
  const canvas = $('#confetti'); const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = window.innerWidth, H = window.innerHeight;
  canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const COLORS = ['#e9c46a', '#f6e0a6', '#ef8fa1', '#ffffff', '#4caf7a', '#c94c64'];
  const HEARTS = ['❤️', '💖', '💕', '✨', '⭐'];
  const parts = Array.from({ length: count }, () => {
    const heart = Math.random() < 0.25;
    return {
      x: W / 2 + rand(-60, 60), y: H * 0.55, vx: rand(-7, 7), vy: rand(-15, -6), g: rand(0.22, 0.34),
      rot: rand(0, 6), vr: rand(-0.25, 0.25), size: heart ? rand(16, 28) : rand(6, 11),
      c: COLORS[randInt(0, COLORS.length - 1)], e: heart ? HEARTS[randInt(0, HEARTS.length - 1)] : null, life: rand(140, 210),
    };
  });
  let frame = 0;
  const step = () => {
    ctx.clearRect(0, 0, W, H); frame++;
    let alive = 0;
    for (const p of parts) {
      if (frame > p.life) continue; alive++;
      p.vy += p.g; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      ctx.save(); ctx.globalAlpha = Math.min(1, (p.life - frame) / 40); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      if (p.e) { ctx.font = `${p.size}px ${EMOJI_FONT}`; ctx.textAlign = 'center'; ctx.fillText(p.e, 0, 0); }
      else { ctx.fillStyle = p.c; ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2); }
      ctx.restore();
    }
    if (alive) requestAnimationFrame(step); else ctx.clearRect(0, 0, W, H);
  };
  requestAnimationFrame(step);
}

/* ---------- Sanfter Schneefall im Hintergrund ---------- */
function startSnow() {
  const canvas = $('#snow'); const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, H = 0, flakes = [];
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const target = Math.round(Math.min(170, (W * H) / (reduce ? 30000 : 9000)));
    while (flakes.length < target) flakes.push(newFlake(true));
    flakes.length = target;
  };
  const newFlake = (anywhere) => ({ x: Math.random() * W, y: anywhere ? Math.random() * H : -10, r: rand(0.8, 3), s: rand(18, 55), d: rand(0, Math.PI * 2), o: rand(0.35, 0.9) });
  resize(); window.addEventListener('resize', resize);
  let last = performance.now();
  const step = (t) => {
    const dt = Math.min(0.05, (t - last) / 1000); last = t;
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.s * dt * (reduce ? 0.4 : 1); f.d += dt * 0.8; f.x += Math.sin(f.d) * 12 * dt + 6 * dt;
      if (f.y > H + 10 || f.x > W + 10) Object.assign(f, newFlake(false), { x: Math.random() * W });
      ctx.beginPath(); ctx.fillStyle = `rgba(255,255,255,${f.o})`; ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- Start ---------- */
function init() {
  renderHeader(); renderDoors(); startSnow();
  els.modal.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !els.modal.hidden) closeModal(); });
  const musicBtn = $('#music-toggle');
  musicBtn.addEventListener('click', () => {
    const on = Music.toggle();
    musicBtn.classList.toggle('on', on);
    musicBtn.setAttribute('aria-pressed', String(on));
    musicBtn.setAttribute('aria-label', on ? 'Hintergrundmusik ausschalten' : 'Hintergrundmusik einschalten');
    $('.music-icon', musicBtn).textContent = on ? '🎵' : '🔇';
  });
}
init();
