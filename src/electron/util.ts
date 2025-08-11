import { ipcMain, IpcMainInvokeEvent, WebContents, WebFrameMain } from "electron";
import { getUIPath } from "./pathResolver.js";
import { pathToFileURL } from "url";
import { EventPayloadMapping } from "../../types.js";

// Checks if you are in development mode
export function isDev(): boolean {
    return process.env.NODE_ENV === "development";
}

// Making IPC Typesafe
// 

export function ipcMainHandle<Key extends keyof EventPayloadMapping, Args = any>(
  key: Key,
  handler: (_: IpcMainInvokeEvent, args: Args) => EventPayloadMapping[Key] | Promise<EventPayloadMapping[Key]>
) {
  ipcMain.handle(key, (event, args) => {
    if (event.senderFrame) validateEventFrame(event.senderFrame);
    return handler(event, args); // This can now be a Promise
  });
}


export function ipcWebContentsSend<Key extends keyof EventPayloadMapping>(key: Key, webContents: WebContents, payload: EventPayloadMapping[Key]) {
    webContents.send(key, payload);
}

export function validateEventFrame(frame: WebFrameMain) {
    if (isDev() && new URL(frame.url).host === "localhost:3524") return;

    if (frame.url !== pathToFileURL(getUIPath()).toString()) throw new Error("Malicious event");
}
