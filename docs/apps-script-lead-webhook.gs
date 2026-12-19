/**
 * Website leads (successmentorix.com) -> the right tab in this spreadsheet.
 *
 *   Google Ads click (lead.channel = "google_ads", or a gclid/gbraid/wbraid) -> "Google Leads"
 *   Any other student enquiry (free: direct, search, social, links)        -> "Website Student Leads"
 *   Partner programme enquiry (lead.kind = "partner")                        -> "Website Partner Leads"
 *
 * The Dashboard reads none of the website tabs, so free leads and partners never count as ad leads.
 *
 * Lives in the Apps Script project bound to the Leads spreadsheet (Extensions > Apps Script).
 * Setup, once:
 * 1. Pick createWebhookSecret in the function menu and click Run. It saves a random secret as the
 * LEAD_WEBHOOK_SECRET script property and prints it in the Execution log. Put that value in the
 * website's LEAD_WEBHOOK_SECRET.
 * 2. Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone.
 * 3. Copy the web app URL (ends in /exec) into the website's LEAD_WEBHOOK_URL.
 * After editing this file, use Deploy > Manage deployments > Edit > New version, so the same URL
 * serves the new code.
 *
 * "Google Leads" and "Website Student Leads" have the same 33 columns as "Leads". This script writes
 * only the input columns (A-T and AC-AF).
 */
var GOOGLE_LEADS_TAB = 'Google Leads';
var WEBSITE_STUDENT_TAB = 'Website Student Leads';
var WEBSITE_PARTNER_TAB = 'Website Partner Leads';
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
    if (l.kind === 'partner') return out(savePartnerLead_(l));
    return out(saveStudentLead_(l));
  } catch (err) {
    return out({ ok: false, error: 'server' });
  }
}
/** True only for a visit from a Google Ads click. Older site builds send no channel field. */
function isGoogleAdsLead_(l) {
  var t = l.tracking || {};
  if (l.channel) return l.channel === 'google_ads';
  return !!(t.gclid || t.gbraid || t.wbraid);
}
/** Next free row = first row after the last filled cell in the given column (formula columns may
 *  be filled further down, so getLastRow() can point past the real data). */
function nextRow_(sh, col) {
  var ids = sh.getRange(col + '2:' + col + sh.getMaxRows()).getValues();
  var row = 2;
  for (var i = ids.length - 1; i >= 0; i--) {
    if (ids[i][0] !== '') { row = i + 3; break; }
  }
  if (row > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 500);
  return row;
}
function saveStudentLead_(l) {
  var t = l.tracking || {};
  var paid = isGoogleAdsLead_(l);
  var tab = paid ? GOOGLE_LEADS_TAB : WEBSITE_STUDENT_TAB;
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sh = SpreadsheetApp.getActive().getSheetByName(tab);
    if (!sh) return { ok: false, error: 'no tab' };
    // Duplicate check: the website's own limit is per server copy, so this is the reliable one.
    var phone10 = String(l.phone || '').replace(/\D/g, '').slice(-10);
    if (isRecentPhone_(phone10)) return { ok: true, duplicate: true };
    var row = nextRow_(sh, 'P');
    var received = Utilities.formatDate(new Date(l.receivedAt || new Date()), 'Asia/Kolkata', 'dd-MMM HH:mm');
    var other = [
      l.specialisation ? 'Specialisation: ' + l.specialisation : '',
      l.otpVerified ? 'Mobile verified by OTP' : '',
      t.gclid ? 'gclid: ' + t.gclid : '',
      t.gbraid ? 'gbraid: ' + t.gbraid : '',
      t.wbraid ? 'wbraid: ' + t.wbraid : '',
      t.utm_source ? 'Source: ' + t.utm_source + (t.utm_medium ? ' / ' + t.utm_medium : '') : '',
      l.page ? 'Page: ' + l.page : (t.landing ? 'Page: ' + t.landing : ''),
    ].filter(String).join(' | ');
    // A-T: Received, University, Level, Course, Name, Phone, City, Qualification, Preferred university,
    // Planning to start, Budget fit, Other answers, Ad name, Ad set, Platform, Lead ID,
    // Called within 15 min?, Status, Follow-up date, Counsellor notes
    sh.getRange(row, 1, 1, 20).setValues([[
      received, clean_(l.university), clean_(l.level), clean_(l.courseName), clean_(l.name),
      "'+91" + phone10,
      '', clean_(l.qualification), '', clean_(l.start), '', clean_(other),
      clean_(t.utm_term || (paid ? 'Google Ads' : 'Website / direct')),
      clean_(t.utm_content || ''), paid ? 'Google' : 'Website (free)', clean_(l.leadId), '', 'New - not called', '', '',
    ]]);
    // AC-AF: Email, Campaign, Form ID, Consent
    sh.getRange(row, 29, 1, 4).setValues([['', clean_(t.utm_campaign || ''), 'Website', 'Yes']]);
    rememberPhone_(phone10);
  } finally {
    lock.releaseLock();
  }
  alertWebsiteLead_(l, tab, paid);
  return { ok: true };
}
/** Partner programme enquiry. Columns: Received, Name, Phone, Email, Organisation, City,
 *  What they do, Page, Lead ID, Status, Follow-up date, Notes, Assigned to, Repeat phone? */
