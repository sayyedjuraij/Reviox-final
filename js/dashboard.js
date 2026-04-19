/* ============================================================
   REVIOX AI — Dashboard JS
   ============================================================ */

/* ── Tab switching ─────────────────────────────────── */
function switchTab(tabId) {
  document.querySelectorAll('.dash-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.sidebar-btn[data-tab]').forEach(b => b.classList.remove('active'));
  const tab = document.getElementById(tabId);
  if (tab) tab.classList.add('active');
  const btn = document.querySelector(`.sidebar-btn[data-tab="${tabId}"]`);
  if (btn) btn.classList.add('active');
}

/* ── QR Generator ──────────────────────────────────── */
function generateQR() {
  const qrBox = document.getElementById('qr-output');
  const qrWrap = document.createElement('div');
  qrWrap.className = 'qr-wrap float';
  qrWrap.style.margin = '0 auto 16px';

  const grid = document.createElement('div');
  grid.className = 'qr-grid';
  const corner = [0,1,2,7,8,9,14,15,16,32,33,34,39,40,41,46,47,48];
  const data   = [20,21,24,25,27,29,31,36,37,43,44];
  for (let i = 0; i < 49; i++) {
    const cell = document.createElement('div');
    cell.className = 'qr-cell';
    if (corner.includes(i))    cell.style.background = '#00E0FF';
    else if (data.includes(i)) cell.style.background = 'rgba(30,167,255,.9)';
    else if (i % 3 === 0)      cell.style.background = 'rgba(106,92,255,.6)';
    grid.appendChild(cell);
  }

  const scanLine = document.createElement('div');
  scanLine.className = 'qr-scan-line';
  ['tl','tr','bl','br'].forEach(c => {
    const corner = document.createElement('div');
    corner.className = `qr-corner ${c}`;
    qrWrap.appendChild(corner);
  });
  qrWrap.appendChild(grid);
  qrWrap.appendChild(scanLine);

  qrBox.innerHTML = '';
  qrBox.appendChild(qrWrap);

  const p = document.createElement('p');
  p.style.cssText = 'color:rgba(234,242,255,.5);font-size:13px;text-align:center;margin-bottom:16px';
  p.textContent = 'Your unique Reviox QR is ready. Print and display it anywhere.';
  qrBox.appendChild(p);

  const btns = document.createElement('div');
  btns.style.display = 'flex';
  btns.style.gap = '10px';
  btns.style.justifyContent = 'center';
  btns.innerHTML = `<button class="btn btn-primary" style="font-size:13px">⬇ Download PNG</button>
                    <button class="btn btn-secondary" style="font-size:13px">⬇ Download PDF</button>`;
  qrBox.appendChild(btns);
}

/* ── Live counter (admin/dashboard) ────────────────── */
let adminTick = 0;
setInterval(() => {
  adminTick++;
  const el = id => document.getElementById(id);
  if (el('d-scans'))   el('d-scans').textContent   = (1247 + adminTick * 3).toLocaleString();
  if (el('d-reviews')) el('d-reviews').textContent = (893  + adminTick * 2).toLocaleString();
  if (el('d-clicks'))  el('d-clicks').textContent  = (777  + adminTick * 2).toLocaleString();
  if (el('d-private')) el('d-private').textContent = (116  + adminTick).toLocaleString();
}, 2500);

/* ── Super admin toggle ─────────────────────────────── */
function toggleControl(key) {
  const btn = document.getElementById('ctrl-' + key);
  const isOn = btn.textContent.trim() === 'ON';
  btn.textContent = isOn ? 'OFF' : 'ON';
  if (isOn) {
    btn.style.background = 'rgba(255,107,107,.12)';
    btn.style.borderColor = 'rgba(255,107,107,.3)';
    btn.style.color = '#FF6B6B';
  } else {
    btn.style.background = 'rgba(0,224,255,.14)';
    btn.style.borderColor = 'rgba(0,224,255,.3)';
    btn.style.color = '#00E0FF';
  }
}

/* ── Admin suspend/unsuspend ────────────────────────── */
function toggleUser(btn, row) {
  const isSuspended = btn.textContent.trim() === 'Unsuspend';
  if (isSuspended) {
    btn.textContent = 'Suspend';
    btn.style.background = 'rgba(255,107,107,.1)';
    btn.style.borderColor = 'rgba(255,107,107,.3)';
    btn.style.color = '#FF6B6B';
    row.querySelector('.status-badge').className = 'status-badge status-active';
    row.querySelector('.status-badge').textContent = 'Active';
  } else {
    btn.textContent = 'Unsuspend';
    btn.style.background = 'rgba(0,224,255,.1)';
    btn.style.borderColor = 'rgba(0,224,255,.3)';
    btn.style.color = '#00E0FF';
    row.querySelector('.status-badge').className = 'status-badge status-suspended';
    row.querySelector('.status-badge').textContent = 'Suspended';
  }
}

/* ── Auth tab switch ────────────────────────────────── */
function switchAuth(tab) {
  document.querySelectorAll('.tab-switch button').forEach(b =>
    b.classList.toggle('active', b.dataset.tab === tab)
  );
  document.querySelectorAll('.auth-panel').forEach(p =>
    p.style.display = p.id === 'auth-' + tab ? 'block' : 'none'
  );
}

/* ── Login form ─────────────────────────────────────── */
function handleLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-pass').value.trim();
  const err   = document.getElementById('login-err');
  if (!email || !pass) {
    err.textContent = 'Please fill in all fields.';
    err.style.display = 'block';
    return;
  }
  err.style.display = 'none';
  // TODO: Connect Firebase Auth here
  window.location.href = 'dashboard.html';
}

/* ── Signup form ────────────────────────────────────── */
function handleSignup() {
  const business = document.getElementById('su-business').value.trim();
  const email    = document.getElementById('su-email').value.trim();
  const pass     = document.getElementById('su-pass').value.trim();
  const confirm  = document.getElementById('su-confirm').value.trim();
  const err      = document.getElementById('signup-err');

  if (!business || !email || !pass || !confirm) {
    err.className = 'error-box';
    err.textContent = 'Please fill in all fields.';
    err.style.display = 'block';
    return;
  }
  if (pass !== confirm) {
    err.className = 'error-box';
    err.textContent = 'Passwords do not match.';
    err.style.display = 'block';
    return;
  }
  if (pass.length < 6) {
    err.className = 'error-box';
    err.textContent = 'Password must be at least 6 characters.';
    err.style.display = 'block';
    return;
  }
  err.style.display = 'none';
  // TODO: Connect Firebase Auth here
  document.getElementById('auth-signup').style.display = 'none';
  document.getElementById('verify-panel').style.display = 'block';
}
