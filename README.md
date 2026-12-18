# OpenChess

<img src="openchess-logo.png" width="120" alt="OpenChess logo" />

A Chrome/Chromium extension for chess.com and lichess.org with best-move arrows, live evaluation, opening book, opponent prediction, streamer mode, and a bundled multi-engine lineup.

This beta is built from the Chess Assist v30.0.2 extension package with all of its assets preserved and its product identity renamed to **OpenChess V1 beta**.

## What is bundled

Everything under `assets/` and `engines/` is included unchanged:

- **Engines:** Dragon (`engines/dragon.wasm`, `dragon.js`), Maia 3 (`engines/maia3/`, `maia3-5m.onnx`, worker/tokenizer), Stockfish 19 / Stockfish (`stockfish19.wasm`, `stockfish.wasm`), ONNX Runtime (`engines/ort/`, `ort-wasm-*.wasm`, `ort.min.js`) and the torch lite runtimes.
- **Books / data:** `engines/book.bin`, `all_moves.json`, `all_moves_reversed.json` (also under `engines/maia3/`).
- **UI assets:** the complete `assets/` bundle (panels, auth, streamer mode, vendor chunks, piece/strength images).
- **Extension pages:** `popup.html` (settings), `index.html`, and `stream.html` (streamer window).

## Install

1. Download or clone this repository.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Open chess.com or lichess.org and pin the OpenChess toolbar icon.

The extension requests `activeTab`, `storage`, and `tabs`, with host access for chess.com and lichess.org.

## Notes

- The packaged JavaScript is minified/obfuscated from the upstream build; engine binaries and web assets are shipped byte-for-byte from the source package.
- Manifest name/version are set to `OpenChess V1 beta` / `1.0.0`.
- Update/version checking has been removed from both the injected app and the bundled auth coordinator: no version service lookup, no "update required" popup, and no periodic version timer.
- Autoplay has configurable **min/max delay** sliders (in the panel's Automation section); each automatic move waits a random delay in that range.
- All visible product branding is `OpenChess`; the old ChessAssist logo assets were replaced with the OpenChess knight logo.
- The only image in this README is the OpenChess logo; no chess.ai photos or third-party branding images are used.

## Fair play

Automated move suggestions or autoplay can violate chess.com's and lichess.org's Fair Play policies. Use analysis tools responsibly and on your own account at your own risk.