function savePartnerLead_(l) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sh = SpreadsheetApp.getActive().getSheetByName(WEBSITE_PARTNER_TAB);
    if (!sh) return { ok: false, error: 'no tab' };
    var phone10 = String(l.phone || '').replace(/\D/g, '').slice(-10);
    if (isRecentPhone_('P' + phone10)) return { ok: true, duplicate: true };
    var row = nextRow_(sh, 'I');
    var earlier = sh.getRange('C2:C' + Math.max(row - 1, 2)).getValues().some(function (r) {
      return String(r[0]).replace(/\D/g, '').slice(-10) === phone10;
    });
    var received = Utilities.formatDate(new Date(l.receivedAt || new Date()), 'Asia/Kolkata', 'dd-MMM HH:mm');
    sh.getRange(row, 1, 1, 14).setValues([[
      received, clean_(l.name), "'+91" + phone10, clean_(l.email), clean_(l.organisation), clean_(l.city),
      clean_(l.partnerType), clean_(l.page), clean_(l.leadId), 'New - not called', '', '', '', earlier ? 'Yes' : 'No',
    ]]);
    rememberPhone_('P' + phone10);
  } finally {
    lock.releaseLock();
  }
  alertPartnerLead_(l);
  return { ok: true };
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
function isRecentPhone_(key) {
  return key.replace(/^P/, '').length === 10 && Object.prototype.hasOwnProperty.call(recentPhones_(), key);
}
function rememberPhone_(key) {
  if (key.replace(/^P/, '').length !== 10) return;
  var map = recentPhones_();
  map[key] = Date.now();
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
function alertWebsiteLead_(l, tab, paid) {
  try {
    var to = PropertiesService.getScriptProperties().getProperty('ALERT_EMAILS');
    if (!to) return;
    var subject = (paid ? 'New Google Ads lead: ' : 'New website lead (free): ') + (l.courseName || '') + ' - call within 15 minutes';
    var body = [
      paid ? 'A student filled the form on the website after clicking a Google ad.' : 'A student filled the form on successmentorix.com (not from an ad).',
      '',
      'Name: ' + (l.name || ''),
      'Phone: +91 ' + String(l.phone || '').replace(/\D/g, '').slice(-10),
      'Programme: ' + (l.university || '') + ' ' + (l.courseName || '') + (l.specialisation ? ' (' + l.specialisation + ')' : ''),
      'Qualification: ' + (l.qualification || ''),
      '',
      'Update the row in the "' + tab + '" tab after the call.',
    ].join('\n');
    MailApp.sendEmail(to, subject, body);
  } catch (err) {
    // An email failure must never lose the lead; the row is already saved.
  }
}
function alertPartnerLead_(l) {
  try {
    var to = PropertiesService.getScriptProperties().getProperty('ALERT_EMAILS');
    if (!to) return;
    var body = [
      'Someone asked to join the partner programme on successmentorix.com.',
      '',
      'Name: ' + (l.name || ''),
      'Phone: +91 ' + String(l.phone || '').replace(/\D/g, '').slice(-10),
      'Organisation: ' + (l.organisation || '') + ', ' + (l.city || ''),
      'What they do: ' + (l.partnerType || ''),
      'Email: ' + (l.email || '-'),
      '',
      'Update the row in the "' + WEBSITE_PARTNER_TAB + '" tab after the call.',
    ].join('\n');
    MailApp.sendEmail(to, 'New partner enquiry: ' + (l.organisation || ''), body);
  } catch (err) {
    // An email failure must never lose the enquiry; the row is already saved.
  }
}
/** Stops spreadsheet formula injection from form text. */
function clean_(v) {
  v = String(v == null ? '' : v).slice(0, 300);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
