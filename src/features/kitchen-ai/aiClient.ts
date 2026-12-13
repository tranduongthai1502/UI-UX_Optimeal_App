import { z } from "zod";
import { Recipe, StockItem } from "../../demo/data";
import { ReceivedFood } from "../../demo/receivedFood";

const ingredient = z.object({ name: z.string().min(1), amount: z.number().positive(), unit: z.string().min(1) });
const recipe = z.object({
  title: z.string().min(1), minutes: z.number().int().positive(),
  tags: z.array(z.string()), ingredients: z.array(ingredient).min(1),
  steps: z.array(z.string()).min(1), safetyNotes: z.array(z.string()),
});
const menuResponse = z.object({ recipes: z.array(recipe).min(1).max(3) });
const scanResponse = z.object({ ingredients: z.array(z.object({ name: z.string().min(1), quantity: z.number().positive(), unit: z.enum(["kg", "g", "lít", "miếng", "quả"]) })) });

export type ScanResult = z.infer<typeof scanResponse>["ingredients"][number];

async function request(path: string, body: unknown): Promise<unknown> {
  const base = process.env.EXPO_PUBLIC_AI_API_URL?.replace(/\/$/, "");
  if (!base) throw new Error("Chưa cấu hình EXPO_PUBLIC_AI_API_URL. Xem hướng dẫn trong README.");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 50000);
  let reachedServer = false;
  try {
    const response = await fetch(`${base}${path}`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body), signal: controller.signal,
    });
    reachedServer = true;
    const data = await response.json();
    if (!response.ok) throw new Error(typeof data.error === "string" ? data.error : "Dịch vụ AI chưa sẵn sàng.");
    return data;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw new Error("AI phản hồi quá lâu. Vui lòng thử lại.");
    if (!reachedServer) throw new Error("Không kết nối được AI server. Hãy kiểm tra server đang chạy và điện thoại cùng Wi-Fi với máy tính.");
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

export async function generateMenu(options: {
  stock: StockItem[]; received: ReceivedFood[]; source: "stock" | "recent";
  servings: number; meal: string; diet: string; device: string; priority: string;
}): Promise<Recipe[]> {
  const result = menuResponse.parse(await request("/menu", options));
  return result.recipes.map((item, index) => ({
    ...item,
    id: `ai-${Date.now()}-${index}`,
    emoji: "🍲",
    baseServings: options.servings,
    aiGenerated: true,
  }));
}

export async function scanIngredients(image: string): Promise<ScanResult[]> {
  return scanResponse.parse(await request("/scan", { image })).ingredients;
}
