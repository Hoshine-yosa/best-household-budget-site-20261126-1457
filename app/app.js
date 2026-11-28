// Hearth & Ledger — the whole app: routing, rendering and every control.
// State starts from data.js and is kept in localStorage, so entries a family
// adds or marks paid survive a reload and stay on this device.
import { HOUSEHOLD, CATEGORIES, BUDGETS, TRANSACTIONS, GOALS, BILLS } from './data.js';

const KEY = 'hearth-ledger-v1';
const money = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let state;
try { state = JSON.parse(localStorage.getItem(KEY)) || null; } catch { state = null; }
if (!state || !Array.isArray(state.transactions)) {
  state = { transactions: TRANSACTIONS, goals: GOALS, bills: BILLS, budgets: BUDGETS, month: '2026-11' };
}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode: keep it in memory */ } };

const spentByCat = (month) => {
  const out = {};
  for (const t of state.transactions) if (t.date.startsWith(month)) out[t.category] = (out[t.category] || 0) + t.amount;
  return out;
};
const monthLabel = (m) => new Date(m + '-01T00:00:00').toLocaleString('en-US', { month: 'long', year: 'numeric' });

const view = document.getElementById('view');
const nav = () => {
  const page = (location.hash || '#/').replace(/^#\//, '').split('/')[0] || 'dashboard';
  document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === page));
  return page;
};

function dashboard() {
  const spent = spentByCat(state.month);
  const total = Object.values(spent).reduce((a, b) => a + b, 0);
  const left = HOUSEHOLD.income - total;
  const budgetTotal = state.budgets.reduce((a, b) => a + b.limit, 0);
  const cats = Object.entries(spent).sort((a, b) => b[1] - a[1]);
  let acc = 0; const stops = cats.map(([c, v]) => { const s = `${CATEGORIES[c]} ${(acc / total * 100).toFixed(1)}% ${(acc + v) / total * 100}%`; acc += v; return s; });
  const upcoming = state.bills.filter((b) => !b.paid);
  const upcomingTotal = upcoming.reduce((a, b) => a + b.amount, 0);
  const top = state.budgets.map((b) => ({ ...b, spent: spent[b.category] || 0 })).sort((a, b) => b.spent / b.limit - a.spent / a.limit).slice(0, 3);
  const over = top.filter((b) => b.spent > b.limit);
  view.innerHTML = `<h1>November at a glance</h1>
  <p class="muted">${esc(HOUSEHOLD.name)} · ${monthLabel(state.month)} · take-home pay ${money(HOUSEHOLD.income)} a month</p>
  <div class="grid cols-3">
    <section class="card stat"><div class="lbl">Spent so far</div><div class="num">${money(total)}</div><div class="muted">of ${money(budgetTotal)} budgeted</div></section>
    <section class="card stat"><div class="lbl">Left to spend</div><div class="num ${left < 0 ? 'bad' : 'good'}">${money(left)}</div><div class="muted">${(left / HOUSEHOLD.income * 100).toFixed(0)}% of pay still in the pot</div></section>
    <section class="card stat"><div class="lbl">Bills still to pay</div><div class="num">${money(upcomingTotal)}</div><div class="muted">${upcoming.length} unpaid · next: ${upcoming[0] ? esc(upcoming[0].name) + ' ' + esc(upcoming[0].due) : 'none'}</div></section>
  </div>
  <div class="grid cols-2" style="margin-top:1rem">
    <section class="card"><h2>Where the money went</h2>
      <div class="flex"><div class="donut" style="background:conic-gradient(${stops.join(', ')})"></div>
      <ul class="legend">${cats.map(([c, v]) => `<li><span><span class="dot" style="background:${CATEGORIES[c]}"></span>${c}</span><b>${money(v)}</b></li>`).join('')}</ul></div>
      <p><a href="#/transactions">See every transaction →</a></p></section>
    <section class="card"><h2>Budgets to watch</h2>
      ${top.map((b) => { const pct = Math.min(100, b.spent / b.limit * 100); const cls = b.spent > b.limit ? 'over' : pct >= 85 ? 'near' : '';
        return `<div class="row"><span>${b.category}</span><span>${money(b.spent)} of ${money(b.limit)}</span></div><div class="bar ${cls}"><i style="width:${pct}%"></i></div>`; }).join('')}
      ${over.length ? `<p class="bad">⚠ ${over.map((b) => b.category).join(', ')} ${over.length > 1 ? 'are' : 'is'} over budget.</p>` : '<p class="good">Nothing over budget yet — nice going.</p>'}
      <p><a href="#/budgets">Adjust a budget →</a></p></section>
  </div>
  <section class="card" style="margin-top:1rem"><h2>Latest spending</h2>${txTable(state.transactions.filter((t) => t.date.startsWith(state.month)).slice(-5).reverse(), false)}
  <p><a href="#/transactions">All transactions →</a> · <a href="#/goals">Savings goals →</a></p></section>`;
}

