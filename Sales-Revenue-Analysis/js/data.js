/**
 * data.js — CSV loading & data cleaning logic
 * Loads Sales_Data.csv via PapaParse, cleans data, exposes cleanData globally.
 */

let rawData = [];
let cleanData = [];

/**
 * Load and parse the CSV file, then trigger the app initialisation.
 */
function loadCSV() {
  Papa.parse('Sales_Data.csv', {
    download: true,
    header: true,
    skipEmptyLines: true,
    complete: function (results) {
      rawData = results.data;
      cleanData = cleanAndProcess(rawData);
      // Fire a custom event so other modules know data is ready
      document.dispatchEvent(new CustomEvent('dataReady', { detail: cleanData }));
    },
    error: function (err) {
      console.error('PapaParse error:', err);
      showLoadError();
    }
  });
}

/**
 * Handle user file uploads (CSV or Excel)
 */
function handleFileUpload(file) {
  if (!file) return;
  const name = file.name.toLowerCase();
  if (name.endsWith('.csv')) {
    // Parse CSV file via PapaParse
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: function(results) {
        rawData = results.data;
        cleanData = cleanAndProcess(rawData);
        document.dispatchEvent(new CustomEvent('dataReady', { detail: cleanData }));
      },
      error: function(err) {
        console.error('CSV parse error:', err);
        showLoadError();
      }
    });
  } else if (name.endsWith('.xlsx') || name.endsWith('.xls')) {
    const reader = new FileReader();
    reader.onload = function(e) {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const json = XLSX.utils.sheet_to_json(worksheet, { defval: '' });
        rawData = json;
        cleanData = cleanAndProcess(rawData);
        document.dispatchEvent(new CustomEvent('dataReady', { detail: cleanData }));
      } catch (err) {
        console.error('Excel parse error:', err);
        showLoadError();
      }
    };
    reader.readAsArrayBuffer(file);
  } else {
    alert('Unsupported file type. Please upload a CSV or Excel file.');
  }
}

/**
 * Clean and process the raw parsed rows.
 * - Trims whitespace from string fields
 * - Parses numeric fields; drops rows with invalid/missing values
 * - Recalculates Revenue = Quantity × Unit Price
 * - Removes obvious duplicates (same Order ID)
 * - Parses Order Date to a proper Date object
 */
function cleanAndProcess(rows) {
  const seen = new Set();
  const cleaned = [];

  rows.forEach((row, idx) => {
    // Trim all string fields
    const orderId     = (row['Order ID']      || '').trim();
    const orderDateRaw= (row['Order Date']    || '').trim();
    const customer    = (row['Customer Name'] || '').trim();
    const product     = (row['Product']       || '').trim();
    const category    = (row['Category']      || '').trim();
    const region      = (row['Region']        || '').trim();
    const country     = (row['Country']       || '').trim();

    // Parse numerics
    const quantity  = parseFloat(row['Quantity']   || '');
    const unitPrice = parseFloat(row['Unit Price'] || '');

    // Validate required fields
    if (!orderId || !orderDateRaw || !customer || !product || !category || !region || !country) return;
    if (isNaN(quantity) || quantity <= 0) return;
    if (isNaN(unitPrice) || unitPrice <= 0) return;

    // Deduplicate by Order ID
    if (seen.has(orderId)) return;
    seen.add(orderId);

    // Parse date
    const orderDate = new Date(orderDateRaw);
    if (isNaN(orderDate.getTime())) return;

    // Recalculate revenue
    const revenue = parseFloat((quantity * unitPrice).toFixed(2));

    cleaned.push({
      orderId,
      orderDate,
      orderDateRaw,
      customer,
      product,
      category,
      region,
      country,
      quantity,
      unitPrice,
      revenue,
      month: orderDate.getMonth(),       // 0-based
      monthName: orderDate.toLocaleString('default', { month: 'short' }),
      year: orderDate.getFullYear(),
    });
  });

  return cleaned;
}

function showLoadError() {
  const main = document.getElementById('main-content');
  if (main) {
    main.innerHTML = `<div class="load-error">
      <h2>⚠️ Could not load Sales_Data.csv</h2>
      <p>Make sure you are opening this project via a local server or directly from the folder.<br>
      Some browsers block file:// CSV requests. Try using VS Code Live Server or Python's http.server.</p>
    </div>`;
  }
}

// Kick off on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  // Default load (packaged CSV) — still useful as a sample dataset
  loadCSV();

  // Wire file input for user imports
  const fileInput = document.getElementById('file-input');
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) handleFileUpload(f);
    });
  }
});
