import { createServer } from "node:http";

const port = Number(process.env.AI_SERVER_PORT || 8787);
const host = process.env.AI_SERVER_HOST || "127.0.0.1";
const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
const key = process.env.OPENAI_API_KEY;
const geminiKey = process.env.GEMINI_API_KEY;
const provider = process.env.AI_PROVIDER || (geminiKey ? "gemini" : "openai");
const geminiModel = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

const ingredientSchema = {
  type: "object", additionalProperties: false,
  properties: { name: { type: "string" }, amount: { type: "number" }, unit: { type: "string" } },
  required: ["name", "amount", "unit"],
};
const recipeSchema = {
  type: "object", additionalProperties: false,
  properties: {
    title: { type: "string" }, minutes: { type: "integer" },
    tags: { type: "array", items: { type: "string" } },
    ingredients: { type: "array", items: ingredientSchema },
    steps: { type: "array", items: { type: "string" } },
    safetyNotes: { type: "array", items: { type: "string" } },
  },
  required: ["title", "minutes", "tags", "ingredients", "steps", "safetyNotes"],
};
const menuSchema = {
  type: "object", additionalProperties: false,
  properties: { recipes: { type: "array", items: recipeSchema } },
  required: ["recipes"],
};
const scanSchema = {
  type: "object", additionalProperties: false,
  properties: {
    ingredients: { type: "array", items: {
      type: "object", additionalProperties: false,
      properties: { name: { type: "string" }, quantity: { type: "number" }, unit: { type: "string" } },
      required: ["name", "quantity", "unit"],
    } },
  },
  required: ["ingredients"],
};

function send(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(data));
}

async function readJson(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 7_000_000) throw new Error("Ảnh hoặc yêu cầu quá lớn (tối đa 5 MB).");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

async function askOpenAI(input, schema, name, maxOutputTokens) {
  if (!key) throw new Error("Server chưa có OPENAI_API_KEY.");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45000);
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model, store: false, input,
        text: { format: { type: "json_schema", name, strict: true, schema } },
        max_output_tokens: maxOutputTokens,
      }),
      signal: controller.signal,
    });
    if (!response.ok) {
      const failure = await response.json().catch(() => ({}));
      if (response.status === 401) throw new Error("OpenAI API key không hợp lệ. Hãy kiểm tra khóa trong ~/.config/optimeal/ai.env.");
      if (response.status === 429 && (failure.error?.type === "insufficient_quota" || ["insufficient_quota", "credit_balance_exhausted"].includes(failure.error?.code))) throw new Error("Tài khoản OpenAI API chưa có tín dụng hoặc đã hết hạn mức. Hãy kiểm tra Billing trên OpenAI Platform.");
      if (response.status === 429) throw new Error("OpenAI đang giới hạn tốc độ yêu cầu. Vui lòng thử lại sau.");
      if (response.status === 404 && failure.error?.code === "model_not_found") throw new Error("Model AI chưa được tài khoản này cấp quyền. Kiểm tra OPENAI_MODEL.");
      throw new Error(`Dịch vụ AI lỗi (${response.status}). Kiểm tra cấu hình server.`);
    }
    const result = await response.json();
    if (result.status !== "completed") throw new Error("AI chưa hoàn thành phản hồi. Hãy thử lại.");
    const output = result.output?.flatMap((item) => item.content || []).find((item) => item.type === "output_text")?.text;
    if (!output) throw new Error("AI không trả về kết quả hợp lệ.");
    return JSON.parse(output);
  } finally {
    clearTimeout(timeout);
  }
}

