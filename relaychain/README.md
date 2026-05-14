# RelayChain — Offline-First Humanitarian Coordination Protocol

## Section 1: Project Overview

RelayChain is a disaster relief coordination web application that works even without internet. Field workers, NGOs, hospitals, and volunteers can submit relief requests (food, medical, shelter, missing persons, supplies) offline — data is saved locally and syncs automatically when connectivity returns. Coordinators verify requests which are then written to an Ethereum blockchain for tamper-proof, permanent records.

---

## Section 2: Setup Instructions

### Prerequisites
- Node.js v22+ (`nvm use 22`)
- MongoDB running locally (`mongod`)
- (Optional) MetaMask for frontend blockchain interaction

### Step-by-step

```bash
# 1. Clone / enter project
cd relaychain

# 2. Install blockchain dependencies & run tests
cd blockchain
npm install
npx hardhat test          # All 8 tests should pass

# 3. Start local Hardhat node (new terminal)
npx hardhat node

# 4. Deploy smart contract
npx hardhat run scripts/deploy.js --network localhost
# Copy the deployed address into ../.env → CONTRACT_ADDRESS

# 5. Install & start backend
cd ../server
npm install
# Copy .env.example to .env and fill in values:
cp ../.env.example ../.env
node index.js             # Starts on port 5000

# 6. Seed the database (new terminal)
cd ../seed
node seedData.js

# 7. Install & start frontend
cd ../client
npm install
npm run dev               # Starts on http://localhost:5173
```

### Demo Login Credentials (after seeding)
| Role        | Email                      | Password    |
|-------------|----------------------------|-------------|
| Admin       | admin@relaychain.org       | password123 |
| Coordinator | coord1@relaychain.org      | password123 |
| Worker      | worker1@relaychain.org     | password123 |
| NGO         | ngo@relaychain.org         | password123 |
| Hospital    | hospital@relaychain.org    | password123 |

---

## Section 3: How Offline Sync Works

