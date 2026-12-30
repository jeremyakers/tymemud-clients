# Working on these scripts

`README.md` says what each folder is, how to try a change and which messages the game sends.

- These files are copied to tymemud.com as they are, and players' clients download them from there. The game's
  own source is private, so a change here must work with the messages listed in the README.
- Keep the three displays alike where the client allows it: the same tabs, bars, colors and `gui on`/`gui off`.
- Don't edit `mudlet/src/starter_map.lua`; it is made from the game's data. Don't commit `tyme-notify.mpackage`.
- After changing anything in `mudlet/`, run `php mudlet/build.php` to check that the package still builds.
- Never add passwords, private addresses, or details of the game's private source.

## Code Review Rules

Report problems a player could really run into in Mudlet, Mudlet's web client, BeipMU or MUSHclient 4.90 and later.

- Everything here runs on players' own computers. Treat any change that could harm a player as serious; see
  `SECURITY.md` and `docs/threat-model.md`.
- Chat text and names are written by other players. They must be shown as plain text, never read as HTML,
  color codes, commands or script.
- Reinstalling, updating, reconnecting or removing a script must not leave duplicate handlers, aliases or windows.
- Long messages, long sessions, narrow windows and resizing must not hide text, blank the panel or cover the game.
- A new field in a message, or a channel nobody has seen before, must not stop the script. The game always sends
  every field listed in the README, so don't report what happens when one is missing.
- Players with the older copy must be able to install the new one over it and keep their saved width and map.
- Don't report style preferences, missing translations, or clients the README doesn't list.
