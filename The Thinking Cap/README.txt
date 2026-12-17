The Thinking Cap: first version (17 December 2026)
==================================================

PUTTING IT ONLINE
1. On GitHub, create a new repository, for example "thinking-cap".
2. Upload everything in this folder, keeping the folders as they are (fonts, icons, library).
3. Go to Settings > Pages > Deploy from a branch > main > / (root), and press Save.
4. After a minute or two, open https://YOUR-USERNAME.github.io/thinking-cap/ in Safari on your iPhone.
5. Tap the Share button, then Add to Home Screen.

The first time it opens it needs a connection; after that it works offline, apart from the videos themselves.

WEEKLY UPDATES
Each update is a single file: library/library.json. Upload the new one into the library folder on GitHub
(it will ask to replace the old one). The app picks it up the next time it opens online. Your progress,
streaks and journal are unaffected.

PRIVACY
Your answers, interests, streaks and journal never leave your iPhone, and they are encrypted on it
(the same design as Limber: a password, with Face ID as a shortcut). The GitHub repository only holds the
app and the library (the list of videos and their questions), which anyone with the link could read.
Thumbnails load from YouTube's image servers, and videos play through YouTube's privacy-enhanced player.

FONTS
Roboto and the Noto fonts are free to use (Apache 2.0 / SIL Open Font Licence).
Hyperbonnard is donationware with no licence file (your guidelines flag this). Because the repository is
public, anyone could download fonts/hyperbonnard.woff2. Check with its designer before sharing the app
more widely; deleting the file makes the titles fall back to Roboto.

WHAT'S IN HERE
index.html              the app
sw.js                   keeps it working offline
manifest.webmanifest    the home-screen details
icons/                  home-screen icons (icon-1024.png is the 1024px master)
fonts/                  the typefaces from your guidelines
library/library.json    the content: 33 pieces, 7 Daily Learn sessions and the Practice decks
