const { chromium } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");

(async () => {
  const browser = await chromium.launch({ headless: true, channel: "chrome" });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  const errors = [];
  page.on('console',message=>{if(message.type()==='error'){errors.push(message.text());console.error('CONSOLE',message.text());}});
  page.on("pageerror", (error) => {
    errors.push(error.message);
    console.error("RUNTIME", error.message);
  });
  page.on("dialog", (dialog) => dialog.accept());
  const base = process.env.OPTIMEAL_URL ?? "http://localhost:8090";
  const out = path.resolve("artifacts/screenshots");
  fs.mkdirSync(out, { recursive: true });
  await page.goto(base + '/auth/Splash');
  await page.waitForURL('**/auth/Onboarding',{timeout:12000});
  console.log('PASS cold Splash -> Onboarding with actual theme imports');
  await page.goto(base + "/auth/Register");
  await page.waitForTimeout(1500);
  console.log(
    "REGISTER",
    (await page.locator("body").innerText()).slice(0, 1100),
  );
  await page.screenshot({
    path: path.join(out, "register.png"),
    fullPage: true,
  });
  await page.getByPlaceholder("Nguyễn Văn A").fill("Nguyễn Văn An");
  await page.getByPlaceholder("987 654 321").fill("912345678");
  await page.getByPlaceholder("Ít nhất 8 ký tự").fill("demo12345");
  await page.getByPlaceholder("Nhập lại mật khẩu").fill("demo12345");
  await page.getByText("Đăng ký", { exact: true }).click();
  await page.waitForURL("**/auth/OtpVerification**");
  await page
    .getByText("Chạm để điền nhanh mã hợp lệ (123456)", { exact: true })
    .click();
  await page.getByText("Xác nhận", { exact: true }).click();
  await page.waitForURL("**/auth/RoleSelection", { timeout: 10000 });
  await page.getByText("Tiếp tục", { exact: true }).click();
  await page.getByText("Hoàn tất hồ sơ", { exact: true }).click();
  await page.getByText("Cho phép truy cập", { exact: true }).last().click();
  await page.waitForURL("**/home", { timeout: 12000 });
  console.log(
    "PASS registration -> OTP -> role -> profile -> permissions -> home",
  );
  await page.goto(base + "/screen/batch?id=b1");
  await page.getByRole("button", { name: "Giữ chỗ ngay · Miễn phí" }).click();
  await page.getByRole("button", { name: "Xác nhận giữ chỗ (1 suất)" }).click();
  await page.waitForURL("**/screen/ticket**");
  await page
    .getByRole("button", { name: "Mô phỏng đến nơi & bàn giao" })
    .click();
  await page.getByRole("button", { name: "Mô phỏng quét QR hợp lệ" }).click();
  await page.waitForURL("**/screen/receipt**");
  console.log("PASS reservation -> ticket -> scanner -> receipt");
  await page.goto(base + "/screen/pin");
  await page.getByRole("button", { name: "Tiếp tục · Bước 2" }).click();
  await page.getByRole("button", { name: "Tiếp tục · Bước 3" }).click();
  await page.getByRole("button", { name: "Đăng lên bản đồ ngay" }).click();
  await page.waitForURL("**/screen/published**");
  console.log("PASS pin location -> information -> preview -> published");
  await page.goto(base + "/screen/insufficient");
  await page.getByText("AI chưa đủ dữ liệu để gợi ý").waitFor();
  console.log("PASS insufficient inventory state with manual option");
  await page.goto(base + "/screen/suggestions");
  await page
    .getByRole("button", { name: "Xem chi tiết", exact: true })
    .first()
    .click();
  await page.getByRole("button", { name: "Kiểm tra & bắt đầu nấu" }).click();
  await page.getByRole("button", { name: "Bắt đầu nấu", exact: true }).click();
  for (let i = 0; i < 4; i++)
    await page
      .getByRole("button", { name: "Hoàn thành bước tiếp theo" })
      .click();
  await page.getByRole("button", { name: "Hoàn tất nấu", exact: true }).click();
  await page.getByRole("button", { name: "Xác nhận & trừ kho" }).click();
  await page.waitForURL("**/screen/impact");
  console.log(
    "PASS recipe -> stock check -> cooking steps -> inventory deduction",
  );
  const routes = [
    "map",
    "nearby",
    "list",
    "cluster",
    "filters",
    "empty-map",
    "pin",
    "batch?id=b1",
    "batch-history?id=b1",
    "directions?id=b1",
    "kitchen",
    "inventory",
    "empty-inventory",
    "ingredient",
    "scan-ingredient",
    "expiring",
    "menu-options",
    "insufficient",
    "suggestions",
    "recipe?id=r1",
    "ingredient-check?id=r1",
    "substitutes?id=r3",
    "cooking?id=r1",
    "cooking-complete?id=r1",
    "manual-menu",
    "menu-history",
    "share-menu?id=r1",
    "rate-menu?id=r1",
    "ai-settings",
    "kitchen-stats",
    "profile",
    "leaderboard",
    "badges",
    "account",
    "help",
    "support-chat",
    "my-batches",
    "distribution",
    "report",
    "activity",
    "impact",
    "whats-new",
    "offline",
    "legal",
    "notifications",
    "community",
  ];
  for (const route of routes) {
    await page.goto(base + "/screen/" + route);
    await page.waitForTimeout(500);
    const text = await page.locator("body").innerText();
    if (
      text.includes("Unmatched Route") ||
      text.includes("Something went wrong")
    )
      throw new Error(route + ": invalid screen");
    console.log("SCREEN", route);
    if (
      [
        "map",
        "kitchen",
        "profile",
        "suggestions",
        "leaderboard",
        "community",
      ].includes(route)
    )
      await page.screenshot({
        path: path.join(out, route + ".png"),
        fullPage: true,
      });
  }
  for (const width of [320, 430]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(base + "/screen/menu-options");
    await page.waitForTimeout(300);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2,
    );
    if (overflow) throw new Error("Horizontal overflow at " + width);
    await page.screenshot({
      path: path.join(out, `menu-options-${width}.png`),
      fullPage: true,
    });
  }
  await browser.close();
  if (errors.length) throw new Error(errors.join("\n"));
  console.log("PASS UI routes, mobile widths, and no uncaught browser errors");
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