1. **Detection**: The app listens to `window.online` and `window.offline` browser events via `OfflineContext.jsx`. An orange banner appears when offline.
2. **Offline Storage**: When a user submits a relief request while offline, the form data is saved to **IndexedDB** (browser's built-in database) with `synced: false` flag using `saveRecord()` in `utils/indexedDB.js`.
3. **Auto Sync**: When the device reconnects (`window.online` fires), `OfflineContext` automatically calls `useOfflineSync` hook which reads all unsynced records from IndexedDB and POSTs them to `POST /api/requests/sync` in a single batch.
4. **Deduplication**: The server checks each record for an existing entry with the same `submittedBy` + `timestamp`. Duplicates are skipped. New records are saved to MongoDB.
5. **Confirmation**: Successfully synced records are marked `synced: true` in IndexedDB. A green banner confirms "X records synced."

---

## Section 4: How Blockchain Integration Works

1. **Only verified records hit the chain** — raw submission data stays in MongoDB only. The blockchain stores a *fingerprint*, not raw data.
2. **Coordinator clicks Verify** → `POST /api/coordinator/verify/:id`
3. **Server generates SHA-256 hash** of the request data (type, details, GPS, submitter, timestamp) using Node's built-in `crypto` module.
4. **Ethers.js calls the smart contract** — `submitRecord(numericId, dataHash)` then `verifyRecord(numericId)` on the Hardhat local node.
5. **Transaction hash (txHash)** is stored in MongoDB on the Request document and in the AuditLog.
6. **Anyone can verify** a record is genuine by checking the hash on-chain using `getRecord(id)` or `isVerified(id)`.
7. The Solidity contract (`RelayChain.sol`) stores: dataHash, submittedBy address, timestamp, verified/rejected booleans.

---

## Section 5: Role Access Table

| Feature                    | Worker | Volunteer | NGO | Hospital | Coordinator | Admin |
|----------------------------|:------:|:---------:|:---:|:--------:|:-----------:|:-----:|
| Register / Login           | ✅     | ✅        | ✅  | ✅       | ✅          | ✅    |
| Submit relief request      | ✅     | ✅        | ✅  | ✅       | ✅          | ✅    |
| View own requests          | ✅     | ✅        | ✅  | ✅       | ✅          | ✅    |
| View zone requests         | ❌     | ❌        | ✅  | ✅       | ✅          | ✅    |
| Verify/Reject requests     | ❌     | ❌        | ❌  | ❌       | ✅          | ✅    |
| Assign workers to tasks    | ❌     | ❌        | ❌  | ❌       | ✅          | ✅    |
| View team list             | ❌     | ❌        | ❌  | ❌       | ✅          | ✅    |
| Admin analytics dashboard  | ❌     | ❌        | ❌  | ❌       | ❌          | ✅    |
| Manage users               | ❌     | ❌        | ❌  | ❌       | ❌          | ✅    |
| Send broadcast alerts      | ❌     | ❌        | ❌  | ❌       | ❌          | ✅    |
| Export CSV                 | ❌     | ❌        | ❌  | ❌       | ❌          | ✅    |
| View audit log             | ❌     | ❌        | ❌  | ❌       | ❌          | ✅    |

---

## Section 6: API Endpoints Table

### Auth
| Method | Endpoint              | Auth | Description              |
|--------|-----------------------|------|--------------------------|
| POST   | /api/auth/register    | ❌   | Register a new user      |
| POST   | /api/auth/login       | ❌   | Login, returns JWT token |
| GET    | /api/auth/me          | ✅   | Get current user info    |

### Requests
| Method | Endpoint                    | Auth | Description                        |
|--------|-----------------------------|------|------------------------------------|
| POST   | /api/requests               | ✅   | Create a new relief request        |
| GET    | /api/requests               | ✅   | Get all requests (filterable)      |
| GET    | /api/requests/:id           | ✅   | Get a single request               |
| PATCH  | /api/requests/:id/status    | ✅   | Update request status (coord+)     |
| POST   | /api/requests/sync          | ✅   | Bulk sync offline records          |

### Coordinator
| Method | Endpoint                        | Auth | Description                     |
|--------|---------------------------------|------|---------------------------------|
| GET    | /api/coordinator/pending        | ✅   | Get pending requests in zone    |
| POST   | /api/coordinator/verify/:id     | ✅   | Verify + blockchain write       |
| POST   | /api/coordinator/reject/:id     | ✅   | Reject a request                |
| GET    | /api/coordinator/teams          | ✅   | Get team members in zone        |
| POST   | /api/coordinator/assign         | ✅   | Assign worker to request        |

### Admin
| Method | Endpoint                        | Auth | Description                     |
|--------|---------------------------------|------|---------------------------------|
| GET    | /api/admin/stats                | ✅   | Aggregated statistics           |
| GET    | /api/admin/users                | ✅   | All users (paginated)           |
| PATCH  | /api/admin/users/:id/toggle     | ✅   | Activate/deactivate user        |
| POST   | /api/admin/broadcast            | ✅   | Send alert to all users         |
| GET    | /api/admin/auditlog             | ✅   | Full blockchain audit log       |
| GET    | /api/admin/export               | ✅   | Download CSV of all requests    |

---

## Section 7: Smart Contract Functions

| Function | Visibility | Description |
|----------|------------|-------------|
| `constructor()` | — | Sets deployer as owner |
| `addAuthorized(address)` | onlyOwner | Add a blockchain verifier |
| `removeAuthorized(address)` | onlyOwner | Remove a blockchain verifier |
| `submitRecord(uint256 id, string hash)` | public | Store a data hash on-chain |
| `verifyRecord(uint256 id)` | onlyAuthorized | Mark record as verified |
| `rejectRecord(uint256 id)` | onlyAuthorized | Mark record as rejected |
| `getRecord(uint256 id)` | public view | Return full Record struct |
| `getVerifiedIds()` | public view | Return array of verified record IDs |
| `isVerified(uint256 id)` | public view | Check if a record is verified |

### Events
| Event | Parameters | Emitted When |
|-------|-----------|--------------|
| `RecordSubmitted` | id, dataHash, submittedBy, timestamp | Record is submitted |
| `RecordVerified`  | id, verifier | Record is verified |
| `RecordRejected`  | id, rejector | Record is rejected |
