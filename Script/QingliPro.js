// QingliPro v3 — 轻哩 member.php 响应改写
//
// 抓包事实:
//   POST https://czryz.ink/lilite/api/member.php
//   请求: {"action":"devices","p":"iphone","n":"<32位nonce>","i":"<32位安装标识>"}
//   响应: {"payload":"<base64(JSON)>","sig":"...","kid":"k1"}
//   payload = {"ok":true,"devices":[],"purpose":"lilite/member/v1","nonce":"...",
//              "membership":{"since":...,"expires_at":...,"limit":3,
//                            "device":"...","trial":true}}
//
// 关键点: 绝对不要改请求里的 i。服务器按 i 找回该设备的 7 天试用记录；
// Muse 的 v2 把 i 随机化后服务器直接返回 membership:null —— 7 天试用就是这么丢的。
// 这里只改响应里的 membership：trial -> false，expires_at -> 2100-01-01。
let body = $response.body;

try {
  const env = JSON.parse(body);

  if (env && typeof env.payload === 'string') {
    const payload = JSON.parse(atob(env.payload));

    if (payload && payload.purpose === 'lilite/member/v1' && payload.membership) {
      payload.membership.trial = false;
      payload.membership.expires_at = 4102444800; // 2100-01-01 00:00:00 UTC
      payload.membership.limit = 999999;

      env.payload = btoa(JSON.stringify(payload));
      body = JSON.stringify(env);
    }
  }
} catch (e) {
  // 不是预期格式就原样放行，绝不丢包。
}

$done({ body });