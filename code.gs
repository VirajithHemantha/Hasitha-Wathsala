/**
 * Hasitha & Wathsala - Wedding RSVP
 * Saves every RSVP from the website into the "rsvp" tab of the Google Sheet.
 */

const SPREADSHEET_ID = "1r4PIHAqFwEjTORnrpjtHIUeloPHn2CVA8zk9b_Y-pxU";
const RSVP_SHEET_NAME = "rsvp";
const HEADERS = ["Timestamp", "Name", "Attendance", "Guests", "Wish"];

// Run this once from the editor to allow access and create the "rsvp" tab.
function setup() {
  getRsvpSheet_();
}

// Opening the /exec link in a browser shows this message.
function doGet() {
  return jsonResponse_({ ok: true, message: "RSVP service is running" });
}

// The website sends RSVPs here.
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const params = (e && e.parameter) || {};
    if (params.action !== "rsvp") {
      return jsonResponse_({ ok: false, message: "Invalid action" });
    }
    return jsonResponse_(saveRsvp_(params));
  } catch (error) {
    return jsonResponse_({ ok: false, message: String((error && error.message) || error) });
  } finally {
    lock.releaseLock();
  }
}

function saveRsvp_(params) {
  const name = cleanText_(params.name, 200);
  const wish = cleanText_(params.wish, 1000);
  const guests = Math.min(Math.max(parseInt(params.guests, 10) || 0, 0), 6);

  if (!name) {
    return { ok: false, message: "Name is required" };
  }

  // The website sends guests = 0 when the guest declines.
  const attendance = guests > 0 ? "Accepted" : "Declined";
  getRsvpSheet_().appendRow([new Date(), name, attendance, guests, wish]);

  return { ok: true, message: "RSVP saved" };
}

function getRsvpSheet_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet =
    spreadsheet.getSheetByName(RSVP_SHEET_NAME) || spreadsheet.insertSheet(RSVP_SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Trims the text and stops it from being read as a spreadsheet formula.
function cleanText_(value, maxLength) {
  const text = String(value || "").trim().slice(0, maxLength);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonResponse_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  );
}
