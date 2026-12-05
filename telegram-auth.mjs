import crypto from "node:crypto";

function validateTelegramInitData(initData, botToken) {
  const params = new URLSearchParams(initData);
  const hash = params.get("hash");
  if (!hash) return null;
  params.delete("hash");
  const dataCheckString = [...params.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join("\n");
  const secretKey = crypto.createHmac("sha256", "WebAppData").update(botToken).digest();
  const expected = crypto.createHmac("sha256", secretKey).update(dataCheckString).digest("hex");
  const a = Buffer.from(expected, "hex");
  const b = Buffer.from(hash, "hex");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  const authDate = Number(params.get("auth_date"));
  if (!authDate || Math.abs(Date.now()/1000 - authDate) > 86400) return null;
  try { return JSON.parse(params.get("user") || "null"); } catch { return null; }
}

export const handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method not allowed" };
  try {
    const { initData } = JSON.parse(event.body || "{}");
    if (!initData || !process.env.TELEGRAM_BOT_TOKEN) {
      return { statusCode: 400, body: JSON.stringify({ error: "تنظیمات ورود تلگرام کامل نیست." }) };
    }
    const user = validateTelegramInitData(initData, process.env.TELEGRAM_BOT_TOKEN);
    if (!user) return { statusCode: 401, body: JSON.stringify({ error: "اطلاعات ورود تلگرام معتبر نیست." }) };
    return { statusCode: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify({
      user: { id: user.id, first_name: user.first_name, username: user.username || null, photo_url: user.photo_url || null }
    }) };
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: "درخواست نامعتبر است." }) };
  }
};