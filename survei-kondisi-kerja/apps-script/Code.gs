/**
 * Backend penyimpanan Survei Kondisi Kerja.
 * Menulis setiap jawaban dari halaman survei (GitHub Pages) ke Google Sheet PRIVAT milik Anda.
 *
 * PASANG SEKALI:
 * 1. https://script.google.com > New project > tempel file ini menggantikan Code.gs.
 * 2. Pilih fungsi setup > Run > izinkan akses. Buka Execution log: ada link Sheet data Anda.
 * 3. Deploy > New deployment > tipe "Web app"
 *      Execute as: Me
 *      Who has access: Anyone
 *    Salin URL Web app (berakhiran /exec) ke CONFIG.ENDPOINT di index.html.
 *
 * Kalau Code.gs diubah lagi: Deploy > Manage deployments > edit > Version: New version.
 * URL /exec tetap sama.
 *
 * Yang bisa melihat data hanya pemilik Sheet (Anda). Endpoint ini hanya bisa MENULIS, tidak bisa membaca.
 */

const NAMA_SHEET = 'DATA PRIVAT - Survei Kondisi Kerja';
const TAB_JAWABAN = 'Jawaban';
const TAB_EMAIL = 'Email (terpisah)';
const MAKS_BYTE = 20000;

function setup() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty('SHEET_ID');
  let ss;
  if (id) {
    ss = SpreadsheetApp.openById(id);
  } else {
    ss = SpreadsheetApp.create(NAMA_SHEET);
    ss.getSheets()[0].setName(TAB_JAWABAN);
    ss.insertSheet(TAB_EMAIL);
    props.setProperty('SHEET_ID', ss.getId());
  }
  Logger.log('Sheet data privat: ' + ss.getUrl());
}

function doGet() {
  return ContentService.createTextOutput('Endpoint survei aktif.');
}

function doPost(e) {
  if (!e || !e.postData || !e.postData.contents || e.postData.contents.length > MAKS_BYTE) {
    return balas_('ditolak');
  }
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return balas_('ditolak');
  }
  if (!data || typeof data !== 'object' || data.website) return balas_('ok'); // honeypot bot

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID'));
    const isEmail = data._type === 'email';
    const sh = ss.getSheetByName(isEmail ? TAB_EMAIL : TAB_JAWABAN);

    const baris = {};
    // Email hanya dicatat tanggalnya (tanpa jam) supaya tidak bisa dicocokkan dengan jawaban survei.
    baris.waktu = isEmail
      ? Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd')
      : Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss');
    if (isEmail) {
      baris.email = bersih_(data.email);
    } else {
      Object.keys(data).forEach(function (k) {
        if (k === '_type' || k === 'website') return;
        if (!/^[a-z0-9_]{1,40}$/i.test(k)) return;
        baris[k] = bersih_(data[k]);
      });
    }

    let header = sh.getLastColumn() > 0 ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0] : [];
    let berubah = false;
    Object.keys(baris).forEach(function (k) {
      if (header.indexOf(k) === -1) { header.push(k); berubah = true; }
    });
    if (berubah) {
      sh.getRange(1, 1, 1, header.length).setValues([header]).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    sh.appendRow(header.map(function (h) { return h in baris ? baris[h] : ''; }));
  } finally {
    lock.releaseLock();
  }
  return balas_('ok');
}

// Cegah formula injection dan batasi panjang teks
function bersih_(v) {
  if (typeof v === 'number' && isFinite(v)) return v;
  let s = String(v == null ? '' : v).slice(0, 1000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function balas_(t) {
  return ContentService.createTextOutput(t);
}
