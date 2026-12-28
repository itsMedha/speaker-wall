# Speaker Wall

Turn every phone in the room into one speaker. One person hosts and plays the music; everyone else scans a QR code and their phone joins in.

**Open it:** https://itsmedha.github.io/speaker-wall/

- The host switches each phone on or off, sets its volume and adjusts its timing.
- Search YouTube, or paste a song or playlist link. Every phone plays the video itself, kept in step with the host. Guests may see ads.
- On Android, install the app and it appears in YouTube's Share menu.
- A room survives a refresh: reopen it within six hours and the queue and speakers come back.
- Or add audio files from the host's phone. They go straight from phone to phone and stay in tighter sync.
- Songs from files have no ads and keep playing with the screen locked. YouTube songs need the page on screen.
- It can't play from Spotify or Apple Music.

## Search

Search uses the YouTube Data API. The host adds their own free API key once, in the app. It is saved only on that phone and is never in this repo.

## Code

`index.html` is the whole app, with no build step. `sw.js` only catches songs shared from other apps. It uses [PeerJS](https://peerjs.com) and its free public broker to connect the phones. Keep everyone on the same Wi-Fi.
