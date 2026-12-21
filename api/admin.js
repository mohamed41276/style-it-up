export default async function handler(request, response) {
  const pin = (request.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!process.env.ADMIN_PIN || pin !== process.env.ADMIN_PIN) {
    return response.status(401).json({ error: "Invalid PIN" });
  }
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return response.status(500).json({ error: "Supabase admin configuration missing" });

  const headers = { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" };

  if (request.method === "PATCH") {
    const { table, id, payload } = request.body || {};
    if (!["appointments", "services"].includes(table) || !id || !payload || typeof payload !== "object") {
      return response.status(400).json({ error: "Invalid update" });
    }
    if (table === "appointments" && !["Pending","Confirmed","Done","Cancelled"].includes(payload.status)) {
      return response.status(400).json({ error: "Invalid status" });
    }
    const allowed = table === "appointments"
      ? ["status","date","time_slot","stylist","client_name","phone","services"]
      : ["name_fr","name_en","price","available"];
    const safePayload = Object.fromEntries(Object.entries(payload).filter(([key]) => allowed.includes(key)));
    const result = await fetch(`${url}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`, {
      method:"PATCH", headers, body:JSON.stringify(safePayload)
    });
    if (!result.ok) return response.status(502).json({ error: "Update failed" });
    return response.status(200).json({ ok: true });
  }

  if (request.method !== "GET") return response.status(405).json({ error:"Method not allowed" });
  const [appointments, services] = await Promise.all([
    fetch(`${url}/rest/v1/appointments?select=*&order=date.asc,time_slot.asc`, { headers }),
    fetch(`${url}/rest/v1/services?select=*&order=name_fr.asc`, { headers })
  ]);
  if (!appointments.ok) return response.status(502).json({ error:"Could not load appointments" });
  return response.status(200).json({
    appointments: await appointments.json(),
    services: services.ok ? await services.json() : []
  });
}
