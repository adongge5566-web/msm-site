/* Supabase 配置 */
var SUPABASE_URL = 'https://lwznqwfpomjdpdbrsxdc.supabase.co';
var SUPABASE_ANON_KEY = 'sb_publishable_4wGwmPd-wx7VcrPf456ovg_S1yx_MXR';

/* 通用 API 请求封装 */
function supabaseAPI(path, options) {
    options = options || {};
    var headers = {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': 'Bearer ' + SUPABASE_ANON_KEY,
        'Content-Type': 'application/json',
    };
    if (options.headers) {
        Object.keys(options.headers).forEach(function(k) { headers[k] = options.headers[k]; });
    }
    return fetch(SUPABASE_URL + '/rest/v1/' + path, {
        method: options.method || 'GET',
        headers: headers,
        body: options.body || undefined,
    }).then(function(r) {
        if (!r.ok) return r.text().then(function(t) { throw new Error(t); });
        var ct = r.headers.get('content-type') || '';
        return ct.indexOf('application/json') !== -1 ? r.json() : r.text();
    });
}
