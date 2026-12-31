import { test } from "node:test";
import assert from "node:assert/strict";
import { summary, report, telegram } from "../src/lib/marketing.ts";

const secret = "a".repeat(32);
process.env.TG_OWNER_ID = "123";
process.env.TG_WEBHOOK_SECRET = secret;
process.env.VK_READ_TOKEN = "test";
function request(id=123, key=secret, type="private") {
  return new Request("https://example.org/api/telegram", {
    method:"POST", headers:{"X-Telegram-Bot-Api-Secret-Token":key},
    body: JSON.stringify({message:{chat:{id,type},from:{id},text:"/stats"}}),
  });
}

test("no VK request from outsiders or groups", async t => {
  const mock = t.mock.method(globalThis,"fetch", async () => { throw Error(); });
  assert.equal((await telegram(request(123, "x".repeat(32)))).status,403);
  assert.equal((await telegram(request(555))).status,204);
  assert.equal((await telegram(request(123,secret,"group"))).status,204);
  assert.equal(mock.mock.callCount(),0);
});
test("owner gets report, sorted by shares, zero views safe", async t => {
  const post = {id:1,owner_id:-98146806,date:1,likes:{count:5},comments:{count:2},views:{count:100},reposts:{count:3}};
  t.mock.method(globalThis,"fetch", async url => Response.json({
    response:url.endsWith("groups.getById") ? {groups:[{id:98146806,members_count:4423}]} :
      {items:[post,{...post,id:2,views:{count:0},reposts:{count:9}}]},
  }));
  const result = await (await telegram(request())).json();
  assert.equal(result.chat_id,123);
  assert.match(result.text,/4423/);
  assert.match(result.text,/_2.*_1/s);
  assert.match(result.text,/10,00%/);
  assert.doesNotMatch(result.text,/Infinity|NaN/);
});
test("VK errors are not echoed or reported as zeros", async t => {
  t.mock.method(globalThis,"fetch",async () => Response.json({error:{message:"hidden"}}));
  const result = report(await summary());
  assert.match(result,/нет данных/);
  assert.doesNotMatch(result,/hidden/);
  assert.equal(await summary(""),null);
});
