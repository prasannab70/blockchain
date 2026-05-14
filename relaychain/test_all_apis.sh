#!/bin/bash
# Comprehensive RelayChain API Test Script
BASE="http://localhost:5000/api"
PASS=0
FAIL=0

ok() { PASS=$((PASS+1)); echo "  ✅ $1"; }
fail() { FAIL=$((FAIL+1)); echo "  ❌ $1: $2"; }

echo "========================================="
echo "  RelayChain API Test Suite"
echo "========================================="

# ---- REGISTER USERS ----
echo ""
echo "🔐 TEST GROUP: Authentication"
echo "-----------------------------------------"

# Register worker
REG_W=$(curl -s -X POST $BASE/auth/register -H "Content-Type: application/json" \
  -d '{"name":"TestWorker Alpha","email":"testworker1@test.org","password":"password123","role":"worker","zone":"Zone-Alpha"}')
WORKER_TOKEN=$(echo $REG_W | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).token}catch{''}" 2>/dev/null)
WORKER_ID=$(echo $REG_W | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).user?._id}catch{''}" 2>/dev/null)
if [ -n "$WORKER_TOKEN" ] && [ "$WORKER_TOKEN" != "" ] && [ "$WORKER_TOKEN" != "undefined" ]; then ok "Register worker"; else fail "Register worker" "$REG_W"; fi

# Register coordinator
REG_C=$(curl -s -X POST $BASE/auth/register -H "Content-Type: application/json" \
  -d '{"name":"Coordinator One","email":"coord1@test.org","password":"password123","role":"coordinator","zone":"Zone-Alpha"}')
COORD_TOKEN=$(echo $REG_C | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).token}catch{''}" 2>/dev/null)
if [ -n "$COORD_TOKEN" ] && [ "$COORD_TOKEN" != "" ] && [ "$COORD_TOKEN" != "undefined" ]; then ok "Register coordinator"; else fail "Register coordinator" "$REG_C"; fi

# Register admin
REG_A=$(curl -s -X POST $BASE/auth/register -H "Content-Type: application/json" \
  -d '{"name":"Admin Boss","email":"admin@test.org","password":"password123","role":"admin","zone":"Zone-Alpha"}')
ADMIN_TOKEN=$(echo $REG_A | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).token}catch{''}" 2>/dev/null)
if [ -n "$ADMIN_TOKEN" ] && [ "$ADMIN_TOKEN" != "" ] && [ "$ADMIN_TOKEN" != "undefined" ]; then ok "Register admin"; else fail "Register admin" "$REG_A"; fi

# Login test
LOGIN_W=$(curl -s -X POST $BASE/auth/login -H "Content-Type: application/json" \
  -d '{"email":"testworker1@test.org","password":"password123"}')
LOGIN_TOKEN=$(echo $LOGIN_W | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).token}catch{''}" 2>/dev/null)
if [ -n "$LOGIN_TOKEN" ] && [ "$LOGIN_TOKEN" != "" ] && [ "$LOGIN_TOKEN" != "undefined" ]; then ok "Login as worker"; else fail "Login as worker" "$LOGIN_W"; fi

# Auth /me
ME_RES=$(curl -s $BASE/auth/me -H "Authorization: Bearer $WORKER_TOKEN")
ME_NAME=$(echo $ME_RES | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).user?.name}catch{''}" 2>/dev/null)
if [ "$ME_NAME" = "TestWorker Alpha" ]; then ok "GET /auth/me → correct user name"; else fail "GET /auth/me" "$ME_NAME"; fi

# No token = 401
NO_AUTH_CODE=$(curl -s -o /dev/null -w "%{http_code}" $BASE/requests)
if [ "$NO_AUTH_CODE" = "401" ]; then ok "Unauthenticated → 401"; else fail "No auth" "Got $NO_AUTH_CODE"; fi

# ---- REQUEST SUBMISSION (BUG 1) ----
echo ""
echo "📋 TEST GROUP: Request Submission (BUG 1)"
echo "-----------------------------------------"

REQ1=$(curl -s -X POST $BASE/requests -H "Content-Type: application/json" -H "Authorization: Bearer $WORKER_TOKEN" \
  -d '{"type":"food","details":{"quantity":"50","description":"Rice"},"urgency":"high","gpsLat":20.59,"gpsLng":78.96,"zone":"Zone-Alpha","timestamp":"2026-05-14T10:00:00.000Z","offlineId":"off1"}')
REQ_ID=$(echo $REQ1 | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).request?._id}catch{''}" 2>/dev/null)
if [ -n "$REQ_ID" ] && [ "$REQ_ID" != "" ] && [ "$REQ_ID" != "undefined" ]; then ok "Submit food request → $REQ_ID"; else fail "Submit food" "$REQ1"; fi

