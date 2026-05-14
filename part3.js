const pagesPart3 = {
  requests: `
<section id="requests-page" class="page hidden">
  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
    <h1 class="page-header">All Relief Requests</h1>
    <button class="btn-red">+ New Request</button>
  </div>
  <div style="background:var(--card-bg); padding:16px; border-radius:var(--radius-card); border:1px solid var(--border); display:flex; gap:16px; margin-bottom:24px;">
    <input type="text" placeholder="Search requests..." style="flex:1;">
    <select style="width:150px;"><option>All Zones</option></select>
    <select style="width:150px;"><option>All Types</option></select>
    <select style="width:150px;"><option>All Statuses</option></select>
  </div>
  <div class="card">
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
        </tbody>
      </table>
    </div>
  </div>
</section>`,

  team: `
<section id="team-page" class="page hidden">
  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
    <h1 class="page-header">Team Management</h1>
    <button class="btn-red">+ Invite Member</button>
  </div>
  <div class="grid-3 mb-8">
    <div class="card" style="display:flex; gap:16px; align-items:center;">
      <div style="width:48px; height:48px; border-radius:50%; background:var(--info-blue); display:flex; align-items:center; justify-content:center; font-weight:bold;">RS</div>
      <div>
        <div style="font-weight:bold;">Rahul Sharma</div>
        <div class="text-sm text-sec">Relief Worker • Zone 4</div>
        <div class="text-sm" style="color:var(--success-green);">● Active</div>
      </div>
    </div>
    <div class="card" style="display:flex; gap:16px; align-items:center;">
      <div style="width:48px; height:48px; border-radius:50%; background:var(--accent-red); display:flex; align-items:center; justify-content:center; font-weight:bold;">DP</div>
      <div>
        <div style="font-weight:bold;">Dr. Priya</div>
        <div class="text-sm text-sec">Medical • Zone 4</div>
        <div class="text-sm" style="color:var(--success-green);">● Active</div>
      </div>
    </div>
    <div class="card" style="display:flex; gap:16px; align-items:center;">
      <div style="width:48px; height:48px; border-radius:50%; background:var(--warn-orange); display:flex; align-items:center; justify-content:center; font-weight:bold;">VK</div>
      <div>
        <div style="font-weight:bold;">Volunteer K</div>
        <div class="text-sm text-sec">Search & Rescue • Zone 4</div>
        <div class="text-sm" style="color:yellow;">● On Break</div>
      </div>
    </div>
  </div>
</section>`,

  zone: `
<section id="zone-page" class="page hidden">
  <h1 class="page-header">Zone Assignment & Live Map</h1>
  <div class="card mb-8 p-0" style="overflow:hidden; height:400px; position:relative;">
    <div style="position:absolute; inset:0; background: #0b1a2a; background-image: linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px); background-size: 50px 50px;"></div>
    <svg width="100%" height="100%" style="position:absolute; inset:0;">
      <path d="M 50,50 L 400,50 L 500,400 L 50,400 Z" fill="rgba(232, 64, 64, 0.2)" stroke="rgba(232,64,64,0.5)"/>
      <text x="250" y="200" fill="white" font-size="20" font-weight="bold" opacity="0.3">ZONE 4 ACTIVE</text>
    </svg>
    <div class="map-pin" style="top:30%; left:40%; background:var(--accent-red);"></div>
    <div class="map-pin" style="top:35%; left:45%; background:var(--accent-red);"></div>
    <div class="map-pin" style="top:50%; left:60%; background:var(--warn-orange);"></div>
  </div>
  <div class="grid-3">
    <div class="card"><div class="text-sm text-sec">Zone 4 Status</div><div style="font-size:24px; color:var(--accent-red); font-weight:bold;">CRITICAL</div></div>
    <div class="card"><div class="text-sm text-sec">Assigned Teams</div><div style="font-size:24px; font-weight:bold;">23</div></div>
    <div class="card"><div class="text-sm text-sec">Open Requests</div><div style="font-size:24px; font-weight:bold;">84</div></div>
  </div>
</section>`,

  resource: `
<section id="resource-page" class="page hidden">
  <h1 class="page-header">Resource Allocation</h1>
  <div class="card">
    <div class="table-container">
      <table>
        <thead><tr><th>Resource Type</th><th>Total Capacity</th><th>Currently Deployed</th><th>Available</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          <tr><td>Ambulances</td><td>50</td><td>45</td><td>5</td><td><span class="pill pill-red">LOW</span></td><td><button class="btn-sm btn-outline">Request More</button></td></tr>
          <tr><td>Rescue Boats</td><td>20</td><td>18</td><td>2</td><td><span class="pill pill-red">LOW</span></td><td><button class="btn-sm btn-outline">Request More</button></td></tr>
          <tr><td>Food Kits</td><td>10000</td><td>4500</td><td>5500</td><td><span class="pill pill-green">SUFFICIENT</span></td><td><button class="btn-sm btn-outline">Allocate</button></td></tr>
          <tr><td>Medical Kits</td><td>5000</td><td>4800</td><td>200</td><td><span class="pill pill-orange">WARNING</span></td><td><button class="btn-sm btn-outline">Allocate</button></td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>`,

  chat: `
<section id="chat-page" class="page hidden">
  <h1 class="page-header">Team Chat</h1>
  <div style="display:flex; gap:16px; height:600px;">
    <div class="card" style="width:300px; display:flex; flex-direction:column; gap:8px;">
      <div style="padding:12px; background:rgba(255,255,255,0.05); border-radius:8px;"># General Emergency</div>
      <div style="padding:12px; border-radius:8px; border:1px solid var(--border);"># Zone 4 Ops</div>
      <div style="padding:12px; border-radius:8px; border:1px solid var(--border);"># Medical Team</div>
    </div>
    <div class="card" style="flex:1; display:flex; flex-direction:column;">
      <div style="flex:1; overflow-y:auto; padding-bottom:16px; border-bottom:1px solid var(--border); margin-bottom:16px; display:flex; flex-direction:column; gap:16px;">
        <div><b>System:</b> Cyclone Remal alert triggered.</div>
        <div><b>Rahul:</b> We need boats at the river bank immediately.</div>
        <div><b>Coord_Jane:</b> @Rahul redirecting Rescue Team Alpha to your coordinates.</div>
      </div>
      <div style="display:flex; gap:8px;">
        <input type="text" placeholder="Type a message..." style="flex:1;">
        <button class="btn-red">Send</button>
      </div>
    </div>
  </div>
</section>`,

  blockchain: `
<section id="blockchain-page" class="page hidden">
  <h1 class="page-header">Blockchain Explorer</h1>
  <p class="page-subheader">Immutable records of all platform activity</p>
  <div class="grid-3 mb-8">
    <div class="card"><div class="text-sm text-sec">Network Status</div><div style="font-size:24px; color:var(--success-green); font-weight:bold;">CONNECTED</div></div>
    <div class="card"><div class="text-sm text-sec">Total Blocks</div><div style="font-size:24px; font-weight:bold;">18,934,721</div></div>
    <div class="card"><div class="text-sm text-sec">Sync Status</div><div style="font-size:24px; font-weight:bold;">UP TO DATE</div></div>
  </div>
  <div class="card">
    <div class="table-container">
      <table>
        <thead><tr><th>TxHash</th><th>Event</th><th>Block</th><th>Timestamp</th><th>Details</th></tr></thead>
        <tbody>
          <tr><td style="font-family:monospace;color:var(--info-blue);">0x1a2b...3c4d</td><td>REQUEST_VERIFIED</td><td>#18,934,721</td><td>8 min ago</td><td><button class="btn-sm btn-outline">View Data</button></td></tr>
          <tr><td style="font-family:monospace;color:var(--info-blue);">0x8f9e...1d2c</td><td>USER_REGISTERED</td><td>#18,934,680</td><td>23 min ago</td><td><button class="btn-sm btn-outline">View Data</button></td></tr>
          <tr><td style="font-family:monospace;color:var(--info-blue);">0x4b5a...6f7e</td><td>SUPPLY_DISPATCHED</td><td>#18,934,550</td><td>1 hr ago</td><td><button class="btn-sm btn-outline">View Data</button></td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>`,

  settings: `
<section id="settings-page" class="page hidden">
  <h1 class="page-header">System Settings</h1>
  <div class="card mb-4">
    <h3 style="margin-bottom:16px;">Network & Sync</h3>
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
      <div><div>Offline Mode Priority</div><div class="text-sm text-sec">Cache data aggressively when connection is unstable</div></div>
      <input type="checkbox" checked>
    </div>
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <div><div>Auto-Sync Interval</div><div class="text-sm text-sec">Frequency of pushing local data to blockchain</div></div>
      <select><option>Every 5 mins</option><option>Every 10 mins</option></select>
    </div>
  </div>
  <div class="card">
    <h3 style="margin-bottom:16px;">Notifications</h3>
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
      <div><div>Critical Alerts Override</div><div class="text-sm text-sec">Bypass silent mode for extreme severity alerts</div></div>
      <input type="checkbox" checked>
    </div>
  </div>
</section>`,

  support: `
<section id="support-page" class="page hidden">
  <h1 class="page-header">Help & Support</h1>
  <div class="card">
    <h3 style="margin-bottom:16px;">Frequently Asked Questions</h3>
    <div style="margin-bottom:16px; border-bottom:1px solid var(--border); padding-bottom:16px;">
      <b>What happens if I lose internet connection?</b><br>
      <span class="text-sec text-sm">RelayChain works offline-first. Your requests will be saved locally and automatically synced once connection is restored.</span>
    </div>
    <div style="margin-bottom:16px; border-bottom:1px solid var(--border); padding-bottom:16px;">
      <b>How do I report a bug?</b><br>
      <span class="text-sec text-sm">Contact the administrator at admin@relaychain.org or use the Team Chat channel #support.</span>
    </div>
  </div>
</section>`
};

module.exports = pagesPart3;
