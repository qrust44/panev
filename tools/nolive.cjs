// Tests must never write to the live community server: their made-up recipes and edits would show up for everyone
// (it happened up to 2.0.3). Every test calls this on its browser context; reading stays live, writing gets an empty answer.
// Only tools/people.cjs talks to the real server, and takes back what it shared.
const HOST = "panev-community.hrot.workers.dev";
module.exports = async ctx => {
  await ctx.route(u => u.hostname === HOST, r => r.request().method() === "GET" ? r.fallback()
    : r.fulfill({ status: 200, headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "content-type", "content-type": "application/json" }, body: "{}" }));
  return ctx;
};
