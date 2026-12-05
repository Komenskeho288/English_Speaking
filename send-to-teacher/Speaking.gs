/* =====================================================================
   SEND TO TEACHER: English Speaking (recordings)
   Add this file to the SAME Apps Script project as your Code.gs
   (Apps Script editor: + next to Files → Script → name it Speaking),
   and make sure the first lines of doPost in Code.gs contain:

     if (String((e && e.parameter && e.parameter.site) || "").toLowerCase() === "speaking") return saveSpeaking(e.parameter);

   Recordings are saved in your Drive, in the folder
   "English Speaking – student recordings (CODE)", one subfolder per class,
   and one row per send is added to the "Speaking" tab of this Sheet.
   On 1 July every year, all recordings are moved to the Drive bin
   (the Drive bin empties itself after 30 days). The rows in the Sheet stay.
   ===================================================================== */

// true = recordings are deleted at the end of every school year (1 July).
const SPEAKING_DELETE_AT_END_OF_YEAR = true;

function saveSpeaking(p) {
  const clean = (s, max) => { let t = String(s || "").trim().slice(0, max); if (/^[=+\-@]/.test(t)) t = "'" + t; return t; };
  const name = clean(p.name, 60), cls = clean(p.cls, 20).toUpperCase(), title = clean(p.title, 120), level = clean(p.level, 5);
  const code = String(p.code || "").trim().toUpperCase();
  let account = ""; try { account = Session.getActiveUser().getEmail(); } catch (err) {}
  const n = Math.min(Number(p.n) || 0, 20), files = [], labels = [];
  const stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HH.mm");
  for (let k = 1; k <= n; k++) {
    const data = String(p["a" + k] || ""); if (!data) continue;
    const type = String(p["t" + k] || "audio/webm").split(";")[0];
    const ext = /mp4|m4a|aac/.test(type) ? "m4a" : /ogg/.test(type) ? "ogg" : /mpeg|mp3/.test(type) ? "mp3" : "webm";
    const label = clean(p["q" + k], 200);
    const fname = ((name || "Student") + ", " + title + ", " + (n > 1 ? k + ". " : "") + stamp + "." + ext).replace(/[\\/:*?"<>|]/g, "-");
    try { files.push(Utilities.newBlob(Utilities.base64Decode(data), type, fname)); labels.push(label); } catch (err) {}
  }
  if (!files.length) return page("Nothing was sent", "There were no recordings. Go back, record your answer and try again.");

  // A colleague's students: the recordings arrive in the colleague's inbox.
  const colleague = (typeof EMAIL_TEACHERS !== "undefined") ? Object.keys(EMAIL_TEACHERS).find(k => k.toUpperCase() === code) : null;
  if (colleague) {
    MailApp.sendEmail({ to: EMAIL_TEACHERS[colleague], subject: "English Speaking: " + (name || "Student") + " (" + cls + "), " + title + " " + level,
      body: "Recordings from the English Speaking website.\n\nStudent: " + name + "\nClass: " + cls + "\nSchool account: " + account + "\nTask: " + title + " (" + level + ")\n\n" + labels.map((l, i) => (i + 1) + ". " + l).join("\n"),
      attachments: files });
    return page("Thank you, " + (name || "student") + "!", "Your recordings were sent to your teacher. You can close this tab now.");
  }
  if (code !== TEACHER_CODE.toUpperCase()) return page("Wrong teacher code", "Check the teacher code with your teacher and try again.");

  const folder = speakingFolder_(TEACHER_CODE.toUpperCase(), cls).createFolder(((name || "Student") + ", " + title + ", " + stamp).replace(/[\\/:*?"<>|]/g, "-"));
  files.forEach(b => folder.createFile(b));
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName("Speaking");
  if (!sh) {
    sh = ss.insertSheet("Speaking");
    sh.appendRow(["Date", "Name", "Class", "School account", "Task", "Level", "Recordings", "Listen", "Prompts", "Mark / comment"]);
    sh.setFrozenRows(1); sh.getRange("A1:J1").setFontWeight("bold"); sh.setColumnWidth(9, 380);
  }
  sh.appendRow([new Date(), name, cls, account, title, level, files.length, "", labels.join("\n"), ""]);
  sh.getRange(sh.getLastRow(), 8).setFormula('=HYPERLINK("' + folder.getUrl() + '","Open recordings")');
  sh.getRange(sh.getLastRow(), 9).setWrap(true);
  if (SPEAKING_DELETE_AT_END_OF_YEAR) { try { speakingTrigger_(); } catch (err) {} }
  return page("Thank you, " + (name || "student") + "!", (files.length > 1 ? "Your " + files.length + " recordings were" : "Your recording was") + " sent to your teacher. You can close this tab now.");
}

function speakingFolder_(code, cls) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const props = PropertiesService.getScriptProperties(), key = "folder_speaking_" + code;
    let root = null;
    try { const id = props.getProperty(key); if (id) { root = DriveApp.getFolderById(id); if (root.isTrashed()) root = null; } } catch (err) { root = null; }
    if (!root) { root = DriveApp.createFolder("English Speaking – student recordings (" + code + ")"); props.setProperty(key, root.getId()); }
    const sub = (cls || "No class").replace(/[\\/]/g, "-"), it = root.getFoldersByName(sub);
    return it.hasNext() ? it.next() : root.createFolder(sub);
  } finally { lock.releaseLock(); }
}

// Runs on the 1st of every month at about 6 am; only does something on 1 July.
function speakingTrigger_() {
  if (ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === "speakingCleanup")) return;
  ScriptApp.newTrigger("speakingCleanup").timeBased().onMonthDay(1).atHour(6).create();
}
function speakingCleanup() {
  if (new Date().getMonth() !== 6 && !arguments[0]) return; // 6 = July
  const props = PropertiesService.getScriptProperties().getProperties();
  Object.keys(props).filter(k => k.indexOf("folder_speaking_") === 0).forEach(k => {
    try {
      const root = DriveApp.getFolderById(props[k]);
      const fs = root.getFolders(); while (fs.hasNext()) fs.next().setTrashed(true);
      const fl = root.getFiles(); while (fl.hasNext()) fl.next().setTrashed(true);
    } catch (err) {}
  });
}