REQ2=$(curl -s -X POST $BASE/requests -H "Content-Type: application/json" -H "Authorization: Bearer $WORKER_TOKEN" \
  -d '{"type":"medical","details":{"emergency_type":"Injury","patient_count":"3"},"urgency":"critical","gpsLat":21.12,"gpsLng":79.45,"zone":"Zone-Alpha","timestamp":"2026-05-14T11:00:00.000Z","offlineId":"off2"}')
REQ_ID2=$(echo $REQ2 | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).request?._id}catch{''}" 2>/dev/null)
if [ -n "$REQ_ID2" ] && [ "$REQ_ID2" != "" ] && [ "$REQ_ID2" != "undefined" ]; then ok "Submit medical request → $REQ_ID2"; else fail "Submit medical" "$REQ2"; fi

REQ3=$(curl -s -X POST $BASE/requests -H "Content-Type: application/json" -H "Authorization: Bearer $WORKER_TOKEN" \
  -d '{"type":"shelter","details":{"capacity":"100","current_occupancy":"60","address":"Camp Delta"},"urgency":"medium","gpsLat":22.0,"gpsLng":80.0,"zone":"Zone-Alpha","timestamp":"2026-05-14T12:00:00.000Z","offlineId":"off3"}')
REQ_ID3=$(echo $REQ3 | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).request?._id}catch{''}" 2>/dev/null)
if [ -n "$REQ_ID3" ] && [ "$REQ_ID3" != "" ] && [ "$REQ_ID3" != "undefined" ]; then ok "Submit shelter request → $REQ_ID3"; else fail "Submit shelter" "$REQ3"; fi

# Fetch all requests
ALL=$(curl -s "$BASE/requests?limit=100" -H "Authorization: Bearer $WORKER_TOKEN")
ALL_COUNT=$(echo $ALL | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).requests?.length}catch{0}" 2>/dev/null)
if [ "$ALL_COUNT" -ge 3 ] 2>/dev/null; then ok "GET /requests → $ALL_COUNT requests"; else fail "GET all requests" "got $ALL_COUNT"; fi

# Filter by submittedBy (My Requests)
MY=$(curl -s "$BASE/requests?submittedBy=$WORKER_ID&limit=100" -H "Authorization: Bearer $WORKER_TOKEN")
MY_COUNT=$(echo $MY | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).requests?.length}catch{0}" 2>/dev/null)
if [ "$MY_COUNT" -ge 3 ] 2>/dev/null; then ok "My Requests filter → $MY_COUNT"; else fail "My Requests" "got $MY_COUNT"; fi

# Filter by zone
ZN=$(curl -s "$BASE/requests?zone=Zone-Alpha&limit=100" -H "Authorization: Bearer $WORKER_TOKEN")
ZN_COUNT=$(echo $ZN | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).requests?.length}catch{0}" 2>/dev/null)
if [ "$ZN_COUNT" -ge 3 ] 2>/dev/null; then ok "Zone filter → $ZN_COUNT"; else fail "Zone filter" "got $ZN_COUNT"; fi

# ---- COORDINATOR (BUG 2) ----
echo ""
echo "🛡️ TEST GROUP: Coordinator Panel (BUG 2)"
echo "-----------------------------------------"

PEND=$(curl -s "$BASE/coordinator/pending" -H "Authorization: Bearer $COORD_TOKEN")
PEND_COUNT=$(echo $PEND | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).requests?.length}catch{0}" 2>/dev/null)
if [ "$PEND_COUNT" -ge 3 ] 2>/dev/null; then ok "GET /coordinator/pending → $PEND_COUNT pending"; else fail "Pending" "got $PEND_COUNT"; fi

# Verify
VER=$(curl -s -X POST "$BASE/coordinator/verify/$REQ_ID" -H "Authorization: Bearer $COORD_TOKEN")
VER_OK=$(echo $VER | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).success}catch{false}" 2>/dev/null)
TX=$(echo $VER | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).txHash}catch{''}" 2>/dev/null)
if [ "$VER_OK" = "true" ]; then ok "Verify request → txHash: ${TX:0:20}..."; else fail "Verify" "$VER"; fi

# Reject
REJ=$(curl -s -X POST "$BASE/coordinator/reject/$REQ_ID2" -H "Content-Type: application/json" -H "Authorization: Bearer $COORD_TOKEN" \
  -d '{"notes":"Duplicate entry"}')
