# Send to my teacher: recordings (set up once, about 5 minutes)

When a student presses **Send my recordings**, their recordings go into **your** school Google Drive, in a folder called **English Speaking – student recordings (your code)**, with one subfolder per class. A **Speaking** tab in your Sheet gets one row per send: date, name, class, school account, task, level, number of recordings, an **Open recordings** link, the prompts, and an empty column for your mark or comment.

Recordings are moved to the Drive bin automatically on **1 July** every year (the end of the school year). The rows in the Sheet stay. To keep recordings longer, change `SPEAKING_DELETE_AT_END_OF_YEAR` to `false`.

Students use the same teacher code as on the Reading site. Colleagues listed in `EMAIL_TEACHERS` receive their students' recordings by email instead.

## If you already use Send to my teacher on the Reading site

You use the same Sheet and the same web app address. Nothing changes in `teachers.js`.

1. Open your Sheet → **Extensions** → **Apps Script**.
2. Click **+** next to *Files* → **Script**, name it `Speaking`, delete what is in it, and paste all of `send-to-teacher/Speaking.gs` from this repository. Save.
3. In `Code.gs`, find `function doPost(e) {` and put this line just below `const p = (e && e.parameter) || {};`:
   `if (String(p.site || "").toLowerCase() === "speaking") return saveSpeaking(p);`
   (If your doPost has no `const p` line, paste it as the first line inside doPost and write `e.parameter` instead of `p`.)
4. **Deploy** → **Manage deployments** → ✏️ → *Version*: **New version** → **Deploy**. Google asks for permission again (Drive and triggers): **Allow**.

The web app address stays the same.

## If you are new

Follow SEND-TO-TEACHER.md in the English_Reading repository first (make the Sheet, paste Code.gs, deploy, add your line to `teachers.js`), then do the steps above. Add the same line to `teachers.js` in this repository too.
