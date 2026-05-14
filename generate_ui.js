const fs = require('fs');

const css = `
:root {
  --bg-navy: #0a1929;
  --card-bg: #0d2137;
  --border: rgba(255,255,255,0.08);
  --accent-red: #e84040;
  --info-blue: #378add;
  --success-green: #22c55e;
  --warn-orange: #f97316;
  --text-main: #ffffff;
  --text-sec: rgba(255,255,255,0.6);
  --radius-card: 10px;
  --radius-btn: 6px;
  --padding: 16px;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: Inter, system-ui, sans-serif;
  background-color: var(--bg-navy);
  color: var(--text-main);
  line-height: 1.5;
  overflow-x: hidden;
}
a { color: inherit; text-decoration: none; }
input, select, textarea, button {
  font-family: inherit;
  font-size: 14px;
  border-radius: var(--radius-btn);
  border: 1px solid var(--border);
  background: var(--bg-navy);
  color: var(--text-main);
  padding: 10px 12px;
  outline: none;
  width: 100%;
}
input:focus, select:focus, textarea:focus { border-color: var(--accent-red); }
button { cursor: pointer; font-weight: 600; border: none; padding: 12px 16px; transition: opacity 0.2s; }
button:hover { opacity: 0.9; }
.btn-red { background: var(--accent-red); color: white; }
.btn-outline { background: transparent; border: 1px solid var(--accent-red); color: var(--accent-red); }
.btn-green { background: var(--success-green); color: white; }
.btn-blue { background: var(--info-blue); color: white; }
.btn-sm { padding: 6px 12px; font-size: 12px; }

/* Layouts */
.card { background: var(--card-bg); border: 1px solid var(--border); border-radius: var(--radius-card); padding: var(--padding); }
.split-screen { display: flex; min-height: 100vh; }
.split-left { width: 55%; position: relative; }
.split-right { width: 45%; padding: 40px; display: flex; flex-direction: column; justify-content: center; }

/* Disaster Grid */
.disaster-grid { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; height: 100%; width: 100%; position: absolute; inset: 0; z-index: 1; }
.d-photo { position: relative; background-size: cover; background-position: center; border: 1px solid var(--border); }
.d-overlay { position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(10,25,41,0.3), rgba(10,25,41,0.9)); z-index: 2; }
.d-label { position: absolute; bottom: 20px; left: 20px; font-weight: bold; font-size: 12px; letter-spacing: 1px; z-index: 3; color: white; }

.split-overlay { position: absolute; inset: 0; z-index: 10; display: flex; flex-direction: column; justify-content: center; padding: 60px; pointer-events: none; }
.split-title { font-size: 48px; font-weight: 800; line-height: 1.1; color: rgba(255,255,255,0.85); margin-bottom: 40px; max-width: 600px; }
.stat-text { font-size: 18px; font-weight: 500; margin-bottom: 16px; display: flex; align-items: center; gap: 12px; color: var(--text-sec); }
.stat-text::before { content: ''; display: block; width: 8px; height: 8px; background: var(--accent-red); border-radius: 50%; }

/* Shell */
.app-shell { display: flex; height: 100vh; overflow: hidden; }
.sidebar { width: 280px; background: var(--card-bg); border-right: 1px solid var(--border); display: flex; flex-direction: column; overflow-y: auto; }
.main-wrapper { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.navbar { height: 64px; border-bottom: 1px solid var(--border); background: var(--bg-navy); display: flex; align-items: center; justify-content: space-between; padding: 0 24px; flex-shrink: 0; }
.content-area { flex: 1; overflow-y: auto; padding: 24px; position: relative; }

/* Sidebar Nav */
.nav-section { margin-top: 24px; padding: 0 16px; }
.nav-header { font-size: 11px; font-weight: bold; color: var(--text-sec); letter-spacing: 1px; margin-bottom: 8px; padding-left: 12px; }
.nav-item { display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; color: var(--text-sec); font-size: 14px; border-radius: var(--radius-btn); cursor: pointer; transition: 0.2s; margin-bottom: 4px; }
.nav-item:hover, .nav-item.active { background: rgba(255,255,255,0.05); color: var(--text-main); }
.nav-icon-text { display: flex; align-items: center; gap: 12px; }
.nav-badge { background: var(--border); padding: 2px 8px; border-radius: 12px; font-size: 11px; }

/* Pills & Badges */
.pill { padding: 4px 10px; border-radius: 12px; font-size: 11px; font-weight: bold; display: inline-block; border: 1px solid var(--border); }
.pill-red { background: rgba(232, 64, 64, 0.2); color: var(--accent-red); border-color: var(--accent-red); }
.pill-orange { background: rgba(249, 115, 22, 0.2); color: var(--warn-orange); border-color: var(--warn-orange); }
.pill-yellow { background: rgba(234, 179, 8, 0.2); color: #eab308; border-color: #eab308; }
.pill-green { background: rgba(34, 197, 94, 0.2); color: var(--success-green); border-color: var(--success-green); }
.pill-blue { background: rgba(55, 138, 221, 0.2); color: var(--info-blue); border-color: var(--info-blue); }
.pill-amber { background: rgba(245, 158, 11, 0.2); color: #f59e0b; border-color: #f59e0b; }
.pill-gray { background: rgba(255,255,255,0.1); color: var(--text-sec); }

/* Tables */
.table-container { width: 100%; overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
th, td { padding: 12px 16px; text-align: left; border-bottom: 1px solid var(--border); }
th { color: var(--text-sec); font-weight: 500; font-size: 12px; }
tr:last-child td { border-bottom: none; }

/* Grid systems */
.grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }

/* Utils */
.hidden { display: none !important; }
.flex { display: flex; } .flex-col { display: flex; flex-direction: column; } .items-center { align-items: center; } .justify-between { justify-content: space-between; } .gap-2 { gap: 8px; } .gap-4 { gap: 16px; }
.mt-4 { margin-top: 16px; } .mb-4 { margin-bottom: 16px; } .mb-8 { margin-bottom: 32px; } .p-4 { padding: 16px; } .w-full { width: 100%; }
.text-center { text-align: center; } .text-sm { font-size: 12px; } .text-sec { color: var(--text-sec); }
.page-header { font-size: 24px; font-weight: bold; margin-bottom: 4px; }
.page-subheader { color: var(--text-sec); font-size: 14px; margin-bottom: 24px; }

/* Map SVG */
.map-container { position: relative; width: 100%; height: 400px; background: #07131e; border: 1px solid var(--border); border-radius: var(--radius-card); overflow: hidden; }
.map-bg { width: 100%; height: 100%; object-fit: cover; opacity: 0.5; }
.map-pin { position: absolute; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; transform: translate(-50%, -50%); cursor: pointer; }

/* Form Grids */
.role-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.role-card { border: 1px solid var(--border); border-radius: var(--radius-btn); padding: 16px; cursor: pointer; background: var(--bg-navy); }
.role-card.selected { border-color: var(--accent-red); background: rgba(232, 64, 64, 0.05); }

/* Banner */
.alert-banner { background: rgba(232, 64, 64, 0.15); border: 1px solid var(--accent-red); border-radius: var(--radius-card); padding: 16px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
.offline-banner { background: #f59e0b; color: #000; padding: 8px 24px; font-weight: 600; font-size: 13px; display: flex; justify-content: space-between; align-items: center; position: sticky; top: 0; z-index: 100; }

/* Responsive */
@media (max-width: 768px) {
  .split-screen { flex-direction: column; }
  .split-left { width: 100%; height: 300px; }
  .split-right { width: 100%; padding: 20px; }
  .sidebar { position: fixed; bottom: 0; left: 0; width: 100%; height: 60px; flex-direction: row; justify-content: space-around; z-index: 50; padding: 0; border-right: none; border-top: 1px solid var(--border); }
  .nav-section { display: none; }
  .mobile-nav { display: flex; width: 100%; justify-content: space-around; align-items: center; }
  .mobile-nav .nav-item { flex-direction: column; gap: 4px; padding: 8px; font-size: 10px; }
  .grid-2, .grid-3, .grid-4 { grid-template-columns: 1fr; }
  .navbar { display: none; }
  .content-area { padding-bottom: 80px; }
}

/* Charts CSS */
.bar-chart-row { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.bar-track { flex: 1; height: 8px; background: var(--border); border-radius: 4px; overflow: hidden; }
.bar-fill { height: 100%; border-radius: 4px; }
.donut-chart { width: 150px; height: 150px; border-radius: 50%; background: conic-gradient(var(--info-blue) 0% 35%, var(--success-green) 35% 63%, var(--warn-orange) 63% 81%, var(--accent-red) 81% 91%, #888 91% 100%); position: relative; }
.donut-hole { position: absolute; inset: 20px; background: var(--card-bg); border-radius: 50%; }

/* Toast Notifications */
#toast-container { position: fixed; bottom: 24px; right: 24px; display: flex; flex-direction: column; gap: 12px; z-index: 9999; }
.toast { background: var(--card-bg); border: 1px solid var(--border); border-radius: var(--radius-btn); padding: 16px 20px; color: var(--text-main); font-size: 14px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); display: flex; align-items: center; gap: 12px; animation: slideIn 0.3s ease-out; }
.toast.success { border-left: 4px solid var(--success-green); }
.toast.error { border-left: 4px solid var(--accent-red); }
.toast.info { border-left: 4px solid var(--info-blue); }
@keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

/* SVG Utilities */
svg { display: block; }
`;

