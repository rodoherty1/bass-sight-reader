# Bass Sight Reader

An offline, single-file scrolling bass-clef sight-reading trainer with automatic difficulty progression.

## Features

- **Scrolling notation** — real bass-clef sheet music rendered via VexFlow
- **20 difficulty levels** — progressing from open strings through all 12 keys, expanding range, adding passing tones, rests, and 7th chords
- **Bassline-style note selection** — root on beat 1, chord tones on strong beats, stepwise passing tones, and diatonic/chromatic approach notes into the next chord's root, root-octave jumps, and repeated bar motifs from level 3 (see `BASS_STYLES` in `index.html` for per-level gating)
- **Auto level adjustment** — 3 consecutive greens levels up; 3 consecutive reds levels down
- **Configurable session length** — 4, 8, 16, or 32 bars per session
- **Metronome** — adjustable BPM with optional audio click
- **Progress history** — last 60 sessions visualised as a colour-coded grid
- **Export / Import** — JSON backup of level and session history

## Usage

Open `index.html` directly in any modern browser. No server, no build step, no dependencies (VexFlow is bundled via CDN).

All data is stored in `localStorage`.

## Difficulty Levels

| Levels | Keys | Range | Notes |
|---|---|---|---|
| 1–4 | C, G, F, D | Low register | Chord tones (triads) only |
| 5–8 | + Bb, A, Eb, E | Expanding | Passing tones introduced |
| 9–12 | + Ab, B, Db, Gb | Mid register | Rests introduced |
| 13–16 | All 12 keys | Full bass range | 7th chords |
| 17–20 | All 12 keys | Full range | Denser rhythms, more rests |
