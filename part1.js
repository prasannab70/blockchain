const svgs = {
  flood: `<svg viewBox="0 0 100 100" class="w-full h-full opacity-50"><rect width="100" height="100" fill="#0d47a1"/><path d="M0,80 Q25,70 50,80 T100,80 L100,100 L0,100 Z" fill="#1976d2"/><rect x="20" y="40" width="20" height="50" fill="#424242"/><rect x="60" y="30" width="30" height="60" fill="#616161"/></svg>`,
  earthquake: `<svg viewBox="0 0 100 100" class="w-full h-full opacity-50"><rect width="100" height="100" fill="#212121"/><path d="M0,90 L20,70 L40,85 L60,60 L80,75 L100,50 L100,100 L0,100 Z" fill="#424242"/><path d="M30,30 L40,100 M60,40 L70,100" stroke="#757575" stroke-width="2"/></svg>`,
  cyclone: `<svg viewBox="0 0 100 100" class="w-full h-full opacity-50"><rect width="100" height="100" fill="#3e2723"/><path d="M10,50 Q30,20 50,50 T90,50" fill="none" stroke="#795548" stroke-width="4"/><path d="M20,60 Q40,30 60,60 T100,60" fill="none" stroke="#5d4037" stroke-width="4"/></svg>`,
  rescue: `<svg viewBox="0 0 100 100" class="w-full h-full opacity-50"><rect width="100" height="100" fill="#1a237e"/><circle cx="50" cy="50" r="20" fill="#ffeb3b" opacity="0.8"/><rect x="45" y="40" width="10" height="20" fill="#000"/><path d="M30,40 L70,40" stroke="#000" stroke-width="4"/></svg>`
};

