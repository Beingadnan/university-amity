/**
 * Website leads (Google Ads landing page) -> "Google Leads" tab.
 *
 * Lives in the Apps Script project bound to the Leads spreadsheet (Extensions > Apps Script).
 * Setup, once:
 *   1. Pick createWebhookSecret in the function menu and click Run. It saves a random secret as the
 *      LEAD_WEBHOOK_SECRET script property and prints it in the Execution log. Put that value in the
 *      website's LEAD_WEBHOOK_SECRET.
 *   2. Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone.
 *   3. Copy the web app URL (ends in /exec) into the website's LEAD_WEBHOOK_URL.
 * After editing this file, use Deploy > Manage deployments > Edit > New version, so the same URL
 * serves the new code.
 *
 * The "Google Leads" tab is a copy of "Leads": same 33 columns. This script writes only the input
 * columns (A-T and AC-AF); the formula columns (U-AB, AG) fill themselves from row 2.
 */
var GOOGLE_LEADS_TAB = 'Google Leads';
var DUPLICATE_WINDOW_MS = 24 * 60 * 60 * 1000; // same phone within 24 hours = duplicate

function doPost(e) {
  var out = function (obj) {
    return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
  };
  try {
    var body = JSON.parse(e.postData.contents);
    var secret = PropertiesService.getScriptProperties().getProperty('LEAD_WEBHOOK_SECRET');
    if (!secret || body.secret !== secret) return out({ ok: false, error: 'unauthorised' });

    var l = body.lead || {};
    var t = l.tracking || {};
    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sh = SpreadsheetApp.getActive().getSheetByName(GOOGLE_LEADS_TAB);
      if (!sh) return out({ ok: false, error: 'no tab' });

      // Duplicate check: the website's own limit is per server copy, so this is the reliable one.
      var phone10 = String(l.phone || '').replace(/\D/g, '').slice(-10);
      if (isRecentPhone_(phone10)) return out({ ok: true, duplicate: true });

      // Next free row = first row after the last filled Lead ID (column P). Formula columns are
      // filled from row 2 down, so getLastRow() would point past the real data.
      var ids = sh.getRange('P2:P' + sh.getMaxRows()).getValues();
      var row = 2;
      for (var i = ids.length - 1; i >= 0; i--) {
        if (ids[i][0] !== '') { row = i + 3; break; }
      }
      if (row > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 500);

      var received = Utilities.formatDate(new Date(l.receivedAt || new Date()), 'Asia/Kolkata', 'dd-MMM HH:mm');
      var other = [
        l.specialisation ? 'Specialisation: ' + l.specialisation : '',
        l.otpVerified ? 'Mobile verified by OTP' : '',
        t.gclid ? 'gclid: ' + t.gclid : '',
        t.gbraid ? 'gbraid: ' + t.gbraid : '',
        t.wbraid ? 'wbraid: ' + t.wbraid : '',
        t.landing ? 'Page: ' + t.landing : '',
      ].filter(String).join(' | ');

      // A-T: Received, University, Level, Course, Name, Phone, City, Qualification, Preferred university,
      // Planning to start, Budget fit, Other answers, Ad name, Ad set, Platform, Lead ID,
      // Called within 15 min?, Status, Follow-up date, Counsellor notes
      sh.getRange(row, 1, 1, 20).setValues([[
        received, clean_(l.university), clean_(l.level), clean_(l.courseName), clean_(l.name),
        "'+91" + String(l.phone || '').replace(/\D/g, '').slice(-10),
        '', clean_(l.qualification), '', clean_(l.start), '', clean_(other),
        clean_(t.utm_term || (t.gclid ? 'Google Ads' : 'Website / direct')),
        clean_(t.utm_content || ''), 'Google', clean_(l.leadId), '', 'New - not called', '', '',
      ]]);
      // AC-AF: Email, Campaign, Form ID, Consent
      sh.getRange(row, 29, 1, 4).setValues([['', clean_(t.utm_campaign || ''), 'Website', 'Yes']]);
      rememberPhone_(phone10);
    } finally {
      lock.releaseLock();
    }
    alertWebsiteLead_(l);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: 'server' });
  }
}

/** Phones saved in the last 24 hours, kept as a small JSON map in script properties. */
function recentPhones_() {
  var raw = PropertiesService.getScriptProperties().getProperty('RECENT_PHONES');
  var map = {};
  try { map = raw ? JSON.parse(raw) : {}; } catch (e) { map = {}; }
  var now = Date.now();
  Object.keys(map).forEach(function (k) { if (now - map[k] > DUPLICATE_WINDOW_MS) delete map[k]; });
  return map;
}

function isRecentPhone_(phone10) {
  return phone10.length === 10 && Object.prototype.hasOwnProperty.call(recentPhones_(), phone10);
}

function rememberPhone_(phone10) {
  if (phone10.length !== 10) return;
  var map = recentPhones_();
  map[phone10] = Date.now();
  PropertiesService.getScriptProperties().setProperty('RECENT_PHONES', JSON.stringify(map));
}

/** Run once from the editor: creates the shared secret (or shows the existing one). */
function createWebhookSecret() {
  var props = PropertiesService.getScriptProperties();
  var secret = props.getProperty('LEAD_WEBHOOK_SECRET');
  if (!secret) {
    secret = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '');
    props.setProperty('LEAD_WEBHOOK_SECRET', secret);
  }
  Logger.log('LEAD_WEBHOOK_SECRET=' + secret);
}

/** Emails the counsellors listed in the ALERT_EMAILS script property, like the Meta sync does. */
function alertWebsiteLead_(l) {
  try {
    var to = PropertiesService.getScriptProperties().getProperty('ALERT_EMAILS');
    if (!to) return;
    var subject = 'New Google Ads lead: ' + (l.courseName || '') + ' - call within 15 minutes';
    var body = [
      'A student filled the form on the Amity website (Google Ads).',
      '',
      'Name: ' + (l.name || ''),
      'Phone: +91 ' + String(l.phone || '').replace(/\D/g, '').slice(-10),
      'Programme: ' + (l.university || '') + ' ' + (l.courseName || '') + (l.specialisation ? ' (' + l.specialisation + ')' : ''),
      'Qualification: ' + (l.qualification || ''),
      '',
      'Update the row in the "' + GOOGLE_LEADS_TAB + '" tab after the call.',
    ].join('\n');
    MailApp.sendEmail(to, subject, body);
  } catch (err) {
    // An email failure must never lose the lead; the row is already saved.
  }
}

/** Stops spreadsheet formula injection from form text. */
function clean_(v) {
  v = String(v == null ? '' : v).slice(0, 300);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
