# Sunnah Lock for Mac · MCP connectors

Ask Claude, Grok or another assistant to block distracting sites and apps on your Mac, start a focus session or check your focus time. **The connector can add restrictions and cannot undo them.** Review the sites, apps, places and duration before approving any change.

## Claude Desktop

1. Install [Sunnah Lock for Mac](https://sunnahlock.com/mac/) in Applications on macOS 14 or later. Use version 1.3.2 or later with the bundled MCP helper. Blocking requires an active plan or trial. Connect a supported browser in Sunnah Lock for website blocking.
2. Read [what the assistant can see](PRIVACY.md). Download [SunnahLock.mcpb](https://github.com/DonFazen/sunnahlock-mcp/releases/latest/download/SunnahLock.mcpb) and open it in Claude Desktop. Review the permissions and select Install. Claude Desktop supplies Node.js.
3. Start a new chat and ask “Which Sunnah Lock blocks are on?” Keep approvals enabled for changes.

If opening the file does nothing, use Claude Desktop’s extension settings to install the downloaded file. For an update, install the new bundle from Releases. To disconnect, remove the extension in Claude Desktop. Existing blocks remain.

## Google Antigravity and Gemini CLI

For Antigravity, [download the plugin ZIP](https://github.com/DonFazen/sunnahlock-mcp/releases/download/antigravity-v1.0.0/SunnahLock-Antigravity.zip), extract it, then install the folder using the [Antigravity instructions](antigravity/README.md). You can also clone this repository and run `agy plugin install ./antigravity` from its root.

For an existing Gemini CLI installation, use the following command in Terminal and start a new session in a trusted workspace.

```sh
gemini mcp add --scope user sunnahlock /Applications/SunnahLock.app/Contents/MacOS/sunnahlock-mcp
```

Use `gemini mcp list` to check the connection and `gemini mcp remove --scope user sunnahlock` to remove it. These commands apply to local sessions. Gemini on the web requires a separate hosted service. Review [Google’s privacy policy](https://policies.google.com/privacy) before using tools.

## Grok Build

Install the [Grok plugin](grok/README.md), then start a new session.

```sh
grok plugin install DonFazen/sunnahlock-mcp#grok --trust
```

Check the connection with `grok mcp doctor sunnahlock` and remove it with `grok plugin uninstall sunnahlock`. Review [xAI’s privacy policy](https://x.ai/legal/privacy-policy) before using tools.

## Claude Code and Codex

Choose one command for each client you want to connect. The signed helper runs directly on the Mac.

```sh
claude mcp add --scope user sunnahlock -- /Applications/SunnahLock.app/Contents/MacOS/sunnahlock-mcp
codex mcp add sunnahlock -- /Applications/SunnahLock.app/Contents/MacOS/sunnahlock-mcp
```

## Try it

- “Show my focus time for today.”
- “Create a block named Study for example.org and leave it switched off.”
- “Start a 25-minute Gentle session with Study.”
- “Block Discord only at Home in a new block.” Save Home in the Mac app first. The Discord app must be installed for app blocking.

The connector can list blocks, installed apps and sessions, report status and stats, create blocks, add sites and apps, enable blocks, set locks and start sessions. Manage exceptions, unlocks, removal, passwords and ending sessions in Sunnah Lock. A lock may prevent changes until its conditions are met. Changes can succeed for some entries and skip others. Check the result.

## How it works

This dependency-free Node.js launcher checks the Apple Developer ID signature, team and identity of the installed helper before passing it requests over standard input. For older helpers, it adds tool annotations and a confirmation instruction to tool discovery. Confirmation wording guides the assistant. The app enforces restrictions on what the connector can do. The extension uses no hosted relay.

## Troubleshooting and testing

If verification fails, reinstall the official Mac app in /Applications. If a tool cannot connect, open the Mac app and reconnect the extension. Check browser permissions for sites and Location Services for place locks. Disable duplicate manual MCP entries if tools appear twice.

With the official app installed and Node.js 22, run these commands from this directory. The test checks discovery and refusal without changing blocks.

```sh
node --test test.js
npx --yes @anthropic-ai/mcpb@2.1.2 validate manifest.json
npx --yes @anthropic-ai/mcpb@2.1.2 pack . ../SunnahLock.mcpb
```

For support and private security reports, email [admin@sunnahlock.com](mailto:admin@sunnahlock.com). Avoid posting personal block lists or credentials. See [privacy](PRIVACY.md) and [license](LICENSE).

## License scope

The MIT license covers the launcher, manifest, tests and documentation. The Sunnah Lock icon (icon.png), brand and separately installed Mac application are excluded. All rights to those items are reserved.
