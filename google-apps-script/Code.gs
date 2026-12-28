/**
 * Google Apps Script Web App for Vicky Sharma's Portfolio Contact Form.
 *
 * Setup:
 * 1. Open your Google Sheet -> Extensions -> Apps Script
 * 2. Paste this entire file into Code.gs
 * 3. Create a tab named "Contact" (or let this script auto-create it)
 * 4. Click Deploy -> New deployment -> Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL into GOOGLE_APPS_SCRIPT_URL in .env.local and Vercel.
 */

function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents || "{}");
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Contact");

    if (!sheet) {
      sheet = ss.insertSheet("Contact");
      sheet.appendRow(["Timestamp", "Name", "Email", "Subject", "Message"]);
    }

    sheet.appendRow([
      new Date().toISOString(),
      payload.name || "",
      payload.email || "",
      payload.subject || "",
      payload.message || "",
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
