# Sunnah Lock for Grok Build

Ask Grok to block distracting apps and websites, start a focus session or show your focus time. **Grok can add restrictions and cannot undo them.** Requires macOS 14 or later and [Sunnah Lock](https://sunnahlock.com/mac/) 1.3.2 or later in /Applications. Blocking needs an active plan or trial. Connect your browser in Sunnah Lock before blocking websites.

## Install

```sh
grok plugin install DonFazen/sunnahlock-mcp#grok --trust
```

`--trust` lets the plugin start the Sunnah Lock helper. Start a new session afterwards. Use either the plugin or a manual MCP entry, not both, or every tool appears twice.

## Try it

- “Which Sunnah Lock blocks are on?”
- “How long did I focus today?”
- “Create a Study block for example.org and leave it switched off.”

You can also type `/focus`. Keep approvals on, and check the sites, apps and duration before you allow a change. To remove a block, end a session or unlock something, use the Mac app.

## Security and privacy

- **What runs:** `scripts/launch.sh` checks the Apple Developer ID signature of the helper inside the Sunnah Lock app, then starts it. There are no hooks, downloads or install scripts.
- **Network endpoints:** none. The helper talks to the Mac app through a local socket.
- **Credentials:** none.
- **What Grok sees:** tool results can include installed apps, blocked sites, recent activity and saved place names. Grok sends them to xAI as part of your conversation. Read the [connector privacy notice](https://github.com/DonFazen/sunnahlock-mcp/blob/main/PRIVACY.md) and [xAI's privacy policy](https://x.ai/legal/privacy-policy).

## Remove

`grok plugin uninstall sunnahlock`. Your current blocks stay in place.

For support or security reports, email admin@sunnahlock.com. The launcher and documentation are MIT licensed. The app, icon and brand are reserved.
