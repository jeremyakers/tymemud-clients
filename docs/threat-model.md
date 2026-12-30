# Threat model

## What runs where

| Script | Runs in | What it could reach |
|---|---|---|
| `mudlet/` | Mudlet's Lua, or the web client in a browser | In Mudlet: the player's files and programs, everything typed, other scripts. In the browser: the client's page and its saved data |
| `mushclient/` | MUSHclient's Lua | The player's files and programs unless they have limited it, everything typed, other plugins |
| `beip/` | A web page inside BeipMU | The page itself, and what Beip lets it do with the connection |

`mudlet/build.php` runs only on a developer's computer.

## What must be protected

- The player's computer, files and saved logins.
- The player's character: nobody else may make it act or speak.
- Private messages, which the scripts show and Beip keeps until its panel closes.

## Who could attack

1. **Another player**, who chooses the words in tells, channels, mail and board titles, and their own name.
   This is the most likely attack: that text reaches every script here.
2. **Someone sending a harmful change** to this public repository. Accepted changes reach every player, and the
   Mudlet package installs itself when the game offers it. Review is the main protection.
3. **Someone on the network** between the player and the game. A plain telnet connection isn't encrypted, so
   messages can be read or changed on the way.

## What is trusted

- The game decides which messages to send. The names of fields and channels come from it, not from players.
- tymemud.com, which serves these files over HTTPS.
- The client programs themselves.

## Protections that must stay

- Player-written text is only ever displayed: `echo` and `showNotification` in Mudlet, `WindowText` in MUSHclient, `textContent` in Beip.
- Messages are read as JSON data and never run as code.
- The scripts contact nothing but the game, and write only their own settings and, in Mudlet, the map.
