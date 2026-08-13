/**
 * kpi.js — KPI card calculations and animated rendering
 */

/**
 * Compute KPI metrics from a dataset array.
 */
function computeKPIs(data) {
  const totalRevenue   = data.reduce((s, r) => s + r.revenue, 0);
  const totalOrders    = data.length;
  const totalQty       = data.reduce((s, r) => s + r.quantity, 0);
  const avgOrderValue  = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const uniqueProducts = new Set(data.map(r => r.product)).size;
  const uniqueCustomers= new Set(data.map(r => r.customer)).size;

  return { totalRevenue, totalOrders, totalQty, avgOrderValue, uniqueProducts, uniqueCustomers };
}

/**
 * Render the 6 KPI cards into #kpi-grid.
 */
function renderKPIs(data) {
  const kpis = computeKPIs(data);

  const cards = [
    {
      id: 'kpi-revenue',
      icon: '💰',
      label: 'Total Revenue',
      value: formatCurrency(kpis.totalRevenue),
      sub: 'Across all orders',
      color: 'indigo'
    },
    {
      id: 'kpi-orders',
      icon: '📦',
      label: 'Total Orders',
      value: kpis.totalOrders.toLocaleString(),
      sub: 'Unique transactions',
      color: 'violet'
    },
    {
      id: 'kpi-qty',
      icon: '🛒',
      label: 'Units Sold',
      value: kpis.totalQty.toLocaleString(),
      sub: 'Total quantity',
      color: 'cyan'
    },
    {
      id: 'kpi-aov',
      icon: '📊',
      label: 'Avg Order Value',
      value: formatCurrency(kpis.avgOrderValue),
      sub: 'Revenue per order',
      color: 'emerald'
    },
    {
      id: 'kpi-products',
      icon: '🏷️',
      label: 'Products',
      value: kpis.uniqueProducts.toLocaleString(),
      sub: 'Distinct products',
      color: 'amber'
    },
    {
      id: 'kpi-customers',
      icon: '👥',
      label: 'Customers',
      value: kpis.uniqueCustomers.toLocaleString(),
      sub: 'Unique buyers',
      color: 'rose'
    }
  ];

  const grid = document.getElementById('kpi-grid');
  if (!grid) return;

  grid.innerHTML = cards.map(c => `
    <div class="kpi-card kpi-${c.color}" id="${c.id}">
      <div class="kpi-icon">${c.icon}</div>
      <div class="kpi-body">
        <div class="kpi-label">${c.label}</div>
        <div class="kpi-value" data-target="${c.value}">${c.value}</div>
        <div class="kpi-sub">${c.sub}</div>
      </div>
    </div>
  `).join('');

  // Trigger entrance animation
  setTimeout(() => {
    document.querySelectorAll('.kpi-card').forEach((card, i) => {
      setTimeout(() => card.classList.add('visible'), i * 80);
    });
  }, 50);
}

function formatCurrency(val) {
  if (val >= 1_000_000) return '$' + (val / 1_000_000).toFixed(2) + 'M';
  if (val >= 1_000)     return '$' + (val / 1_000).toFixed(1) + 'K';
  return '$' + val.toFixed(2);
}
