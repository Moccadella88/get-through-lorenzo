# Getting through the life of

Point-and-Click-Adventure für Browser und Handy, auf Deutsch und Englisch. Reines HTML, CSS und JavaScript, ohne Build-Schritt.

## Demo und Spielversion

| Zweig | Bedeutung |
|---|---|
| `demo` | Demoversion. Hier landen alle Änderungen zuerst. |
| `main` | Spielversion. Wird nur aktualisiert, wenn Christopher die Live-Schaltung freigibt. |

Live schalten heißt: `demo` in `main` übernehmen. GitHub Pages liefert `main` aus. Die Versionsnummer steht in `start.js` (`NUMMER`).

## Aufbau

- `geschichte.js`: Storys (`STORYS`), Kapitel, Räume, Rätsel, Dialoge, Tipps
- `sprache.js`: englische Fassung, der deutsche Satz ist der Schlüssel
- `figuren.js`: Figuren und Gegenstände (eigene Bilder über `bild`)
- `zeichnung.js`: Zeichnung der Köpfe und Körper
- `kulissen.js`: Schauplätze
- `engine.js`: Bedienung, Kamera, Speichern, Ton, Vollbild

## Lokal starten und testen

```
npx http-server -p 8123
node tests/durchspielen.cjs desktop de     # oder: hoch | quer, de | en, optional Kapitel 1-7
```

Der Test braucht `playwright`.
