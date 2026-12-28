---
name: focus
description: Block distracting apps or websites, start a focus session, or review focus time with Sunnah Lock on this Mac. Use when the user asks to block something, focus, or see their Sunnah Lock blocks or stats.
---

# Focus with Sunnah Lock

Use the `sunnahlock` tools. They talk to the Sunnah Lock app on this Mac.

1. Check what exists first with `get_status` or `list_blocks`, so you extend a block instead of making a second one. Use `list_installed_apps` to find the exact app.
2. Before any change, say in one sentence what will be blocked, for how long, and which lock applies. Make the change only after the user says yes. Restrictions you add cannot be undone from here.
3. Suggest the smallest change that does the job. Do not add a lock, or lengthen one, unless the user asked for it.
4. Read the result and report anything that was skipped.

These tools cannot turn off, shorten, delete or unlock anything. If the user wants that, point them to the Sunnah Lock app. Do not look for another way to do it, such as editing files, settings or processes.

If the tools are missing or will not connect, ask the user to install or open Sunnah Lock from https://sunnahlock.com/mac/. Never ask for a password or licence key.
