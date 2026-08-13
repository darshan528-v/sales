/**
 * charts.js — All Chart.js visualizations
 * Charts: Monthly Revenue Trend, Category Sales, Top Products,
 *         Region Distribution, Country Revenue, Product Radar
 */

// Store chart instances to allow re-rendering on filter change
const chartInstances = {};

const PALETTE = {
  indigo:  'rgba(99,  102, 241, 1)',
  violet:  'rgba(139, 92,  246, 1)',
  cyan:    'rgba(6,   182, 212, 1)',
  emerald: 'rgba(16,  185, 129, 1)',
  amber:   'rgba(245, 158, 11,  1)',
  rose:    'rgba(244, 63,  94,  1)',
  sky:     'rgba(14,  165, 233, 1)',
  lime:    'rgba(132, 204, 22,  1)',
  fuchsia: 'rgba(217, 70,  239, 1)',
  teal:    'rgba(20,  184, 166, 1)',
};

const PALETTE_ALPHA = (color, a = 0.25) => color.replace(', 1)', `, ${a})`);

const gridColor  = 'rgba(255,255,255,0.07)';
const tickColor  = 'rgba(255,255,255,0.5)';
const labelColor = 'rgba(255,255,255,0.75)';

const baseOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: { color: labelColor, font: { family: 'Inter', size: 12 }, padding: 16 }
    },
    tooltip: {
      backgroundColor: 'rgba(15,15,35,0.95)',
      titleColor: '#fff',
      bodyColor: 'rgba(255,255,255,0.75)',
      borderColor: 'rgba(99,102,241,0.4)',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 8,
    }
  },
  scales: {
    x: {
      grid: { color: gridColor },
      ticks: { color: tickColor, font: { family: 'Inter', size: 11 } }
    },
    y: {
      grid: { color: gridColor },
      ticks: { color: tickColor, font: { family: 'Inter', size: 11 } }
    }
  }
};

function destroyChart(id) {
  if (chartInstances[id]) {
    chartInstances[id].destroy();
    delete chartInstances[id];
  }
}

// ── 1. Monthly Revenue Trend ─────────────────────────────────────────────────
function renderMonthlyRevenue(data) {
  destroyChart('monthlyRevenue');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const monthly = Array(12).fill(0);
  data.forEach(r => { monthly[r.month] += r.revenue; });

  const ctx = document.getElementById('chart-monthly')?.getContext('2d');
  if (!ctx) return;

  chartInstances.monthlyRevenue = new Chart(ctx, {
    type: 'line',
    data: {
      labels: months,
      datasets: [{
        label: 'Revenue ($)',
        data: monthly,
        borderColor: PALETTE.indigo,
        backgroundColor: PALETTE_ALPHA(PALETTE.indigo, 0.15),
        fill: true,
        tension: 0.4,
        pointBackgroundColor: PALETTE.indigo,
        pointBorderColor: '#fff',
        pointRadius: 5,
        pointHoverRadius: 8,
        borderWidth: 2.5,
      }]
    },
    options: {
      ...baseOptions,
      plugins: {
        ...baseOptions.plugins,
        legend: { display: false },
        tooltip: {
          ...baseOptions.plugins.tooltip,
          callbacks: { label: ctx => ' $' + ctx.parsed.y.toLocaleString('en', {maximumFractionDigits:0}) }
        }
      },
      scales: {
        ...baseOptions.scales,
        y: {
          ...baseOptions.scales.y,
          ticks: {
            ...baseOptions.scales.y.ticks,
            callback: v => '$' + (v >= 1000 ? (v/1000).toFixed(0)+'K' : v)
          }
        }
      }
    }
  });
}

