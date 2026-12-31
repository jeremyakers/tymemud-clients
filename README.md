# Tyme client scripts

Scripts that show chat, health, moves and experience beside the game when you play
[A Moment in Tyme](https://tymemud.com) (`tymemud.com`, port `6969`).

| Client | Folder | What it adds | How players get it |
|---|---|---|---|
| Mudlet, and the [web client](https://tymemud.com/play/) | `mudlet/` | Chat tabs, bars, a map and desktop notifications | The game offers it when you log in |
| BeipMU | `beip/` | Chat tabs and bars | The game opens it when you log in |
| MUSHclient | `mushclient/` | Chat tabs and bars | [Download the plugin](https://tymemud.com/play/mushclient/) |

In all of them, type `gui off` in the game to hide the display and `gui on` to bring it back.

## Suggesting a change

Bug reports and ideas are welcome as [issues](https://github.com/jeremyakers/tymemud-clients/issues).
For a change of your own, fork this repository and open a pull request. Say which client and version
you tried it in; a screenshot helps. Once a change is accepted, we copy it to tymemud.com, where
players get it.

## Trying your change

- **MUSHclient:** in **File → Plugins**, add `mushclient/tyme.xml`. After each edit, click **ReInstall**.
- **Mudlet:** run `php mudlet/build.php` (PHP needs its zip extension). It makes `mudlet/tyme-notify.mpackage`.
  In Mudlet's Package Manager, remove `tyme-notify` and install your file. If the game replaces it with its own
  copy when you log in, install yours again.
- **BeipMU:** the game opens the panel from tymemud.com, so you can't easily load your own copy. Send the
  change anyway and we'll try it.

`mudlet/src/starter_map.lua` is made from the game's own data, so changes to it would be overwritten.
The letters on the map mark landmarks: `$` shop, `B` bank, `D` donations, `G` city gate, `I` inn, `M` market,
`P` palace, `R` Recall Room, `S` stables, `T` tournament grounds, `W` Wisdom.

## What the game sends

The scripts read these [GMCP](https://wiki.mudlet.org/w/Manual:Supported_Protocols#GMCP) messages:

| Message | Contents |
|---|---|
| `Char.Vitals` | `hp`, `maxhp`, `mv`, `maxmv`: health and moves. `xp`, `maxxp`: experience gained in this level and the size of the level. `tnl`: experience to the next level. Sent when one changes. |
| `Comm.Channel.Text` | `channel` (`tell`, `group` or a channel's name), `talker`, `text`. Sent for each line you see, your own included. |
| `Room.Info` | `id`, `name`, `area`, `environment`, `exits`, and `dir`, the exit you came through. Sent when you can see a new room. IDs differ for each player, except in the starting area. |
| `Tyme.Notify` | `kind` (`tell`, `channel`, `mail`, `login` or `board`), `title`, `body`, and `channel` for channel lines. Sent for the notifications you chose with `option notify`. |

The Beip panel sends `Tyme.Panel {"open":true}` when it is ready.

## License

Copyright © 2026 Jeremy Akers.

You may use, change and share these scripts under the terms of the GNU General Public License, version 2 or
(at your option) any later version. See [LICENSE](LICENSE). By sending a change, you agree to share it under
the same terms.
