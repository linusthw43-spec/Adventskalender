# 🎄 Adventskalender mit 24 Mini-Games ❤️

Ein interaktiver, romantischer Adventskalender für GitHub Pages: 24 Türchen, jedes mit einem eigenen Mini-Spiel. Wer gewinnt, schaltet eine Liebesbotschaft, ein Foto oder einen Gutschein frei.

## 📁 Ordnerstruktur

```
Adventskalender/
├── index.html      ← Seitengerüst
├── style.css       ← Design (Nachtblau, Tannengrün, Gold, Glassmorphism)
├── script.js       ← ALLE Inhalte + Spiele (oben: Einstellungen & 24 Türchen)
├── images/         ← eigene Fotos (tag2.jpg, tag8.jpg, …)
├── audio/          ← optional eigene Musik (z. B. musik.mp3)
└── .nojekyll       ← sagt GitHub Pages: Dateien unverändert ausliefern
```

## ✏️ Anpassen

Alles Wichtige steht ganz oben in **`script.js`**:

1. **`SETTINGS`** – Name deiner Freundin, deine Unterschrift, das Jahr, der Einleitungstext und optional eine eigene Musikdatei.
2. **`DAYS`** – die 24 Türchen. Pro Türchen:
   - `title`, `icon`, `intro` – Überschrift, Emoji hinter der Tür, Spielanleitung
   - `game` – Spieltyp + Parameter (z. B. `goal`, `time`, `word`, `questions` …)
   - `reward` – `title`, `text`, optional `image: 'images/tagX.jpg'` und `voucher: { title, detail }`

**Spieltypen:** `catch` (fangen), `memory`, `quiz`, `tictactoe`, `scramble` (Buchstabensalat), `tap` (schnell tippen), `simon` (Melodie merken), `slider` (Schiebepuzzle), `wordguess` (Wort raten), `dodge` (Schlitten ausweichen), `oddone` (Unterschied finden), `order` (Reihenfolge), `whack` (Hau-den-Rentier), `lightsout` (Kerzen anzünden), `stack` (Geschenke stapeln), `flappy` (Rudolph fliegt), `shell` (Hütchenspiel), `pump` (Herz füllen).

💡 Tipp: Ersetze beim Quiz an Tag 17 und bei der Reihenfolge an Tag 12 die Beispiele durch eure echten Insider und Erinnerungen!

### 📸 Eigene Fotos

1. Foto in den Ordner `images/` legen, z. B. `images/tag2.jpg` (am besten JPG, max. ~1600 px breit, damit es schnell lädt).
2. In `script.js` beim passenden Tag in `reward` die Zeile `image: 'images/tag2.jpg',` ergänzen (aktuell nutzt kein Türchen ein Foto).
3. Fehlt ein Bild, wird es einfach ausgeblendet – es erscheint also nie ein kaputtes Bild.

⚠️ Dateinamen sind auf GitHub Pages **case-sensitive**: `Tag2.JPG` ≠ `tag2.jpg`.

### 🎵 Musik

Standardmäßig spielt per Button oben rechts eine sanfte Spieluhr-Version von „Stille Nacht“ (direkt im Browser erzeugt, keine Datei nötig). Für eigene Musik: Datei nach `audio/musik.mp3` legen und in `SETTINGS` `musicFile: 'audio/musik.mp3'` setzen.

## 🧪 Testen

| URL-Zusatz | Wirkung |
| --- | --- |
| `?preview=true` | alle 24 Türchen freigeschaltet |
| `?datum=2026-12-05` | simuliert den 5. Dezember (Datums-Sperre testen) |
| `?reset=true` | löscht den gespeicherten Fortschritt |

Kombinierbar, z. B. `?preview=true&reset=true`. Lokal testen: im Ordner `python3 -m http.server` ausführen und `http://localhost:8000/?preview=true` öffnen.

**Wichtig:** Bevor du ihr den Link schickst, einmal `?reset=true` aufrufen (oder den Browser-Speicher leeren), damit deine Test-Spiele nicht als gelöst gespeichert sind – der Fortschritt wird pro Browser/Gerät gespeichert.

## 🚀 Veröffentlichen mit GitHub Pages

### Variante A – Terminal (git)

```bash
git clone https://github.com/<GITHUB-USERNAME>/<REPO-NAME>.git
cd <REPO-NAME>
# Dateien hineinkopieren bzw. bearbeiten, dann:
git add .
git commit -m "Adventskalender"
git branch -M main
git push -u origin main
```

### Variante B – GitHub CLI (neues Repo in einem Rutsch)

```bash
cd Adventskalender
git init && git add . && git commit -m "Adventskalender"
gh repo create <REPO-NAME> --public --source=. --push
```

### GitHub Pages aktivieren

1. Auf GitHub im Repo: **Settings → Pages**
2. **Source:** „Deploy from a branch“
3. **Branch:** `main` (bzw. den Branch mit den Dateien) und Ordner **`/ (root)`** → **Save**
4. Nach 1–2 Minuten ist die Seite live unter:
   **`https://<GITHUB-USERNAME>.github.io/<REPO-NAME>/`**

Hinweis: Für GitHub Pages mit kostenlosem Account muss das Repository **öffentlich** sein.
