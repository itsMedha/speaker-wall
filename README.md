# Speaker Wall

Turn every phone in the room into one speaker. One person hosts and plays the music; everyone else scans a QR code and their phone joins in.

**Open it:** https://itsmedha.github.io/speaker-wall/

- The host switches each phone on or off, sets its volume and adjusts its timing.
- Paste a YouTube or YouTube Music link and every phone plays the video itself, kept in step with the host. Guests may see ads.
- Or add audio files from the host's phone. They go straight from phone to phone and stay in tighter sync.
- It can't play from Spotify or Apple Music.

It is one file, `index.html`, with no build step. It uses [PeerJS](https://peerjs.com) and its free public broker to connect the phones. Keep everyone on the same Wi-Fi.