REJ_OK=$(echo $REJ | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).success}catch{false}" 2>/dev/null)
if [ "$REJ_OK" = "true" ]; then ok "Reject request → success"; else fail "Reject" "$REJ"; fi

# Role guard
GUARD_CODE=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/coordinator/verify/$REQ_ID" -H "Authorization: Bearer $WORKER_TOKEN")
if [ "$GUARD_CODE" = "403" ]; then ok "Role guard blocks worker → 403"; else fail "Role guard" "got $GUARD_CODE"; fi

# ---- TEAM (BUG 3) ----
echo ""
echo "👥 TEST GROUP: Team Management (BUG 3)"
echo "-----------------------------------------"

TEAM=$(curl -s "$BASE/coordinator/teams" -H "Authorization: Bearer $COORD_TOKEN")
TEAM_CT=$(echo $TEAM | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).team?.length}catch{0}" 2>/dev/null)
if [ "$TEAM_CT" -ge 1 ] 2>/dev/null; then ok "GET /coordinator/teams → $TEAM_CT members"; else fail "Teams" "got $TEAM_CT"; fi

INV=$(curl -s -X POST "$BASE/coordinator/invite" -H "Content-Type: application/json" -H "Authorization: Bearer $COORD_TOKEN" \
  -d "{\"userId\":\"$WORKER_ID\"}")
INV_OK=$(echo $INV | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).success}catch{false}" 2>/dev/null)
if [ "$INV_OK" = "true" ]; then ok "Invite to team → success"; else fail "Invite" "$INV"; fi

ASS=$(curl -s -X POST "$BASE/coordinator/assign" -H "Content-Type: application/json" -H "Authorization: Bearer $COORD_TOKEN" \
  -d "{\"requestId\":\"$REQ_ID3\",\"workerId\":\"$WORKER_ID\"}")
ASS_OK=$(echo $ASS | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).success}catch{false}" 2>/dev/null)
if [ "$ASS_OK" = "true" ]; then ok "Assign worker → success"; else fail "Assign" "$ASS"; fi

# ---- ALERTS (BUG 4) ----
echo ""
echo "🚨 TEST GROUP: Emergency Alerts (BUG 4)"
echo "-----------------------------------------"

BC=$(curl -s -X POST "$BASE/admin/broadcast" -H "Content-Type: application/json" -H "Authorization: Bearer $ADMIN_TOKEN" \
  -d '{"message":"URGENT: Cyclone warning!","severity":"extreme"}')
BC_OK=$(echo $BC | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).success}catch{false}" 2>/dev/null)
ALERT_ID=$(echo $BC | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).alert?._id}catch{''}" 2>/dev/null)
if [ "$BC_OK" = "true" ] && [ -n "$ALERT_ID" ] && [ "$ALERT_ID" != "undefined" ]; then ok "Broadcast → saved to DB ($ALERT_ID)"; else fail "Broadcast" "$BC"; fi

AL=$(curl -s "$BASE/alerts" -H "Authorization: Bearer $WORKER_TOKEN")
AL_CT=$(echo $AL | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).alerts?.length}catch{0}" 2>/dev/null)
if [ "$AL_CT" -ge 1 ] 2>/dev/null; then ok "GET /alerts → $AL_CT (visible to worker)"; else fail "Get alerts" "got $AL_CT"; fi

ACK=$(curl -s -X POST "$BASE/alerts/$ALERT_ID/acknowledge" -H "Authorization: Bearer $WORKER_TOKEN")
ACK_OK=$(echo $ACK | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).success}catch{false}" 2>/dev/null)
if [ "$ACK_OK" = "true" ]; then ok "Acknowledge alert → success"; else fail "Acknowledge" "$ACK"; fi

# ---- CHAT (BUG 5) ----
echo ""
echo "💬 TEST GROUP: Team Chat (BUG 5)"
echo "-----------------------------------------"

CH=$(curl -s "$BASE/chat/Zone-Alpha" -H "Authorization: Bearer $WORKER_TOKEN")
CH_OK=$(echo $CH | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).success}catch{false}" 2>/dev/null)
if [ "$CH_OK" = "true" ]; then ok "GET /chat/Zone-Alpha → endpoint works"; else fail "Chat" "$CH"; fi

# ---- ADMIN (BUG 7) ----
echo ""
echo "📊 TEST GROUP: Admin Dashboard (BUG 7)"
echo "-----------------------------------------"

ST=$(curl -s "$BASE/admin/stats" -H "Authorization: Bearer $ADMIN_TOKEN")
ST_TOTAL=$(echo $ST | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).stats?.totalRequests}catch{0}" 2>/dev/null)
if [ "$ST_TOTAL" -ge 3 ] 2>/dev/null; then ok "GET /admin/stats → $ST_TOTAL requests"; else fail "Stats" "got $ST_TOTAL"; fi