const js = `
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  const page = document.getElementById(pageId);
  if(page) page.classList.remove('hidden');
  
  // Update nav active states
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.querySelectorAll('.nav-item[data-page="'+pageId+'"]').forEach(n => n.classList.add('active'));
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast ' + type;
  toast.innerHTML = '<span>' + message + '</span>';
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
  // Setup routing clicks
  document.querySelectorAll('[data-route]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showPage(el.getAttribute('data-route'));
    });
  });

  // Login sumbit mock
  const loginForm = document.getElementById('login-form');
  if(loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = loginForm.querySelector('input[type="email"]').value;
      const pass = loginForm.querySelector('input[type="password"]').value;
      
      if (!email) {
        showToast('Please enter an email address.', 'error');
        return;
      }
      
      // Mock validation logic
      if (email !== 'admin@relaychain.org' && email !== 'user@relaychain.org') {
        showToast('Error: This email is not registered in the system. Please create a new account.', 'error');
        return;
      }
      
      if (!pass) {
        showToast('Please enter a password.', 'error');
        return;
      }

      showToast('Login successful! Authenticating via Blockchain...', 'success');
      setTimeout(() => {
        document.getElementById('shell-wrapper').classList.remove('hidden');
        document.getElementById('login-wrapper').classList.add('hidden');
        showPage('dashboard-page');
      }, 1000);
    });
  }

  // Register form mock
  const regForm = document.getElementById('reg-form');
  if(regForm) {
    regForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Registration successful! Your credentials are being verified on-chain.', 'success');
      setTimeout(() => {
        document.getElementById('shell-wrapper').classList.remove('hidden');
        document.getElementById('register-wrapper').classList.add('hidden');
        showPage('dashboard-page');
      }, 1500);
    });
  }

  // Generic Button Interactions
  document.querySelectorAll('.btn-red, .btn-green, .btn-outline, .btn-blue').forEach(btn => {
    if(btn.type === 'submit' || btn.closest('form')) return; // Skip form submit buttons
    btn.addEventListener('click', (e) => {
      if(btn.hasAttribute('data-route')) return; // Skip routing buttons
      e.preventDefault();
      const text = btn.innerText.trim();
      
      if(text.includes('Verify') || text.includes('VERIFY')) {
        btn.innerText = 'Verified ✓';
        btn.classList.replace('btn-green', 'btn-outline');
        btn.style.color = 'var(--success-green)';
        btn.style.borderColor = 'var(--success-green)';
        showToast('Record officially verified and queued for blockchain sync.', 'success');
      } else if (text.includes('Reject') || text.includes('REJECT')) {
        btn.closest('.card')?.remove() || btn.closest('tr')?.remove();
        showToast('Request rejected and removed from queue.', 'error');
      } else if (text.includes('Acknowledge')) {
        btn.innerText = 'Acknowledged ✓';
        btn.classList.replace('btn-outline', 'btn-green');
        showToast('Alert acknowledged. Team notified.', 'info');
      } else if (text.includes('Assign')) {
        showToast('Task successfully assigned to team member.', 'success');
      } else {
        showToast('Action registered: ' + text, 'info');
      }
    });
  });

  // Intercept all form submissions inside the app (e.g. submit request, send alert)
  document.querySelectorAll('section.page form, .card form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Form data submitted and saved to local IndexedDB for sync.', 'success');
      form.reset();
    });
  });

  // Mock specific buttons that act like form submits but aren't inside <form>
  document.querySelectorAll('button').forEach(btn => {
    if(btn.innerText.includes('Submit Report') || btn.innerText.includes('Send Emergency Alert') || btn.innerText.includes('Log Supply') || btn.innerText.includes('Submit Request')) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Successfully submitted and securely logged to network.', 'success');
      });
    }
  });

  // Role card selection mock
  document.querySelectorAll('.role-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
    });
  });

  // Theme toggle
  const themeBtn = document.getElementById('theme-toggle');
  if(themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.style.filter = document.body.style.filter ? '' : 'invert(1) hue-rotate(180deg)';
    });
  }
});
`;

function buildHTML(pages) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>RelayChain — Humanitarian Protocol</title>
<style>${css}</style>
</head>
<body>

${pages.login}
${pages.register}

<div id="shell-wrapper" class="app-shell hidden">
  ${pages.sidebar}
  <div class="main-wrapper">
    ${pages.navbar}
    <div class="offline-banner">
      <span>⚡ OFFLINE MODE — You are working offline. All data is being saved locally and will sync automatically when connection is restored.</span>
      <span class="pill pill-gray" style="color:black; border-color:black;">23 records pending sync</span>
    </div>
    <div class="content-area">
      ${pages.dashboard}
      ${pages.submit}
      ${pages.coordinator}
      ${pages.admin}
      ${pages.missing}
      ${pages.supply}
      ${pages.alerts}
      ${pages.analytics}
      ${pages.requests}
      ${pages.team}
      ${pages.zone}
      ${pages.resource}
      ${pages.chat}
      ${pages.blockchain}
      ${pages.settings}
      ${pages.support}
    </div>
  </div>
</div>

<div id="toast-container"></div>

<script>${js}</script>
</body>
</html>`;
}

// Ensure the module exports the build function
module.exports = buildHTML;
