// Dataview executes this adapter as a script. The implementation is an ES module.
const adapter = dv.app.vault.adapter;
const folder = dv.current?.()?.file?.folder;
const localPath = folder ? `${folder}/calendar-view.js` : "calendar-view.js";
const modulePath = input?.moduleRoot != null
  ? [String(input.moduleRoot).replace(/\/$/, ""), "calendar-view.js"].filter(Boolean).join("/")
  : await adapter.exists(localPath) ? localPath : "bin/taskCalendar/calendar-view.js";
const { run } = await import(adapter.getResourcePath(modulePath));
await run({ dv, input, app, moment, document, window });
