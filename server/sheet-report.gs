// Duck report. Add a Script Property named TOKEN (your report password), then run setup once.
const URL_ = 'https://bjmwipqniguywfuqbbly.supabase.co';
const KEY_ = 'sb_publishable_zXL2qsEfRGsvPzvaseulJQ_YCjlmFH0';
const COLS = ['name','email','tier','levels','quests','ducks','pebbles','signed_up','last_saved'];
function refresh() {
  const book = SpreadsheetApp.getActive();
  const live = book.getSheetByName('Live') || book.insertSheet('Live');
  const say = msg => { live.getRange('A1').setValue(new Date().toLocaleString() + ' | ' + msg); console.log(msg); };
  const token = (PropertiesService.getScriptProperties().getProperty('TOKEN') || '').trim();
  if (!token) return say('PROBLEM: no Script Property called TOKEN');
  const res = UrlFetchApp.fetch(URL_ + '/rest/v1/rpc/admin_report', {method:'post', contentType:'application/json',
    headers:{apikey:KEY_}, payload:JSON.stringify({token:token}), muteHttpExceptions:true});
  if (res.getResponseCode() !== 200) return say('PROBLEM: server said ' + res.getResponseCode() + ' ' + res.getContentText());
  const rows = JSON.parse(res.getContentText()).map(r => COLS.map(c => typeof r[c] === 'string' ? r[c].replace(/^[=+\-@]/, "'") : r[c] === null ? '' : r[c]));
  live.clearContents();
  say(rows.length ? 'OK: ' + rows.length + ' players' : 'PROBLEM: 0 rows. Password does not match, or nobody has signed up');
  live.getRange(2, 1, 1, COLS.length).setValues([COLS]);
  if (!rows.length) return;
  live.getRange(3, 1, rows.length, COLS.length).setValues(rows);
  const hist = book.getSheetByName('History') || book.insertSheet('History');
  const today = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty('DAY') !== today) {
    if (!hist.getLastRow()) hist.appendRow(['day'].concat(COLS));
    hist.getRange(hist.getLastRow() + 1, 1, rows.length, COLS.length + 1).setValues(rows.map(r => [today].concat(r)));
    props.setProperty('DAY', today);
  }
}
function setup() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('refresh').timeBased().everyMinutes(5).create();
  refresh();
}
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Ducks').addItem('Refresh now', 'refresh').addToUi();
}
