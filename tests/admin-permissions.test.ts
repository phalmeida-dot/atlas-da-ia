import { test, expect } from "bun:test";

const sessionText = process.env.LOVABLE_BROWSER_SUPABASE_SESSION_JSON;
const url = process.env.VITE_SUPABASE_URL;
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? process.env.VITE_SUPABASE_ANON_KEY;

test.skipIf(!sessionText || !url || !key)("requested account has the administrator role through authenticated access", async () => {
  if (!sessionText || !url || !key) return;
  const session = JSON.parse(sessionText);
  const response = await fetch(`${url}/rest/v1/rpc/has_role`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${session.access_token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ _user_id: session.user.id, _role: "admin" }),
  });
  expect(response.status).toBe(200);
  expect(await response.json()).toBe(true);
});