function txTable(rows, deletable) {
  if (!rows.length) return '<p class="muted">No transactions match.</p>';
  return `<table><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th>${deletable ? '<th></th>' : ''}</tr></thead><tbody>
  ${rows.map((t) => `<tr><td>${t.date.slice(5)}</td><td>${esc(t.desc)}</td><td>${t.category}</td><td class="num">${money(t.amount)}</td>${deletable ? `<td><button class="danger" data-del="${t.id}">Delete</button></td>` : ''}</tr>`).join('')}
  </tbody></table>`;
}

function transactions() {
  const cats = ['All', ...Object.keys(CATEGORIES)];
  view.innerHTML = `<h1>Transactions</h1>
  <p class="muted">${state.transactions.length} entries · November and October 2026 · newest first</p>
  <section class="card"><h2>Add a transaction</h2>
    <form id="addTx" class="formgrid">
      <div><label for="f-date">Date</label><input id="f-date" type="date" value="2026-11-27" required></div>
      <div><label for="f-cat">Category</label><select id="f-cat">${Object.keys(CATEGORIES).map((c) => `<option>${c}</option>`).join('')}</select></div>
      <div><label for="f-desc">What was it?</label><input id="f-desc" placeholder="e.g. GreenMart weekly shop" required maxlength="80"></div>
      <div><label for="f-amt">Amount ($)</label><input id="f-amt" type="number" min="0.01" step="0.01" placeholder="0.00" required></div>
      <div><button type="submit">Add to the ledger</button></div>
    </form><p id="txMsg" class="muted" role="status"></p></section>
  <section class="card" style="margin-top:1rem"><h2>All spending</h2>
    <div class="flex"><label>Category <select id="f-filter">${cats.map((c) => `<option>${c}</option>`).join('')}</select></label>
    <label>Search <input id="f-search" type="search" placeholder="e.g. GreenMart"></label></div>
    <div id="txList" style="margin-top:.6rem"></div></section>`;
  const list = () => {
    const f = document.getElementById('f-filter').value, q = document.getElementById('f-search').value.toLowerCase();
    const rows = state.transactions.filter((t) => (f === 'All' || t.category === f) && t.desc.toLowerCase().includes(q))
      .sort((a, b) => b.date.localeCompare(a.date));
    document.getElementById('txList').innerHTML = txTable(rows, true);
  };
  document.getElementById('f-filter').addEventListener('change', list);
  document.getElementById('f-search').addEventListener('input', list);
  document.getElementById('addTx').addEventListener('submit', (e) => {
    e.preventDefault();
    const amount = Number(document.getElementById('f-amt').value);
    if (!amount || amount <= 0) { document.getElementById('txMsg').textContent = 'Enter an amount above $0.'; return; }
    state.transactions.push({ id: Math.max(0, ...state.transactions.map((t) => t.id)) + 1, date: document.getElementById('f-date').value,
      desc: document.getElementById('f-desc').value.trim(), category: document.getElementById('f-cat').value, amount });
    save(); e.target.reset(); document.getElementById('f-date').value = '2026-11-27';
    document.getElementById('txMsg').textContent = 'Added — the dashboard totals already include it.';
    list();
  });
  list();
}

