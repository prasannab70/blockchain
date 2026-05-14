// Use server's node_modules for all dependencies
const path = require('path');
const serverPath = path.join(__dirname, '..', 'server');
require(path.join(serverPath, 'node_modules', 'dotenv')).config({ path: path.join(__dirname, '..', '.env') });
const mongoose = require(path.join(serverPath, 'node_modules', 'mongoose'));
const User = require(path.join(serverPath, 'models', 'User'));
const Request = require(path.join(serverPath, 'models', 'Request'));
const AuditLog = require(path.join(serverPath, 'models', 'AuditLog'));

const ZONES = ['Zone-Alpha','Zone-Beta','Zone-Gamma','Zone-Delta','Zone-Epsilon'];
const TYPES = ['food','medical','shelter','missing_person','supply'];
const URGENCIES = ['critical','high','medium','low'];
const STATUSES = ['pending','verified','rejected'];

const seedUsers = [
  { name:'Admin User',      email:'admin@relaychain.org',    password:'password123', role:'admin',       zone:'Zone-Alpha' },
  { name:'Coordinator Ali', email:'coord1@relaychain.org',   password:'password123', role:'coordinator', zone:'Zone-Alpha' },
  { name:'Coordinator Mia', email:'coord2@relaychain.org',   password:'password123', role:'coordinator', zone:'Zone-Beta'  },
  { name:'Worker John',     email:'worker1@relaychain.org',  password:'password123', role:'worker',      zone:'Zone-Alpha' },
  { name:'Worker Sara',     email:'worker2@relaychain.org',  password:'password123', role:'worker',      zone:'Zone-Beta'  },
  { name:'Volunteer Raj',   email:'vol1@relaychain.org',     password:'password123', role:'volunteer',   zone:'Zone-Gamma' },
  { name:'Volunteer Nadia', email:'vol2@relaychain.org',     password:'password123', role:'volunteer',   zone:'Zone-Delta' },
  { name:'NGO Director',    email:'ngo@relaychain.org',      password:'password123', role:'ngo',         zone:'Zone-Beta'  },
  { name:'Hospital Lead',   email:'hospital@relaychain.org', password:'password123', role:'hospital',    zone:'Zone-Gamma' },
  { name:'Field Worker',    email:'field@relaychain.org',    password:'password123', role:'worker',      zone:'Zone-Epsilon'},
];

const detailsByType = {
  food:          { quantity: 500, description: 'Rice and lentils', beneficiaries: 200 },
  medical:       { emergency_type: 'Trauma injuries', patient_count: 45, medicines_needed: 'Antibiotics, painkillers' },
  shelter:       { capacity: 300, current_occupancy: 210, address: '45 Relief Camp Road', condition: 'Good' },
  missing_person:{ name: 'Ahmed Khan', age: 34, last_seen: 'Near river bridge', description: 'Blue shirt' },
  supply:        { item_name: 'Blankets', quantity: 150, delivered_by: 'NGO Team', vehicle: 'Truck' },
};

async function seed() {
  const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/relaychain';
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  // Clear existing data
  await Promise.all([User.deleteMany({}), Request.deleteMany({}), AuditLog.deleteMany({})]);
  console.log('Cleared existing data');

  // Create users
  const createdUsers = [];
  for (const u of seedUsers) {
    const user = new User({ name: u.name, email: u.email, passwordHash: u.password, role: u.role, zone: u.zone });
    await user.save();
    createdUsers.push(user);
  }
  console.log(`Created ${createdUsers.length} users`);

  // Create 30 requests
  const createdRequests = [];
  for (let i = 0; i < 30; i++) {
    const type = TYPES[i % TYPES.length];
    const urgency = URGENCIES[i % URGENCIES.length];
    const status = STATUSES[i % STATUSES.length];
    const zone = ZONES[i % ZONES.length];
    const submitter = createdUsers.find(u => u.zone === zone && ['worker','volunteer','ngo','hospital'].includes(u.role)) || createdUsers[3];

    const req = new Request({
      type, urgency, status, zone,
      details: detailsByType[type],
      gpsLat:  18 + (Math.random() * 10),
      gpsLng:  72 + (Math.random() * 20),
      submittedBy: submitter._id,
      timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      blockchainHash: status === 'verified' ? `sha256_${Math.random().toString(36).slice(2)}` : null,
      txHash: status === 'verified' ? `0x${Math.random().toString(16).slice(2).padEnd(64,'0')}` : null,
    });
    await req.save();
    createdRequests.push(req);
  }
  console.log(`Created ${createdRequests.length} requests`);

  // Create 15 audit logs
  const coordinators = createdUsers.filter(u => ['coordinator','admin'].includes(u.role));
  for (let i = 0; i < 15; i++) {
    const req = createdRequests[i % createdRequests.length];
    const coord = coordinators[i % coordinators.length];
    const action = i % 3 === 0 ? 'rejected' : 'verified';
    await new AuditLog({
      requestId: req._id,
      action,
      performedBy: coord._id,
      txHash: action === 'verified' ? `0x${Math.random().toString(16).slice(2).padEnd(64,'0')}` : null,
      notes: `${action} by ${coord.name}`,
      timestamp: new Date(Date.now() - Math.random() * 3 * 24 * 60 * 60 * 1000),
    }).save();
  }
  console.log('Created 15 audit log entries');

  console.log('\n✅ Seed complete!');
  console.log('Demo accounts:');
  seedUsers.forEach(u => console.log(`  ${u.role.padEnd(12)} ${u.email} / ${u.password}`));

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch(err => { console.error('Seed error:', err); process.exit(1); });
