const reply = (value, status = 200) => Response.json(value, {status, headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
export default {async fetch(request, env) {
 const url = new URL(request.url);
 if (url.pathname === '/api/ranking') {
  if (request.method === 'GET') { const data = await env.RANKING.prepare('SELECT display_name, score, created_at FROM scores ORDER BY score DESC, created_at ASC LIMIT 100').all(); return reply({results:data.results}); }
  if (request.method === 'POST') {
   if (request.headers.get('Origin') !== url.origin) return reply({error:'Origem inválida.'},403);
   if (Number(request.headers.get('content-length') || 0) > 1000) return reply({error:'Dados inválidos.'},400);
   let data; try { data = await request.json(); } catch { return reply({error:'Dados inválidos.'},400); }
   const name = typeof data.name === 'string' ? data.name.trim().replace(/\s+/g,' ') : '';
   if (name.length < 2 || name.length > 100 || !Number.isInteger(data.score) || data.score < 0 || data.score > 10) return reply({error:'Dados inválidos.'},400);
   await env.RANKING.prepare('INSERT INTO scores (display_name, score) VALUES (?, ?)').bind(name, data.score).run(); return reply({success:true},201);
  }
  return reply({error:'Método não permitido.'},405);
 }
 return env.ASSETS.fetch(request);
}};