US=$(curl -s "$BASE/admin/users" -H "Authorization: Bearer $ADMIN_TOKEN")
US_CT=$(echo $US | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).users?.length}catch{0}" 2>/dev/null)
if [ "$US_CT" -ge 3 ] 2>/dev/null; then ok "GET /admin/users → $US_CT users"; else fail "Users" "got $US_CT"; fi

AU=$(curl -s "$BASE/admin/auditlog" -H "Authorization: Bearer $ADMIN_TOKEN")
AU_CT=$(echo $AU | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).logs?.length}catch{0}" 2>/dev/null)
if [ "$AU_CT" -ge 1 ] 2>/dev/null; then ok "GET /admin/auditlog → $AU_CT logs"; else fail "Audit" "got $AU_CT"; fi

TG=$(curl -s -X PATCH "$BASE/admin/users/$WORKER_ID/toggle" -H "Authorization: Bearer $ADMIN_TOKEN")
TG_OK=$(echo $TG | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).success}catch{false}" 2>/dev/null)
if [ "$TG_OK" = "true" ]; then ok "Toggle user → success"; else fail "Toggle" "$TG"; fi
# Toggle back
curl -s -X PATCH "$BASE/admin/users/$WORKER_ID/toggle" -H "Authorization: Bearer $ADMIN_TOKEN" > /dev/null

ADM_GUARD=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/admin/stats" -H "Authorization: Bearer $WORKER_TOKEN")
if [ "$ADM_GUARD" = "403" ]; then ok "Admin guard blocks worker → 403"; else fail "Admin guard" "got $ADM_GUARD"; fi

# ---- OFFLINE SYNC (BUG 9) ----
echo ""
echo "📴 TEST GROUP: Offline Sync (BUG 9)"
echo "-----------------------------------------"

SY=$(curl -s -X POST "$BASE/requests/sync" -H "Content-Type: application/json" -H "Authorization: Bearer $WORKER_TOKEN" \
  -d '{"records":[{"type":"supply","details":{"item_name":"Blankets","quantity":"200","delivered_by":"NGO"},"urgency":"low","gpsLat":19.0,"gpsLng":77.0,"zone":"Zone-Alpha","timestamp":"2026-05-14T13:00:00.000Z","offlineId":"sync_test_1"}]}')
SY_CT=$(echo $SY | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).results?.synced}catch{0}" 2>/dev/null)
if [ "$SY_CT" -ge 1 ] 2>/dev/null; then ok "Sync → $SY_CT record(s) synced"; else fail "Sync" "$SY"; fi

# Dedup test
SY2=$(curl -s -X POST "$BASE/requests/sync" -H "Content-Type: application/json" -H "Authorization: Bearer $WORKER_TOKEN" \
  -d '{"records":[{"type":"supply","details":{"item_name":"Blankets","quantity":"200","delivered_by":"NGO"},"urgency":"low","gpsLat":19.0,"gpsLng":77.0,"zone":"Zone-Alpha","timestamp":"2026-05-14T13:00:00.000Z","offlineId":"sync_test_1"}]}')
SY2_DUP=$(echo $SY2 | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).results?.duplicates}catch{-1}" 2>/dev/null)
if [ "$SY2_DUP" -ge 1 ] 2>/dev/null; then ok "Sync dedup → $SY2_DUP duplicate(s) detected"; else fail "Dedup" "$SY2"; fi

# ---- HEALTH + EXPORT ----
echo ""
echo "🏥 TEST GROUP: Health & Export"
echo "-----------------------------------------"

HE=$(curl -s "$BASE/health")
HE_OK=$(echo $HE | node -p "try{JSON.parse(require('fs').readFileSync(0,'utf8')).status}catch{''}" 2>/dev/null)
if [ "$HE_OK" = "ok" ]; then ok "Health check → ok"; else fail "Health" "$HE"; fi

EX_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/admin/export" -H "Authorization: Bearer $ADMIN_TOKEN")
if [ "$EX_CODE" = "200" ]; then ok "CSV export → 200"; else fail "Export" "got $EX_CODE"; fi

# ---- SUMMARY ----
echo ""
echo "========================================="
echo "  TEST RESULTS: $PASS passed, $FAIL failed"
echo "========================================="
if [ $FAIL -eq 0 ]; then
  echo "  🎉 ALL TESTS PASSED!"
else
  echo "  ⚠️  Some tests failed."
fi
