// FILE: src/lib/moba/archive.ts
// ── MOBA archief ──────────────────────────────────────────────────────────────
// De MOBA-opdracht is afgerond (december 2026). Met deze vlag aan:
//   Marketing Survey
//   - invul-links tonen een "afgerond"-melding, nieuwe inzendingen worden geweigerd
//   - demo-feedback staat uit, admin kan geen nieuwe afnames maken
//   - groepsrapporten en /moba/demo blijven bereikbaar als naslag
//   Signal
//   - collectie-, brief- en paper-crons doen niets (ook uit vercel.json gehaald)
//   - dashboard /moba/signal blijft achter het wachtwoord bereikbaar als naslag
//   Admin
//   - alle MOBA-pagina's staan onder de ingeklapte groep "Archief"
// Data in Supabase blijft ongewijzigd. Heropenen: zet op false en zet de crons
// terug in vercel.json.
export const MOBA_ARCHIVED = true
