The Thinking Cap: second version, with Brave (18 December 2026)
===============================================================

UPDATING FROM THE FIRST VERSION
1. Open your thinking-cap repository on GitHub.
2. Press Add file > Upload files, and drag in everything from this folder, keeping the folders as they are.
   GitHub replaces the files that have changed (index.html, sw.js, library/library.json and two new fonts).
3. Press Commit changes, then wait a minute or two.
4. Open the app on your iPhone while online. If it still looks like the old version, close it fully
   (swipe it away) and open it again.

Nothing is lost: your points, streak, journal and finished pieces carry across, and the app updates
your saved data the first time you unlock it.

PUTTING IT ONLINE FOR THE FIRST TIME
1. On GitHub, create a new repository, for example "thinking-cap".
2. Upload everything in this folder, keeping the folders as they are (fonts, icons, library).
3. Go to Settings > Pages > Deploy from a branch > main > / (root), and press Save.
4. After a minute or two, open https://YOUR-USERNAME.github.io/thinking-cap/ in Safari on your iPhone.
5. Tap the Share button, then Add to Home Screen.

The first time it opens it needs a connection; after that it works offline, apart from the videos themselves.

WHAT'S NEW IN THIS VERSION
- Card shapes by branch of knowledge: Analytical, Metaphysical, Creative, Society and Physical.
- African history and art are no longer a separate subject: they sit within History and Art,
  alongside everything else.
- Feed: one piece at a time. Finished pieces stay above; the next unlocks when you finish the current one.
  Anything unfinished moves to the front of tomorrow's feed.
- Explore: pick a branch (or Random) and get one piece from a creator you don't follow yet.
  Finish it to pick the next.
- Practise: three a day (a poem or verse, an English word and a word in another language).
  Hear it, type it three times, then quiz yourself as often as you like; the questions get harder
  the more you remember.
- Profile: your stats, a button to retake the swipe test, and a dark mode switch. Dark mode comes on
  automatically from 7pm to 7am unless you turn that off.
- Watch in Brave: every video in Feed, Explore and Daily Learn has a "Watch in Brave instead" button
  under the player. It opens the same video in the Brave app, which blocks the adverts. When you come
  back, the app takes you straight to that video's questions (after Face ID, if you've been away more
  than ten minutes). Your iPhone may ask "Open in Brave?" first. Articles still open in Safari.

WEEKLY UPDATES
Each update is a single file: library/library.json. Upload the new one into the library folder on GitHub
(it will ask to replace the old one). The app picks it up the next time it opens online. Your progress,
streaks and journal are unaffected.

PRIVACY
Your answers, interests, streaks and journal never leave your iPhone, and they are encrypted on it
(the same design as Limber: a password, with Face ID as a shortcut). The GitHub repository only holds the
app and the library (the list of videos and their questions), which anyone with the link could read.
Thumbnails load from YouTube's image servers, and videos play through YouTube's privacy-enhanced player.
Read-aloud in Practise uses the iPhone's own voices, so nothing is sent anywhere. Watching in Brave hands
Brave only the YouTube link; nothing else from the app goes with it.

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
library/library.json    the content: 33 pieces, 7 Daily Learn sessions and the Practise words, phrases and passages
