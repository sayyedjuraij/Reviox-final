/* ============================================================
   REVIOX AI — Main JavaScript
   ============================================================ */

/* ── Navbar scroll effect ──────────────────────────── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
});

/* ── Particle Canvas ───────────────────────────────── */
(function initParticles() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let animId;

  const resize = () => {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  const particles = Array.from({ length: 80 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    r: Math.random() * 2 + 0.5,
    a: Math.random() * 0.6 + 0.1,
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,224,255,${p.a})`;
      ctx.fill();
    });
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(30,167,255,${(1 - d / 120) * 0.14})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    animId = requestAnimationFrame(draw);
  }
  draw();
})();

/* ── QR Grid Builder ───────────────────────────────── */
(function buildQR() {
  const grid = document.getElementById('qr-grid');
  if (!grid) return;
  const corner  = [0,1,2,7,8,9,14,15,16,32,33,34,39,40,41,46,47,48];
  const data    = [20,21,24,25,27,29,31,36,37,43,44];
  for (let i = 0; i < 49; i++) {
    const cell = document.createElement('div');
    cell.className = 'qr-cell';
    if (corner.includes(i))     cell.style.background = '#00E0FF';
    else if (data.includes(i))  cell.style.background = 'rgba(30,167,255,.9)';
    else if (i % 3 === 0)       cell.style.background = 'rgba(106,92,255,.6)';
    else                        cell.style.background = 'transparent';
    grid.appendChild(cell);
  }
})();

/* ── Smooth scroll nav ─────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* ── Demo toggle ───────────────────────────────────── */
function switchDemo(mode) {
  document.querySelectorAll('.demo-toggle button').forEach(b =>
    b.classList.toggle('active', b.dataset.mode === mode)
  );
  document.querySelectorAll('.demo-panel').forEach(p =>
    p.classList.toggle('active', p.id === 'demo-' + mode)
  );
}

/* ── Star Rating (Customer Demo) ───────────────────── */
const REVIEWS = {
  5: [
    'Absolutely exceptional service! The team went above and beyond every expectation. Highly recommend!',
    'Outstanding experience from start to finish. The professionalism and attention to detail were remarkable.',
    'Five stars without hesitation! Everything was perfect — the service, the staff, and the results.',
  ],
  4: [
    'Great experience overall! Minor things could be improved but the service was genuinely impressive.',
    'Really pleased with my visit. The team was helpful and quality exceeded my expectations.',
    'Very good service! A few small tweaks would make it perfect, but overall a wonderful experience.',
  ],
  3: [
    'Decent experience. Some aspects were great while others have room for improvement.',
    'Average service — not bad but not outstanding. The staff were friendly which made the difference.',
    'Mixed bag overall, but the positives outweigh the negatives. Might try again.',
  ],
};

let selectedStars = 0;
let selectedReview = null;

function setStars(n) {
  selectedStars = n;
  selectedReview = null;
  document.querySelectorAll('.star').forEach((s, i) => {
    s.classList.toggle('lit', i < n);
  });
  renderSuggestions(n);
}

function renderSuggestions(stars) {
  const box = document.getElementById('suggestions-box');
  const negBox = document.getElementById('negative-box');
  box.innerHTML = '';
  negBox.style.display = 'none';

  if (stars === 0) return;

  if (stars < 3) {
    negBox.style.display = 'block';
    return;
  }

  const list = REVIEWS[stars] || REVIEWS[5];
  list.forEach((text, i) => {
    const div = document.createElement('div');
    div.className = 'review-option glass';
    div.textContent = text;
    div.onclick = () => {
      document.querySelectorAll('.review-option').forEach(r => r.classList.remove('selected'));
      div.classList.add('selected');
      selectedReview = text;
      document.getElementById('submit-btn').style.display = 'block';
    };
    box.appendChild(div);
  });
}

function submitReview() {
  if (!selectedReview && selectedStars >= 3) return;
  const box = document.getElementById('customer-demo-inner');
  box.innerHTML = `
    <div style="text-align:center;padding:20px 0">
      <div style="font-size:56px;margin-bottom:16px">🎉</div>
      <h3 style="font-family:var(--font-display);color:var(--cyan);font-size:16px;margin-bottom:10px">Review Submitted!</h3>
      <p style="color:rgba(234,242,255,.6);font-size:13px;margin-bottom:16px">Redirecting you to Google Reviews…</p>
      <div style="margin-bottom:16px">${'★'.repeat(selectedStars)}<span style="color:rgba(255,255,255,.2)">${'★'.repeat(5 - selectedStars)}</span></div>
      ${selectedReview ? `<div style="padding:14px 18px;background:rgba(30,167,255,.08);border-radius:12px;border:1px solid rgba(30,167,255,.2);color:rgba(234,242,255,.8);font-size:13px;font-style:italic;line-height:1.6;margin-bottom:20px">${selectedReview}</div>` : ''}
      <div style="color:var(--cyan);font-size:12px;margin-bottom:20px">→ google.com/maps/... (simulated)</div>
      <button class="btn btn-secondary" onclick="resetDemo()">Try Again</button>
    </div>`;
}

function submitPrivate() {
  const box = document.getElementById('customer-demo-inner');
  box.innerHTML = `
    <div style="text-align:center;padding:20px 0">
      <div style="font-size:56px;margin-bottom:16px">🔒</div>
      <h3 style="font-family:var(--font-display);color:#FF6B6B;font-size:16px;margin-bottom:10px">Feedback Sent Privately</h3>
      <p style="color:rgba(234,242,255,.6);font-size:13px;line-height:1.7">Your feedback has been sent directly to the business owner so they can improve. Thank you for helping them get better.</p>
      <button class="btn btn-secondary" onclick="resetDemo()" style="margin-top:24px">Try Again</button>
    </div>`;
}

function resetDemo() {
  selectedStars = 0;
  selectedReview = null;
  location.reload();
}

/* ── Live business counter ─────────────────────────── */
let tick = 0;
setInterval(() => {
  tick++;
  const el = (id) => document.getElementById(id);
  if (el('live-scans'))   el('live-scans').textContent   = (1247 + tick * 3).toLocaleString();
  if (el('live-reviews')) el('live-reviews').textContent = (893  + tick * 2).toLocaleString();
  if (el('live-pos'))     el('live-pos').textContent     = (777  + tick * 2).toLocaleString();
  if (el('live-priv'))    el('live-priv').textContent    = (116  + tick).toLocaleString();
}, 2000);

/* ── FAQ accordion ─────────────────────────────────── */
document.querySelectorAll('.faq-item').forEach(item => {
  item.querySelector('.faq-q').addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

/* ── Contact form ──────────────────────────────────── */
function submitContact() {
  const name = document.getElementById('c-name').value.trim();
  const email = document.getElementById('c-email').value.trim();
  const msg = document.getElementById('c-msg').value.trim();
  const res = document.getElementById('contact-result');
  if (!name || !email || !msg) {
    res.className = 'error-box';
    res.textContent = 'Please fill in all fields.';
    res.style.display = 'block';
    return;
  }
  res.className = 'success-box';
  res.textContent = "✅ Message sent! We'll get back to you shortly.";
  res.style.display = 'block';
  document.getElementById('c-name').value = '';
  document.getElementById('c-email').value = '';
  document.getElementById('c-business').value = '';
  document.getElementById('c-msg').value = '';
}
