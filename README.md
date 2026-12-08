# Spicewave

Music visuals on any screen, with a pomodoro timer. Live at [bps.basilev.com](https://bps.basilev.com).

A browser cannot hear other apps on an iPad, so a computer supplies the sound:

- **PC, or a Mac with a recent Chrome:** open the site, press "Share this computer's sound", choose the entire screen and turn on system audio.
- **Focus scenes:** Settings → Style switches the music visuals for one of eight light 2D scenes (code rain, radar, hyperspace, terminal, mission control, neon grid, night rain, the lens) drawn on a second canvas. They react to the sound and the pomodoro (calmer in breaks); ◀ ▶ step between them.
- **Building and history scenes:** seven more scenes build something over the focus block and finish as it ends (block stacker, city, construction site, brick model, blueprint, circuit board, maze; `web/build-scenes.js`), and four replay moments in computing from the surviving records (Apollo 11 landing, Bitcoin genesis block, Linux 0.01, Mars Pathfinder; `web/history-scenes.js`). Both follow `progress()` in `index.html`: the pomodoro's focus block, or a loop when the timer is off. Those two files load before the main script and must not redeclare its names; the app serves them from a fixed list in `main.swift`.
- **Mac app:** `./build.sh` installs `~/Applications/Spicewave.app` (macOS 14.4+, Apple silicon), which captures system audio with a Core Audio tap and serves the page on port 8787. It shows the visuals in its own window on launch, on a Dock click, and from the "Open in the Spicewave app" button bps.basilev.com shows on Macs (a `spicewave://` link); closing the window frees it while paired devices keep playing. Spicewave → Open in browser (⌘O) opens the same page in a browser. It sends to paired devices by itself from a hidden copy of the page, so no browser tab has to stay open. Its signature is ad hoc, so macOS may ask for audio permission again after a rebuild.
- **iPad or any other device:** scan the code the computer shows. The sound goes straight between the two devices over an encrypted WebRTC connection; the site only introduces them. On a PC, keep the page open; on a Mac, keep the app running. Networks that block devices from reaching each other also block this.

To save power, a tab out of view stops pulling sound at once and turns itself off after 10 minutes (a page with a button to turn it back on); a tab sharing its sound with a device being watched stays on. The Mac app quits after 10 minutes with nobody watching; open it again to come back.

The Mac app also serves the page on the local network without the internet; that link holds a key. Favorites, settings and the pomodoro timer are kept on the computer and shared with paired devices.

`web/` vendors butterchurn 2.6.7, butterchurn-presets 2.4.7 and qrcode-generator 1.4.4 (MIT, see `vendor-licenses/` and the file header).

The break picture, `web/meadow.jpg`, is drawn by `tools/meadow.html` (`tools/meadow.sh` renders it).
