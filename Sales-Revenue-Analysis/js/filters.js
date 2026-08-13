/**
 * filters.js — Interactive filter / slicer logic
 * Populates dropdowns from data, applies filters, triggers re-render.
 */

let activeFilters = {
  dateFrom: '',
  dateTo:   '',
  category: '',
  region:   '',
  country:  '',
};

/**
 * Build all filter UI options from the full clean dataset.
 */
function buildFilters(data) {
  const categories = [...new Set(data.map(r => r.category))].sort();
  const regions    = [...new Set(data.map(r => r.region))].sort();
  const countries  = [...new Set(data.map(r => r.country))].sort();

  populateSelect('filter-category', categories);
  populateSelect('filter-region',   regions);
  populateSelect('filter-country',  countries);

  // Set date range min/max based on data
  const dates = data.map(r => r.orderDate);
  const minDate = new Date(Math.min(...dates));
  const maxDate = new Date(Math.max(...dates));
  setDateInput('filter-date-from', minDate, minDate);
  setDateInput('filter-date-to',   maxDate, maxDate);

  activeFilters.dateFrom = toDateStr(minDate);
  activeFilters.dateTo   = toDateStr(maxDate);

  // Attach event listeners
  document.getElementById('filter-date-from')?.addEventListener('change', onFilterChange);
  document.getElementById('filter-date-to')?.addEventListener('change', onFilterChange);
  document.getElementById('filter-category')?.addEventListener('change', onFilterChange);
  document.getElementById('filter-region')?.addEventListener('change', onFilterChange);
  document.getElementById('filter-country')?.addEventListener('change', onFilterChange);
  document.getElementById('btn-reset')?.addEventListener('click', () => resetFilters(data));
}

function populateSelect(id, options) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = '<option value="">All</option>' +
    options.map(o => `<option value="${o}">${o}</option>`).join('');
}

function setDateInput(id, value, min) {
  const el = document.getElementById(id);
  if (!el) return;
  el.value = toDateStr(value);
}

function toDateStr(d) {
  return d.toISOString().split('T')[0];
}

function onFilterChange() {
  activeFilters.dateFrom = document.getElementById('filter-date-from')?.value || '';
  activeFilters.dateTo   = document.getElementById('filter-date-to')?.value   || '';
  activeFilters.category = document.getElementById('filter-category')?.value  || '';
  activeFilters.region   = document.getElementById('filter-region')?.value    || '';
  activeFilters.country  = document.getElementById('filter-country')?.value   || '';
  applyFilters();
}

function applyFilters() {
  const from = activeFilters.dateFrom ? new Date(activeFilters.dateFrom) : null;
  const to   = activeFilters.dateTo   ? new Date(activeFilters.dateTo)   : null;
  if (to) to.setHours(23, 59, 59); // include end of day

  const filtered = cleanData.filter(r => {
    if (from && r.orderDate < from) return false;
    if (to   && r.orderDate > to)   return false;
    if (activeFilters.category && r.category !== activeFilters.category) return false;
    if (activeFilters.region   && r.region   !== activeFilters.region)   return false;
    if (activeFilters.country  && r.country  !== activeFilters.country)  return false;
    return true;
  });

  renderKPIs(filtered);
  renderAllCharts(filtered);
  renderTable(filtered);
  renderInsights(filtered);
  updateRecordCount(filtered.length);
}

function resetFilters(data) {
  const dates = data.map(r => r.orderDate);
  const minDate = new Date(Math.min(...dates));
  const maxDate = new Date(Math.max(...dates));
  document.getElementById('filter-date-from').value = toDateStr(minDate);
  document.getElementById('filter-date-to').value   = toDateStr(maxDate);
  document.getElementById('filter-category').value  = '';
  document.getElementById('filter-region').value    = '';
  document.getElementById('filter-country').value   = '';
  activeFilters = {
    dateFrom: toDateStr(minDate),
    dateTo:   toDateStr(maxDate),
    category: '', region: '', country: '',
  };
  renderKPIs(data);
  renderAllCharts(data);
  renderTable(data);
  renderInsights(data);
  updateRecordCount(data.length);
}

function updateRecordCount(count) {
  const el = document.getElementById('record-count');
  if (el) el.textContent = `${count.toLocaleString()} records`;
}
