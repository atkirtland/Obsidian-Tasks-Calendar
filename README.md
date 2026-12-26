# Obsidian-Tasks-Calendar

An Obsidian Dataview calendar based on [702573N/Obsidian-Tasks-Calendar](https://github.com/702573N/Obsidian-Tasks-Calendar), with task merging, status fixes, and faster rendering.

Install Dataview and open `task-calendar.md`. Keep it beside `view.js`, `calendar-view.js` and `view.css`.

Set `taskFolder` and `dailyNoteFolder` in the note. A leading `/` means the vault root; other paths are relative to the note. Set `mergeTasks: true` to combine duplicate entries and their icons. Dates use the device's local timezone automatically.

## TODO

- [ ] Add a right-click action to copy a task reference for pasting into a daily note.

The Dataview entry script imports the view as an ES module. If calling the view from a separate note at a custom installation location, set `moduleRoot` to the vault-relative folder containing the implementation. Reload Obsidian after editing JavaScript modules.
