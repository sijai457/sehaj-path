# Sehaj Path player

A web app for big screens and tablets. It plays a complete Sehaj Path of Sri Guru Granth Sahib Ji and highlights each line of Gurbani as it is read, scrolling by itself.

**Open it:** https://sijai457.github.io/sehaj-path/

## Using it
- Press ▶ to play. Type an Ang number to jump there; the right part of the recording loads by itself.
- **Big screen**: fullscreen, controls hide after 3 seconds. Settings → Layout → "One line at a time" gives a projector-style screen.
- **Fix sync**: if the highlight is early or late, press it and tap the line being read right now. Fixes are saved on that device.
- **Tap-along**: press Enter (or the button) each time a new line starts to record exact timing.
- **Audio** → add your own MP3 recordings for any range of Angs.
- Keys: Space play/pause · ← → 5 s · ↑ ↓ line · F big screen.
- On a tablet or phone choose "Add to Home Screen" to use it like an app.

## How the highlight follows the voice
For each part of the recording, pauses in the voice were measured, and a Gurbani speech-recognition model identified which line is being read about every 90 seconds and at each part's start and end. Line timings between those points are fitted to the pauses. The results are in `data/sync/`.

## Credits
- Recording: complete Sehaj Path by Bhai Sarvan Singh, streamed from SikhNet (media.sikhnet.com). Not stored in this repository.
- Gurbani text, transliteration and English translation (Dr. Sant Singh Khalsa): Shabad OS database, GPL-3.0 (https://github.com/shabados/database).
- Speech recognition used for alignment: Ashish8077/gurbani-asr-whisper (Apache-2.0).
