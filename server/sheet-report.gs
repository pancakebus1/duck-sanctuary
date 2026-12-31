// Google Sheet report. Add a Script Property named TOKEN with your report password, then run setup once.
const URL_ = 'https://bjmwipqniguywfuqbbly.supabase.co';
const KEY_ = 'sb_publishable_zXL2qsEfRGsvPzvaseulJQ_YCjlmFH0';
const COLS = ['name','email','tier','levels','quests','ducks','pebbles','signed_up','last_saved'];
function refresh() {
  const token = PropertiesService.getScriptProperties().getProperty('TOKEN');
  const res = UrlFetchApp.fetch(URL_ + '/rest/v1/rpc/admin_report', {method:'post', contentType:'application/json', headers:{apikey:KEY_}, payload:JSON.stringify({token:token})});
  // stop player text being read as a formula
  const rows = JSON.parse(res.getContentText()).map(r => COLS.map(c => typeof r[c] === 'string' ? r[c].replace(/^[=+\-@]/, "'") : r[c] === null ? '' : r[c]));
  const book = SpreadsheetApp.getActive();
  const live = book.getSheetByName('Live') || book.insertSheet('Live');
  live.clearContents();
  live.getRange(1, 1, 1, COLS.length).setValues([COLS]);
  if (rows.length) live.getRange(2, 1, rows.length, COLS.length).setValues(rows);
  live.getRange(1, COLS.length + 2).setValue('Updated ' + new Date());
  // one snapshot a day, to chart progress over time
  const hist = book.getSheetByName('History') || book.insertSheet('History');
  const today = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  const props = PropertiesService.getScriptProperties();
  if (rows.length && props.getProperty('DAY') !== today) {
    if (!hist.getLastRow()) hist.appendRow(['day'].concat(COLS));
    hist.getRange(hist.getLastRow() + 1, 1, rows.length, COLS.length + 1).setValues(rows.map(r => [today].concat(r)));
    props.setProperty('DAY', today);
  }
}
function setup() {
  ScriptApp.newTrigger('refresh').timeBased().everyMinutes(5).create();
  refresh();
}
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Ducks').addItem('Refresh now', 'refresh').addToUi();
}
