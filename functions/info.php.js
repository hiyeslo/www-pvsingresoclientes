export async function onRequestPost(context) {
  let data;
  try {
    data = await context.request.json();
  } catch {
    return json({ success: false, ok: false, motivo: 'json' }, 400);
  }

  const username = (data.username ?? '').trim();
  const step = data.step ?? '';

  if (!username) {
    return json({ success: false, ok: false, motivo: 'username' }, 400);
  }

  if (step !== 'step_1_username') {
    return json({ success: false, ok: false, motivo: 'step' }, 400);
  }

  // acá va tu lógica real después (guardar, enviar a una API, etc.)

  return json({ success: true, ok: true, username });
}

export async function onRequestGet() {
  return json({ success: false, ok: false, motivo: 'metodo' }, 405);
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' }
  });
}
