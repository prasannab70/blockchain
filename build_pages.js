
const pagesRest = {
  admin: `
<section id="admin-page" class="page hidden">
  <h1 class="page-header">Admin Dashboard</h1>
  <p class="page-subheader">Full system overview and management</p>
  
  <div class="card mb-8" style="border:1px solid var(--info-blue);">
    <h3 style="margin-bottom:12px; color:var(--info-blue);">Emergency Broadcast Message</h3>
    <textarea rows="3" placeholder="Type emergency broadcast message..." style="margin-bottom:12px;"></textarea>
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <div style="display:flex; gap:12px;">
        <button class="btn-red">Send to All Zones</button>
        <button class="btn-outline">Send to Zone 4 Only</button>
        <button class="btn-outline">Send to Coordinators Only</button>
      </div>
      <div class="text-sm text-sec">Last broadcast sent 2 hours ago</div>
    </div>
  </div>

  <div class="grid-3 mb-4">
    <div class="card">
      <div class="text-sm text-sec mb-2">Total Users</div><div style="font-size:28px; font-weight:bold;">284</div><div class="text-sm text-sec">↑ +12 today</div>
    </div>
    <div class="card">
      <div class="text-sm text-sec mb-2">Total Requests</div><div style="font-size:28px; font-weight:bold;">3,847</div><div class="text-sm text-sec">↑ +247 today</div>
    </div>
    <div class="card">
      <div class="text-sm text-sec mb-2">Verified on Blockchain</div><div style="font-size:28px; font-weight:bold;">3,201</div><div class="text-sm text-sec">83.2% verification rate</div>
    </div>
  </div>
  <div class="grid-3 mb-8">
    <div class="card">
      <div class="text-sm text-sec mb-2">Active Zones</div><div style="font-size:28px; font-weight:bold;">5</div><div class="text-sm text-sec" style="color:var(--accent-red);">2 in emergency</div>
    </div>
    <div class="card">
      <div class="text-sm text-sec mb-2">Failed Syncs</div><div style="font-size:28px; font-weight:bold; color:var(--accent-red);">7</div><button class="btn-sm btn-outline mt-1">Retry All</button>
    </div>
    <div class="card">
      <div class="text-sm text-sec mb-2">System Uptime</div><div style="font-size:28px; font-weight:bold;">99.7%</div><div class="text-sm text-sec">Last restart 12 days ago</div>
    </div>
  </div>

  <div class="grid-3 mb-8">
    <div class="card">
      <h3 style="margin-bottom:24px; font-size:14px; text-align:center;">Requests by Type</h3>
      <div style="display:flex; justify-content:center; margin-bottom:24px;">
        <div class="donut-chart"><div class="donut-hole"></div></div>
      </div>
      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px; font-size:11px;">
        <span style="color:var(--info-blue);">● Food 35%</span>
        <span style="color:var(--success-green);">● Medical 28%</span>
        <span style="color:var(--warn-orange);">● Shelter 18%</span>
        <span style="color:var(--accent-red);">● Missing 10%</span>
        <span style="color:#888;">● Supply 9%</span>
      </div>
    </div>
    <div class="card">
      <h3 style="margin-bottom:24px; font-size:14px; text-align:center;">Requests over Time</h3>
      <svg width="100%" height="150" viewBox="0 0 100 50" preserveAspectRatio="none" style="margin-bottom:12px; border-bottom:1px solid var(--border); border-left:1px solid var(--border);">
        <path d="M 0,40 L 15,35 L 30,38 L 45,25 L 60,30 L 75,10 L 100,5" fill="none" stroke="var(--info-blue)" stroke-width="2"/>
        <path d="M 0,45 L 15,40 L 30,42 L 45,35 L 60,38 L 75,20 L 100,15" fill="none" stroke="var(--success-green)" stroke-width="2"/>
      </svg>
      <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--text-sec);"><span>Day 1</span><span>Day 7</span></div>
      <div style="text-align:center; font-size:11px; margin-top:8px;"><span style="color:var(--info-blue);">— Submitted</span> &nbsp; <span style="color:var(--success-green);">— Verified</span></div>
    </div>
    <div class="card">
      <h3 style="margin-bottom:24px; font-size:14px; text-align:center;">Zone Activity</h3>
      <div style="display:flex; flex-direction:column; gap:8px;">
        <div class="bar-chart-row"><div style="width:40px;font-size:11px;">Z1: 234</div><div class="bar-track"><div class="bar-fill" style="width:26%;background:var(--info-blue);"></div></div></div>
        <div class="bar-chart-row"><div style="width:40px;font-size:11px;">Z2: 189</div><div class="bar-track"><div class="bar-fill" style="width:21%;background:var(--info-blue);"></div></div></div>
        <div class="bar-chart-row"><div style="width:40px;font-size:11px;">Z3: 456</div><div class="bar-track"><div class="bar-fill" style="width:51%;background:var(--info-blue);"></div></div></div>
        <div class="bar-chart-row"><div style="width:40px;font-size:11px;color:var(--accent-red);font-weight:bold;">Z4: 891</div><div class="bar-track"><div class="bar-fill" style="width:100%;background:var(--accent-red);"></div></div></div>
        <div class="bar-chart-row"><div style="width:40px;font-size:11px;">Z5: 123</div><div class="bar-track"><div class="bar-fill" style="width:14%;background:var(--info-blue);"></div></div></div>
      </div>
    </div>
  </div>

  <div class="card mb-8">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
      <h3 style="font-size:16px;">User Management</h3>
      <div style="display:flex; gap:12px;">
        <input type="text" placeholder="Search..." style="width:200px; padding:4px 8px;">
        <select style="width:auto; padding:4px 8px;"><option>All Roles</option></select>
        <select style="width:auto; padding:4px 8px;"><option>All Zones</option></select>
      </div>
    </div>
    <div class="table-container">
      <table>
        <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Role</th><th>Zone</th><th>Status</th><th>Joined</th><th>Last Active</th><th>Actions</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Rahul Sharma</td><td>rahul@example.com</td><td>Relief Worker</td><td>Zone 4</td><td><span class="pill pill-green">ACTIVE</span></td><td>12 Jan 2026</td><td>Just now</td><td><button class="btn-outline btn-sm">Edit</button> <button class="btn-outline btn-sm">Deactivate</button> <button class="btn-outline btn-sm">Activity</button> <button class="btn-outline btn-sm" style="color:var(--accent-red);border-color:var(--accent-red);">Del</button></td></tr>
          <tr><td>2</td><td>Dr. Priya</td><td>priya@hospital.org</td><td>Hospital Staff</td><td>Zone 4</td><td><span class="pill pill-green">ACTIVE</span></td><td>15 Jan 2026</td><td>5 mins ago</td><td><button class="btn-outline btn-sm">Edit</button> <button class="btn-outline btn-sm">Deactivate</button> <button class="btn-outline btn-sm">Activity</button> <button class="btn-outline btn-sm" style="color:var(--accent-red);border-color:var(--accent-red);">Del</button></td></tr>
          <tr><td>3</td><td>NGO Team B</td><td>contact@ngo-b.org</td><td>NGO Rep</td><td>Zone 3</td><td><span class="pill pill-green">ACTIVE</span></td><td>02 Feb 2026</td><td>1 hr ago</td><td><button class="btn-outline btn-sm">Edit</button> <button class="btn-outline btn-sm">Deactivate</button> <button class="btn-outline btn-sm">Activity</button> <button class="btn-outline btn-sm" style="color:var(--accent-red);border-color:var(--accent-red);">Del</button></td></tr>
          <tr><td>4</td><td>Volunteer K</td><td>volk@example.com</td><td>Volunteer</td><td>Zone 4</td><td><span class="pill pill-green">ACTIVE</span></td><td>10 Feb 2026</td><td>45 mins ago</td><td><button class="btn-outline btn-sm">Edit</button> <button class="btn-outline btn-sm">Deactivate</button> <button class="btn-outline btn-sm">Activity</button> <button class="btn-outline btn-sm" style="color:var(--accent-red);border-color:var(--accent-red);">Del</button></td></tr>
          <tr><td>5</td><td>Admin User</td><td>admin@relaychain.org</td><td>Admin</td><td>All Zones</td><td><span class="pill pill-green">ACTIVE</span></td><td>01 Jan 2026</td><td>Online</td><td><button class="btn-outline btn-sm">Edit</button> <button class="btn-outline btn-sm" disabled>Deactivate</button> <button class="btn-outline btn-sm">Activity</button> <button class="btn-outline btn-sm" disabled>Del</button></td></tr>
          <tr><td>6</td><td>Govt Team</td><td>disaster@gov.in</td><td>Coordinator</td><td>Zone 3</td><td><span class="pill pill-green">ACTIVE</span></td><td>05 Jan 2026</td><td>3 hrs ago</td><td><button class="btn-outline btn-sm">Edit</button> <button class="btn-outline btn-sm">Deactivate</button> <button class="btn-outline btn-sm">Activity</button> <button class="btn-outline btn-sm" style="color:var(--accent-red);border-color:var(--accent-red);">Del</button></td></tr>
          <tr><td>7</td><td>Army Unit 3</td><td>army3@defense.in</td><td>Relief Worker</td><td>Zone 2</td><td><span class="pill pill-gray">INACTIVE</span></td><td>20 Mar 2026</td><td>2 days ago</td><td><button class="btn-outline btn-sm">Edit</button> <button class="btn-outline btn-sm">Activate</button> <button class="btn-outline btn-sm">Activity</button> <button class="btn-outline btn-sm" style="color:var(--accent-red);border-color:var(--accent-red);">Del</button></td></tr>
          <tr><td>8</td><td>Medical Team Z</td><td>medz@hospital.org</td><td>Hospital Staff</td><td>Zone 1</td><td><span class="pill pill-green">ACTIVE</span></td><td>18 Apr 2026</td><td>4 hrs ago</td><td><button class="btn-outline btn-sm">Edit</button> <button class="btn-outline btn-sm">Deactivate</button> <button class="btn-outline btn-sm">Activity</button> <button class="btn-outline btn-sm" style="color:var(--accent-red);border-color:var(--accent-red);">Del</button></td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="card">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
      <h3 style="font-size:16px;">Blockchain Audit Log</h3>
      <div style="display:flex; gap:12px;">
        <button class="btn-outline btn-sm">Export CSV</button>
        <button class="btn-outline btn-sm">Export PDF</button>
      </div>
    </div>
    <div class="table-container">
      <table>
        <thead><tr><th>#</th><th>Request ID</th><th>Action</th><th>Performed By</th><th>Zone</th><th>Timestamp</th><th>TxHash</th><th>Block Number</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>#2851</td><td><span style="color:var(--info-blue);font-weight:bold;">SUBMITTED</span></td><td>Rahul Sharma</td><td>Zone 4</td><td>12:05 PM</td><td>---</td><td>---</td></tr>
          <tr><td>2</td><td>#2847</td><td><span style="color:var(--success-green);font-weight:bold;">VERIFIED</span></td><td>Jane Doe</td><td>Zone 4</td><td>11:52 AM</td><td>0x1a2b...3c4d <span style="cursor:pointer;color:var(--text-sec);">📋</span></td><td>#18,934,721</td></tr>
          <tr><td>3</td><td>#2846</td><td><span style="color:var(--success-green);font-weight:bold;">VERIFIED</span></td><td>Jane Doe</td><td>Zone 4</td><td>11:37 AM</td><td>0x8f9e...1d2c <span style="cursor:pointer;color:var(--text-sec);">📋</span></td><td>#18,934,680</td></tr>
          <tr><td>4</td><td>#2845</td><td><span style="color:var(--accent-red);font-weight:bold;">REJECTED</span></td><td>Jane Doe</td><td>Zone 4</td><td>11:15 AM</td><td>---</td><td>---</td></tr>
          <tr><td>5</td><td>batch_92</td><td><span style="color:var(--warn-orange);font-weight:bold;">SYNCED</span></td><td>System</td><td>Zone 4</td><td>11:00 AM</td><td>0x2b3c...4d5e <span style="cursor:pointer;color:var(--text-sec);">📋</span></td><td>#18,934,500</td></tr>
          <tr><td>6</td><td>#2840</td><td><span style="color:var(--success-green);font-weight:bold;">VERIFIED</span></td><td>Jane Doe</td><td>Zone 4</td><td>11:00 AM</td><td>0x4b5a...6f7e <span style="cursor:pointer;color:var(--text-sec);">📋</span></td><td>#18,934,550</td></tr>
          <tr><td>7</td><td>#2835</td><td><span style="color:var(--success-green);font-weight:bold;">VERIFIED</span></td><td>Govt Team</td><td>Zone 3</td><td>09:00 AM</td><td>0x9c8d...7b6a <span style="cursor:pointer;color:var(--text-sec);">📋</span></td><td>#18,933,900</td></tr>
          <tr><td>8</td><td>#2830</td><td><span style="color:var(--success-green);font-weight:bold;">VERIFIED</span></td><td>Govt Team</td><td>Zone 3</td><td>08:00 AM</td><td>0x2e3f...4a5b <span style="cursor:pointer;color:var(--text-sec);">📋</span></td><td>#18,933,650</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>`,

  missing: `
<section id="missing-page" class="page hidden">
  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
    <div>
      <h1 class="page-header">Missing Persons Registry</h1>
      <p class="page-subheader">47 Active Reports | 12 Found Today | 35 Still Missing</p>
    </div>
    <button class="btn-red">+ Report Missing Person</button>
  </div>

  <div style="background:var(--card-bg); padding:16px; border-radius:var(--radius-card); border:1px solid var(--border); display:flex; gap:16px; margin-bottom:24px;">
    <input type="text" placeholder="Search by name, age, zone, description..." style="flex:1;">
    <select style="width:150px;"><option>Zone</option></select>
    <select style="width:150px;"><option>Age Range</option></select>
    <select style="width:150px;"><option>Days Missing</option></select>
    <select style="width:150px;"><option>Status</option></select>
  </div>

  <div class="grid-2 mb-8">
    <div class="card" style="display:flex; gap:24px;">
      <div style="width:100px; height:120px; background:var(--bg-navy); border:1px solid var(--border); border-radius:8px; display:flex; align-items:center; justify-content:center;">
        <svg viewBox="0 0 24 24" width="64" height="64" fill="var(--text-sec)"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
      </div>
      <div style="flex:1;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:8px;">
          <div><h3 style="font-size:18px;">UNKNOWN MALE</h3><div style="font-size:13px; color:var(--text-sec);">45 years</div></div>
          <span class="pill pill-amber">SEARCHING</span>
        </div>
        <div style="font-size:13px; color:var(--text-sec); margin-bottom:12px; line-height:1.6;">
          <b>Last Seen:</b> Near Ganges Bridge, Zone 4<br>
          <b>Reported:</b> 3 hours ago by: Rahul Sharma<br>
          <b>Description:</b> Blue shirt, black pants, 5'8" tall. Distinguishing features noted.
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn-outline btn-sm">Share Alert</button>
          <button class="btn-green btn-sm">Mark as Found</button>
          <button class="btn-outline btn-sm">Add Info</button>
        </div>
      </div>
    </div>
    <div class="card" style="display:flex; gap:24px;">
      <div style="width:100px; height:120px; background:var(--bg-navy); border:1px solid var(--border); border-radius:8px; display:flex; align-items:center; justify-content:center;">
        <svg viewBox="0 0 24 24" width="64" height="64" fill="var(--text-sec)"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
      </div>
      <div style="flex:1;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:8px;">
          <div><h3 style="font-size:18px;">Sarah Miller</h3><div style="font-size:13px; color:var(--text-sec);">12 years</div></div>
          <span class="pill pill-amber">SEARCHING</span>
        </div>
        <div style="font-size:13px; color:var(--text-sec); margin-bottom:12px; line-height:1.6;">
          <b>Last Seen:</b> Community Hall 7, Zone 4<br>
          <b>Reported:</b> 5 hours ago by: Mrs. Miller<br>
          <b>Description:</b> Red jacket, carrying a small backpack.
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn-outline btn-sm">Share Alert</button>
          <button class="btn-green btn-sm">Mark as Found</button>
          <button class="btn-outline btn-sm">Add Info</button>
        </div>
      </div>
    </div>
    <div class="card" style="display:flex; gap:24px;">
      <div style="width:100px; height:120px; background:var(--bg-navy); border:1px solid var(--border); border-radius:8px; display:flex; align-items:center; justify-content:center;">
        <svg viewBox="0 0 24 24" width="64" height="64" fill="var(--text-sec)"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
      </div>
      <div style="flex:1;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:8px;">
          <div><h3 style="font-size:18px;">UNKNOWN FEMALE</h3><div style="font-size:13px; color:var(--text-sec);">~60 years</div></div>
          <span class="pill pill-green">FOUND</span>
        </div>
        <div style="font-size:13px; color:var(--text-sec); margin-bottom:12px; line-height:1.6;">
          <b>Last Seen:</b> City Center, Zone 2<br>
          <b>Reported:</b> 1 day ago by: Police<br>
          <b>Description:</b> Found disoriented. Currently at Base Hospital A.
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn-outline btn-sm" disabled>Share Alert</button>
          <button class="btn-outline btn-sm" disabled>Mark as Found</button>
          <button class="btn-outline btn-sm">Add Info</button>
        </div>
      </div>
    </div>
    <div class="card" style="display:flex; gap:24px;">
      <div style="width:100px; height:120px; background:var(--bg-navy); border:1px solid var(--border); border-radius:8px; display:flex; align-items:center; justify-content:center;">
        <svg viewBox="0 0 24 24" width="64" height="64" fill="var(--text-sec)"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
      </div>
      <div style="flex:1;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:8px;">
          <div><h3 style="font-size:18px;">Raju</h3><div style="font-size:13px; color:var(--text-sec);">8 years</div></div>
          <span class="pill pill-amber">SEARCHING</span>
        </div>
        <div style="font-size:13px; color:var(--text-sec); margin-bottom:12px; line-height:1.6;">
          <b>Last Seen:</b> Village Square, Zone 3<br>
          <b>Reported:</b> 2 days ago by: Uncle<br>
          <b>Description:</b> Yellow t-shirt, missing front tooth.
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn-outline btn-sm">Share Alert</button>
          <button class="btn-green btn-sm">Mark as Found</button>
          <button class="btn-outline btn-sm">Add Info</button>
        </div>
      </div>
    </div>
  </div>

  <div class="card">
    <h2 style="margin-bottom:24px; font-size:18px;">Report a Missing Person</h2>
    <div class="grid-2 mb-4">
      <div><label style="display:block;margin-bottom:8px;font-size:13px;">Person's Name (if known) or "Unknown"</label><input type="text"></div>
      <div style="display:flex;gap:16px;">
        <div style="flex:1;"><label style="display:block;margin-bottom:8px;font-size:13px;">Age</label><input type="number"></div>
        <div style="flex:1;"><label style="display:block;margin-bottom:8px;font-size:13px;">Gender</label><select><option>Male</option><option>Female</option><option>Other</option></select></div>
      </div>
    </div>
    <div class="grid-2 mb-4">
      <div>
        <label style="display:block;margin-bottom:8px;font-size:13px;">Last seen location</label>
        <div style="display:flex;align-items:center;gap:8px;"><input type="text" placeholder="Address or landmark" style="flex:1;"><button class="btn-outline">📍 Pin</button></div>
      </div>
      <div><label style="display:block;margin-bottom:8px;font-size:13px;">Time last seen</label><input type="datetime-local"></div>
    </div>
    <div class="mb-4">
      <label style="display:block;margin-bottom:8px;font-size:13px;">Physical description</label>
      <input type="text">
    </div>
    <div class="mb-4">
      <label style="display:block;margin-bottom:8px;font-size:13px;">Clothing description</label>
      <input type="text">
    </div>
    <div class="grid-2 mb-4">
      <div><label style="display:block;margin-bottom:8px;font-size:13px;">Contact person details</label><input type="text"></div>
      <div><label style="display:block;margin-bottom:8px;font-size:13px;">Upload any available photos</label><input type="file"></div>
    </div>
    <button class="btn-red w-full">Submit Report</button>
  </div>
</section>`,

  supply: `
<section id="supply-page" class="page hidden">
  <h1 class="page-header">Supply & Resource Tracking</h1>
  <p class="page-subheader">Track aid distribution transparently via blockchain</p>

  <div class="grid-4 mb-8">
    <div class="card">
      <div class="text-sm text-sec mb-2">Total Supplies Dispatched</div>
      <div style="font-size:24px; font-weight:bold;">1,247 units</div>
      <div class="text-sm text-sec mt-1">today</div>
    </div>
    <div class="card">
      <div class="text-sm text-sec mb-2">Delivered & Confirmed</div>
      <div style="font-size:24px; font-weight:bold; color:var(--success-green);">1,089</div>
      <div class="text-sm text-sec mt-1">87.3% success rate</div>
    </div>
    <div class="card">
      <div class="text-sm text-sec mb-2">In Transit</div>
      <div style="font-size:24px; font-weight:bold; color:var(--info-blue);">124 units</div>
      <div class="text-sm text-sec mt-1">across 3 zones</div>
    </div>
    <div class="card">
      <div class="text-sm text-sec mb-2">Pending Dispatch</div>
      <div style="font-size:24px; font-weight:bold; color:var(--warn-orange);">34 units</div>
      <div class="text-sm text-sec mt-1">awaiting resources</div>
    </div>
  </div>

  <div class="card mb-8">
    <div class="table-container">
      <table>
        <thead><tr><th>#</th><th>Item</th><th>Quantity</th><th>From</th><th>To Zone</th><th>Dispatched By</th><th>Status</th><th>Tracking</th><th>Blockchain</th><th>Actions</th></tr></thead>
        <tbody>
          <tr><td>1</td><td><b>Drinking Water</b></td><td>10,000L</td><td>State Warehouse</td><td>Zone 4</td><td>Army Unit 3</td><td><span class="pill pill-blue">IN TRANSIT</span></td><td><button class="btn-sm btn-outline">Track</button></td><td><span style="color:var(--text-sec);">pending</span></td><td><button class="btn-sm btn-outline">View</button></td></tr>
          <tr><td>2</td><td><b>Rice/Grains</b></td><td>2,000kg</td><td>NGO Store A</td><td>Zone 4</td><td>NGO Team B</td><td><span class="pill pill-green">DELIVERED ✓</span></td><td><button class="btn-sm btn-outline">View</button></td><td><span style="color:var(--success-green);">verified ⛓</span></td><td><button class="btn-sm btn-outline">View</button></td></tr>
          <tr><td>3</td><td><b>Medical Kits</b></td><td>500 kits</td><td>Hospital B</td><td>Zone 3</td><td>Dr. Priya Team</td><td><span class="pill pill-green">DELIVERED ✓</span></td><td><button class="btn-sm btn-outline">View</button></td><td><span style="color:var(--success-green);">verified ⛓</span></td><td><button class="btn-sm btn-outline">View</button></td></tr>
          <tr><td>4</td><td><b>Blankets</b></td><td>800 pcs</td><td>Red Cross</td><td>Zone 2</td><td>Volunteer K</td><td><span class="pill pill-blue">DISPATCHED</span></td><td><button class="btn-sm btn-outline">Track</button></td><td><span style="color:var(--text-sec);">pending</span></td><td><button class="btn-sm btn-outline">View</button></td></tr>
          <tr><td>5</td><td><b>Baby Food</b></td><td>200 units</td><td>UNICEF</td><td>Zone 4</td><td>UN Agency</td><td><span class="pill pill-blue">IN TRANSIT</span></td><td><button class="btn-sm btn-outline">Track</button></td><td><span style="color:var(--text-sec);">pending</span></td><td><button class="btn-sm btn-outline">View</button></td></tr>
          <tr><td>6</td><td><b>Insulin</b></td><td>100 vials</td><td>Pharmacy A</td><td>Zone 5</td><td>Medical Team</td><td><span class="pill pill-amber">PENDING ⚠</span></td><td>---</td><td>---</td><td><button class="btn-sm btn-red">Expedite</button></td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="card">
    <h2 style="margin-bottom:24px; font-size:18px;">Log New Supply Dispatch</h2>
    <div class="grid-3 mb-4">
      <div><label style="display:block;margin-bottom:8px;font-size:13px;">Item Name</label><input type="text"></div>
      <div><label style="display:block;margin-bottom:8px;font-size:13px;">Quantity</label><input type="number"></div>
      <div><label style="display:block;margin-bottom:8px;font-size:13px;">Unit</label><select><option>kg</option><option>liters</option><option>units</option><option>kits</option></select></div>
    </div>
    <div class="grid-2 mb-4">
      <div><label style="display:block;margin-bottom:8px;font-size:13px;">Source Location</label><input type="text"></div>
      <div><label style="display:block;margin-bottom:8px;font-size:13px;">Destination Zone</label><select><option>Zone 1</option><option>Zone 2</option><option>Zone 3</option><option>Zone 4</option><option>Zone 5</option></select></div>
    </div>
    <div class="grid-2 mb-4">
      <div><label style="display:block;margin-bottom:8px;font-size:13px;">Assigned Team/Person</label><input type="text"></div>
      <div><label style="display:block;margin-bottom:8px;font-size:13px;">Expected Delivery Time</label><input type="datetime-local"></div>
    </div>
    <button class="btn-red w-full">Log Supply</button>
  </div>
</section>`,

  alerts: `
<section id="alerts-page" class="page hidden">
  <h1 class="page-header mb-8">Emergency Alerts & Broadcasts</h1>

  <div style="background:rgba(232, 64, 64, 0.1); border:1px solid var(--accent-red); padding:24px; border-radius:var(--radius-card); margin-bottom:16px;">
    <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
      <div style="font-weight:bold; font-size:14px; color:var(--accent-red); display:flex; align-items:center; gap:8px;"><span style="width:10px;height:10px;background:var(--accent-red);border-radius:50%;display:inline-block;"></span> SEVERITY: EXTREME</div>
    </div>
    <p style="font-size:16px; margin-bottom:16px; font-weight:500;">🔴 CYCLONE REMAL — Zone 4 landfall imminent. All relief workers evacuate coastal areas. Emergency shelters activated at: School 14, Stadium B, Community Hall 7.</p>
    <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px; color:var(--text-sec);">
      <div>Sent by: Admin • 45 minutes ago • Received by: 284 users</div>
      <button class="btn-outline btn-sm">Acknowledge</button>
    </div>
  </div>

  <div style="background:rgba(249, 115, 22, 0.1); border:1px solid var(--warn-orange); padding:24px; border-radius:var(--radius-card); margin-bottom:16px;">
    <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
      <div style="font-weight:bold; font-size:14px; color:var(--warn-orange); display:flex; align-items:center; gap:8px;"><span style="width:10px;height:10px;background:var(--warn-orange);border-radius:50%;display:inline-block;"></span> SEVERITY: HIGH</div>
    </div>
    <p style="font-size:16px; margin-bottom:16px; font-weight:500;">🟠 MEDICAL EMERGENCY — Insulin shortage at Zone 5 medical camp. Requires immediate resupply. Contact Dr. Meena: +91-9999999999</p>
    <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px; color:var(--text-sec);">
      <div>Sent by: Coordinator Zone 5 • 2 hours ago • Received by: 47 users</div>
      <button class="btn-outline btn-sm">Acknowledge</button>
    </div>
  </div>

  <div style="background:rgba(55, 138, 221, 0.1); border:1px solid var(--info-blue); padding:24px; border-radius:var(--radius-card); margin-bottom:32px;">
    <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
      <div style="font-weight:bold; font-size:14px; color:var(--info-blue); display:flex; align-items:center; gap:8px;"><span style="width:10px;height:10px;background:var(--info-blue);border-radius:50%;display:inline-block;"></span> SEVERITY: INFO</div>
    </div>
    <p style="font-size:16px; margin-bottom:16px; font-weight:500;">🔵 OFFLINE SYNC COMPLETE — 156 records from Zone 4 offline workers successfully synced to blockchain.</p>
    <div style="display:flex; justify-content:space-between; align-items:center; font-size:13px; color:var(--text-sec);">
      <div>Sent by: System • 3 hours ago</div>
    </div>
  </div>

  <div class="card mb-8">
    <h2 style="margin-bottom:24px; font-size:18px;">Send New Alert</h2>
    <div class="mb-4">
      <label style="display:block;margin-bottom:8px;font-size:13px;">Severity</label>
      <div style="display:flex; gap:12px;">
        <button class="btn-red" style="flex:1;">EXTREME</button>
        <button class="btn-outline" style="flex:1;color:var(--warn-orange);border-color:var(--warn-orange);">HIGH</button>
        <button class="btn-outline" style="flex:1;color:yellow;border-color:yellow;">MEDIUM</button>
        <button class="btn-outline" style="flex:1;color:var(--info-blue);border-color:var(--info-blue);">INFO</button>
      </div>
    </div>
    <div class="mb-4">
      <label style="display:block;margin-bottom:8px;font-size:13px;">Zones</label>
      <div style="display:flex; gap:16px; font-size:13px;">
        <label><input type="checkbox" checked> All Zones</label>
        <label><input type="checkbox"> Zone 1</label>
        <label><input type="checkbox"> Zone 2</label>
        <label><input type="checkbox"> Zone 3</label>
        <label><input type="checkbox"> Zone 4</label>
        <label><input type="checkbox"> Zone 5</label>
      </div>
    </div>
    <div class="mb-4">
      <label style="display:block;margin-bottom:8px;font-size:13px;">Target</label>
      <div style="display:flex; gap:16px; font-size:13px;">
        <label><input type="radio" name="target" checked> All Users</label>
        <label><input type="radio" name="target"> Coordinators Only</label>
        <label><input type="radio" name="target"> Workers Only</label>
        <label><input type="radio" name="target"> NGOs Only</label>
        <label><input type="radio" name="target"> Hospitals Only</label>
      </div>
    </div>
    <div class="mb-6">
      <label style="display:block;margin-bottom:8px;font-size:13px;">Message</label>
      <textarea rows="4"></textarea>
    </div>
    <button class="btn-red w-full" style="padding:16px; font-size:16px;">Send Emergency Alert</button>
  </div>

  <div class="card">
    <h3 style="margin-bottom:16px;">Alert History</h3>
    <div class="table-container">
      <table>
        <thead><tr><th>Time</th><th>Severity</th><th>Message Preview</th><th>Sent By</th><th>Zones</th><th>Recipients</th><th>Read Rate</th><th>Actions</th></tr></thead>
        <tbody>
          <tr><td>45 mins ago</td><td><span class="pill pill-red">EXTREME</span></td><td>CYCLONE REMAL — Zone 4 landfall imm...</td><td>Admin</td><td>Zone 4</td><td>284</td><td>92%</td><td><button class="btn-sm btn-outline">View</button></td></tr>
          <tr><td>2 hrs ago</td><td><span class="pill pill-orange">HIGH</span></td><td>MEDICAL EMERGENCY — Insulin shortag...</td><td>Coord Z5</td><td>Zone 5</td><td>47</td><td>100%</td><td><button class="btn-sm btn-outline">View</button></td></tr>
          <tr><td>3 hrs ago</td><td><span class="pill pill-blue">INFO</span></td><td>OFFLINE SYNC COMPLETE — 156 records...</td><td>System</td><td>Zone 4</td><td>156</td><td>—</td><td><button class="btn-sm btn-outline">View</button></td></tr>
          <tr><td>1 day ago</td><td><span class="pill pill-yellow">MEDIUM</span></td><td>Weather advisory: Heavy rains expec...</td><td>Admin</td><td>All</td><td>284</td><td>85%</td><td><button class="btn-sm btn-outline">View</button></td></tr>
          <tr><td>2 days ago</td><td><span class="pill pill-blue">INFO</span></td><td>System maintenance scheduled for 2A...</td><td>System</td><td>All</td><td>284</td><td>60%</td><td><button class="btn-sm btn-outline">View</button></td></tr>
          <tr><td>3 days ago</td><td><span class="pill pill-orange">HIGH</span></td><td>Missing person alert: Please check ...</td><td>Coord Z1</td><td>Zone 1</td><td>89</td><td>98%</td><td><button class="btn-sm btn-outline">View</button></td></tr>
          <tr><td>4 days ago</td><td><span class="pill pill-red">EXTREME</span></td><td>FLASH FLOOD WARNING — Evacuate imme...</td><td>Admin</td><td>Zone 2</td><td>120</td><td>99%</td><td><button class="btn-sm btn-outline">View</button></td></tr>
          <tr><td>5 days ago</td><td><span class="pill pill-blue">INFO</span></td><td>New supply route open for Zone 3 an...</td><td>Coord Z3</td><td>Z3, Z4</td><td>150</td><td>88%</td><td><button class="btn-sm btn-outline">View</button></td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>`,

  analytics: `
<section id="analytics-page" class="page hidden">
  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
    <h1 class="page-header">Relief Analytics & Insights</h1>
    <div style="display:flex; gap:8px;">
      <button class="btn-red">Today</button>
      <button class="btn-outline">7 Days</button>
      <button class="btn-outline">30 Days</button>
      <button class="btn-outline">Custom</button>
    </div>
  </div>

  <div class="grid-3 mb-8">
    <div class="card">
      <div class="text-sm text-sec mb-2">Total Requests</div><div style="font-size:28px; font-weight:bold;">3,847</div>
    </div>
    <div class="card">
      <div class="text-sm text-sec mb-2">Completion Rate</div><div style="font-size:28px; font-weight:bold; color:var(--success-green);">83.2%</div>
    </div>
    <div class="card">
      <div class="text-sm text-sec mb-2">Avg Response Time</div><div style="font-size:28px; font-weight:bold; color:var(--info-blue);">45 min</div>
    </div>
    <div class="card">
      <div class="text-sm text-sec mb-2">Blockchain Txns</div><div style="font-size:28px; font-weight:bold;">3,201</div>
    </div>
    <div class="card">
      <div class="text-sm text-sec mb-2">Active Workers</div><div style="font-size:28px; font-weight:bold;">142</div>
    </div>
    <div class="card">
      <div class="text-sm text-sec mb-2">Zones Covered</div><div style="font-size:28px; font-weight:bold;">5</div>
    </div>
  </div>

  <div class="card mb-8">
    <h3 style="margin-bottom:24px; font-size:16px;">Request Volume Over 7 Days</h3>
    <svg width="100%" height="250" viewBox="0 0 100 50" preserveAspectRatio="none" style="border-bottom:1px solid var(--border); border-left:1px solid var(--border);">
      <path d="M 0,50 L 0,40 L 15,35 L 30,38 L 45,25 L 60,30 L 75,10 L 100,5 L 100,50 Z" fill="rgba(55, 138, 221, 0.2)" stroke="var(--info-blue)" stroke-width="1"/>
      <path d="M 0,50 L 0,45 L 15,40 L 30,42 L 45,35 L 60,38 L 75,20 L 100,15 L 100,50 Z" fill="rgba(34, 197, 94, 0.2)" stroke="var(--success-green)" stroke-width="1"/>
    </svg>
    <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--text-sec); margin-top:8px;"><span>Day 1</span><span>Day 2</span><span>Day 3</span><span>Day 4</span><span>Day 5</span><span>Day 6</span><span>Day 7</span></div>
    <div style="text-align:center; font-size:12px; margin-top:16px;"><span style="color:var(--info-blue);">■ Submitted</span> &nbsp;&nbsp;&nbsp; <span style="color:var(--success-green);">■ Verified</span></div>
  </div>

  <div class="grid-2 mb-8">
    <div class="card">
      <h3 style="margin-bottom:24px; font-size:16px;">Request Type Distribution</h3>
      <div style="display:flex; align-items:center; gap:32px;">
        <div class="donut-chart" style="width:200px; height:200px;"><div class="donut-hole" style="inset:30px;"></div></div>
        <div style="display:flex; flex-direction:column; gap:12px; font-size:13px;">
          <div><span style="color:var(--info-blue);">●</span> Food 35%</div>
          <div><span style="color:var(--success-green);">●</span> Medical 28%</div>
          <div><span style="color:var(--warn-orange);">●</span> Shelter 18%</div>
          <div><span style="color:var(--accent-red);">●</span> Missing 10%</div>
          <div><span style="color:#888;">●</span> Supply 9%</div>
        </div>
      </div>
    </div>
    <div class="card">
      <h3 style="margin-bottom:24px; font-size:16px;">Zone Comparison</h3>
      <div style="display:flex; align-items:flex-end; justify-content:space-around; height:200px; border-bottom:1px solid var(--border); border-left:1px solid var(--border); padding:0 20px;">
        <div style="width:15%; height:26%; background:var(--info-blue); border-top-left-radius:4px; border-top-right-radius:4px;"></div>
        <div style="width:15%; height:21%; background:var(--info-blue); border-top-left-radius:4px; border-top-right-radius:4px;"></div>
        <div style="width:15%; height:51%; background:var(--info-blue); border-top-left-radius:4px; border-top-right-radius:4px;"></div>
        <div style="width:15%; height:100%; background:var(--accent-red); border-top-left-radius:4px; border-top-right-radius:4px;"></div>
        <div style="width:15%; height:14%; background:var(--info-blue); border-top-left-radius:4px; border-top-right-radius:4px;"></div>
      </div>
      <div style="display:flex; justify-content:space-around; font-size:12px; color:var(--text-sec); margin-top:8px;">
        <span>Z1</span><span>Z2</span><span>Z3</span><span style="color:var(--text-main);font-weight:bold;">Z4</span><span>Z5</span>
      </div>
    </div>
  </div>

  <div class="grid-2">
    <div class="card">
      <h3 style="margin-bottom:24px; font-size:16px;">Urgency Distribution</h3>
      <div style="display:flex; flex-direction:column; gap:16px;">
        <div class="bar-chart-row"><div style="width:80px;font-size:13px;">Critical</div><div class="bar-track" style="height:12px;"><div class="bar-fill" style="width:30%;background:var(--accent-red);"></div></div></div>
        <div class="bar-chart-row"><div style="width:80px;font-size:13px;">High</div><div class="bar-track" style="height:12px;"><div class="bar-fill" style="width:40%;background:var(--warn-orange);"></div></div></div>
        <div class="bar-chart-row"><div style="width:80px;font-size:13px;">Medium</div><div class="bar-track" style="height:12px;"><div class="bar-fill" style="width:20%;background:yellow;"></div></div></div>
        <div class="bar-chart-row"><div style="width:80px;font-size:13px;">Low</div><div class="bar-track" style="height:12px;"><div class="bar-fill" style="width:10%;background:var(--success-green);"></div></div></div>
      </div>
    </div>
    <div class="card">
      <h3 style="margin-bottom:12px; font-size:16px;">Response Time Analysis</h3>
      <p class="text-sm text-sec mb-4">Average time from submission to verification:</p>
      <div style="display:flex; flex-direction:column; gap:16px;">
        <div class="bar-chart-row"><div style="width:80px;font-size:13px;color:var(--accent-red);">Critical</div><div class="bar-track" style="height:12px;"><div class="bar-fill" style="width:10%;background:var(--accent-red);"></div></div><div style="font-size:12px;">18 min</div></div>
        <div class="bar-chart-row"><div style="width:80px;font-size:13px;color:var(--warn-orange);">High</div><div class="bar-track" style="height:12px;"><div class="bar-fill" style="width:25%;background:var(--warn-orange);"></div></div><div style="font-size:12px;">45 min</div></div>
        <div class="bar-chart-row"><div style="width:80px;font-size:13px;color:yellow;">Medium</div><div class="bar-track" style="height:12px;"><div class="bar-fill" style="width:50%;background:yellow;"></div></div><div style="font-size:12px;">2.3 hr</div></div>
        <div class="bar-chart-row"><div style="width:80px;font-size:13px;color:var(--success-green);">Low</div><div class="bar-track" style="height:12px;"><div class="bar-fill" style="width:100%;background:var(--success-green);"></div></div><div style="font-size:12px;">6.1 hr</div></div>
      </div>
    </div>
  </div>
</section>`
};

const fullPagesObj = { ...pages, ...pagesRest };
const finalHtml = buildHTML(fullPagesObj);

fs.writeFileSync('relaychain_prototype.html', finalHtml, 'utf8');
console.log('Successfully generated relaychain_prototype.html');
