'use strict';

// Tune chord charts, loaded by index.html before the main script.
// Bars are separated by '|', chords within a bar by spaces ('%' repeats the previous bar).
// `tonic` and `mode` give the written key; the app transposes the tune to suit the level.
// Supported chord suffixes: (none) m 6 7 maj7 m7 m7b5 dim dim7.
const TUNES = [
  { id: 'autumn-leaves', name: 'Autumn Leaves', group: 'Standards', tonic: 'G', mode: 'minor', chords: `
    Cm7 | F7 | Bbmaj7 | Ebmaj7 | Am7b5 | D7 | Gm7 | Gm7 |
    Cm7 | F7 | Bbmaj7 | Ebmaj7 | Am7b5 | D7 | Gm7 | Gm7 |
    Am7b5 | D7 | Gm7 | Gm7 | Cm7 | F7 | Bbmaj7 | Bbmaj7 |
    Am7b5 | D7 | Gm7 C7 | Fm7 Bb7 | Ebmaj7 | Am7b5 D7 | Gm7 | Gm7` },

  { id: 'just-friends', name: 'Just Friends', group: 'Standards', tonic: 'F', mode: 'major', chords: `
    Bbmaj7 | % | Bbm7 | Eb7 | Fmaj7 | % | Abm7 | Db7 |
    Gm7 | C7 | Am7 | Dm7 | G7 | % | Gm7 C7 | B7 |
    Bbmaj7 | % | Bbm7 | Eb7 | Fmaj7 | % | Abm7 | Db7 |
    Gm7 | C7 | Am7 | Dm7 | G7 | Gm7 C7 | F6 | Cm7 F7` },

  { id: 'satin-doll', name: 'Satin Doll', group: 'Standards', tonic: 'C', mode: 'major', chords: `
    Dm7 G7 | Dm7 G7 | Em7 A7 | Em7 A7 | Am7 D7 | Abm7 Db7 | Cmaj7 A7 | Dm7 G7 |
    Dm7 G7 | Dm7 G7 | Em7 A7 | Em7 A7 | Am7 D7 | Abm7 Db7 | Cmaj7 | Cmaj7 |
    Gm7 C7 | Gm7 C7 | Fmaj7 | Fmaj7 | Am7 D7 | Am7 D7 | Dm7 G7 | Dm7 G7 |
    Dm7 G7 | Dm7 G7 | Em7 A7 | Em7 A7 | Am7 D7 | Abm7 Db7 | Cmaj7 | Cmaj7` },

  { id: 'all-the-things-you-are', name: 'All The Things You Are', group: 'Standards', tonic: 'Ab', mode: 'major', chords: `
    Fm7 | Bbm7 | Eb7 | Abmaj7 | Dbmaj7 | Dm7 G7 | Cmaj7 | Cmaj7 |
    Cm7 | Fm7 | Bb7 | Ebmaj7 | Abmaj7 | Am7 D7 | Gmaj7 | Gmaj7 |
    Am7 | D7 | Gmaj7 | Gmaj7 | F#m7 | B7 | Emaj7 | Emaj7 |
    Fm7 | Bbm7 | Eb7 | Abmaj7 | Dbmaj7 | Dbm7 Gb7 | Cm7 | Bdim7 | Bbm7 | Eb7 | Abmaj7 | %` },

  { id: 'ladybird', name: 'Ladybird', group: 'Bebop', tonic: 'C', mode: 'major', chords: `
    Cmaj7 | % | Fm7 | Bb7 | Cmaj7 | % | Bbm7 | Eb7 |
    Abmaj7 | % | Am7 | D7 | Dm7 | G7 | Cmaj7 Eb7 | Abmaj7 Db7` },

  { id: 'blue-bossa', name: 'Blue Bossa', group: 'Latin', tonic: 'C', mode: 'minor', chords: `
    Cm7 | Cm7 | Fm7 | Fm7 | Dm7b5 | G7 | Cm7 | Cm7 |
    Ebm7 | Ab7 | Dbmaj7 | Dbmaj7 | Dm7b5 | G7 | Cm7 | Cm7` },

  { id: 'mr-pc', name: 'Mr. P.C.', group: 'Coltrane', tonic: 'C', mode: 'minor', chords: `
    Cm7 | % | % | % | Fm7 | % | Cm7 | % | Ab7 | G7 | Cm7 | Cm7` },

  { id: 'giant-steps', name: 'Giant Steps', group: 'Coltrane', tonic: 'B', mode: 'major', chords: `
    Bmaj7 D7 | Gmaj7 Bb7 | Ebmaj7 | Am7 D7 | Gmaj7 Bb7 | Ebmaj7 F#7 | Bmaj7 | Fm7 Bb7 |
    Ebmaj7 | Am7 D7 | Gmaj7 | C#m7 F#7 | Bmaj7 | Fm7 Bb7 | Ebmaj7 | C#m7 F#7` },
];
