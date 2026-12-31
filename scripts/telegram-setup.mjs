// Run manually on the operator's machine. No bot token needed on the web server.
const { TG_BOT_TOKEN: token, TG_WEBHOOK_SECRET: secret, SITE_URL: site } = process.env;
if (!token || !site || !/^[\w-]{32,256}$/.test(secret ?? "")) {
  throw Error("Проверьте TG_BOT_TOKEN, SITE_URL и TG_WEBHOOK_SECRET.");
}
const origin = new URL(site);
if (origin.protocol !== "https:" || origin.username || origin.password) throw Error("Нужен HTTPS.");
const url = new URL("/api/telegram",origin).href;
async function api(method, body) {
  const res = await fetch("https://api.telegram.org/bot" + token + "/" + method, {
    method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body),
    redirect:"error", signal:AbortSignal.timeout(10000),
  });
  const result = await res.json();
  if (!result.ok) throw Error();
  return result.result;
}
try {
  const info = await api("getWebhookInfo",{});
  if (info.url && info.url !== url) {
    console.error("У бота уже настроен другой адрес. Используйте отдельного бота.");
    process.exitCode = 1;
  } else {
    await api("setWebhook",{url,secret_token:secret,allowed_updates:["message"]});
    console.log("Адрес зарегистрирован. Отправьте боту /stats.");
  }
} catch {
  console.error("Ошибка Telegram. Проверьте токен, адрес сайта и соединение.");
  process.exitCode = 1;
}
