# Knausbibliotek (React + TypeScript)

En liten nettside der du kan bla i Karl Ove Knausgårds bøker, søke på tittel og samle favorittene dine i et eget bibliotek. Dette er TypeScript-versjonen av [bokbibliotek-react](https://github.com/robertegelund/bokbibliotek-react).

## Funksjoner

- Oversikt over 14 bøker med omslag, utgivelsesår og beskrivelse (`src/data/knausbooks.js`).
- Søk på tittel. Treffene oppdateres mens du skriver.
- Klikk på en bok for å legge den i «Mitt bibliotek». Samme bok kan bare legges til én gang, og du får beskjed hvis den allerede er der.
- Biblioteket åpnes som en dialog. Fokus flyttes inn i dialogen, resten av siden er utilgjengelig så lenge den er åpen, og Escape lukker den.
- Statusmeldinger (lagt til, allerede i biblioteket, slettet) leses opp av skjermleser.

## Teknologi

- React 19 og TypeScript
- Vite (utviklingsserver og bygg)
- Vitest og Testing Library (tester i `src/App.test.tsx`)
- `react-icons` for ikoner

Alle data ligger i koden. Det er ingen server eller database.

## Kom i gang

```bash
npm install
npm start        # utviklingsserver, som standard http://localhost:5173
npm run build    # produksjonsbygg til dist/
npm test         # kjører testene én gang
```

Det er ikke satt opp noen publisering for denne versjonen.

## Struktur

| Fil | Rolle |
|---|---|
| `src/components/BookDataAndSearch.tsx` | Tilstand for søk og bibliotek, og logikken for å legge til og slette |
| `src/components/BookOverview.tsx` | Ett bokkort med omslag og «Lagt til»-overlegg |
| `src/components/LibraryOpener.tsx` | Knappen som åpner biblioteket og viser antall bøker |
| `src/components/MyLibrary.tsx` | Biblioteksdialogen |
| `src/countText.ts` | Bøyer «bok/bøker» |
| `src/data/` | Bokdata, omslag og bakgrunnsbilde |
