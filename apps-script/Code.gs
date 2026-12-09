/**
 * PaperScan Hub: orders backend (Google Apps Script, free with Google Workspace).
 *
 * What it does
 *  - Saves every booking from paperscannhub.com into the "Orders" tab of this Google Sheet.
 *  - Lets the PaperScan Hub admin app (paperscannhub.com/admin) list and update orders,
 *    but only when the app sends the passcode below.
 *
 * Setup (once): see apps-script/SETUP.md in the website repo.
 */

// 1) Change this to your own passcode before deploying. Keep it private.
//    The admin app stays locked while it still says CHANGE-ME.
const ADMIN_PASSCODE = 'CHANGE-ME';

const SHEET_NAME = 'Orders';
const HEADERS = [
  'id', 'created', 'name', 'email', 'phone', 'service', 'quantity', 'deadline', 'notes',
  'status', 'price', 'paid', 'checks_total', 'checks_used', 'source', 'updated'
];
const STATUSES = ['New', 'Contacted', 'Paid', 'In progress', 'Delivered', 'Cancelled'];
const EDITABLE = {
  name: 'text', email: 'text', phone: 'text', service: 'text', deadline: 'text', notes: 'text',
  status: 'status', quantity: 'number', price: 'number', paid: 'number',
  checks_total: 'number', checks_used: 'number'
};

function doGet() {
  return json_({ ok: true, service: 'PaperScan Hub orders' });
}

function doPost(e) {
  let body;
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return json_({ ok: false, error: 'bad_request' });
  }
  const action = body.action || 'order';

  // Public: the website's booking form.
  if (action === 'order') return json_(createOrder_(body, 'website'));

  // Everything else needs the passcode.
  if (ADMIN_PASSCODE === 'CHANGE-ME' || String(body.key || '') !== ADMIN_PASSCODE) {
    return json_({ ok: false, error: 'unauthorized' });
  }
  if (action === 'list') return json_({ ok: true, orders: listOrders_() });
  if (action === 'add') return json_(createOrder_(body, 'manual'));
  if (action === 'update') return json_(updateOrder_(String(body.id || ''), body.fields || {}));
  return json_({ ok: false, error: 'unknown_action' });
}

// ---------- orders ----------

function createOrder_(d, source) {
  if (d._honey) return { ok: true };                       // spam bot filled the hidden field
  const name = clean_(d.name, 120);
  const email = clean_(d.email, 160);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: 'invalid' };

  const service = clean_(d.service, 120);
  const quantity = Math.max(1, Math.min(100, parseInt(d.quantity, 10) || 1));
  const unit = parseFloat((service.match(/\$(\d+(?:\.\d+)?)/) || [])[1] || '0');
  const perOrder = /semester/i.test(service) ? 5 : /double|draft \+ final/i.test(service) ? 2 : 1;
  const now = new Date();
  const order = {
    id: 'PS-' + Utilities.formatDate(now, Session.getScriptTimeZone(), 'yyMMdd') + '-' +
        Math.random().toString(36).slice(2, 6).toUpperCase(),
    created: now,
    name: name,
    email: email,
    phone: clean_(d.phone, 40),
    service: service,
    quantity: quantity,
    deadline: clean_(d.deadline, 60),
    notes: clean_(d.notes, 1000),
    status: 'New',
    price: Math.round(unit * quantity * 100) / 100,
    paid: 0,
    checks_total: perOrder * quantity,
    checks_used: 0,
    source: source,
    updated: now
  };

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet_().appendRow(HEADERS.map(function (h) { return order[h]; }));
  } finally {
    lock.releaseLock();
  }
  return { ok: true, order: plain_(order) };
}

function listOrders_() {
  const values = sheet_().getDataRange().getValues();
  const out = [];
  for (let r = 1; r < values.length; r++) {
    if (!values[r][0]) continue;
    const o = {};
    HEADERS.forEach(function (h, c) { o[h] = values[r][c]; });
    out.push(plain_(o));
  }
  out.sort(function (a, b) { return String(b.created).localeCompare(String(a.created)); });
  return out;
}

function updateOrder_(id, fields) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = sheet_();
    const values = sh.getDataRange().getValues();
    for (let r = 1; r < values.length; r++) {
      if (String(values[r][0]) !== id) continue;
      const row = values[r].slice();
      Object.keys(fields).forEach(function (k) {
        const kind = EDITABLE[k];
        if (!kind) return;
        let v = fields[k];
        if (kind === 'number') v = Math.max(0, Math.round((parseFloat(v) || 0) * 100) / 100);
        else if (kind === 'status') { if (STATUSES.indexOf(v) < 0) return; }
        else v = clean_(v, k === 'notes' ? 1000 : 160);
        row[HEADERS.indexOf(k)] = v;
      });
      row[HEADERS.indexOf('updated')] = new Date();
      sh.getRange(r + 1, 1, 1, HEADERS.length).setValues([row]);
      const o = {};
      HEADERS.forEach(function (h, c) { o[h] = row[c]; });
      return { ok: true, order: plain_(o) };
    }
    return { ok: false, error: 'not_found' };
  } finally {
    lock.releaseLock();
  }
}

// ---------- helpers ----------

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sh;
}

// Trim, cap the length, and stop text being read as a spreadsheet formula.
function clean_(v, max) {
  let s = String(v == null ? '' : v).trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function plain_(o) {
  const out = {};
  Object.keys(o).forEach(function (k) {
    out[k] = o[k] instanceof Date ? o[k].toISOString() : o[k];
  });
  return out;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Run this once from the editor (select "setup" then Run) to create the Orders tab.
function setup() {
  sheet_();
}