function budgets() {
  const spent = spentByCat(state.month);
  view.innerHTML = `<h1>Budgets — ${monthLabel(state.month)}</h1>
  <p class="muted">Tap a monthly limit to change it; the bars update at once and your limits are saved on this device.</p>
  <div class="grid cols-2">${state.budgets.map((b) => {
    const s = spent[b.category] || 0, pct = Math.min(100, s / b.limit * 100);
    const cls = s > b.limit ? 'over' : pct >= 85 ? 'near' : '';
    const left = b.limit - s;
    return `<section class="card"><div class="row"><h2>${b.category}</h2><span class="${left < 0 ? 'bad' : 'good'}"><b>${left < 0 ? money(-left) + ' over' : money(left) + ' left'}</b></span></div>
    <div class="bar ${cls}"><i style="width:${pct}%"></i></div>
    <p class="muted">${money(s)} spent · ${pct.toFixed(0)}% of budget</p>
    <label>Monthly limit ($) <input type="number" min="0" step="10" value="${b.limit}" data-budget="${b.category}"></label></section>`;
  }).join('')}</div>
  <p class="note" style="margin-top:1rem">Household rule: when a category hits 85% of its budget, the bar turns amber — time to slow down, not to stop living.</p>`;
  view.querySelectorAll('[data-budget]').forEach((input) => input.addEventListener('change', () => {
    const b = state.budgets.find((x) => x.category === input.dataset.budget);
    const v = Number(input.value);
    if (b && v >= 0) { b.limit = v; save(); budgets(); }
  }));
}

function goals() {
  view.innerHTML = `<h1>Savings goals</h1><p class="muted">Three things the family is saving for — every transfer in Transactions moves these bars.</p>
  <div class="grid cols-3">${state.goals.map((g) => {
    const pct = Math.min(100, g.saved / g.target * 100);
    return `<section class="card"><h2>${esc(g.name)}</h2>
    <div class="bar"><i style="width:${pct}%"></i></div>
    <p><b>${money(g.saved)}</b> of ${money(g.target)} · ${pct.toFixed(0)}% · <span class="muted">${money(g.target - g.saved)} to go</span></p>
    <label>Add to this goal ($) <input type="number" min="1" step="5" placeholder="25" data-goal="${g.id}"></label>
    <p><button class="ghost" data-add-goal="${g.id}">Add savings</button></p></section>`;
  }).join('')}</div>`;
  view.querySelectorAll('[data-add-goal]').forEach((btn) => btn.addEventListener('click', () => {
    const input = view.querySelector(`[data-goal="${btn.dataset.addGoal}"]`);
    const v = Number(input.value);
    if (!v || v <= 0) { input.focus(); return; }
    const g = state.goals.find((x) => x.id === Number(btn.dataset.addGoal));
    g.saved += v;
    state.transactions.push({ id: Math.max(0, ...state.transactions.map((t) => t.id)) + 1, date: '2026-11-27', desc: `Transfer to ${g.name}`, category: 'Savings', amount: v });
    save(); goals();
  }));
}

function bills() {
  view.innerHTML = `<h1>Bills</h1><p class="muted">What is due, what is paid, and what is still to come — mark a bill paid the moment the money leaves.</p>
  <section class="card"><table><thead><tr><th>Bill</th><th>Due</th><th class="num">Amount</th><th>Status</th><th></th></tr></thead><tbody>
  ${state.bills.map((b) => { const [mon, day] = b.due.split(' '); const overdue = !b.paid && mon === 'Nov' && Number(day) < 27;
    return `<tr><td>${esc(b.name)}</td><td>${esc(b.due)}</td><td class="num">${money(b.amount)}</td>
    <td><span class="pill ${b.paid ? 'paid' : (overdue ? 'late' : 'due')}">${b.paid ? 'Paid' : (overdue ? 'Overdue' : 'Due')}</span></td>
    <td><button class="ghost" data-bill="${b.id}">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button></td></tr>`; }).join('')}
  </tbody></table></section>
  <p class="note" style="margin-top:1rem">Unpaid bills total <b>${money(state.bills.filter((b) => !b.paid).reduce((a, b) => a + b.amount, 0))}</b>. Rent and utilities are set to leave on the 2nd — the family never pays rent late.</p>`;
  view.querySelectorAll('[data-bill]').forEach((btn) => btn.addEventListener('click', () => {
    const b = state.bills.find((x) => x.id === Number(btn.dataset.bill));
    b.paid = !b.paid; save(); bills();
  }));
}

function render() {
  const page = nav();
  ({ dashboard, transactions, budgets, goals, bills }[page] || dashboard)();
  view.querySelectorAll('[data-del]').forEach((btn) => btn.addEventListener('click', () => {
    state.transactions = state.transactions.filter((t) => t.id !== Number(btn.dataset.del));
    save(); render();
  }));
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);
render();
