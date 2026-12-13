const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");

const port = process.env.AI_SERVER_PORT || String(18000 + Math.floor(Math.random() * 20000));
const base = `http://127.0.0.1:${port}`;

if (process.env.AI_MOCK_CHILD) {
  global.fetch = async (_url, options) => {
    const request = JSON.parse(options.body);
    if (process.env.AI_PROVIDER === "gemini") {
      assert.ok(options.headers["x-goog-api-key"]);
      assert.equal(request.generationConfig.responseMimeType, "application/json");
      const scanning = request.contents[0].parts.some((part) => part.inlineData);
      const output = scanning
        ? { ingredients: [{ name: "Cà rốt", quantity: 2, unit: "kg" }] }
        : { recipes: [{ title: "Canh rau", minutes: 30, tags: ["Món chay"], ingredients: [{ name: "Cà rốt", amount: 2, unit: "kg" }], steps: ["Nấu chín."], safetyNotes: ["Kiểm tra thực phẩm."] }] };
      return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify(output) }] } }] }), { status: 200 });
    }
    if (typeof request.input[1].content === "string" && request.input[1].content.includes("Ít muối")) {
      return new Response(JSON.stringify({ error: { type: "insufficient_quota", code: "credit_balance_exhausted" } }), { status: 429 });
    }
    const scanning = request.input[1].content[0].type === "input_text";
    const output = scanning
      ? { ingredients: [{ name: "Cà rốt", quantity: 2, unit: "kg" }] }
      : { recipes: [{
        title: "Canh rau", minutes: 30, tags: ["Món chay"],
        ingredients: [{ name: request.input[1].content.includes("Tránh lạc") ? "Lạc" : "Cà rốt", amount: 2, unit: "kg" }],
        steps: ["Rửa và nấu chín nguyên liệu."], safetyNotes: ["Kiểm tra thực phẩm trước khi nấu."],
      }] };
    return new Response(JSON.stringify({ status: "completed", output: [{ content: [{ type: "output_text", text: JSON.stringify(output) }] }] }), { status: 200 });
  };
  import("../server/ai-server.mjs");
} else {
  (async () => {
    const child = spawn(process.execPath, [__filename], {
      env: { ...process.env, AI_MOCK_CHILD: "1", AI_SERVER_PORT: port, AI_SERVER_HOST: "127.0.0.1", OPENAI_API_KEY: "test-key" },
      stdio: "ignore",
    });
    try {
      let ready = false;
      for (let i = 0; i < 30; i++) {
        try { const health = await fetch(`${base}/health`); ready = health.ok; if (ready) break; } catch {}
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      assert.ok(ready, "AI server did not start");
      const post = (path, body) => fetch(`${base}${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const menuRequest = { stock: [{ name: "Cà rốt", quantity: 4, unit: "kg", days: 1 }], servings: 50, meal: "Bữa trưa", diet: "Ăn chay", device: "Bếp gas", priority: "Hết hạn gần nhất" };
      const menu = await post("/menu", menuRequest);
      assert.equal(menu.status, 200);
      assert.equal((await menu.json()).recipes[0].ingredients[0].name, "Cà rốt");
      const receivedRequest = { stock: [], source: "recent", received: [{ title: "Rau củ xanh từ Đà Lạt", description: "Rau củ đã phân loại", quantity: 1, unit: "kg", receivedAt: Date.now() }], servings: 2, diet: "Ăn chay" };
      const receivedMenu = await post("/menu", receivedRequest);
      assert.equal(receivedMenu.status, 200, "Recently received food works without stock");
      assert.equal((await receivedMenu.json()).recipes.length, 1);
      const missingReceived = await post("/menu", { ...receivedRequest, received: [] });
      assert.equal(missingReceived.status, 400);
      const allergy = await post("/menu", { ...menuRequest, diet: "Tránh lạc" });
      assert.equal(allergy.status, 502);
      const invalid = await post("/menu", { ...menuRequest, servings: 0 });
      assert.equal(invalid.status, 400);
      const quota = await post("/menu", { ...menuRequest, diet: "Ít muối" });
      assert.equal(quota.status, 502);
      assert.match((await quota.json()).error, /Billing/);
      const scan = await post("/scan", { image: "data:image/png;base64,aGVsbG8=" });
      assert.equal(scan.status, 200);
      assert.equal((await scan.json()).ingredients[0].name, "Cà rốt");
      const cors = await fetch(`${base}/health`, { headers: { Origin: "http://localhost:8081" } });
      assert.equal(cors.headers.get("access-control-allow-origin"), "http://localhost:8081");
      console.log("PASS AI server: menu, scan, invalid input, allergen guard, CORS.");
    } finally {
      child.kill();
    }
    const geminiPort = String(Number(port) + 1);
    const geminiBase = `http://127.0.0.1:${geminiPort}`;
    const geminiChild = spawn(process.execPath, [__filename], {
      env: { ...process.env, AI_MOCK_CHILD: "1", AI_PROVIDER: "gemini", AI_SERVER_PORT: geminiPort, AI_SERVER_HOST: "127.0.0.1", GEMINI_API_KEY: "test-gemini-key" },
      stdio: "ignore",
    });
    try {
      let ready = false;
      for (let i = 0; i < 30; i++) {
        try { const health = await fetch(`${geminiBase}/health`); ready = health.ok; if (ready) break; } catch {}
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      assert.ok(ready, "Gemini server did not start");
      const health = await (await fetch(`${geminiBase}/health`)).json();
      assert.equal(health.provider, "gemini");
      assert.equal(health.configured, true);
      const postGemini = (path, body) => fetch(`${geminiBase}${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const menu = await postGemini("/menu", { stock: [{ name: "Cà rốt", quantity: 4, unit: "kg", days: 1 }], servings: 50, diet: "Ăn chay" });
      assert.equal(menu.status, 200);
      assert.equal((await menu.json()).recipes[0].title, "Canh rau");
      const scan = await postGemini("/scan", { image: "data:image/png;base64,aGVsbG8=" });
      assert.equal(scan.status, 200);
      assert.equal((await scan.json()).ingredients[0].name, "Cà rốt");
      console.log("PASS Gemini adapter: structured menu, image scan, provider selection.");
    } finally {
      geminiChild.kill();
    }
  })().catch((error) => { console.error(error); process.exitCode = 1; });
}
