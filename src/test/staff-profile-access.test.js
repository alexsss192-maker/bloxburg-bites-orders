import { describe, expect, test } from "bun:test";

const url = process.env["VITE_SUPABASE_URL"];
const key = process.env["VITE_SUPABASE_PUBLISHABLE_KEY"];

async function request(path, method = "GET") {
  if (!url || !key) throw new Error("Cloud test configuration is required");
  return fetch(`${url}/rest/v1/${path}`, {
    method,
    headers: { apikey: key, "Content-Type": "application/json" },
    ...(method === "POST" ? { body: "{}" } : {}),
  });
}

describe("anonymous staff profile access", () => {
  test("full staff profiles are not publicly readable", async () => {
    const response = await request("staff_profiles?select=*");
    expect(response.ok).toBe(true);
    expect(await response.json()).toEqual([]);
  });

  test("public chef lookup returns only identifiers and usernames", async () => {
    const response = await request("rpc/get_public_staff_usernames", "POST");
    expect(response.ok).toBe(true);
    const rows = await response.json();
    expect(rows.length).toBeGreaterThan(0);
    for (const row of rows) {
      expect(Object.keys(row).sort()).toEqual(["user_id", "username"]);
      expect(typeof row["user_id"]).toBe("string");
      expect(typeof row["username"]).toBe("string");
    }
  });
});