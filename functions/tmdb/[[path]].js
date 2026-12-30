// 中转站：经 Cloudflare 转发 TMDB 搜索请求
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const target = 'https://api.themoviedb.org/' + context.params.path.join('/') + url.search;
  const resp = await fetch(target, { headers: { accept: 'application/json' } });
  return new Response(resp.body, { status: resp.status, headers: { 'content-type': resp.headers.get('content-type') || 'application/json' } });
}
