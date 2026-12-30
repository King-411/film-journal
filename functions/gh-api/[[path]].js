// 中转站：手机连不上 api.github.com 时，经 Cloudflare 转发同步请求
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const target = 'https://api.github.com/' + context.params.path.join('/') + url.search;
  const headers = new Headers();
  for (const h of ['authorization', 'accept', 'content-type']) {
    const v = context.request.headers.get(h);
    if (v) headers.set(h, v);
  }
  headers.set('user-agent', 'film-journal-pages-proxy');
  const init = { method: context.request.method, headers };
  if (!['GET', 'HEAD'].includes(context.request.method)) {
    init.body = await context.request.text();
  }
  const resp = await fetch(target, init);
  return new Response(resp.body, { status: resp.status, headers: { 'content-type': resp.headers.get('content-type') || 'application/json' } });
}
