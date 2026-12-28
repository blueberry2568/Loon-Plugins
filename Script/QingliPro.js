// 轻哩 Pro v2: randomize device id so server issues a fresh trial each check
let body = $request.body;
try {
  let obj = JSON.parse(body);
  if (obj.i) {
    let hex = '0123456789abcdef', s = '';
    for (let k = 0; k < 32; k++) s += hex[Math.floor(Math.random() * 16)];
    obj.i = s;
    body = JSON.stringify(obj);
  }
} catch (e) {}
$done({ body });
