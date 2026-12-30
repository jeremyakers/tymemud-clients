# Security

## Reporting a problem

Please don't put the details of a security problem in a public issue. Open an
[issue](https://github.com/jeremyakers/tymemud-clients/issues) that says only that you found one and in which
client, and we'll arrange a private way for you to send the rest.

Fixes go into the current version only. Players get them from tymemud.com.

## Security review guidelines

`docs/threat-model.md` describes who could attack players through these scripts, and how. Report a change that:

- runs, sends to the game, or opens anything taken from a message, such as `loadstring`, `expandAlias`, `send`,
  `Execute`, `os.execute`, `openUrl` or `innerHTML`;
- reads or writes files other than the script's own settings or map, starts a program, or loads another library;
- contacts any address, or downloads or updates code;
- reads what the player types, their password, saved logins, or other scripts and worlds;
- sends the game anything the player didn't ask for, beyond the messages listed in the README;
- hides what it does, for example with encoded or generated code.

Such a change needs a clear reason in the pull request, even if it looks harmless.

Not a security problem here: the game's own server or website, a player changing their own copy, or a
message that only looks odd.
