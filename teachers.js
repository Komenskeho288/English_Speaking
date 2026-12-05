/* =====================================================================
   TEACHERS WHO COLLECT STUDENTS' WORK
   ---------------------------------------------------------------------
   Every teacher has their own Google Sheet (see SEND-TO-TEACHER.md)
   and their own short code. Students type the code once, and their
   text goes only to that teacher. Without a valid code, nothing can
   be sent.

   code     a short code you give to your classes, e.g. "VAN"
            (letters and numbers only, different for every teacher)
   name     how students see you, e.g. "Mrs Smith"
   sendTo   your web app address from Google (starts with
            https://script.google.com/ and ends with /exec)

   You can also share a link that fills in the code for students:
   https://komenskeho288.github.io/English_Speaking/?teacher=VAN

   To add a teacher: copy the example line, remove the // at the start,
   change the three parts and keep the comma at the end.
   ===================================================================== */

var TEACHERS = [
  { code: "VAN", name: "Mrs V 🙂", sendTo: "https://script.google.com/a/macros/komenskeho288.cz/s/AKfycbxAs8sC1xt4e8tFRMUAAuCSikALf-m0QUXK4CBZmZdWig-kpJy58fSItJkdgTueUErt1g/exec" },
  { code: "OSA", name: "Mrs O 🙂", sendTo: "https://script.google.com/a/macros/komenskeho288.cz/s/AKfycbxAs8sC1xt4e8tFRMUAAuCSikALf-m0QUXK4CBZmZdWig-kpJy58fSItJkdgTueUErt1g/exec" },
  { code: "ERL", name: "Mr Erlebach 🙂", sendTo: "https://script.google.com/a/macros/komenskeho288.cz/s/AKfycbxAs8sC1xt4e8tFRMUAAuCSikALf-m0QUXK4CBZmZdWig-kpJy58fSItJkdgTueUErt1g/exec" },
  // { code: "VAN", name: "Mrs Example", sendTo: "https://script.google.com/macros/s/PASTE-YOUR-ID-HERE/exec" },
];
