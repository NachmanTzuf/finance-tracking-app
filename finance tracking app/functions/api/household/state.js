export async function onRequestGet(context) {
  if (!context.env || !context.env.AURELIA_KV) {
    return new Response(JSON.stringify({ synced: false }), { headers: { 'Content-Type': 'application/json' } });
  }
  const raw = await context.env.AURELIA_KV.get('household_state');
  return new Response(raw || JSON.stringify({ synced: true, transactions: [] }), {
    headers: { 'Content-Type': 'application/json' }
  });
}

export async function onRequestPost(context) {
  if (!context.env || !context.env.AURELIA_KV) {
    return new Response(JSON.stringify({ ok: false }), { status: 501, headers: { 'Content-Type': 'application/json' } });
  }
  const body = await context.request.text();
  await context.env.AURELIA_KV.put('household_state', body);
  return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
}
