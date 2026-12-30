function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const cols = ['player','ev','game','score','hours','pebbles','levels','stations','ducks','rows','quests','tier','feathers'];
  if (sheet.getLastRow() === 0) sheet.appendRow(['time', ...cols]);
  // stop text being read as a spreadsheet formula
  const clean = v => v === undefined ? '' : typeof v === 'string' ? v.replace(/^[=+\-@]/, "'") : v;
  sheet.appendRow([new Date(), ...cols.map(c => clean(d[c]))]);
  return ContentService.createTextOutput('ok');
}