// ── 2. Sales by Category ─────────────────────────────────────────────────────
function renderCategoryChart(data) {
  destroyChart('category');
  const catMap = {};
  data.forEach(r => {
    catMap[r.category] = (catMap[r.category] || 0) + r.revenue;
  });
  const sorted = Object.entries(catMap).sort((a,b) => b[1]-a[1]);
  const labels = sorted.map(e => e[0]);
  const values = sorted.map(e => e[1]);
  const colors = [PALETTE.indigo, PALETTE.violet, PALETTE.cyan, PALETTE.emerald, PALETTE.amber];

  const ctx = document.getElementById('chart-category')?.getContext('2d');
  if (!ctx) return;

  chartInstances.category = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Revenue ($)',
        data: values,
        backgroundColor: colors.map(c => PALETTE_ALPHA(c, 0.75)),
        borderColor: colors,
        borderWidth: 1.5,
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      ...baseOptions,
      indexAxis: 'y',
      plugins: { ...baseOptions.plugins, legend: { display: false } },
      scales: {
        x: { ...baseOptions.scales.x,
          ticks: { ...baseOptions.scales.x.ticks, callback: v => '$'+(v>=1000?(v/1000).toFixed(0)+'K':v) }
        },
        y: { ...baseOptions.scales.y }
      }
    }
  });
}

// ── 3. Top 10 Products by Revenue ────────────────────────────────────────────
function renderTopProducts(data) {
  destroyChart('topProducts');
  const prodMap = {};
  data.forEach(r => {
    prodMap[r.product] = (prodMap[r.product] || 0) + r.revenue;
  });
  const top10 = Object.entries(prodMap).sort((a,b) => b[1]-a[1]).slice(0,10);
  const labels = top10.map(e => e[0]);
  const values = top10.map(e => e[1]);

  const ctx = document.getElementById('chart-products')?.getContext('2d');
  if (!ctx) return;

  const gradient = ctx.createLinearGradient(0,0,0,300);
  gradient.addColorStop(0, PALETTE_ALPHA(PALETTE.violet, 0.9));
  gradient.addColorStop(1, PALETTE_ALPHA(PALETTE.indigo, 0.4));

  chartInstances.topProducts = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Revenue ($)',
        data: values,
        backgroundColor: gradient,
        borderColor: PALETTE.violet,
        borderWidth: 1.5,
        borderRadius: 8,
        borderSkipped: false,
      }]
    },
    options: {
      ...baseOptions,
      plugins: { ...baseOptions.plugins, legend: { display: false } },
      scales: {
        x: {
          ...baseOptions.scales.x,
          ticks: { ...baseOptions.scales.x.ticks, maxRotation: 35, minRotation: 20 }
        },
        y: {
          ...baseOptions.scales.y,
          ticks: { ...baseOptions.scales.y.ticks, callback: v => '$'+(v>=1000?(v/1000).toFixed(0)+'K':v) }
        }
      }
    }
  });
}

// ── 4. Sales by Region (Doughnut) ────────────────────────────────────────────
function renderRegionChart(data) {
  destroyChart('region');
  const regionMap = {};
  data.forEach(r => { regionMap[r.region] = (regionMap[r.region] || 0) + r.revenue; });
  const labels = Object.keys(regionMap);
  const values = Object.values(regionMap);
  const colors = [PALETTE.indigo, PALETTE.cyan, PALETTE.emerald, PALETTE.rose];

  const ctx = document.getElementById('chart-region')?.getContext('2d');
  if (!ctx) return;

  chartInstances.region = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: colors.map(c => PALETTE_ALPHA(c, 0.85)),
        borderColor: colors,
        borderWidth: 2,
        hoverOffset: 12,
      }]
    },
    options: {
      ...baseOptions,
      cutout: '65%',
      scales: { x: { display: false }, y: { display: false } },
      plugins: {
        ...baseOptions.plugins,
        legend: {
          position: 'bottom',
          labels: { color: labelColor, font: { family: 'Inter', size: 12 }, padding: 20, usePointStyle: true }
        },
        tooltip: {
          ...baseOptions.plugins.tooltip,
          callbacks: {
            label: ctx => {
              const total = ctx.dataset.data.reduce((a,b) => a+b, 0);
              const pct = ((ctx.parsed / total)*100).toFixed(1);
              return ` $${ctx.parsed.toLocaleString('en',{maximumFractionDigits:0})} (${pct}%)`;
            }
          }
        }
      }
    }
  });
}

