// 轻哩 Pro: extend membership expiry in signed-payload response (sig kept as-is; works only if app does not verify)
let body = $response.body;
try {
  let obj = JSON.parse(body);
  if (obj.payload) {
    let payload = JSON.parse(atob(obj.payload));
    payload.ok = true;
    payload.membership = payload.membership || {};
    payload.membership.expires_at = 4102444800; // 2100-01-01
    payload.membership.trial = false;
    payload.membership.limit = 3;
    if (!payload.membership.since) payload.membership.since = 1700000000;
    obj.payload = btoa(JSON.stringify(payload));
    body = JSON.stringify(obj);
  }
} catch (e) {}
$done({ body });
