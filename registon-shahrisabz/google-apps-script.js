/**
 * Registon Shahrisabz — lidlarni Google Sheets'ga yozish
 * Google Sheets > Kengaytmalar (Extensions) > Apps Script ga shu kodni qo'ying.
 * Ixtiyoriy: Telegram guruhga xabar yuborish uchun TG_TOKEN va TG_CHAT ni to'ldiring.
 */
const SHEET_NAME = "Lidlar";
const TG_TOKEN = "";   // @BotFather bergan token
const TG_CHAT  = "";   // menejerlar guruhi ID (masalan -1001234567890)

const COLS = ["sana", "ism", "telefon", "yonalish", "til", "manba", "holat", "izoh", "sahifa"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = e.parameter || {};
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) {
      sh = ss.insertSheet(SHEET_NAME);
      sh.appendRow(COLS);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, COLS.length).setFontWeight("bold").setBackground("#FFE7CC");
    }
    // Formula sifatida ishlab ketmasligi uchun
    const safe = v => String(v || "").replace(/^[=+\-@]/, "'$&");
    const row = COLS.map(c => c === "holat" ? "Yangi" : safe(p[c]));
    sh.appendRow(row);

    if (TG_TOKEN && TG_CHAT) {
      const text = "🆕 Yangi lid\n" +
        "👤 " + (p.ism || "") + "\n" +
        "📞 " + (p.telefon || "") + "\n" +
        "📚 " + (p.yonalish || "") + "\n" +
        "🌐 " + (p.til || "-") + "\n" +
        "📍 Manba: " + (p.manba || "-");
      UrlFetchApp.fetch("https://api.telegram.org/bot" + TG_TOKEN + "/sendMessage", {
        method: "post",
        payload: { chat_id: TG_CHAT, text: text },
        muteHttpExceptions: true
      });
    }
    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}

// Tekshirish uchun: Apps Script muharririda shu funksiyani ishga tushiring
function testLead() {
  doPost({ parameter: {
    sana: new Date().toLocaleString(), ism: "Test", telefon: "+998901234567",
    yonalish: "General English", til: "uz", manba: "test", sahifa: "test"
  }});
}