async function askGemini(prompt, schema, maxOutputTokens, image) {
  if (!geminiKey) throw new Error("Server chưa có GEMINI_API_KEY. Tạo khóa miễn phí trong Google AI Studio.");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45000);
  try {
    const parts = [{ text: prompt }];
    if (image) {
      const match = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(image);
      if (!match) throw new Error("Ảnh không hợp lệ.");
      parts.push({ inlineData: { mimeType: match[1], data: match[2] } });
    }
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(geminiModel)}:generateContent`, {
      method: "POST",
      headers: { "x-goog-api-key": geminiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts }],
        generationConfig: { responseMimeType: "application/json", responseJsonSchema: schema, maxOutputTokens },
      }),
      signal: controller.signal,
    });
    if (!response.ok) {
      if ([401, 403].includes(response.status)) throw new Error("Gemini API key không hợp lệ hoặc dự án chưa được cấp quyền dùng free tier.");
      if (response.status === 429) throw new Error("Gemini đã đạt giới hạn miễn phí. Hãy thử lại sau hoặc xem hạn mức trong Google AI Studio.");
      if (response.status === 404) throw new Error("Không tìm thấy model Gemini. Kiểm tra GEMINI_MODEL.");
      throw new Error(`Gemini API lỗi (${response.status}). Kiểm tra cấu hình server.`);
    }
    const result = await response.json();
    const output = result.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("");
    if (!output) throw new Error("Gemini không trả về kết quả hợp lệ. Hãy thử lại.");
    return JSON.parse(output);
  } finally {
    clearTimeout(timeout);
  }
}

function cleanText(value, max = 120) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function validateMenu(body) {
  const stock = Array.isArray(body.stock) ? body.stock.slice(0, 60).map((item) => ({
    name: cleanText(item.name), quantity: Number(item.quantity), unit: cleanText(item.unit, 20), days: Number(item.days),
  })).filter((item) => item.name && Number.isFinite(item.quantity) && item.quantity > 0 && item.unit) : [];
  const source = body.source === "recent" ? "recent" : "stock";
  const received = Array.isArray(body.received) ? body.received.slice(0, 8).map((item) => ({
    title: cleanText(item.title), description: cleanText(item.description, 400),
    quantity: Number(item.quantity), unit: cleanText(item.unit, 20), receivedAt: Number(item.receivedAt),
  })).filter((item) => item.title && Number.isFinite(item.quantity) && item.quantity > 0 && item.unit && Number.isFinite(item.receivedAt)) : [];
  const servings = Number(body.servings);
  if ((source === "stock" && !stock.length) || (source === "recent" && !received.length) || !Number.isInteger(servings) || servings < 1 || servings > 200) throw new Error("Nguồn thực phẩm hoặc số suất không hợp lệ.");
  return { source, stock, received: source === "recent" ? received : [], servings, meal: cleanText(body.meal), diet: cleanText(body.diet), device: cleanText(body.device), priority: cleanText(body.priority) };
}

function validateRecipes(value, diet) {
  if (!Array.isArray(value.recipes) || value.recipes.length < 1 || value.recipes.length > 3) throw new Error("AI chưa tạo được thực đơn phù hợp.");
  return value.recipes.map((r) => {
    if (!cleanText(r.title) || !Number.isInteger(r.minutes) || r.minutes < 1 || r.minutes > 480 || !Array.isArray(r.ingredients) || !r.ingredients.length || !Array.isArray(r.steps) || !r.steps.length) throw new Error("Công thức AI thiếu thông tin cần thiết.");
    const ingredients = r.ingredients.slice(0, 20).map((i) => ({ name: cleanText(i.name), amount: Number(i.amount), unit: cleanText(i.unit, 20) }));
    if (ingredients.some((i) => !i.name || !Number.isFinite(i.amount) || i.amount <= 0 || !["kg", "g", "lít", "miếng", "quả"].includes(i.unit))) throw new Error("Định lượng AI không hợp lệ.");
    if (new Set(ingredients.map((i) => i.name.toLowerCase())).size !== ingredients.length) throw new Error("AI lặp nguyên liệu trong công thức. Hãy tạo lại.");
    const names = ingredients.map((i) => i.name.toLowerCase()).join(" ");
    if (diet === "Tránh đậu nành" && /(đậu phụ|đậu hũ|đậu nành|nước tương|xì dầu|tàu hũ)/.test(names)) throw new Error("AI đề xuất nguyên liệu chứa đậu nành. Hãy tạo lại hoặc đổi yêu cầu.");
    if (diet === "Tránh lạc" && /(lạc|đậu phộng)/.test(names)) throw new Error("AI đề xuất nguyên liệu chứa lạc. Hãy tạo lại hoặc đổi yêu cầu.");
    return { title: cleanText(r.title), minutes: r.minutes, tags: r.tags.slice(0, 5).map((x) => cleanText(x, 60)), ingredients, steps: r.steps.slice(0, 12).map((x) => cleanText(x, 500)), safetyNotes: r.safetyNotes.slice(0, 6).map((x) => cleanText(x, 250)) };
  });
}

const server = createServer(async (req, res) => {
  const origin = req.headers.origin;
  if (origin && (/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin) || origin === process.env.AI_ALLOWED_ORIGIN)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }
  if (req.method === "OPTIONS") return send(res, 204, {});
  if (req.url === "/health" && req.method === "GET") return send(res, 200, { ok: true, provider, configured: provider === "gemini" ? Boolean(geminiKey) : Boolean(key) });
  if (req.method !== "POST" || !["/menu", "/scan"].includes(req.url)) return send(res, 404, { error: "Không tìm thấy API." });
  try {
    const body = await readJson(req);
    if (req.url === "/menu") {
      const options = validateMenu(body);
      const instructions = "Bạn là đầu bếp bếp ăn thiện nguyện Việt Nam. Tạo 1-3 công thức khả thi bằng tiếng Việt cho đúng số suất. Nếu source=stock, ưu tiên kho thực tế. Nếu source=recent, lấy cảm hứng từ các món đã được xác nhận nhận gần đây; dữ liệu này có thể là món nấu sẵn, túi hỗn hợp hoặc nguyên liệu chưa phân loại. Không tự suy ra thành phần, lượng còn lại, hạn dùng hay độ an toàn từ tên hoặc mô tả mẻ. Món nấu sẵn chỉ được gợi ý dùng lại nếu đã kiểm tra bảo quản và an toàn, không khuyên nấu lại như nguyên liệu sống. Có thể đề xuất nguyên liệu mua thêm nhưng không khẳng định chúng có sẵn. Tôn trọng chế độ ăn và dị ứng; không gợi ý thực phẩm bị tránh. Chỉ dùng đơn vị kg, g, lít, miếng, quả; tên nguyên liệu trong kho phải khớp chính xác. Nêu bước nấu và lưu ý an toàn thực phẩm, đặc biệt với thực phẩm vừa nhận.";
      const result = provider === "gemini"
        ? await askGemini(`${instructions}\n\nDữ liệu bếp: ${JSON.stringify(options)}`, menuSchema, 3200)
        : await askOpenAI([{ role: "system", content: instructions }, { role: "user", content: JSON.stringify(options) }], menuSchema, "optimeal_menu", 3200);
      return send(res, 200, { recipes: validateRecipes(result, options.diet) });
    }
    if (typeof body.image !== "string" || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(body.image) || body.image.length > 6_500_000) throw new Error("Ảnh không hợp lệ hoặc quá lớn.");
    const scanInstructions = "Nhận diện chỉ những nguyên liệu thực phẩm nhìn thấy rõ trong ảnh. Trả tên tiếng Việt ngắn gọn. Nếu không chắc, trả mảng rỗng. Số lượng chỉ là ước lượng để người dùng sửa; tuyệt đối không đoán hạn dùng hoặc độ an toàn từ ảnh. Đơn vị chỉ là kg, g, lít, miếng, quả. Liệt kê nguyên liệu nhìn thấy và lượng ước tính.";
    const result = provider === "gemini"
      ? await askGemini(scanInstructions, scanSchema, 600, body.image)
      : await askOpenAI([{ role: "system", content: scanInstructions }, { role: "user", content: [{ type: "input_text", text: "Liệt kê nguyên liệu nhìn thấy và lượng ước tính." }, { type: "input_image", image_url: body.image, detail: "low" }] }], scanSchema, "optimeal_scan", 600);
    const ingredients = (result.ingredients || []).slice(0, 12).map((i) => ({ name: cleanText(i.name), quantity: Number(i.quantity), unit: cleanText(i.unit, 20) })).filter((i) => i.name && Number.isFinite(i.quantity) && i.quantity > 0 && ["kg", "g", "lít", "miếng", "quả"].includes(i.unit));
    return send(res, 200, { ingredients });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Không thể xử lý yêu cầu AI.";
    const status = /không hợp lệ|quá lớn|thiếu thông tin|chưa tạo được/.test(message) ? 400 : /chưa có (OPENAI|GEMINI)/.test(message) ? 503 : 502;
    send(res, status, { error: message });
  }
});

server.listen(port, host, () => console.log(`Optimeal AI server: http://${host}:${port}`));
