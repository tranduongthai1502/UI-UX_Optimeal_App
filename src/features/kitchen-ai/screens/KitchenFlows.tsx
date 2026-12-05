import React, { useEffect, useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { recipes, Recipe } from "../../../demo/data";
import { convertQuantity } from "../../../demo/quantity";
import { useDemoStore } from "../../../demo/store";
import {
  Button,
  Card,
  Chips,
  Field,
  H,
  Hero,
  Label,
  MenuRow,
  P,
  Page,
  Progress,
  Row,
  Stats,
  Stepper,
  Toggle,
  C,
  s,
  go,
  share,
  tell,
} from "../../../ui/kit";

export function FoodPhoto({
  kind = "soup",
  height = 180,
}: {
  kind?: string;
  height?: number;
}) {
  return (
    <Image
      source={
        kind === "spinach"
          ? require("../../../../assets/food/spinach.jpeg")
          : kind === "salad"
            ? require("../../../../assets/food/salad.jpeg")
            : require("../../../../assets/food/soup.jpeg")
      }
      style={{ width: "100%", height, borderRadius: 16 }}
      resizeMode="cover"
    />
  );
}
export function KitchenHome() {
  const stock = useDemoStore((x) => x.stock);
  const saved = useDemoStore((x) => x.saved);
  const soon = stock.filter((x) => x.days <= 1 && x.quantity > 0);
  return (
    <Page
      title="Trợ lý AI Bếp ăn"
      back={false}
      action={
        <Pressable onPress={() => go("ai-settings")}>
          <Text style={{ fontSize: 23 }}>⚙</Text>
        </Pressable>
      }
    >
      <H sub="Bữa ngon từ những gì bạn đang có.">Hôm nay, mình nấu gì?</H>
      <Card>
        <Text style={s.bold}>Nguyên liệu hiện có trong kho</Text>
        <Row between>
          <Text style={[s.h, { fontSize: 34, color: C.green }]}>
            {stock.filter((x) => x.quantity > 0).length}{" "}
            <Text style={s.small}>loại nguyên liệu</Text>
          </Text>
          <Pressable onPress={() => go("inventory")}>
            <Text style={{ color: C.green }}>Xem kho ›</Text>
          </Pressable>
        </Row>
        <Pressable onPress={() => go("expiring")}>
          <Card tint="#FFF4DF">
            <Text style={{ fontSize: 12, color: "#AA7628" }}>
              ◷ {soon.length} loại cần dùng trong 24 giờ
            </Text>
            <P>
              {soon.map((x) => x.name).join(", ") ||
                "Kho đang được bảo quản tốt"}
            </P>
          </Card>
        </Pressable>
      </Card>
      <Button title="✧ Tạo thực đơn mới" onPress={() => go("menu-options")} />
      <Text style={[s.small, { textAlign: "center" }]}>
        Mô phỏng gợi ý · Ưu tiên nguyên liệu sắp hết hạn
      </Text>
      <Row between>
        <H>Gợi ý gần đây</H>
        <Pressable onPress={() => go("menu-history")}>
          <Text style={{ color: C.green }}>Xem tất cả</Text>
        </Pressable>
      </Row>
      {recipes.slice(0, 2).map((r, i) => (
        <Pressable key={r.id} onPress={() => go("recipe", { id: r.id })}>
          <Card>
            <Row>
              <Image
                source={
                  i
                    ? require("../../../../assets/food/salad.jpeg")
                    : require("../../../../assets/food/soup.jpeg")
                }
                style={{ width: 72, height: 64, borderRadius: 12 }}
              />
              <View style={{ flex: 1, gap: 6 }}>
                <Text style={s.small}>
                  {i ? "Hôm qua" : "Hôm nay"} ·{" "}
                  {saved.includes(r.id) ? "Đã lưu" : "Gợi ý mẫu"}
                </Text>
                <Text style={s.bold}>
                  {i ? "Bữa trưa đủ chất" : "Bữa tối thanh nhẹ"}
                </Text>
                <P>
                  {r.minutes} phút · {r.title}
                </P>
              </View>
            </Row>
          </Card>
        </Pressable>
      ))}
      <MenuRow
        emoji="📊"
        title="Thống kê hiệu quả bếp"
        sub="Theo dõi những bữa ăn được trao đi"
        onPress={() => go("kitchen-stats")}
      />
    </Page>
  );
}
export function Inventory({
  empty = false,
  expiring = false,
}: {
  empty?: boolean;
  expiring?: boolean;
}) {
  const stock = useDemoStore((x) => x.stock);
  const [query, setQuery] = useState("");
  const items = (empty ? [] : stock)
    .filter(
      (x) =>
        x.quantity > 0 &&
        (!expiring || x.days <= 1) &&
        x.name.toLowerCase().includes(query.toLowerCase()),
    )
    .sort((a, b) => a.days - b.days);
  return (
    <Page
      title={expiring ? "Nguyên liệu sắp hết hạn" : "Quản lý kho nguyên liệu"}
      footer={
        <>
          <Button
            title={expiring ? "Tạo thực đơn ngay" : "Thêm nguyên liệu"}
            onPress={() => go(expiring ? "menu-options" : "ingredient")}
          />
          {!expiring && (
            <Button
              title="Quét từ mẻ vừa nhận"
              secondary
              onPress={() => go("scan-ingredient")}
            />
          )}
        </>
      }
    >
      <Card tint="#FFF4DF">
        <Text style={s.bold}>
          {stock.filter((x) => x.days <= 1 && x.quantity > 0).length} loại cần
          dùng trong 24 giờ
        </Text>
        <P>Dùng đúng hạn, cùng AI biến chúng thành bữa ăn hôm nay.</P>
      </Card>
      <Field label="Tìm nguyên liệu" value={query} onChange={setQuery} />
      <Row between>
        <Text style={s.bold}>
          {expiring ? "Cần dùng trước" : "Trong kho"} · {items.length} loại
        </Text>
        <Text style={s.small}>Hạn gần nhất ↧</Text>
      </Row>
      {items.length ? (
        items.map((x) => (
          <Pressable key={x.id} onPress={() => go("ingredient", { id: x.id })}>
            <Card>
              <Row>
                <View
                  style={{
                    padding: 10,
                    backgroundColor: C.soft,
                    borderRadius: 12,
                  }}
                >
                  <Text style={{ fontSize: 30 }}>{x.emoji}</Text>
                </View>
                <View style={{ flex: 1, gap: 5 }}>
                  <Text style={s.bold}>{x.name}</Text>
                  <P>
                    {x.quantity} {x.unit} ·{" "}
                    {x.days <= 1 ? "Dùng hôm nay" : `Còn ${x.days} ngày`}
                  </P>
                </View>
                {x.days <= 1 && <Label tone="orange">Sắp hết hạn</Label>}
              </Row>
            </Card>
          </Pressable>
        ))
      ) : (
        <Hero
          emoji="📦"
          title="Bắt đầu một bữa ngon"
          sub="Chưa có nguyên liệu phù hợp. Hãy thêm thủ công hoặc nhận thực phẩm từ bản đồ."
        />
      )}
      <Button
        title="Nhận thêm từ bản đồ"
        secondary
        onPress={() => router.push("/(tabs)/map")}
      />
    </Page>
  );
}
export function IngredientForm() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const item = useDemoStore((x) => x.stock.find((v) => v.id === id));
  const save = useDemoStore((x) => x.saveStock);
  const remove = useDemoStore((x) => x.deleteStock);
  const [name, setName] = useState(item?.name ?? "");
  const [quantity, setQuantity] = useState(String(item?.quantity ?? ""));
  const [unit, setUnit] = useState(item?.unit ?? "kg");
  const [days, setDays] = useState(String(item?.days ?? 1));
  const [notes, setNotes] = useState("Bảo quản trong ngăn mát.");
  const [deleting, setDeleting] = useState(false);
  return (
    <Page
      title={item ? "Thông tin nguyên liệu" : "Thêm nguyên liệu"}
      footer={
        <Button
          title="Lưu nguyên liệu"
          onPress={() => {
            if (
              !name.trim() ||
              !Number.isFinite(Number(quantity)) ||
              Number(quantity) <= 0 ||
              !Number.isFinite(Number(days)) ||
              Number(days) < 0
            ) {
              tell("Nhập tên, số lượng dương và số ngày còn dùng hợp lệ.");
              return;
            }
            save({
              id: id ?? `s-${Date.now()}`,
              name: name.trim(),
              quantity: Number(quantity),
              unit,
              days: Number(days),
              emoji: item?.emoji ?? "🥬",
            });
            router.replace({
              pathname: "/screen/[name]",
              params: { name: "inventory" },
            });
          }}
        />
      }
    >
      <H sub="Cập nhật kho để gợi ý bữa ăn phù hợp hơn.">
        {item ? "Chỉnh sửa nguyên liệu" : "Thêm nguyên liệu"}
      </H>
      <Field label="Tên nguyên liệu *" value={name} onChange={setName} />
      <Field
        label="Số lượng *"
        value={quantity}
        onChange={setQuantity}
        number
      />
      <Chips
        options={["kg", "g", "lít", "miếng", "quả"]}
        value={unit}
        onChange={setUnit}
      />
      <Field
        label="Số ngày còn sử dụng *"
        value={days}
        onChange={setDays}
        number
      />
      <Field
        label="Ghi chú bảo quản"
        value={notes}
        onChange={setNotes}
        multiline
      />
      <Card tint="#FFF4DF">
        <P>
          Hạn dùng nhập theo nhãn thực tế. Gợi ý từ ảnh chỉ là dữ liệu mô phỏng.
        </P>
      </Card>
      {item &&
        (deleting ? (
          <Button
            title="Xác nhận xóa nguyên liệu"
            danger
            onPress={() => {
              remove(item.id);
              router.back();
            }}
          />
        ) : (
          <Button
            title="Xóa khỏi kho"
            secondary
            onPress={() => setDeleting(true)}
          />
        ))}
    </Page>
  );
}
export function ScanIngredient({ waiting = false }: { waiting?: boolean }) {
  const [phase, setPhase] = useState(waiting ? "loading" : "capture");
  const save = useDemoStore((x) => x.saveStock);
  const [spinach, setSpinach] = useState("4.7");
  const [tofu, setTofu] = useState("3");
  useEffect(() => {
    if (phase !== "loading") return;
    const t = setTimeout(() => setPhase("results"), 1800);
    return () => clearTimeout(t);
  }, [phase]);
  const add = () => {
    if (
      Number(spinach) <= 0 ||
      Number(tofu) <= 0 ||
      !Number.isFinite(Number(spinach)) ||
      !Number.isFinite(Number(tofu))
    ) {
      tell("Kiểm tra số lượng trước khi lưu.");
      return;
    }
    const state = useDemoStore.getState();
    for (const [name, q, emoji] of [
      ["Cải bó xôi", Number(spinach), "🥬"],
      ["Đậu phụ", Number(tofu), "🧈"],
    ] as const) {
      const current = state.stock.find((x) => x.name === name);
      save({
        id: current?.id ?? `scan-${name}-${Date.now()}`,
        name,
        quantity: (current?.quantity ?? 0) + q,
        unit: "kg",
        days: 1,
        emoji,
      });
    }
    router.replace({
      pathname: "/screen/[name]",
      params: { name: "inventory" },
    });
  };
  return (
    <Page
      title="Quét nguyên liệu"
      footer={
        phase === "results" ? (
          <Button title="Thêm vào kho" onPress={add} />
        ) : undefined
      }
    >
      <FoodPhoto kind="spinach" height={235} />
      <Label>AI Vision · Bản mô phỏng</Label>
      {phase === "loading" ? (
        <>
          <H>Đang phân tích ảnh nguyên liệu…</H>
          <Progress value={65} />
          <P>Kho chưa thay đổi. Vui lòng chờ trong giây lát.</P>
        </>
      ) : phase === "capture" ? (
        <>
          <H>Nhận diện nguyên liệu từ ảnh</H>
          <P>
            Dùng ảnh mẫu để trải nghiệm quét và xác nhận nguyên liệu trước khi
            thêm vào kho.
          </P>
          <Button
            title="Dùng ảnh mẫu & nhận diện"
            onPress={() => setPhase("loading")}
          />
        </>
      ) : (
        <>
          <H>Đã nhận diện 2 nguyên liệu</H>
          <Card>
            <Field
              label="Cải bó xôi · kg"
              value={spinach}
              onChange={setSpinach}
              number
            />
            <Label>Hạn ước tính: cần dùng hôm nay</Label>
          </Card>
          <Card>
            <Field
              label="Đậu phụ · kg"
              value={tofu}
              onChange={setTofu}
              number
            />
            <Label>Kiểm tra nhãn và tình trạng thực tế</Label>
          </Card>
          <Button
            title="Chụp & nhận diện lại (mẫu)"
            secondary
            onPress={() => setPhase("loading")}
          />
          <P>Chỉ cập nhật kho khi bạn bấm Thêm vào kho.</P>
        </>
      )}
    </Page>
  );
}
export function MenuOptions() {
  const servings = useDemoStore((x) => x.servings);
  const setServings = useDemoStore((x) => x.setServings);
  const [meal, setMeal] = useState("Bữa trưa");
  const [device, setDevice] = useState("Bếp gas");
  const [diet, setDiet] = useState("Ăn chay");
  const [priority, setPriority] = useState(true);
  return (
    <Page
      title="Tùy chỉnh thực đơn"
      footer={
        <Button
          title="Tạo thực đơn"
          onPress={() => go("analyzing", { meal, diet })}
        />
      }
    >
      <H sub="Phù hợp với bếp và người nhận của bạn.">Hôm nay, mình nấu gì?</H>
      <Card>
        <Row between>
          <Text style={s.bold}>Số suất</Text>
          <Stepper value={servings} onChange={setServings} min={1} max={200} />
        </Row>
        <Chips
          options={["50", "100", "150", "200"]}
          value={String(servings)}
          onChange={(x) => setServings(Number(x))}
        />
      </Card>
      <Text style={s.bold}>Thiết bị có sẵn</Text>
      <Chips
        options={["Bếp gas", "Nồi lớn", "Lò nướng"]}
        value={device}
        onChange={setDevice}
      />
      <Text style={s.bold}>Bữa ăn</Text>
      <Chips
        options={["Bữa sáng", "Bữa trưa", "Bữa tối"]}
        value={meal}
        onChange={setMeal}
      />
      <Text style={s.bold}>Chế độ ăn & dị ứng</Text>
      <Chips
        options={["Ăn chay", "Ít muối", "Tránh đậu nành", "Tránh lạc"]}
        value={diet}
        onChange={setDiet}
      />
      <Toggle
        title="Ưu tiên nguyên liệu sắp hết hạn"
        value={priority}
        onChange={setPriority}
      />
      <Card tint={C.soft}>
        <P>
          Gợi ý trong bản demo dựa trên thực đơn mẫu. Hãy tự kiểm tra thành
          phần, dị ứng và nguyên liệu trước khi nấu.
        </P>
      </Card>
    </Page>
  );
}
export function Analysis({ insufficient = false }: { insufficient?: boolean }) {
  const stock = useDemoStore((x) => x.stock);
  const { diet } = useLocalSearchParams<{ diet?: string }>();
  const empty = insufficient || !stock.some((x) => x.quantity > 0);
  useEffect(() => {
    if (empty) return;
    const t = setTimeout(
      () =>
        router.replace({
          pathname: "/screen/[name]",
          params: { name: "suggestions", diet: diet ?? "Ăn chay" },
        }),
      2000,
    );
    return () => clearTimeout(t);
  }, [empty, diet]);
  return (
    <Page title="Trợ lý AI">
      <Label>
        Bữa trưa cộng đồng · {useDemoStore.getState().servings} suất
      </Label>
      <Hero
        emoji={empty ? "⚠️" : "✨"}
        title={empty ? "AI chưa đủ dữ liệu để gợi ý" : "AI đang phân tích"}
        sub={
          empty
            ? "Chưa có nguyên liệu khả dụng trong kho. Bạn có thể thêm nguyên liệu hoặc tự tạo thực đơn."
            : "Đang ưu tiên nguyên liệu sắp hết hạn…"
        }
      />
      {empty ? (
        <>
          <Button
            title="Bổ sung nguyên liệu"
            onPress={() => go("ingredient")}
          />
          <Button
            title="Tự tạo thực đơn"
            secondary
            onPress={() => go("manual-menu")}
          />
        </>
      ) : (
        <>
          <Progress value={72} />
          <Card>
            <P>✓ Đã kiểm tra kho nguyên liệu hiện có</P>
            <P>◉ Đang chọn công thức mẫu phù hợp</P>
            <P>○ Tính định lượng theo số suất đã chọn</P>
          </Card>
          <Label>Gợi ý mô phỏng · không gọi dịch vụ AI</Label>
        </>
      )}
    </Page>
  );
}
export function Suggestions() {
  const { diet } = useLocalSearchParams<{ diet?: string }>();
  const list =
    diet === "Tránh đậu nành"
      ? recipes.filter((r) => !r.ingredients.some((i) => i.name === "Đậu phụ"))
      : recipes;
  return (
    <Page title="Gợi ý thực đơn">
      <H sub="Kiểm tra nguyên liệu cần bổ sung trước khi nấu.">
        Từ kho đến bữa ngon
      </H>
      <Row>
        <Label>{useDemoStore.getState().servings} suất</Label>
        <Label>Ưu tiên dùng hôm nay</Label>
      </Row>
      {list.map((r, i) => (
        <Card key={r.id}>
          <FoodPhoto kind={i === 1 ? "salad" : "soup"} />
          {i === 0 && <Label>✧ Phù hợp nhất</Label>}
          <H>{r.title}</H>
          <P>
            {r.minutes} phút · {r.tags.join(" · ")}
          </P>
          <Card tint="#FFF4DF">
            <P>Ưu tiên nguyên liệu có sẵn. Lượng thực tế cần tùy số suất.</P>
          </Card>
          <Button
            title="Xem chi tiết"
            secondary
            onPress={() => go("recipe", { id: r.id })}
          />
        </Card>
      ))}
      <Button
        title="Tạo thực đơn thủ công"
        secondary
        onPress={() => go("manual-menu")}
      />
    </Page>
  );
}
function useRecipe() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  return recipes.find((r) => r.id === id) ?? recipes[0];
}
function scaled(r: Recipe, n: number) {
  return r.ingredients.map((i) => ({
    ...i,
    amount: Number(((i.amount * n) / 50).toFixed(2)),
  }));
}
export function RecipeDetail() {
  const r = useRecipe();
  const n = useDemoStore((x) => x.servings);
  const saved = useDemoStore((x) => x.saved.includes(r.id));
  const toggle = useDemoStore((x) => x.toggleSave);
  return (
    <Page
      title="Chi tiết công thức"
      action={
        <Pressable onPress={() => go("share-menu", { id: r.id })}>
          <Text style={{ fontSize: 22 }}>↗</Text>
        </Pressable>
      }
      footer={
        <>
          <Button
            title="Kiểm tra & bắt đầu nấu"
            onPress={() => go("ingredient-check", { id: r.id })}
          />
          <Button
            title={saved ? "✓ Đã lưu thực đơn" : "Lưu thực đơn"}
            secondary
            onPress={() => toggle(r.id)}
          />
        </>
      }
    >
      <FoodPhoto kind={r.id === "r2" ? "salad" : "soup"} height={210} />
      <H sub={`${n} suất · ${r.minutes} phút · Món chay`}>{r.title}</H>
      <P>
        Thanh nhẹ, giàu rau xanh và đạm thực vật. Dùng cùng cơm cho bữa trưa
        cộng đồng.
      </P>
      <Card tint="#FFF4DF">
        <P>
          Ưu tiên nguyên liệu trong kho hôm nay. Kiểm tra lượng cần dùng trước
          khi nấu.
        </P>
      </Card>
      <H>Nguyên liệu · {n} suất</H>
      <Card>
        {scaled(r, n).map((i) => (
          <Row between key={i.name}>
            <Text style={s.bold}>{i.name}</Text>
            <Text style={s.bold}>
              {i.amount} {i.unit}
            </Text>
          </Row>
        ))}
      </Card>
      <H>Các bước thực hiện</H>
      {r.steps.map((v, i) => (
        <Card key={v}>
          <Text style={s.bold}>
            {i + 1}. {v}
          </Text>
        </Card>
      ))}
      <MenuRow
        emoji="🛡️"
        title="Lưu ý an toàn & dị ứng"
        sub="Kiểm tra thành phần và tình trạng nguyên liệu"
        onPress={() => go("help")}
      />
      <Button
        title="Tạo biến thể khác"
        secondary
        onPress={() => go("menu-options")}
      />
    </Page>
  );
}
export function IngredientCheck({
  substitutes = false,
}: {
  substitutes?: boolean;
}) {
  const r = useRecipe();
  const stock = useDemoStore((x) => x.stock);
  const n = useDemoStore((x) => x.servings);
  const needs = scaled(r, n);
  const available = (name: string, unit: string) => {
    const item = stock.find((x) => x.name === name);
    if (!item) return 0;
    const n = convertQuantity(item.quantity, item.unit, unit);
    return Number.isFinite(n) ? n : 0;
  };
  const missing = needs.filter((i) => available(i.name, i.unit) < i.amount);
  return (
    <Page
      title={substitutes ? "Nguyên liệu thay thế" : "Kiểm tra nguyên liệu"}
      footer={
        <>
          <Button
            title={
              missing.length ? "Tìm nguyên liệu trên bản đồ" : "Bắt đầu nấu"
            }
            onPress={() =>
              missing.length
                ? router.push("/(tabs)/map")
                : go("cooking", { id: r.id })
            }
          />
          {missing.length > 0 && !substitutes && (
            <Button
              title="Xem gợi ý thay thế"
              secondary
              onPress={() => go("substitutes", { id: r.id })}
            />
          )}
        </>
      }
    >
      <H sub={`${n} suất · ${r.minutes} phút`}>{r.title}</H>
      <Label tone={missing.length ? "orange" : "green"}>
        {missing.length
          ? `Cần bổ sung ${missing.length} nguyên liệu`
          : "Đủ nguyên liệu để bắt đầu"}
      </Label>
      <Card>
        {needs.map((i) => {
          const q = available(i.name, i.unit);
          return (
            <View
              key={i.name}
              style={{
                gap: 6,
                paddingVertical: 10,
                borderBottomWidth: 1,
                borderColor: C.line,
              }}
            >
              <Row between>
                <Text style={s.bold}>{i.name}</Text>
                <Text
                  style={{
                    color: q >= i.amount ? C.green : C.orange,
                    fontWeight: "700",
                  }}
                >
                  {q} / {i.amount} {i.unit}
                </Text>
              </Row>
              {q < i.amount && (
                <P>
                  Cần thêm {(i.amount - q).toFixed(2)} {i.unit}
                  {substitutes
                    ? ` · Có thể cân nhắc ${i.name.includes("Cải") ? "rau ngót" : i.name === "Đậu phụ" ? "nấm bào ngư" : "nguyên liệu cùng nhóm"} sau khi kiểm tra dị ứng.`
                    : ""}
                </P>
              )}
            </View>
          );
        })}
      </Card>
      {substitutes && (
        <Card tint="#FFF4DF">
          <P>
            Đây là gợi ý tham khảo. Bổ sung nguyên liệu thực nhận vào kho trước
            khi bắt đầu; bản demo không tự coi nguyên liệu thiếu là đã đủ.
          </P>
        </Card>
      )}
      <Button
        title="Cập nhật nguyên liệu trong kho"
        secondary
        onPress={() => go("inventory")}
      />
    </Page>
  );
}
export function Cooking() {
  const r = useRecipe();
  const [step, setStep] = useState(0);
  const [seconds, setSeconds] = useState(300);
  const [running, setRunning] = useState(false);
  const [note, setNote] = useState("");
  useEffect(() => {
    if (!running || seconds === 0) return;
    const t = setInterval(() => setSeconds((x) => Math.max(0, x - 1)), 1000);
    return () => clearInterval(t);
  }, [running, seconds]);
  return (
    <Page
      title="Chế độ nấu ăn"
      footer={
        <Button
          title={
            step === r.steps.length
              ? "Hoàn tất nấu"
              : "Hoàn thành bước tiếp theo"
          }
          onPress={() => {
            if (step === r.steps.length) {
              go("cooking-complete", {
                id: r.id,
                run: `${r.id}-${Date.now()}`,
              });
              return;
            }
            setStep(step + 1);
            setSeconds(300);
            setRunning(false);
          }}
        />
      }
    >
      <H
        sub={`${useDemoStore.getState().servings} suất · ${step}/${r.steps.length} bước xong`}
      >
        {r.title}
      </H>
      <Progress value={(step / r.steps.length) * 100} />
      <Card tint={C.soft}>
        <Label>ĐỒNG HỒ NHẮC BẾP</Label>
        <Text style={[s.h, { fontSize: 40, color: C.green }]}>
          {String(Math.floor(seconds / 60)).padStart(2, "0")}:
          {String(seconds % 60).padStart(2, "0")}
        </Text>
        <Row>
          <Button
            title={running ? "Tạm dừng" : "Bắt đầu đếm"}
            secondary
            onPress={() => setRunning(!running)}
          />
          <Pressable
            onPress={() => {
              setSeconds(300);
              setRunning(false);
            }}
          >
            <Text style={s.bold}>↻ Đặt lại</Text>
          </Pressable>
        </Row>
      </Card>
      {r.steps.map((v, i) => (
        <Pressable
          key={v}
          onPress={() => setStep(i < step ? i : i === step ? step + 1 : step)}
        >
          <Card tint={i === step ? C.soft : undefined}>
            <Row>
              <Text style={{ fontSize: 20, color: C.green }}>
                {i < step ? "☑" : "☐"}
              </Text>
              <View style={{ flex: 1 }}>
                <Text style={s.bold}>Bước {i + 1}</Text>
                <P>{v}</P>
              </View>
            </Row>
          </Card>
        </Pressable>
      ))}
      <Field label="Ghi chú nhanh" value={note} onChange={setNote} multiline />
      <P>
        Đồng hồ chỉ hỗ trợ nhắc thời gian; luôn kiểm tra món đã chín trước khi
        chia suất.
      </P>
    </Page>
  );
}
export function CookingComplete() {
  const r = useRecipe();
  const { run } = useLocalSearchParams<{ run?: string }>();
  const n = useDemoStore((x) => x.servings);
  const stock = useDemoStore((x) => x.stock);
  const finish = useDemoStore((x) => x.finishCooking);
  const done = useDemoStore((x) => x.cooked.includes(run ?? r.id));
  const needs = scaled(r, n);
  return (
    <Page
      title="Hoàn tất nấu ăn"
      footer={
        <Button
          title={done ? "Đã xác nhận · Xem lịch sử" : "Xác nhận & trừ kho"}
          onPress={() => {
            if (done) {
              go("menu-history");
              return;
            }
            if (!finish(run ?? r.id, needs)) {
              tell("Kho chưa đủ nguyên liệu. Hãy kiểm tra và bổ sung trước.");
              return;
            }
            go("impact");
          }}
        />
      }
    >
      <H>{r.title}</H>
      <Label>Đã hoàn thành các bước nấu</Label>
      <Stats
        items={[
          [String(n), "Số suất thực tế"],
          [
            `${needs.reduce((a, b) => a + b.amount, 0).toFixed(1)} kg`,
            "Nguyên liệu sử dụng",
          ],
        ]}
      />
      <H>Xem trước kho bị trừ</H>
      <Card>
        {needs.map((i) => (
          <Row between key={i.name}>
            <Text style={s.bold}>{i.name}</Text>
            <Text style={s.small}>
              {stock.find((x) => x.name === i.name)?.quantity ?? 0} → dùng{" "}
              {i.amount} {i.unit}
            </Text>
          </Row>
        ))}
      </Card>
      <Card tint={C.soft}>
        <P>
          Chỉ trừ kho khi bạn xác nhận. Một lần nấu chỉ được ghi nhận một lần.
        </P>
      </Card>
      <MenuRow
        emoji="🏠"
        title="Bếp Sen Hồng · Điểm phát đã chọn"
        sub="Quận 3 · Khung giờ trưa"
        onPress={() => go("distribution")}
      />
    </Page>
  );
}
export function ManualMenu() {
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [notes, setNotes] = useState("");
  const [meal, setMeal] = useState("Bữa trưa");
  const save = useDemoStore((x) => x.saveManualMenu);
  const servings = useDemoStore((x) => x.servings);
  const setServings = useDemoStore((x) => x.setServings);
  return (
    <Page
      title="Tạo thực đơn thủ công"
      footer={
        <Button
          title="Lưu thực đơn"
          onPress={() => {
            if (!title.trim() || !ingredients.trim()) {
              tell("Nhập tên thực đơn và các nguyên liệu cần dùng.");
              return;
            }
            save({
              id: `manual-${Date.now()}`,
              title: title.trim(),
              ingredients: ingredients.trim(),
              notes,
              meal,
              servings,
            });
            go("menu-history");
          }}
        />
      }
    >
      <Card tint={C.soft}>
        <P>Tự tạo món từ nguyên liệu trong kho của bạn.</P>
      </Card>
      <Field label="Tên món / thực đơn *" value={title} onChange={setTitle} />
      <Card>
        <Row between>
          <Text style={s.bold}>Số suất</Text>
          <Stepper value={servings} onChange={setServings} />
        </Row>
      </Card>
      <Chips
        options={["Bữa sáng", "Bữa trưa", "Bữa tối"]}
        value={meal}
        onChange={setMeal}
      />
      <Field
        label="Nguyên liệu & định lượng *"
        value={ingredients}
        onChange={setIngredients}
        multiline
      />
      <Field
        label="Ghi chú & cách chuẩn bị"
        value={notes}
        onChange={setNotes}
        multiline
      />
    </Page>
  );
}
export function MenuHistory() {
  const manual = useDemoStore((x) => x.manualMenus);
  const saved = useDemoStore((x) => x.saved);
  const cooked = useDemoStore((x) => x.cooked);
  return (
    <Page title="Lịch sử thực đơn">
      <H>Những bữa ăn đã tạo</H>
      <Label>{saved.length + cooked.length} hoạt động của bạn</Label>
      {recipes.map((r) => (
        <Card key={r.id}>
          <H>{r.title}</H>
          <P>
            {r.minutes} phút · {useDemoStore.getState().servings} suất
          </P>
          <Label>
            {saved.includes(r.id)
              ? "Đã lưu"
              : cooked.some((x) => x.startsWith(r.id))
                ? "Đã nấu"
                : "Gợi ý có sẵn"}
          </Label>
          <Button
            title="Dùng lại"
            secondary
            onPress={() => go("recipe", { id: r.id })}
          />
        </Card>
      ))}
      {manual.map((menu) => (
        <Card key={menu.id}>
          <H>{menu.title}</H>
          <P>
            {menu.servings} suất · {menu.meal}
          </P>
          <P>{menu.ingredients}</P>
          <P>{menu.notes}</P>
          <Button
            title="Chia sẻ thực đơn"
            secondary
            onPress={() => {
              void share(
                `${menu.title} · ${menu.servings} suất · ${menu.ingredients}\n${menu.notes}`,
              );
            }}
          />
        </Card>
      ))}
    </Page>
  );
}
export function ShareMenu() {
  const r = useRecipe();
  return (
    <Page title="Chia sẻ thực đơn">
      <Card>
        <Label>👨‍🍳 BẾP ĂN SẺ CHIA</Label>
        <FoodPhoto />
        <H>Bữa trưa sẻ chia</H>
        <P>
          {r.title} · {useDemoStore.getState().servings} suất · {r.minutes} phút
        </P>
        <Card tint={C.soft}>
          <P>Chuẩn bị: 09:30 · Sẵn sàng: 11:00</P>
          <P>Tình nguyện viên có mặt trước giờ phát 15 phút.</P>
        </Card>
        <P>Cùng nhau nấu ngon, sẻ chia trọn vẹn.</P>
      </Card>
      <Button
        title="Chia sẻ cho tình nguyện viên"
        onPress={() => {
          void share(
            `${r.title} · ${useDemoStore.getState().servings} suất · ${r.minutes} phút. Cùng Optimeal nấu ngon, sẻ chia trọn vẹn!`,
          );
        }}
      />
      <Button
        title="Đánh giá gợi ý này"
        secondary
        onPress={() => go("rate-menu", { id: r.id })}
      />
    </Page>
  );
}
export function RateMenu() {
  const r = useRecipe();
  const [rating, setRating] = useState(4);
  const [note, setNote] = useState("");
  const rate = useDemoStore((x) => x.rate);
  return (
    <Page
      title="Đánh giá gợi ý AI"
      footer={
        <Button
          title="Gửi đánh giá"
          onPress={() => {
            rate(r.id, rating);
            tell("Cảm ơn bạn! Đánh giá đã được lưu trên thiết bị.");
            router.back();
          }}
        />
      }
    >
      <FoodPhoto height={140} />
      <H>Gợi ý này hữu ích không?</H>
      <Row between>
        {[1, 2, 3, 4, 5].map((n) => (
          <Pressable
            key={n}
            accessibilityLabel={`${n} sao`}
            onPress={() => setRating(n)}
          >
            <Text
              style={{
                fontSize: 40,
                color: n <= rating ? C.orange : "#D8DFD9",
              }}
            >
              ★
            </Text>
          </Pressable>
        ))}
      </Row>
      <P>
        {rating}/5 · {rating >= 4 ? "Hữu ích" : "Cần cải thiện"}
      </P>
      <Label>Dễ thực hiện · Tận dụng kho · Đủ chất</Label>
      <Field
        label="Góp ý thêm (tùy chọn)"
        value={note}
        onChange={setNote}
        multiline
      />
    </Page>
  );
}
export function AISettings() {
  const priority = useDemoStore((x) => x.aiPriority);
  const setPriority = useDemoStore((x) => x.setAiPriority);
  const n = useDemoStore((x) => x.servings);
  const set = useDemoStore((x) => x.setServings);
  return (
    <Page
      title="Cài đặt AI"
      footer={
        <Button
          title="Lưu cài đặt"
          onPress={() => {
            tell("Đã lưu khẩu phần mặc định.");
            router.back();
          }}
        />
      }
    >
      <H sub="Chọn ưu tiên để chuẩn bị bữa ăn phù hợp với bếp.">
        Gợi ý theo cách của bạn
      </H>
      {["Hết hạn gần nhất", "Dinh dưỡng", "Số suất tối đa"].map((x) => (
        <MenuRow
          key={x}
          emoji={x === priority ? "🟢" : "⚪"}
          title={x}
          sub={
            x === "Hết hạn gần nhất"
              ? "Dùng trước nguyên liệu sắp hết hạn."
              : "Tùy chỉnh cho bữa ăn cộng đồng."
          }
          onPress={() => setPriority(x)}
        />
      ))}
      <Card>
        <H>Khẩu phần mặc định</H>
        <Stepper value={n} onChange={set} min={1} max={200} />
        <P>Có thể đổi số suất mỗi lần tạo thực đơn.</P>
      </Card>
    </Page>
  );
}
export function KitchenStats() {
  const cooked = useDemoStore((x) => x.cooked);
  const [period, setPeriod] = useState("Tuần");
  const vals =
    period === "Tuần"
      ? [8, 10, 12, 9, 15, 18, 8]
      : [32, 45, 28, 52, 40, 65, 50];
  return (
    <Page
      title="Thống kê hiệu quả bếp"
      footer={
        <Button
          title="Xuất báo cáo (chia sẻ)"
          onPress={() => {
            void share(
              `Báo cáo bếp Optimeal · ${cooked.length} mẻ đã xác nhận · ${useDemoStore.getState().points} điểm xanh. Biểu đồ là dữ liệu mẫu.`,
            );
          }}
        />
      }
    >
      <H>Bếp Sen Hồng</H>
      <Chips options={["Tuần", "Tháng"]} value={period} onChange={setPeriod} />
      <Stats
        items={[
          [`${80 + cooked.length * 5} kg`, "Nguyên liệu đã cứu"],
          [`${500 + cooked.length * 50} suất`, "Suất đã nấu"],
          ["95%", "Dùng trước hạn"],
          ["2.400.000đ", "Ước tính tiết kiệm"],
        ]}
      />
      <Card>
        <Text style={s.bold}>Nguyên liệu cứu theo ngày · kg</Text>
        <View
          style={{
            height: 175,
            flexDirection: "row",
            alignItems: "flex-end",
            gap: 12,
          }}
        >
          {vals.map((v, i) => (
            <View key={i} style={{ flex: 1, alignItems: "center", gap: 7 }}>
              <Text style={s.small}>{v}</Text>
              <View
                style={{
                  width: "100%",
                  height: (v / Math.max(...vals)) * 125,
                  backgroundColor: i === 5 ? C.green : "#A8CFB6",
                  borderRadius: 5,
                }}
              />
              <Text style={s.small}>{i === 6 ? "CN" : `T${i + 2}`}</Text>
            </View>
          ))}
        </View>
        <P>
          Số liệu biểu đồ là mẫu minh họa; mẻ nấu mới được cộng khi xác nhận trừ
          kho.
        </P>
      </Card>
    </Page>
  );
}
