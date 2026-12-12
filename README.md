# Bass Sight Reader

An offline scrolling bass-clef sight-reading trainer with automatic difficulty progression. `index.html` is the app; `tunes.js` holds the jazz tune chord charts and must sit beside it.

## Features

- **Scrolling notation** — real bass-clef sheet music rendered via VexFlow
- **20 difficulty levels** — progressing from open strings through all 12 keys, expanding range, adding passing tones, rests, and 7th chords
- **Bassline-style note selection** — root on beat 1, chord tones on strong beats, stepwise passing tones, and diatonic/chromatic approach notes into the next chord's root, root-octave jumps, and repeated bar motifs from level 3 (see `BASS_STYLES` in `index.html` for per-level gating)
- **Auto level adjustment** — 3 consecutive greens levels up; 3 consecutive reds levels down
- **Configurable session length** — 16 or 32 bars per session. Every exercise ends on a whole note on the tonic, one bar after the stated length
- **Jazz tunes** — pick a tune on the home screen instead of the random standard progressions; choose 1–4 rounds. Tunes are transposed into a key allowed by the current level (minor tunes use their relative major's key signature), at any level; triad levels (1–7) reduce each chord to its triad. Chord names scroll under the stave in step with the bars (each starts under its bar's first beat; a second chord in a bar starts under beat 3 and the bass plays each for half the bar; the active chord is highlighted); the tune name, key and round are in the title
- **Rewind** — "⏪ Bar" button (or `←`) goes back exactly one bar, also while paused; the metronome stays in time
- **Metronome** — adjustable BPM with optional audio click
- **Progress history** — last 60 sessions visualised as a colour-coded grid
- **Export / Import** — JSON backup of level and session history

## Tunes

`tunes.js` defines `TUNES`: `{ id, name, group, tonic, mode, chords }`, with bars separated by `|`, chords within a bar by spaces and `%` repeating the previous bar. Suffixes: none, `m`, `6`, `7`, `maj7`, `m7`, `m7b5`, `dim`, `dim7`. Adding a tune is one entry; it appears in the picker under its `group`. Chord charts were cross-checked against online sources and should be checked against your own charts.

## Usage

Open `index.html` directly in any modern browser. No server, no build step, no dependencies (VexFlow is loaded from a CDN; `tunes.js` is a plain script tag so it works from `file://`).

All data is stored in `localStorage`.

## Difficulty Levels

| Levels | Keys | Range | Notes |
|---|---|---|---|
| 1–4 | C, G, F, D | Low register | Chord tones (triads) only |
| 5–8 | + Bb, A, Eb, E | Expanding | Passing tones introduced |
| 9–12 | + Ab, B, Db, Gb | Mid register | Rests introduced |
| 13–16 | All 12 keys | Full bass range | 7th chords |
| 17–20 | All 12 keys | Full range | Denser rhythms, more rests |