const pages = {
  login: `
<div id="login-wrapper" class="split-screen">
  <div class="split-left">
    <div class="disaster-grid">
      <div class="d-photo">${svgs.flood}<div class="d-overlay"></div><span class="d-label">FLOOD</span></div>
      <div class="d-photo">${svgs.earthquake}<div class="d-overlay"></div><span class="d-label">EARTHQUAKE</span></div>
      <div class="d-photo">${svgs.cyclone}<div class="d-overlay"></div><span class="d-label">CYCLONE</span></div>
      <div class="d-photo">${svgs.rescue}<div class="d-overlay"></div><span class="d-label">RESCUE</span></div>
    </div>
    <div class="split-overlay">
      <h1 class="split-title">WHEN DISASTER STRIKES, COORDINATION SAVES LIVES</h1>
      <div class="stat-text">142 Active Relief Workers Online</div>
      <div class="stat-text">3,847 Requests Coordinated Today</div>
      <div class="stat-text">12 Disaster Zones Active</div>
    </div>
  </div>
  <div class="split-right">
    <div style="max-width: 400px; width: 100%; margin: 0 auto;">
      <div style="display:flex; align-items:center; gap:12px; margin-bottom: 24px;">
        <div style="width: 40px; height: 40px; background: var(--accent-red); border-radius: 8px; display:flex; align-items:center; justify-content:center; font-weight:bold;">RC</div>
        <div><h2 style="font-size:20px;">RelayChain</h2><p style="color:var(--text-sec); font-size:12px;">Humanitarian Coordination Protocol</p></div>
      </div>
      <div style="background: rgba(232, 64, 64, 0.1); border: 1px solid var(--accent-red); padding: 12px; border-radius: var(--radius-btn); margin-bottom: 24px; display:flex; align-items:center; gap:12px; font-size:12px; font-weight:bold; color: var(--accent-red);">
        <div style="width:8px;height:8px;background:var(--accent-red);border-radius:50%;"></div>
        ACTIVE DISASTER ALERT — Cyclone Remal, Zone 4
      </div>
      <h1 style="font-size:24px; margin-bottom:8px;">Sign in to your account</h1>
      <p style="color:var(--text-sec); font-size:14px; margin-bottom:24px;">Access the relief coordination network</p>
      
      <form id="login-form">
        <div class="mb-4">
          <label style="display:block; margin-bottom:8px; font-size:13px;">Email Address</label>
          <input type="email" placeholder="Email with mail icon">
        </div>
        <div class="mb-4">
          <label style="display:block; margin-bottom:8px; font-size:13px;">Password</label>
          <input type="password" placeholder="Password with lock icon">
        </div>
        <div class="mb-4">
          <label style="display:block; margin-bottom:8px; font-size:13px;">Select Your Role</label>
          <select>
            <option>Relief Worker</option><option>Volunteer</option><option>NGO Representative</option><option>Hospital Staff</option><option>Coordinator</option><option>Admin</option>
          </select>
        </div>
        <div class="mb-4">
          <label style="display:block; margin-bottom:8px; font-size:13px;">Select Your Zone</label>
          <select>
            <option>Zone 1 — North</option><option>Zone 2 — South</option><option>Zone 3 — East</option><option>Zone 4 — West</option><option>Zone 5 — Central</option>
          </select>
        </div>
        <button type="submit" class="btn-red w-full" style="padding:16px; font-size:16px;">Sign In</button>
      </form>

      <div style="text-align:center; margin: 24px 0; color:var(--text-sec); font-size:12px; position:relative;">
        <hr style="border-color:var(--border);"><span style="position:absolute; top:-8px; background:var(--bg-navy); padding:0 12px;">or</span>
      </div>
      <div style="text-align:center; margin-bottom:24px;"><a href="#" data-route="register-wrapper" style="color:var(--info-blue); font-weight:bold;">Create new account</a></div>
      <button class="btn-outline w-full mb-8">Emergency Access</button>
      <div style="text-align:center; color:var(--text-sec); font-size:12px;">Secured by blockchain • Works offline</div>
    </div>
  </div>
</div>`,

  register: `
<div id="register-wrapper" class="hidden" style="min-height:100vh; display:flex; align-items:center; justify-content:center; padding: 40px;">
  <div class="card" style="width: 100%; max-width: 800px;">
    <div style="text-align:center; margin-bottom: 32px;">
      <div style="width: 48px; height: 48px; background: var(--accent-red); border-radius: 8px; display:inline-flex; align-items:center; justify-content:center; font-weight:bold; margin-bottom: 16px;">RC</div>
      <h1 style="font-size:24px; margin-bottom:8px;">Create Relief Worker Account</h1>
      <div style="display:flex; justify-content:center; gap:8px; font-size:12px; color:var(--text-sec);">
        <span style="color:var(--accent-red); font-weight:bold;">Step 1: Personal Info</span> → <span>Step 2: Role & Zone</span> → <span>Step 3: Credentials</span> → <span>Step 4: Confirm</span>
      </div>
    </div>
    <form id="reg-form">
      <div class="grid-2 mb-4">
        <div><label style="display:block;margin-bottom:8px;font-size:13px;">First Name</label><input type="text"></div>
        <div><label style="display:block;margin-bottom:8px;font-size:13px;">Last Name</label><input type="text"></div>
      </div>
      <div class="grid-2 mb-4">
        <div><label style="display:block;margin-bottom:8px;font-size:13px;">Phone Number</label><input type="text"></div>
        <div><label style="display:block;margin-bottom:8px;font-size:13px;">Organization Name</label><input type="text"></div>
      </div>
      <div class="mb-8">
        <label style="display:block;margin-bottom:8px;font-size:13px;">Organization Type</label>
        <select><option>NGO</option><option>Hospital</option><option>Government</option><option>Military</option><option>Volunteer Group</option><option>Fire Department</option><option>Medical Team</option><option>UN Agency</option></select>
      </div>
      <h3 style="margin-bottom:16px;">Role Selection</h3>
      <div class="role-grid mb-8">
        <div class="role-card selected"><b>Relief Worker</b><p class="text-sec text-sm mt-4">Submit and track relief requests</p></div>
        <div class="role-card"><b>Volunteer</b><p class="text-sec text-sm mt-4">Assist in field operations</p></div>
        <div class="role-card"><b>NGO Representative</b><p class="text-sec text-sm mt-4">Manage NGO resources</p></div>
        <div class="role-card"><b>Hospital Staff</b><p class="text-sec text-sm mt-4">Coordinate medical needs</p></div>
        <div class="role-card"><b>Coordinator</b><p class="text-sec text-sm mt-4">Approve requests and assign teams</p></div>
        <div class="role-card"><b>Admin</b><p class="text-sec text-sm mt-4">Full system access</p></div>
      </div>
      <div class="mb-8">
        <label style="display:block;margin-bottom:8px;font-size:13px;">Zone Selection</label>
        <div class="grid-4"><button type="button" class="btn-outline">Zone 1</button><button type="button" class="btn-red">Zone 2</button><button type="button" class="btn-outline">Zone 3</button><button type="button" class="btn-outline">Zone 4</button></div>
      </div>
      <div class="grid-2 mb-4">
        <div><label style="display:block;margin-bottom:8px;font-size:13px;">Email Address</label><input type="email"></div>
      </div>
      <div class="grid-2 mb-8">
        <div><label style="display:block;margin-bottom:8px;font-size:13px;">Password</label><input type="password"></div>
        <div><label style="display:block;margin-bottom:8px;font-size:13px;">Confirm Password</label><input type="password"></div>
      </div>
      <div style="background:rgba(255,255,255,0.05); padding:16px; border-radius:var(--radius-btn); margin-bottom:24px;">
        <label style="display:flex; align-items:center; gap:12px; font-size:13px;"><input type="checkbox" style="width:auto;"> I agree to the relief worker code of conduct</label>
      </div>
      <button type="submit" class="btn-red w-full" style="padding:16px;">Complete Registration</button>
    </form>
  </div>
</div>`,

  sidebar: `
<div class="sidebar">
  <div class="mobile-nav hidden"></div>
  <div class="nav-section">
    <div class="nav-header">OVERVIEW</div>
    <div class="nav-item active" data-route="dashboard-page"><div class="nav-icon-text">🏠 Dashboard</div></div>
    <div class="nav-item" data-route="zone-page"><div class="nav-icon-text">🗺️ Live Map</div></div>
    <div class="nav-item" data-route="analytics-page"><div class="nav-icon-text">📊 Analytics</div></div>
  </div>
  <div class="nav-section">
    <div class="nav-header">RELIEF OPERATIONS</div>
    <div class="nav-item" data-route="submit-page"><div class="nav-icon-text">➕ Submit Request</div></div>
    <div class="nav-item" data-route="requests-page"><div class="nav-icon-text">📋 My Requests</div><span class="nav-badge">3 pending</span></div>
    <div class="nav-item" data-route="requests-page"><div class="nav-icon-text">🗂️ All Requests</div><span class="nav-badge">47 total</span></div>
    <div class="nav-item" data-route="missing-page"><div class="nav-icon-text">👤 Missing Persons</div></div>
    <div class="nav-item" data-route="supply-page"><div class="nav-icon-text">📦 Supply Tracking</div></div>
  </div>
  <div class="nav-section">
    <div class="nav-header">COORDINATION</div>
    <div class="nav-item" data-route="coordinator-page"><div class="nav-icon-text">🛡️ Coordinator Panel</div><span class="nav-badge">12 pending</span></div>
    <div class="nav-item" data-route="team-page"><div class="nav-icon-text">👥 Team Management</div></div>
    <div class="nav-item" data-route="zone-page"><div class="nav-icon-text">📍 Zone Assignment</div></div>
    <div class="nav-item" data-route="resource-page"><div class="nav-icon-text">📚 Resource Allocation</div></div>
  </div>
  <div class="nav-section">
    <div class="nav-header">COMMUNICATION</div>
    <div class="nav-item" data-route="alerts-page"><div class="nav-icon-text">🔔 Emergency Alerts</div><span class="nav-badge">3 new</span></div>
    <div class="nav-item" data-route="alerts-page"><div class="nav-icon-text">📢 Broadcast Message</div></div>
    <div class="nav-item" data-route="chat-page"><div class="nav-icon-text">💬 Team Chat</div></div>
  </div>
  <div class="nav-section">
    <div class="nav-header">BLOCKCHAIN</div>
    <div class="nav-item" data-route="blockchain-page"><div class="nav-icon-text">✅ Verified Records</div></div>
    <div class="nav-item" data-route="blockchain-page"><div class="nav-icon-text">📄 Audit Log</div></div>
    <div class="nav-item" data-route="blockchain-page"><div class="nav-icon-text">🔗 Transaction History</div></div>
  </div>
  <div class="nav-section">
    <div class="nav-header">ADMIN</div>
    <div class="nav-item" data-route="admin-page"><div class="nav-icon-text">🖥️ Admin Dashboard</div></div>
    <div class="nav-item" data-route="admin-page"><div class="nav-icon-text">👥 User Management</div></div>
    <div class="nav-item" data-route="settings-page"><div class="nav-icon-text">⚙️ System Settings</div></div>
    <div class="nav-item" data-route="admin-page"><div class="nav-icon-text">⬇️ Export Reports</div></div>
  </div>
  <div style="flex:1;"></div>
  <div class="nav-section" style="margin-bottom:24px; border-top:1px solid var(--border); padding-top:16px;">
    <div class="nav-item" id="theme-toggle"><div class="nav-icon-text">🌓 Dark/Light toggle</div></div>
    <div class="nav-item" data-route="support-page"><div class="nav-icon-text">❓ Help & Support</div></div>
    <div style="color:var(--text-sec); font-size:11px; padding:8px 12px;">Version: v1.0.0</div>
  </div>
</div>`,

  navbar: `
<div class="navbar">
  <div style="display:flex; align-items:center; gap:12px;">
    <div style="width:32px;height:32px;background:var(--accent-red);border-radius:6px;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:14px;">RC</div>
    <h2 style="font-size:16px;">RelayChain</h2>
  </div>
  <div style="width: 400px;"><input type="text" placeholder="Search requests, workers, zones..." style="padding:6px 12px; background:rgba(255,255,255,0.05);"></div>
  <div style="display:flex; align-items:center; gap:20px; font-size:13px;">
    <div style="display:flex; align-items:center; gap:6px;"><span style="color:var(--success-green);">●</span> ONLINE</div>
    <div style="color:var(--text-sec); display:flex; align-items:center; gap:6px;">🔄 Last synced 2 min ago</div>
    <div>Zone 4 • Cyclone Warning</div>
    <div style="position:relative;">🔔<span style="position:absolute;top:-4px;right:-8px;background:var(--accent-red);color:white;border-radius:10px;padding:2px 4px;font-size:9px;">5</span></div>
    <div style="display:flex; align-items:center; gap:8px;">
      <div style="width:32px;height:32px;border-radius:50%;background:var(--info-blue);display:flex;align-items:center;justify-content:center;font-weight:bold;">JD</div>
      <div style="display:flex; flex-direction:column; line-height:1;"><span style="font-weight:bold;">Jane Doe</span><span style="font-size:10px; color:var(--text-sec);">Admin</span></div>
    </div>
    <div>⚙️</div>
    <div>🚪</div>
  </div>
</div>`,

  dashboard: `
<section id="dashboard-page" class="page">
  <div class="alert-banner">
    <div><b>⚠ ACTIVE EMERGENCY</b> — Cyclone Remal making landfall in Zone 4. 847 people displaced. 23 rescue teams deployed. COORDINATE NOW →</div>
    <div style="display:flex; gap:12px;"><button class="btn-outline btn-sm" style="background:white; color:var(--bg-navy); border:none;">View Details</button><span>✕</span></div>
  </div>

  <div class="grid-4 mb-8">
    <div class="card">
      <div class="text-sm text-sec mb-2">Total Requests Today</div>
      <div style="font-size:28px; font-weight:bold; margin-bottom:8px;">247</div>
      <div class="text-sm" style="color:var(--accent-red);">↑ +34 in last hour</div>
    </div>
    <div class="card">
      <div class="text-sm text-sec mb-2">Verified & Completed</div>
      <div style="font-size:28px; font-weight:bold; margin-bottom:8px;">189</div>
      <div class="text-sm" style="color:var(--success-green);">✓ 76.5% completion rate</div>
    </div>
    <div class="card">
      <div class="text-sm text-sec mb-2">Active Relief Workers</div>
      <div style="font-size:28px; font-weight:bold; margin-bottom:8px;">142</div>
      <div class="text-sm text-sec">Across 5 zones</div>
    </div>
    <div class="card">
      <div class="text-sm text-sec mb-2">Pending Blockchain Sync</div>
      <div style="font-size:28px; font-weight:bold; margin-bottom:8px;">23</div>
      <div class="text-sm" style="color:var(--warn-orange);">⚠ Will sync when online</div>
    </div>
  </div>

  <div class="card mb-8 p-0" style="overflow:hidden;">
    <div class="flex items-center justify-between" style="padding:16px 24px; border-bottom:1px solid var(--border);">
      <h3 style="font-size:16px;">Live Map</h3>
      <div style="display:flex; gap:8px;">
        <button class="pill pill-gray">All</button>
        <button class="pill pill-red">Critical</button>
        <button class="pill pill-blue">Medical</button>
        <button class="pill pill-gray">Food</button>
        <button class="pill pill-gray">Shelter</button>
        <button class="pill pill-gray">Missing</button>
        <button class="pill pill-gray">Supply</button>
      </div>
      <div><button class="pill pill-gray">+</button> <button class="pill pill-gray">-</button></div>
    </div>
    <div class="map-container">
      <div style="position:absolute; inset:0; background: #0b1a2a; background-image: linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px); background-size: 50px 50px;"></div>
      <svg width="100%" height="100%" style="position:absolute; inset:0;">
        <path d="M 0,0 L 400,0 L 500,400 L 0,400 Z" fill="rgba(232, 64, 64, 0.2)" stroke="rgba(232,64,64,0.5)"/>
        <text x="200" y="200" fill="white" font-size="20" font-weight="bold" opacity="0.3">ZONE 4</text>
      </svg>
      <div class="map-pin" style="top:30%; left:40%; background:var(--accent-red);"></div>
      <div class="map-pin" style="top:35%; left:45%; background:var(--accent-red);"></div>
      <div class="map-pin" style="top:50%; left:60%; background:var(--warn-orange);"></div>
      <div class="map-pin" style="top:60%; left:30%; background:var(--info-blue);"></div>
      <div class="map-pin" style="top:20%; left:70%; background:var(--success-green);"></div>
      <div class="map-pin" style="top:80%; left:50%; background:yellow;"></div>
      <div style="position:absolute; bottom:20px; right:20px; background:var(--card-bg); padding:12px; border-radius:8px; border:1px solid var(--border); font-size:11px;">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;"><span style="width:8px;height:8px;background:var(--accent-red);border-radius:50%;"></span> Critical</div>
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;"><span style="width:8px;height:8px;background:var(--warn-orange);border-radius:50%;"></span> High Urgency</div>
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;"><span style="width:8px;height:8px;background:var(--success-green);border-radius:50%;"></span> Verified</div>
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;"><span style="width:8px;height:8px;background:var(--info-blue);border-radius:50%;"></span> Medical</div>
        <div style="display:flex;align-items:center;gap:6px;"><span style="width:8px;height:8px;background:yellow;border-radius:50%;"></span> Shelter</div>
      </div>
    </div>
  </div>

  <div class="card mb-8">
    <div class="flex items-center justify-between mb-4">
      <h3>Recent Relief Requests</h3>
      <div class="flex gap-4">
        <a href="#" style="color:var(--info-blue); font-size:13px;">View All</a>
        <button class="btn-red btn-sm" data-route="submit-page">+ New Request</button>
        <select style="width:auto; padding:4px 8px; font-size:12px;"><option>Filter</option></select>
      </div>
    </div>
    <div class="table-container">
      <table>
        <thead><tr><th>#</th><th>Type</th><th>Details</th><th>Zone</th><th>Urgency</th><th>Submitted By</th><th>Time</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          <tr>
            <td>1</td><td><b>Food Request</b></td><td>50 families near river</td><td>Zone 4</td>
            <td><span class="pill pill-red">CRITICAL</span></td><td>Rahul Sharma</td><td>12 min ago</td>
            <td><span class="pill pill-amber">PENDING</span></td>
            <td style="display:flex;gap:4px;"><button class="btn-green btn-sm">Verify</button><button class="btn-outline btn-sm">Reject</button><button class="btn-blue btn-sm">View</button></td>
          </tr>
          <tr>
            <td>2</td><td><b>Medical</b></td><td>12 injured workers</td><td>Zone 4</td>
            <td><span class="pill pill-red">CRITICAL</span></td><td>Dr. Priya</td><td>18 min ago</td>
            <td><span class="pill pill-amber">PENDING</span></td>
            <td style="display:flex;gap:4px;"><button class="btn-green btn-sm">Verify</button><button class="btn-outline btn-sm">Reject</button><button class="btn-blue btn-sm">View</button></td>
          </tr>
          <tr>
            <td>3</td><td><b>Shelter</b></td><td>Capacity 200, occupied 340</td><td>Zone 3</td>
            <td><span class="pill pill-orange">HIGH</span></td><td>NGO Team B</td><td>34 min ago</td>
            <td><span class="pill pill-green">VERIFIED ✓</span></td>
            <td style="display:flex;gap:4px;"><button class="btn-blue btn-sm">View</button><button class="btn-outline btn-sm" style="color:white;border-color:var(--border);">Chain ⛓</button></td>
          </tr>
          <tr>
            <td>4</td><td><b>Missing Person</b></td><td>Male, 45yrs, last seen bridge</td><td>Zone 4</td>
            <td><span class="pill pill-orange">HIGH</span></td><td>Volunteer K</td><td>45 min ago</td>
            <td><span class="pill pill-amber">PENDING</span></td>
            <td style="display:flex;gap:4px;"><button class="btn-green btn-sm">Verify</button><button class="btn-outline btn-sm">Reject</button><button class="btn-blue btn-sm">View</button></td>
          </tr>
          <tr>
            <td>5</td><td><b>Supply Delivery</b></td><td>500 water bottles delivered</td><td>Zone 2</td>
            <td><span class="pill pill-green">LOW</span></td><td>Army Unit 3</td><td>1 hr ago</td>
            <td><span class="pill pill-green">VERIFIED ✓</span></td>
            <td style="display:flex;gap:4px;"><button class="btn-blue btn-sm">View</button><button class="btn-outline btn-sm" style="color:white;border-color:var(--border);">Chain ⛓</button></td>
          </tr>
          <tr>
            <td>6</td><td><b>Food Request</b></td><td>Medical camp needs food</td><td>Zone 1</td>
            <td><span class="pill pill-yellow">MEDIUM</span></td><td>Hospital A</td><td>2 hr ago</td>
            <td><span class="pill pill-green">VERIFIED ✓</span></td>
            <td style="display:flex;gap:4px;"><button class="btn-blue btn-sm">View</button><button class="btn-outline btn-sm" style="color:white;border-color:var(--border);">Chain ⛓</button></td>
          </tr>
          <tr>
            <td>7</td><td><b>Medical</b></td><td>Insulin shortage critical</td><td>Zone 5</td>
            <td><span class="pill pill-red">CRITICAL</span></td><td>Dr. Meena</td><td>2 hr ago</td>
            <td><span class="pill pill-amber">PENDING</span></td>
            <td style="display:flex;gap:4px;"><button class="btn-green btn-sm">Verify</button><button class="btn-outline btn-sm">Reject</button><button class="btn-blue btn-sm">View</button></td>
          </tr>
          <tr>
            <td>8</td><td><b>Shelter</b></td><td>School converted to shelter</td><td>Zone 3</td>
            <td><span class="pill pill-yellow">MEDIUM</span></td><td>Govt Team</td><td>3 hr ago</td>
            <td><span class="pill pill-red">REJECTED ✗</span></td>
            <td style="display:flex;gap:4px;"><button class="btn-blue btn-sm">View</button><button class="btn-outline btn-sm">Resubmit</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div style="display:flex; gap:24px; margin-bottom:32px;">
    <div class="card" style="width:60%;">
      <h3 style="margin-bottom:24px;">Request Breakdown Today</h3>
      <div class="bar-chart-row"><div style="width:120px;font-size:12px;">Food (35%)</div><div class="bar-track"><div class="bar-fill" style="width:35%;background:#eab308;"></div></div></div>
      <div class="bar-chart-row"><div style="width:120px;font-size:12px;">Medical (28%)</div><div class="bar-track"><div class="bar-fill" style="width:28%;background:var(--info-blue);"></div></div></div>
      <div class="bar-chart-row"><div style="width:120px;font-size:12px;">Shelter (18%)</div><div class="bar-track"><div class="bar-fill" style="width:18%;background:yellow;"></div></div></div>
      <div class="bar-chart-row"><div style="width:120px;font-size:12px;">Missing Persons (10%)</div><div class="bar-track"><div class="bar-fill" style="width:10%;background:purple;"></div></div></div>
      <div class="bar-chart-row"><div style="width:120px;font-size:12px;">Supply (9%)</div><div class="bar-track"><div class="bar-fill" style="width:9%;background:var(--success-green);"></div></div></div>
    </div>
    <div class="card" style="width:40%;">
      <h3 style="margin-bottom:24px; display:flex; align-items:center; gap:8px;">Live Activity Feed <span style="width:8px;height:8px;background:var(--success-green);border-radius:50%;display:inline-block;"></span></h3>
      <div style="font-size:13px; display:flex; flex-direction:column; gap:16px;">
        <div>🔴 CRITICAL: Food request in Zone 4 <span class="text-sec">— 2 min ago</span></div>
        <div>✅ Verified: Shelter update Zone 3 <span class="text-sec">— 5 min ago</span></div>
        <div>⛓ Blockchain: Record #2847 confirmed <span class="text-sec">— 8 min ago</span></div>
        <div>👤 New user: Dr. Sharma joined Zone 4 <span class="text-sec">— 12 min ago</span></div>
        <div>🔴 CRITICAL: Medical — insulin shortage <span class="text-sec">— 18 min ago</span></div>
        <div>✅ Synced: 15 offline records uploaded <span class="text-sec">— 23 min ago</span></div>
        <div>📦 Supply: 500 bottles delivered Zone 2 <span class="text-sec">— 34 min ago</span></div>
        <div>⚠ Alert: Cyclone path updated <span class="text-sec">— 45 min ago</span></div>
      </div>
    </div>
  </div>

  <div class="card">
    <h3 style="margin-bottom:16px;">Offline Data Sync Status</h3>
    <div style="background:var(--border); height:8px; border-radius:4px; margin-bottom:8px; overflow:hidden;"><div style="width:30%; height:100%; background:var(--warn-orange);"></div></div>
    <p class="text-sm text-sec mb-4">23 records pending sync</p>
    <div class="grid-3 mb-4">
      <div style="padding:16px; border:1px solid var(--warn-orange); border-radius:var(--radius-btn); background:rgba(249,115,22,0.1);"><div class="text-sec text-sm">Saved Offline</div><div style="font-size:20px;font-weight:bold;color:var(--warn-orange);">23 records</div></div>
      <div style="padding:16px; border:1px solid var(--success-green); border-radius:var(--radius-btn); background:rgba(34,197,94,0.1);"><div class="text-sec text-sm">Synced Today</div><div style="font-size:20px;font-weight:bold;color:var(--success-green);">156 records</div></div>
      <div style="padding:16px; border:1px solid var(--accent-red); border-radius:var(--radius-btn); background:rgba(232,64,64,0.1);"><div class="text-sec text-sm">Failed Sync</div><div style="font-size:20px;font-weight:bold;color:var(--accent-red);display:flex;justify-content:space-between;">2 records <button class="btn-sm btn-outline">Retry</button></div></div>
    </div>
    <details>
      <summary style="cursor:pointer; font-size:13px; font-weight:bold; color:var(--info-blue);">How offline sync works</summary>
      <div style="padding:12px; font-size:12px; color:var(--text-sec); border-left:2px solid var(--info-blue); margin-top:8px;">
        When offline: data saves to IndexedDB in your browser.<br>
        When online: auto-uploads to server + blockchain.<br>
        Conflict handling: newest timestamp wins.
      </div>
    </details>
  </div>
</section>`,

  submit: `
<section id="submit-page" class="page hidden">
  <div class="text-sm text-sec mb-4">Dashboard > Submit Request</div>
  <h1 class="page-header">Submit Relief Request</h1>
  <p class="page-subheader">All requests are timestamped and GPS-tagged</p>
  
  <div style="background:rgba(34, 197, 94, 0.15); border:1px solid var(--success-green); padding:12px; border-radius:var(--radius-btn); margin-bottom:24px; font-size:13px; display:flex; align-items:center; gap:8px;">
    📍 GPS Active — Lat: 22.5726, Lng: 88.3639 — Accuracy: ±8 meters — Zone 4 detected
  </div>

  <div style="display:flex; gap:24px;">
    <div style="flex:1;">
      <h3 style="margin-bottom:12px; font-size:14px;">Request Type</h3>
      <div class="grid-2 mb-6">
        <div class="role-card selected" style="padding:12px; text-align:center;">🍞 Food Request</div>
        <div class="role-card" style="padding:12px; text-align:center;">💊 Medical Need</div>
        <div class="role-card" style="padding:12px; text-align:center;">🏠 Shelter Update</div>
        <div class="role-card" style="padding:12px; text-align:center;">👤 Missing Person</div>
        <div class="role-card" style="padding:12px; text-align:center; grid-column:span 2;">📦 Supply Status</div>
      </div>

      <h3 style="margin-bottom:12px; font-size:14px;">Urgency Level</h3>
      <div class="grid-4 mb-6">
        <button class="btn-red">🔴 CRITICAL</button>
        <button class="btn-outline" style="color:var(--warn-orange);border-color:var(--warn-orange);">🟠 HIGH</button>
        <button class="btn-outline" style="color:yellow;border-color:yellow;">🟡 MEDIUM</button>
        <button class="btn-outline" style="color:var(--success-green);border-color:var(--success-green);">🟢 LOW</button>
      </div>

      <div class="mb-4">
        <label style="display:block;margin-bottom:8px;font-size:13px;">Zone</label>
        <select><option>Zone 4 — West</option><option>Zone 1</option><option>Zone 2</option><option>Zone 3</option><option>Zone 5</option></select>
      </div>
      <div class="mb-4">
        <label style="display:block;margin-bottom:8px;font-size:13px;">Request Title</label>
        <input type="text" placeholder="E.g. Stranded families need drinking water">
      </div>
      <div class="mb-4">
        <label style="display:block;margin-bottom:8px;font-size:13px;">Detailed Description</label>
        <textarea rows="4" placeholder="Describe the situation in detail..."></textarea>
      </div>
      <div class="mb-4">
        <label style="display:block;margin-bottom:8px;font-size:13px;">Number of People Affected</label>
        <input type="number" placeholder="0">
      </div>
    </div>
    
    <div style="flex:1; background:rgba(255,255,255,0.02); border:1px solid var(--border); border-radius:var(--radius-card); padding:24px;">
      <h3 style="margin-bottom:16px; font-size:14px; color:var(--accent-red); border-bottom:1px solid var(--border); padding-bottom:8px;">Specific to Food Request</h3>
      
      <div class="mb-4">
        <label style="display:block;margin-bottom:8px;font-size:13px;">Food Type needed</label>
        <div class="grid-2" style="font-size:13px; gap:8px;">
          <label><input type="checkbox"> Rice/Grains</label>
          <label><input type="checkbox"> Drinking Water</label>
          <label><input type="checkbox"> Baby Food</label>
          <label><input type="checkbox"> Medical Supplements</label>
          <label><input type="checkbox"> Cooked Meals</label>
          <label><input type="checkbox"> Other</label>
        </div>
      </div>
      
      <div class="mb-4">
        <label style="display:block;margin-bottom:8px;font-size:13px;">Quantity needed</label>
        <div style="display:flex; gap:8px;"><input type="number" placeholder="Amount" style="flex:2;"><select style="flex:1;"><option>kg</option><option>liters</option><option>units</option></select></div>
      </div>
      
      <div class="mb-4">
        <label style="display:block;margin-bottom:8px;font-size:13px;">Frequency</label>
        <div style="display:flex; gap:16px; font-size:13px;">
          <label><input type="radio" name="freq" checked> One-time</label>
          <label><input type="radio" name="freq"> Daily</label>
          <label><input type="radio" name="freq"> Weekly</label>
        </div>
      </div>
      
      <div class="mb-4">
        <label style="display:block;margin-bottom:8px;font-size:13px;">Dietary restrictions</label>
        <input type="text" placeholder="Any specific requirements...">
      </div>
      
      <div class="mb-6">
        <label style="display:block;margin-bottom:8px;font-size:13px;">Contact person at location</label>
        <div style="display:flex; gap:8px;"><input type="text" placeholder="Name"><input type="text" placeholder="Phone"></div>
      </div>
      
      <div class="mb-6">
        <label style="display:block;margin-bottom:8px;font-size:13px;">Photo Upload</label>
        <div style="border:2px dashed var(--border); padding:24px; text-align:center; border-radius:var(--radius-btn); margin-bottom:12px; cursor:pointer; background:rgba(255,255,255,0.02);">
          Drop photos here or click to upload<br><span class="text-sec text-sm">Max 5 photos, 5MB each</span>
        </div>
        <div style="display:flex; gap:8px;">
          <div style="width:60px; height:60px; background:var(--border); border-radius:4px;"></div>
          <div style="width:60px; height:60px; background:var(--border); border-radius:4px;"></div>
        </div>
      </div>

      <div>
        <label style="display:block;margin-bottom:8px;font-size:13px;">GPS Location (Auto-filled)</label>
        <div style="display:flex; align-items:center; gap:12px;">
          <div style="width:80px; height:60px; background:#192a3e; border:1px solid var(--border); border-radius:4px; display:flex; align-items:center; justify-content:center;"><div style="width:8px;height:8px;background:var(--accent-red);border-radius:50%;"></div></div>
          <div class="text-sm text-sec">Lat: 22.5726<br>Lng: 88.3639</div>
        </div>
      </div>
    </div>
  </div>

  <div style="margin-top:32px; border-top:1px solid var(--border); padding-top:24px;">
    <div style="color:var(--warn-orange); font-size:13px; font-weight:bold; margin-bottom:16px;">⚡ If you lose connection, this form auto-saves and will submit when reconnected</div>
    <div style="display:flex; gap:16px; margin-bottom:12px;">
      <button class="btn-outline" style="flex:1;">Save Draft</button>
      <button class="btn-red" style="flex:1;">Submit Request</button>
    </div>
    <div class="text-center text-sm text-sec">After coordinator verification, this record will be permanently stored on blockchain</div>
  </div>
</section>`,

  coordinator: `
<section id="coordinator-page" class="page hidden">
  <h1 class="page-header">Coordinator Panel — Zone 4</h1>
  <p class="page-subheader">Review, verify, and assign relief requests</p>

  <div class="grid-4 mb-8">
    <div class="card" style="border-left:4px solid var(--warn-orange);">
      <div style="font-size:24px; font-weight:bold;">12</div>
      <div style="font-size:14px; font-weight:bold;">Pending Review</div>
      <div class="text-sm text-sec mt-1">Requires your attention</div>
    </div>
    <div class="card" style="border-left:4px solid var(--success-green);">
      <div style="font-size:24px; font-weight:bold;">34</div>
      <div style="font-size:14px; font-weight:bold;">Verified Today</div>
      <div class="text-sm text-sec mt-1">Written to blockchain</div>
    </div>
    <div class="card" style="border-left:4px solid var(--accent-red);">
      <div style="font-size:24px; font-weight:bold;">3</div>
      <div style="font-size:14px; font-weight:bold;">Rejected</div>
      <div class="text-sm text-sec mt-1">Sent back for revision</div>
    </div>
    <div class="card" style="border-left:4px solid var(--info-blue);">
      <div style="font-size:24px; font-weight:bold;">8</div>
      <div style="font-size:14px; font-weight:bold;">Team Members</div>
      <div class="text-sm text-sec mt-1">Active in your zone</div>
    </div>
  </div>

  <div style="background:var(--card-bg); padding:16px; border-radius:var(--radius-card); border:1px solid var(--border); display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
    <div style="display:flex; gap:8px;">
      <button class="pill pill-gray" style="color:white; border-color:white;">All 12</button>
      <button class="pill pill-red">Critical 5</button>
      <button class="pill pill-blue">Medical 3</button>
      <button class="pill pill-gray">Food 4</button>
      <button class="pill pill-gray">Shelter 2</button>
      <button class="pill pill-gray">Missing 1</button>
      <button class="pill pill-gray">Supply 2</button>
      <button class="pill pill-green">Verified</button>
      <button class="pill pill-red">Rejected</button>
    </div>
    <div style="font-size:13px; color:var(--text-sec); display:flex; align-items:center; gap:8px;">
      Sort by: <select style="width:auto; padding:4px; font-size:12px;"><option>Newest</option><option>Urgency</option><option>Type</option><option>Zone</option></select>
    </div>
  </div>

  <div style="display:flex; flex-direction:column; gap:16px; margin-bottom:32px;">
    <!-- Card 1 -->
    <div class="card">
      <div style="display:flex; justify-content:space-between; margin-bottom:12px; border-bottom:1px solid var(--border); padding-bottom:12px;">
        <div style="font-weight:bold; font-size:14px; display:flex; align-items:center; gap:12px;">
          <span class="pill pill-red">🔴 CRITICAL</span> <span style="color:var(--text-sec);">•</span> FOOD REQUEST <span style="color:var(--text-sec);">•</span> Zone 4
        </div>
        <div style="color:var(--text-sec); font-family:monospace;">#2851</div>
      </div>
      <p style="font-size:16px; margin-bottom:12px;">"50 families stranded near Ganges river bank need immediate food and drinking water"</p>
      <div style="display:flex; gap:24px; font-size:13px; color:var(--text-sec); margin-bottom:16px;">
        <div>👤 Submitted by: <b style="color:white;">Rahul Sharma</b> (Relief Worker)</div>
        <div>📍 Lat: 22.5726, Lng: 88.3639 &nbsp; 📸 3 photos attached</div>
        <div>⏰ 12 minutes ago &nbsp; • &nbsp; 👥 ~250 people affected</div>
      </div>
      <div style="background:rgba(255,255,255,0.03); padding:16px; border-radius:var(--radius-btn); border:1px solid var(--border); margin-bottom:16px; font-size:13px;">
        <div style="font-weight:bold; margin-bottom:8px;">FOOD NEEDED: <span style="color:var(--success-green);">Rice/Grains ✓ Water ✓ Baby Food ✓</span></div>
        <div>Quantity: 500kg rice, 1000L water, 50 baby food kits</div>
        <div style="margin-top:4px;">Contact: Mohan Das +91-9876543210</div>
      </div>
      <div style="display:flex; gap:12px;">
        <button class="btn-green btn-sm" style="font-weight:bold;">✅ VERIFY & PUSH TO BLOCKCHAIN</button>
        <button class="btn-outline btn-sm" style="color:var(--accent-red); border-color:var(--accent-red);">❌ REJECT</button>
        <button class="btn-outline btn-sm" style="color:white; border-color:var(--border);">Assign</button>
        <button class="btn-outline btn-sm" style="color:var(--info-blue); border-color:var(--border); margin-left:auto;">📋 View Full Details</button>
        <button class="btn-outline btn-sm" style="color:white; border-color:var(--border);">💬 Add Note</button>
      </div>
    </div>
    <!-- Card 2 -->
    <div class="card">
      <div style="display:flex; justify-content:space-between; margin-bottom:12px; border-bottom:1px solid var(--border); padding-bottom:12px;">
        <div style="font-weight:bold; font-size:14px; display:flex; align-items:center; gap:12px;">
          <span class="pill pill-red">🔴 CRITICAL</span> <span style="color:var(--text-sec);">•</span> MEDICAL <span style="color:var(--text-sec);">•</span> Zone 4
        </div>
        <div style="color:var(--text-sec); font-family:monospace;">#2852</div>
      </div>
      <p style="font-size:16px; margin-bottom:12px;">"12 workers severely injured in collapsed building rubble. Need immediate trauma support."</p>
      <div style="display:flex; gap:24px; font-size:13px; color:var(--text-sec); margin-bottom:16px;">
        <div>👤 Submitted by: <b style="color:white;">Dr. Priya</b> (Hospital Staff)</div>
        <div>📍 Lat: 22.5800, Lng: 88.3700 &nbsp; 📸 0 photos attached</div>
        <div>⏰ 18 minutes ago &nbsp; • &nbsp; 👥 12 patients</div>
      </div>
      <div style="background:rgba(255,255,255,0.03); padding:16px; border-radius:var(--radius-btn); border:1px solid var(--border); margin-bottom:16px; font-size:13px;">
        <div style="font-weight:bold; margin-bottom:8px;">INJURY TYPE: <span style="color:var(--accent-red);">Crush injuries, fractures</span></div>
        <div>Proximity: 2km from Base Hospital A</div>
      </div>
      <div style="display:flex; gap:12px;">
        <button class="btn-green btn-sm" style="font-weight:bold;">✅ VERIFY</button>
        <button class="btn-outline btn-sm" style="color:var(--accent-red); border-color:var(--accent-red);">❌ REJECT</button>
        <button class="btn-outline btn-sm" style="color:white; border-color:var(--border);">Assign to Dr. Team</button>
      </div>
    </div>
    <!-- Card 3 -->
    <div class="card">
      <div style="display:flex; justify-content:space-between; margin-bottom:12px; border-bottom:1px solid var(--border); padding-bottom:12px;">
        <div style="font-weight:bold; font-size:14px; display:flex; align-items:center; gap:12px;">
          <span class="pill pill-orange">🟠 HIGH</span> <span style="color:var(--text-sec);">•</span> MISSING PERSON <span style="color:var(--text-sec);">•</span> Zone 4
        </div>
        <div style="color:var(--text-sec); font-family:monospace;">#2853</div>
      </div>
      <p style="font-size:16px; margin-bottom:12px;">"Male, 45 years old, swept away near main bridge during flash flood."</p>
      <div style="display:flex; gap:24px; font-size:13px; color:var(--text-sec); margin-bottom:16px;">
        <div>👤 Submitted by: <b style="color:white;">Volunteer K</b> (Volunteer)</div>
        <div>📍 Lat: 22.5600, Lng: 88.3500 &nbsp; 📸 1 photo attached</div>
        <div>⏰ 45 minutes ago</div>
      </div>
      <div style="background:rgba(255,255,255,0.03); padding:16px; border-radius:var(--radius-btn); border:1px solid var(--border); margin-bottom:16px; font-size:13px;">
        <div style="font-weight:bold; margin-bottom:8px;">DESCRIPTION: <span style="color:var(--text-sec);font-weight:normal;">Blue shirt, black pants, approx 5'8" height. Known as Ramesh.</span></div>
      </div>
      <div style="display:flex; gap:12px;">
        <button class="btn-green btn-sm" style="font-weight:bold;">✅ VERIFY</button>
        <button class="btn-outline btn-sm" style="color:var(--accent-red); border-color:var(--accent-red);">❌ REJECT</button>
        <button class="btn-outline btn-sm" style="color:white; border-color:var(--border);">Alert Search Teams</button>
      </div>
    </div>
    <!-- Card 4 -->
    <div class="card">
      <div style="display:flex; justify-content:space-between; margin-bottom:12px; border-bottom:1px solid var(--border); padding-bottom:12px;">
        <div style="font-weight:bold; font-size:14px; display:flex; align-items:center; gap:12px;">
          <span class="pill pill-yellow">🟡 MEDIUM</span> <span style="color:var(--text-sec);">•</span> SHELTER <span style="color:var(--text-sec);">•</span> Zone 3
        </div>
        <div style="color:var(--text-sec); font-family:monospace;">#2854</div>
      </div>
      <p style="font-size:16px; margin-bottom:12px;">"School building converted to temporary shelter. Almost at maximum capacity."</p>
      <div style="display:flex; gap:24px; font-size:13px; color:var(--text-sec); margin-bottom:16px;">
        <div>👤 Submitted by: <b style="color:white;">Govt Team</b> (NGO Rep)</div>
        <div>📍 Lat: 22.5000, Lng: 88.3000 &nbsp; 📸 0 photos attached</div>
        <div>⏰ 3 hours ago</div>
      </div>
      <div style="background:rgba(255,255,255,0.03); padding:16px; border-radius:var(--radius-btn); border:1px solid var(--border); margin-bottom:16px; font-size:13px;">
        <div style="font-weight:bold; margin-bottom:8px;">STATUS: <span style="color:var(--warn-orange);">Capacity 200, Current Occupancy 195</span></div>
        <div>Needs: Blankets and portable toilets required immediately.</div>
      </div>
      <div style="display:flex; gap:12px;">
        <button class="btn-green btn-sm" style="font-weight:bold;">✅ VERIFY</button>
        <button class="btn-outline btn-sm" style="color:var(--accent-red); border-color:var(--accent-red);">❌ REJECT</button>
        <button class="btn-outline btn-sm" style="color:white; border-color:var(--border);">Assign Resources</button>
      </div>
    </div>
  </div>

  <div class="card mb-8">
    <h3 style="margin-bottom:16px;">Your Team — Zone 4</h3>
    <div class="table-container">
      <table>
        <thead><tr><th>Name</th><th>Role</th><th>Status</th><th>Current Task</th><th>Last Active</th><th>Action</th></tr></thead>
        <tbody>
          <tr><td>Rahul Sharma</td><td>Relief Worker</td><td><span class="pill pill-green">ACTIVE</span></td><td>Food Distribution</td><td>Just now</td><td><button class="btn-outline btn-sm">Assign Task</button> <button class="btn-outline btn-sm">Message</button> <button class="btn-outline btn-sm">View Location</button></td></tr>
          <tr><td>Dr. Priya</td><td>Hospital Staff</td><td><span class="pill pill-green">ACTIVE</span></td><td>Trauma Center</td><td>5m ago</td><td><button class="btn-outline btn-sm">Assign Task</button> <button class="btn-outline btn-sm">Message</button> <button class="btn-outline btn-sm">View Location</button></td></tr>
          <tr><td>Volunteer K</td><td>Volunteer</td><td><span class="pill pill-amber">ON BREAK</span></td><td>Search Ops</td><td>20m ago</td><td><button class="btn-outline btn-sm">Assign Task</button> <button class="btn-outline btn-sm">Message</button> <button class="btn-outline btn-sm">View Location</button></td></tr>
          <tr><td>Team Alpha</td><td>NGO Rep</td><td><span class="pill pill-green">ACTIVE</span></td><td>Water Delivery</td><td>12m ago</td><td><button class="btn-outline btn-sm">Assign Task</button> <button class="btn-outline btn-sm">Message</button> <button class="btn-outline btn-sm">View Location</button></td></tr>
          <tr><td>Amit Kumar</td><td>Relief Worker</td><td><span class="pill pill-gray">OFFLINE</span></td><td>---</td><td>2h ago</td><td><button class="btn-outline btn-sm" disabled>Assign Task</button> <button class="btn-outline btn-sm">Message</button> <button class="btn-outline btn-sm" disabled>View Location</button></td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="card">
    <h3 style="margin-bottom:16px;">Recent Blockchain Transactions</h3>
    <div class="table-container">
      <table>
        <thead><tr><th>TxHash</th><th>Request ID</th><th>Verified By</th><th>Time</th><th>Block Number</th><th>Status</th></tr></thead>
        <tbody>
          <tr><td style="font-family:monospace;color:var(--success-green);">0x1a2b...3c4d</td><td>#2847</td><td>Jane Doe</td><td>8 min ago</td><td>#18,934,721</td><td><a href="#" style="color:var(--info-blue);">View on Chain →</a></td></tr>
          <tr><td style="font-family:monospace;color:var(--success-green);">0x8f9e...1d2c</td><td>#2846</td><td>Jane Doe</td><td>23 min ago</td><td>#18,934,680</td><td><a href="#" style="color:var(--info-blue);">View on Chain →</a></td></tr>
          <tr><td style="font-family:monospace;color:var(--success-green);">0x4b5a...6f7e</td><td>#2840</td><td>Jane Doe</td><td>1 hr ago</td><td>#18,934,550</td><td><a href="#" style="color:var(--info-blue);">View on Chain →</a></td></tr>
          <tr><td style="font-family:monospace;color:var(--success-green);">0x9c8d...7b6a</td><td>#2835</td><td>Jane Doe</td><td>3 hr ago</td><td>#18,933,900</td><td><a href="#" style="color:var(--info-blue);">View on Chain →</a></td></tr>
          <tr><td style="font-family:monospace;color:var(--success-green);">0x2e3f...4a5b</td><td>#2830</td><td>Jane Doe</td><td>4 hr ago</td><td>#18,933,650</td><td><a href="#" style="color:var(--info-blue);">View on Chain →</a></td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>`
};

module.exports = { pages, svgs };
