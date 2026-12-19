# Dota Translator

Dota Translator is a Windows app that shows your Dota 2 team's chat in English, whatever language it was typed in. Russian, Spanish, Chinese, Portuguese, Ukrainian, Indonesian and others are detected by themselves, with no language setup. The English line appears above the game's own chat about two seconds after it was said.

We make this app. It is a fan project and is not affiliated with Valve.

**Website:** https://dotatranslator.live

**Download:** [Dota-Translator-Setup.exe](https://github.com/sc0rebreaker/dota-translator-releases/releases/latest/download/Dota-Translator-Setup.exe) (Windows, about 80 MB). Install steps with pictures: https://dotatranslator.live/download.html

## What it does

- Translates team chat and all chat into English, and keeps the original beside it: `english (what was said)`.
- Keeps Dota slang as slang: `го рошан` becomes `let's rosh`. Insults are not softened.
- Lets you answer: type in Dota's chat and press Ctrl+Enter to send your line in Russian, Spanish, Chinese or English. Ctrl+Shift+Enter always sends to all chat.
- Leaves English lines and the chat wheel alone.

## How it reads the chat

- Chat comes from Game State Integration, the feed Valve built into Dota for overlays and stream tools. The app does not open the game's process, read its memory or inject code.
- To show who spoke, it captures a thumbnail-sized spot of the game's picture and throws it away. This can be switched off.
- It presses keys for you only when you press Ctrl+Enter, and only while Dota is the window in front.
- Lines that need translating go to our server, which sends them to OpenAI through our own paid account. You need no API key. Chat text is not saved in server logs.

## Price

Free for 3 days after your first sign-in, then from €2.50 a month. All plans are on the website. You sign in with an email code, no password.

## Can I get banned?

We think the risk is very low, for the reasons above, and the app gives no advantage in the game. But Valve has not reviewed or approved it, and only Valve decides on bans. Nobody can promise zero risk. You use it at your own risk.

## Is the download what it says it is?

- Every installer is built by an automated job on GitHub, not on anybody's PC.
- Each [release](https://github.com/sc0rebreaker/dota-translator-releases/releases) lists the installer's SHA-256 fingerprint and links its VirusTotal report when one is available. Compare with your file in PowerShell: `Get-FileHash Dota-Translator-Setup.exe`.
- The installer is not code-signed, so Windows shows "Windows protected your PC" the first time. Press More info, then Run anyway.
- It installs for your Windows user only: no service and no driver.

## What is in this repository

The installers, the update files and the website (branch `gh-pages`). The source of the app and the server is private.

## Free guides, no app needed

What teammates really type, with meanings:

- [Russian Dota 2 chat](https://dotatranslator.live/guides/russian-dota-2-chat/)
- [Ukrainian](https://dotatranslator.live/guides/ukrainian-dota-2-chat/)
- [Spanish](https://dotatranslator.live/guides/spanish-dota-2-chat/)
- [Brazilian Portuguese](https://dotatranslator.live/guides/brazilian-dota-2-chat/)
- [Chinese](https://dotatranslator.live/guides/chinese-dota-2-chat/)
- [Tagalog](https://dotatranslator.live/guides/tagalog-dota-2-chat/)

Also: a [Dota 2 Treasure Simulator](https://dotatranslator.live/treasures/) in the browser, and a [guide to treasure odds](https://dotatranslator.live/guides/dota-2-treasure-odds/).

## Questions and problems

Email support@dotatranslator.live, or open an issue here. Please do not post chat logs with other players' names in a public issue.
