const privateHeaders = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' };

export default {
  async fetch(request, env) {
    const statusRequest = new URL(request.url).pathname === '/access-status';
    const expires = Date.parse(env.TRIAL_END || '');
    if (!env.CLIENT_KEY || !Number.isFinite(expires) || Date.now() >= expires) {
      return new Response('Demo access is paused. Contact DineStack to renew.', { status: 403, headers: privateHeaders });
    }

    const expected = 'Basic ' + btoa('client:' + env.CLIENT_KEY);
    if (request.headers.get('Authorization') !== expected) {
      const headers = new Headers(privateHeaders);
      if (!statusRequest) headers.set('WWW-Authenticate', 'Basic realm="Private DineStack demo", charset="UTF-8"');
      return new Response('Use the private credentials provided by DineStack.', { status: 401, headers });
    }
    if (statusRequest) return Response.json({ expires }, { headers: privateHeaders });
    const asset = await env.ASSETS.fetch(request);
    const result = new Response(asset.body, asset);
    for (const [key, value] of Object.entries(privateHeaders)) result.headers.set(key, value);
    return result;
  },
};