// ── 5. Revenue by Country ────────────────────────────────────────────────────
function renderCountryChart(data) {
  destroyChart('country');
  const countryMap = {};
  data.forEach(r => { countryMap[r.country] = (countryMap[r.country] || 0) + r.revenue; });
  const sorted = Object.entries(countryMap).sort((a,b) => b[1]-a[1]);
  const labels = sorted.map(e => e[0]);
  const values = sorted.map(e => e[1]);

  const ctx = document.getElementById('chart-country')?.getContext('2d');
  if (!ctx) return;

  const barColors = [PALETTE.cyan, PALETTE.emerald, PALETTE.sky, PALETTE.teal, PALETTE.indigo,
                     PALETTE.violet, PALETTE.fuchsia, PALETTE.rose, PALETTE.amber, PALETTE.lime,
                     PALETTE.cyan, PALETTE.emerald];

  chartInstances.country = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Revenue ($)',
        data: values,
        backgroundColor: barColors.map(c => PALETTE_ALPHA(c, 0.75)),
        borderColor: barColors,
        borderWidth: 1.5,
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      ...baseOptions,
      plugins: { ...baseOptions.plugins, legend: { display: false } },
      scales: {
        x: {
          ...baseOptions.scales.x,
          ticks: { ...baseOptions.scales.x.ticks, maxRotation: 35 }
        },
        y: {
          ...baseOptions.scales.y,
          ticks: { ...baseOptions.scales.y.ticks, callback: v => '$'+(v>=1000?(v/1000).toFixed(0)+'K':v) }
        }
      }
    }
  });
}

// ── 6. Product Category Radar ────────────────────────────────────────────────
function renderRadarChart(data) {
  destroyChart('radar');
  const catMetrics = {};
  data.forEach(r => {
    if (!catMetrics[r.category]) catMetrics[r.category] = { revenue:0, orders:0, qty:0 };
    catMetrics[r.category].revenue += r.revenue;
    catMetrics[r.category].orders  += 1;
    catMetrics[r.category].qty     += r.quantity;
  });

  const cats    = Object.keys(catMetrics);
  const revenue = cats.map(c => catMetrics[c].revenue);
  const orders  = cats.map(c => catMetrics[c].orders);
  const qty     = cats.map(c => catMetrics[c].qty);

  // Normalize each metric 0-100
  const norm = arr => { const mx = Math.max(...arr); return arr.map(v => mx ? (v/mx*100) : 0); };

  const ctx = document.getElementById('chart-radar')?.getContext('2d');
  if (!ctx) return;

  chartInstances.radar = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: cats,
      datasets: [
        {
          label: 'Revenue',
          data: norm(revenue),
          borderColor: PALETTE.indigo,
          backgroundColor: PALETTE_ALPHA(PALETTE.indigo, 0.2),
          pointBackgroundColor: PALETTE.indigo,
          borderWidth: 2,
        },
        {
          label: 'Orders',
          data: norm(orders),
          borderColor: PALETTE.cyan,
          backgroundColor: PALETTE_ALPHA(PALETTE.cyan, 0.2),
          pointBackgroundColor: PALETTE.cyan,
          borderWidth: 2,
        },
        {
          label: 'Units Sold',
          data: norm(qty),
          borderColor: PALETTE.emerald,
          backgroundColor: PALETTE_ALPHA(PALETTE.emerald, 0.2),
          pointBackgroundColor: PALETTE.emerald,
          borderWidth: 2,
        }
      ]
    },
    options: {
      ...baseOptions,
      scales: {
        r: {
          grid:        { color: gridColor },
          angleLines:  { color: gridColor },
          pointLabels: { color: labelColor, font: { family: 'Inter', size: 12 } },
          ticks:       { color: tickColor, backdropColor: 'transparent', stepSize: 25 }
        }
      },
      plugins: {
        ...baseOptions.plugins,
        tooltip: {
          ...baseOptions.plugins.tooltip,
          callbacks: { label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.r.toFixed(1)}%` }
        }
      }
    }
  });
}

/**
 * Master render — called after filters update the dataset.
 */
function renderAllCharts(data) {
  renderMonthlyRevenue(data);
  renderCategoryChart(data);
  renderTopProducts(data);
  renderRegionChart(data);
  renderCountryChart(data);
  renderRadarChart(data);
}
