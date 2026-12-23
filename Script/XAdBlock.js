// X 去广告：过滤时间线 GraphQL 响应中的推广推文/推广条目
(function () {
  var body = $response.body;
  if (!body) { $done({}); return; }
  var obj;
  try { obj = JSON.parse(body); } catch (e) { $done({}); return; }
  function isAd(o) {
    if (!o || typeof o !== 'object') return false;
    var id = o.entryId || o.entry_id || '';
    if (typeof id === 'string' && /promoted/i.test(id)) return true;
    var c = o.content || {};
    var ic = c.itemContent || o.itemContent || {};
    if (ic.promotedMetadata || c.promotedMetadata || o.promotedMetadata) return true;
    if (ic.itemType === 'TimelineTweet' && ic.promotedMetadata) return true;
    return false;
  }
  function walk(o) {
    if (Array.isArray(o)) {
      for (var i = o.length - 1; i >= 0; i--) {
        if (isAd(o[i])) o.splice(i, 1);
        else walk(o[i]);
      }
    } else if (o && typeof o === 'object') {
      for (var k in o) walk(o[k]);
    }
  }
  walk(obj);
  $done({ body: JSON.stringify(obj) });
})();
