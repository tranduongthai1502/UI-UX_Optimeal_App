const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const ts = require("typescript");
const memory = new Map();
const cache = new Map();
function load(file) {
  file = path.resolve(file);
  if (cache.has(file)) return cache.get(file);
  const exports = {};
  cache.set(file, exports);
  const code = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  }).outputText;
  const req = (id) =>
    id === "@react-native-async-storage/async-storage"
      ? {
          getItem: async (k) => memory.get(k) ?? null,
          setItem: async (k, v) => memory.set(k, v),
          removeItem: async (k) => memory.delete(k),
        }
      : id.startsWith(".")
        ? load(path.resolve(path.dirname(file), id + ".ts"))
        : require(id);
  vm.runInNewContext(code, {
    exports,
    require: req,
    console,
    Date,
    Math,
    setTimeout,
    clearTimeout,
  });
  return exports;
}
const store = load("src/demo/store.ts").useDemoStore;
const getRecentlyReceived = load("src/demo/receivedFood.ts").getRecentlyReceived;
const get = () => store.getState();
get().reset();
const initial = get().batches[0].remaining;
assert.equal(get().reserve("b1", 0, "11:00"), undefined);
assert.equal(get().reserve("b1", 3, "11:00"), undefined);
assert.equal(get().reserve("b1", 1.5, "11:00"), undefined);
const ticket = get().reserve("b1", 2, "11:00");
assert.ok(ticket);
assert.equal(get().batches[0].remaining, initial - 2);
assert.equal(
  get().reserve("b1", 1, "11:00"),
  undefined,
  "Prevent duplicate active reservation",
);
assert.equal(get().handover(ticket.id, "xxxx"), false);
assert.equal(get().handover(ticket.id, ticket.pin), true);
assert.ok(get().tickets.find((item) => item.id === ticket.id).receivedAt);
assert.equal(getRecentlyReceived(get().tickets, get().batches)[0].title, "Cơm chay yêu thương");
assert.equal(
  get().handover(ticket.id, ticket.pin),
  false,
  "A ticket can only be handed over once",
);
assert.equal(get().points, 2865);
get().cancel(ticket.id);
assert.equal(
  get().batches[0].remaining,
  initial - 2,
  "Cannot cancel completed handover",
);
const second = get().reserve("b2", 1, "19:30");
assert.ok(second);
const before = get().batches.find((b) => b.id === "b2").remaining;
get().cancel(second.id);
get().cancel(second.id);
assert.equal(getRecentlyReceived(get().tickets, get().batches).length, 1, "Cancelled reservations are not received food");
assert.equal(
  get().batches.find((b) => b.id === "b2").remaining,
  before + 1,
  "Cancel restores stock only once",
);
const expiring = get().reserve("b3", 1, "16:00");
store.setState({
  tickets: get().tickets.map((t) =>
    t.id === expiring.id ? { ...t, expires: 0 } : t,
  ),
});
assert.equal(
  get().handover(expiring.id, expiring.pin),
  false,
  "Expired ticket rejected",
);
get().expireTickets();
get().expireTickets();
assert.equal(get().tickets.find((t) => t.id === expiring.id).status, "expired");
assert.equal(
  get().batches.find((b) => b.id === "b3").remaining,
  18,
  "Expiration restores stock once",
);
get().updateBatch("b4", { closed: true });
assert.equal(get().reserve("b4", 1, "17:00"), undefined);
get().reset();
assert.equal(
  get().finishCooking("missing", [
    { name: "Không có trong kho", amount: 1, unit: "kg" },
  ]),
  false,
);
const beforeStock = get().stock.find((s) => s.id === "s1").quantity;
assert.equal(
  get().finishCooking("run-1", [
    { name: "Cải bó xôi", amount: 500, unit: "g" },
  ]),
  true,
);
assert.equal(
  get().stock.find((s) => s.id === "s1").quantity,
  beforeStock - 0.5,
  "Convert g to kg before deducting",
);
assert.equal(
  get().finishCooking("run-1", [
    { name: "Cải bó xôi", amount: 500, unit: "g" },
  ]),
  false,
);
assert.equal(
  get().finishCooking("wrong-unit", [
    { name: "Cải bó xôi", amount: 1, unit: "lít" },
  ]),
  false,
);
store.setState({ stock: get().stock.map((item) => item.id === "s1" ? { ...item, quantity: 0.25 } : item) });
get().saveStock({ id: "extra-spinach", name: "Cải bó xôi", quantity: 500, unit: "g", days: 0, emoji: "🥬" });
assert.equal(get().finishCooking("split-lots", [{ name: "Cải bó xôi", amount: 0.6, unit: "kg" }]), true);
assert.equal(get().stock.find((item) => item.id === "extra-spinach").quantity, 0);
assert.equal(get().stock.find((item) => item.id === "s1").quantity, 0.15);
assert.equal(get().finishCooking("duplicate-needs", [
  { name: "Cải bó xôi", amount: 0.1, unit: "kg" },
  { name: "Cải bó xôi", amount: 0.1, unit: "kg" },
]), false, "Repeated ingredients cannot consume more than total stock");
get().toggleLike("p1");
get().toggleLike("p1");
assert.equal(get().likes.length, 0);
get().toggleSave("r1");
assert.equal(get().saved[0], "r1");
get().setProfileName("Nguyễn An");
get().setAiPriority("Dinh dưỡng");
get().addReport("Mẻ b1 cần kiểm tra");
get().rate("r1", 5);
assert.equal(get().profileName, "Nguyễn An");
assert.equal(get().aiPriority, "Dinh dưỡng");
assert.equal(get().ratings.r1, 5);
assert.ok(memory.get("optimeal-demo-v2"), "Demo state is persisted locally");
const catalog = load("src/navigation/catalog.ts").screenCatalog;
const registry = fs.readFileSync("src/navigation/screens.tsx", "utf8");
for (const [, name] of catalog)
  assert.ok(registry.includes(name), "Missing screen " + name);
console.log(
  "PASS domain: stock accounting, duplicate/invalid/expired QR, cancellations,",
);
console.log(
  "             cooking validation/unit conversion/idempotency, local persistence, route coverage.",
);
