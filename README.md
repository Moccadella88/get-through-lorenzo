# Getting through the life of

Point-and-Click-Adventure für Browser und Handy, auf Deutsch und Englisch. Reines HTML, CSS und JavaScript, ohne Build-Schritt.

## Demo und Spielversion

| Zweig | Bedeutung |
|---|---|
| `demo` | Demoversion. Hier landen alle Änderungen zuerst. |
| `main` | Spielversion. Wird nur aktualisiert, wenn Christopher die Live-Schaltung freigibt. |

Live schalten heißt: `demo` in `main` übernehmen. GitHub Pages liefert `main` aus. Die Versionsnummer steht in `start.js` (`NUMMER`).

## Aufbau

Reihenfolge der Storys im Spiel: Rugbytraining (26 bis 33), Zusammenleben (8 bis 16), Hochzeit (17 bis 25), Flughafen (1 bis 7). Die Nummern sind intern, die Reihenfolge steht in `STORYS`.

- `geschichte.js`: Storys (`STORYS`), Kapitel, Räume, Rätsel, Dialoge, Tipps
- `rugby.js`: Story „Rugbytraining“ (intern Kapitel 26 bis 33, steht im Menü an erster Stelle)
- `rugbybild.js`: Figuren, Trikots, Gegenstände und Schauplätze dieser Story
- `zusammen.js`: Story „Chris & Lorenzo leben zusammen“ (intern Kapitel 8 bis 16)
- `zusammenbild.js`: Figuren, Gegenstände und Schauplätze dieser Story
- `hochzeit.js`: Story „Chris und Miriams Hochzeit“ (intern Kapitel 17 bis 25)
- `hochzeitbild.js`: Figuren, Kleidung, Gegenstände und Schauplätze der Hochzeit
- `sprache.js`: englische Fassung, der deutsche Satz ist der Schlüssel
- `figuren.js`: Figuren und Gegenstände (eigene Bilder über `bild`)
- `zeichnung.js`: Zeichnung der Köpfe und Körper
- `kulissen.js`: Schauplätze
- `figurenstudio.js`: Editor „Figuren bearbeiten“ (Titelbild und Menü), dazu `bewege(id,name)` und `ruhig(id)` für Szenen. Die Datei ist in beiden Spielen gleich.
- `figuren-fest.js`: Figurenänderungen, die für alle Spieler gelten
- `bewegung.js`: Bewegungen aus dem Figurenstudio (Winken, Tanzen, Jubeln ...)
- `engine.js`: Bedienung, Kamera, Speichern, Ton, Vollbild

## Lokal starten und testen

```
npx http-server -p 8123
node tests/durchspielen.cjs desktop de     # oder: hoch | quer, de | en, optional Kapitel 1-7 (Flughafen) 8-16 (WG) 17-25 (Hochzeit) oder 26-33 (Rugby)
```

Der Test braucht `playwright`.
