// شمس النيل - استقبال طلبات الحاسبة في جوجل شيت
// الخطوات في README.md
function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName("طلبات الحاسبة");
  if (!sh) {
    sh = ss.insertSheet("طلبات الحاسبة");
    sh.appendRow(["التاريخ", "الاسم", "الموبايل", "الفاتورة الشهرية", "المحطة (كيلووات)", "تكلفة تقريبية", "ملاحظات"]);
  }
  var d = JSON.parse(e.postData.contents);
  sh.appendRow([new Date(), d.name || "", d.phone || "", d.bill || "", d.kw || "", d.cost || "", d.note || ""]);
  return ContentService.createTextOutput(JSON.stringify({ok: true})).setMimeType(ContentService.MimeType.JSON);
}
