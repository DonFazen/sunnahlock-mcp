# Sunnah Lock for Google Antigravity

Block apps and websites or review your focus time from a local Antigravity session. Requires macOS 14 or later, [Sunnah Lock](https://sunnahlock.com/mac/) 1.3.2 or later installed in /Applications and an active plan or trial for blocking. Connect browsers and save places in Sunnah Lock before using website or location locks.

## Install on your Mac

From the root of this repository, run `agy plugin validate --strict ./antigravity` and `agy plugin install ./antigravity`. If you downloaded the plugin ZIP, unpack it and use the folder containing plugin.json instead. Check `agy plugin list` and open a new session. If the CLI is installed outside your PATH, use `~/.gemini/bin/agy` in place of `agy`. Choose either the plugin or a manual MCP entry to avoid duplicates.

## Try it

- “Which Sunnah Lock blocks are enabled?”
- “How long did I focus today?”
- “Create a Study block for example.org and leave it switched off.”

The plugin checks the signature of the local Swift helper and launches it directly. It can list blocks, sessions and installed apps, check status and focus statistics, create blocks, add sites or apps, turn on blocks, set locks and start sessions. Keep approvals enabled. Review the duration and scope before allowing a change. **The connector cannot remove blocks, end sessions or undo restrictions.** Manage those actions in the Mac app.

## Privacy and removal

Your AI provider can receive tool results, including installed apps, blocked sites, recent activity, saved place names and other block details. The launcher has no network service. Read the [connector privacy notice](https://github.com/DonFazen/sunnahlock-mcp/blob/main/PRIVACY.md) and [Google privacy policy](https://policies.google.com/privacy). Never send credentials in chat.

If no tools appear, open Sunnah Lock, verify the signed app is installed in Applications, and reopen Antigravity. Remove the plugin with `agy plugin uninstall sunnahlock`. Current blocks stay in place. Email admin@sunnahlock.com privately for support and security questions.

The launcher and documentation are MIT licensed. The app, icon and brand are reserved.
