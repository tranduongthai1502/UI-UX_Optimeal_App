import React, { useEffect, useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import QRCode from "react-native-qrcode-svg";
import * as Clipboard from "expo-clipboard";
import { Batch, money } from "../../../demo/data";
import { useDemoStore } from "../../../demo/store";
import {
  Button,
  Card,
  Chips,
  Field,
  H,
  Hero,
  Label,
  MapArt,
  MenuRow,
  P,
  Page,
  Progress,
  PhotoPicker,
  Row,
  s,
  C,
  Stats,
  Stepper,
  Toggle,
  go,
  share,
  tell,
} from "../../../ui/kit";

export function BatchCard({
  batch,
  compact = false,
}: {
  batch: Batch;
  compact?: boolean;
}) {
  return (
    <Pressable
      accessibilityLabel={`Xem ${batch.title}`}
      onPress={() => go("batch", { id: batch.id })}
    >
      <Card>
        <Row>
          <Image
            source={
              batch.photos?.[0]
                ? { uri: batch.photos[0] }
                : batch.category === "Cơm 0đ"
                  ? require("../../../../assets/food/meals.jpg")
                  : batch.category === "Rau củ"
                    ? require("../../../../assets/food/spinach.jpeg")
                    : require("../../../../assets/food/salad.jpeg")
            }
            style={{
              width: compact ? 64 : 82,
              height: compact ? 64 : 82,
              borderRadius: 13,
              backgroundColor: C.soft,
              alignItems: "center",
              justifyContent: "center",
            }}
          />
          <View style={{ flex: 1, gap: 6 }}>
            <Row>
              <Label>{money(batch.price)}</Label>
              {batch.urgent && <Label tone="orange">Sắp hết hạn</Label>}
            </Row>
            <Text style={s.bold}>{batch.title}</Text>
            <Text style={s.small}>
              {batch.owner} · {batch.distance} km
            </Text>
          </View>
        </Row>
        <Row between>
          <Text style={s.small}>
            Còn {batch.remaining}/{batch.total} {batch.unit} · {batch.slot}
          </Text>
          <Text style={{ color: C.green, fontSize: 17 }}>↗</Text>
        </Row>
        <Progress value={(100 * batch.remaining) / batch.total} />
      </Card>
    </Pressable>
  );
}

export function MapScreen({
  list = false,
  cluster = false,
  empty = false,
}: {
  list?: boolean;
  cluster?: boolean;
  empty?: boolean;
}) {
  const params = useLocalSearchParams<{
    category?: string;
    radius?: string;
    empty?: string;
    free?: string;
    urgent?: string;
  }>();
  const batches = useDemoStore((x) => x.batches);
  const [query, setQuery] = useState("");
  const category = params.category ?? "Tất cả";
  const radius = Number(params.radius) || 3;
  const setCategory = (value: string) => router.setParams({ category: value });
  const [forceEmpty, setForceEmpty] = useState(empty);
  const [asList, setAsList] = useState(list);
  const [sort, setSort] = useState("Gần nhất");
  const shown = batches
    .filter(
      (b) =>
        !b.closed &&
        !forceEmpty &&
        (params.free !== "1" || b.price === 0) &&
        (params.urgent !== "1" || b.urgent) &&
        b.remaining > 0 &&
        b.distance <= radius &&
        (category === "Tất cả" || b.category === category) &&
        `${b.title} ${b.owner}`.toLowerCase().includes(query.toLowerCase()),
    )
    .sort((a, b) =>
      sort === "Sắp hết hạn"
        ? Number(b.urgent) - Number(a.urgent)
        : a.distance - b.distance,
    );
  return (
    <Page
      title={cluster ? "Cụm điểm cứu trợ · Quận 1" : "Bản đồ thực phẩm"}
      back={list || cluster}
      action={
        <Pressable onPress={() => go("notifications")}>
          <Text style={{ fontSize: 22 }}>🔔</Text>
        </Pressable>
      }
    >
      <Field
        label="Tìm quanh bạn"
        value={query}
        onChange={setQuery}
        placeholder="Tìm thực phẩm, tiệm bánh, bếp 0 đồng…"
      />
      <Row between>
        <Label>📍 Bến Nghé, Quận 1 · {radius} km</Label>
        <Pressable
          onPress={() => go("filters", { radius: String(radius), category })}
        >
          <Text style={{ color: C.green, fontWeight: "700" }}>Bộ lọc ☷</Text>
        </Pressable>
      </Row>
      <Chips
        options={["Tất cả", "Rau củ", "Cơm 0đ", "Đồ khô", "Tươi sống"]}
        value={category}
        onChange={setCategory}
      />
      <Chips
        options={["Bản đồ", "Danh sách"]}
        value={asList ? "Danh sách" : "Bản đồ"}
        onChange={(x) => setAsList(x === "Danh sách")}
      />
      {!asList && (
        <>
          <MapArt onPin={(id) => go("batch", { id })} />
          <Text style={s.small}>
            Bản đồ minh họa · vị trí và khoảng cách là dữ liệu mẫu
          </Text>
          <Row between>
            <Pressable onPress={() => go("cluster")}>
              <Label>{shown.length} mẻ gần bạn ↗</Label>
            </Pressable>
            <Pressable onPress={() => go("pin")}>
              <Label>＋ Ghim mẻ mới</Label>
            </Pressable>
          </Row>
        </>
      )}
      <Row between>
        <H>{shown.length ? "Gần bạn nhất" : "Không tìm thấy mẻ"}</H>
        <Text style={s.small}>
          {shown.length} điểm · {radius} km
        </Text>
      </Row>
      <Chips
        options={["Gần nhất", "Sắp hết hạn"]}
        value={sort}
        onChange={setSort}
      />
      {shown.map((b) => (
        <BatchCard key={b.id} batch={b} compact={!asList} />
      ))}
      {!shown.length && (
        <>
          <Hero
            emoji="🧺"
            title={`Không có mẻ nào trong bán kính ${radius} km`}
            sub="Thử mở rộng khu vực hoặc bỏ bớt bộ lọc để tìm phần sẻ chia phù hợp."
          />
          <Button
            title="Mở rộng bán kính 5 km"
            onPress={() => {
              router.setParams({ radius: "5", free: "0", urgent: "0" });
              setForceEmpty(false);
              setCategory("Tất cả");
              setQuery("");
            }}
          />
          <Button
            title="Ghim mẻ chia sẻ đầu tiên"
            secondary
            onPress={() => go("pin")}
          />
        </>
      )}
      <Button title="Ghim mẻ mới" onPress={() => go("pin")} />
    </Page>
  );
}
export function FilterScreen() {
  const p = useLocalSearchParams<{ radius?: string; category?: string }>();
  const [radius, setRadius] = useState(p.radius ?? "3");
  const [category, setCategory] = useState(p.category ?? "Tất cả");
  const [free, setFree] = useState(false);
  const [urgent, setUrgent] = useState(false);
  return (
    <Page
      title="Bộ lọc nâng cao"
      footer={
        <Button
          title="Áp dụng bộ lọc"
          onPress={() =>
            router.replace({
              pathname: "/(tabs)/map",
              params: {
                radius,
                category,
                free: free ? "1" : "0",
                urgent: urgent ? "1" : "0",
              },
            })
          }
        />
      }
    >
      <H>Tìm phần sẻ chia phù hợp</H>
      <Text style={s.bold}>Danh mục thực phẩm</Text>
      <Chips
        options={["Tất cả", "Rau củ", "Cơm 0đ", "Đồ khô", "Tươi sống"]}
        value={category}
        onChange={setCategory}
      />
      <Text style={s.bold}>Bán kính tìm kiếm</Text>
      <Chips
        options={["1", "3", "5", "10"]}
        value={radius}
        onChange={setRadius}
      />
      <P>Khoảng cách: {radius} km</P>
      <Toggle title="Chỉ món miễn phí" value={free} onChange={setFree} />
      <Toggle
        title="Ưu tiên cần cứu trong 24 giờ"
        value={urgent}
        onChange={setUrgent}
      />
      <P>
        {urgent
          ? "Các mẻ sắp hết hạn có nhãn vàng để bạn nhận biết nhanh."
          : "Bạn có thể sắp xếp theo hạn dùng tại danh sách."}
      </P>
      <Button
        secondary
        title="Đặt lại bộ lọc"
        onPress={() => {
          setRadius("3");
          setCategory("Tất cả");
          setFree(false);
          setUrgent(false);
        }}
      />
    </Page>
  );
}
export function BatchDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const b = useDemoStore((x) => x.batches.find((z) => z.id === id));
  if (!b) return <Missing />;
  return (
    <Page
      title="Chi tiết điểm phát"
      footer={
        <Button
          title={
            b.closed || !b.remaining
              ? "Mẻ đã kết thúc"
              : "Giữ chỗ ngay · " + money(b.price)
          }
          disabled={b.closed || !b.remaining}
          onPress={() => go("reserve", { id: b.id })}
        />
      }
    >
      <Image
        source={
          b.category === "Cơm 0đ"
            ? require("../../../../assets/food/meals.jpg")
            : require("../../../../assets/food/spinach.jpeg")
        }
        style={{ width: "100%", height: 220, borderRadius: 18 }}
      />
      <Row>
        <Label>{b.category}</Label>
        {b.urgent && <Label tone="orange">Cần dùng hôm nay</Label>}
      </Row>
      <H sub={b.owner}>{b.title}</H>
      <Stats
        items={[
          [`${b.remaining}/${b.total}`, "Số lượng còn"],
          [`${b.distance} km`, "Khoảng cách"],
        ]}
      />
      <Card>
        <MenuRow
          emoji="🕒"
          title="Khung giờ tiếp nhận"
          sub={b.slot}
          onPress={() => go("reserve", { id: b.id })}
        />
        <MenuRow
          emoji="📍"
          title="Địa chỉ phát"
          sub={b.address}
          onPress={() => {
            void Clipboard.setStringAsync(b.address);
            tell("Đã sao chép địa chỉ.");
          }}
        />
      </Card>
      <P>{b.description}</P>
      <Card tint={C.soft}>
        <P>
          Vui lòng mang hộp đựng cá nhân, kiểm tra thực phẩm khi nhận và đến
          đúng giờ đã hẹn.
        </P>
      </Card>
      <Button
        title="Chỉ đường đến điểm nhận"
        secondary
        onPress={() => go("directions", { id: b.id })}
      />
      {b.mine && (
        <Button
          title="Quản lý mẻ của tôi"
          secondary
          onPress={() => go("edit-batch", { id: b.id })}
        />
      )}
      <MenuRow
        emoji="🛡️"
        title="Báo cáo vấn đề thực phẩm"
        onPress={() => go("report", { id: b.id })}
      />
    </Page>
  );
}
export function PinFlow() {
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState(
    "142 Nguyễn Thị Minh Khai, Quận 3, TP. HCM",
  );
  const [title, setTitle] = useState("Rau củ hỗn hợp & trái cây tươi");
  const [quantity, setQuantity] = useState("30");
  const [unit, setUnit] = useState("kg");
  const [category, setCategory] = useState("Rau củ");
  const [price, setPrice] = useState("0");
  const [slot, setSlot] = useState("14:00 – 17:30");
  const [notes, setNotes] = useState(
    "Thực phẩm còn tươi, vui lòng mang túi hoặc hộp cá nhân.",
  );
  const [urgent, setUrgent] = useState(true);
  const [photos, setPhotos] = useState<string[]>([]);
  const add = useDemoStore((x) => x.addBatch);
  const next = () => {
    if (step === 1 && !address.trim()) {
      tell("Vui lòng nhập địa chỉ nhận thực phẩm.");
      return;
    }
    if (
      step === 2 &&
      (!title.trim() ||
        !Number.isFinite(Number(quantity)) ||
        Number(quantity) <= 0 ||
        !Number.isFinite(Number(price)) ||
        Number(price) < 0)
    ) {
      tell("Nhập tên mẻ, số lượng dương và giá hợp lệ.");
      return;
    }
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    const id = `b-${Date.now()}`;
    add({
      id,
      title: title.trim(),
      owner: useDemoStore.getState().profileName,
      category,
      emoji: category === "Rau củ" ? "🥬" : category === "Cơm 0đ" ? "🍱" : "🧺",
      total: Number(quantity),
      remaining: Number(quantity),
      unit,
      price: Number(price),
      distance: 0.1,
      address,
      slot,
      urgent,
      mine: true,
      description: notes,
      photos,
    });
    router.replace({
      pathname: "/screen/[name]",
      params: { name: "published", id },
    });
  };
  return (
    <Page
      title={`Ghim mẻ · ${["Vị trí", "Thông tin", "Xác nhận"][step - 1]}`}
      footer={
        <>
          <Button
            title={
              step === 3
                ? "Đăng lên bản đồ ngay"
                : `Tiếp tục · Bước ${step + 1}`
            }
            onPress={next}
          />
          {step > 1 && (
            <Button
              title="Chỉnh sửa bước trước"
              secondary
              onPress={() => setStep(step - 1)}
            />
          )}
        </>
      }
    >
      <Row between>
        {["1. Vị trí", "2. Thông tin", "3. Xác nhận"].map((x, i) => (
          <Label key={x} tone={i + 1 <= step ? "green" : "orange"}>
            {x}
          </Label>
        ))}
      </Row>
      <Progress value={(step / 3) * 100} />
      {step === 1 ? (
        <>
          <Field
            label="Địa chỉ điểm phát *"
            value={address}
            onChange={setAddress}
          />
          <MapArt />
          <Card>
            <H>Điểm trao tặng thực phẩm</H>
            <P>{address}</P>
            <Label>📍 Vị trí mẫu cho bản dùng thử</Label>
          </Card>
          <P>Địa chỉ chính xác giúp người nhận đến đúng điểm hẹn.</P>
        </>
      ) : step === 2 ? (
        <>
          <H>Chi tiết mẻ thực phẩm</H>
          <Field label="Tên mẻ cứu trợ *" value={title} onChange={setTitle} />
          <Chips
            options={["Rau củ", "Cơm 0đ", "Đồ khô", "Tươi sống"]}
            value={category}
            onChange={setCategory}
          />
          <Field
            label="Số lượng *"
            value={quantity}
            onChange={setQuantity}
            number
          />
          <Chips
            options={["kg", "suất", "phần", "túi", "thùng"]}
            value={unit}
            onChange={setUnit}
          />
          <Field
            label="Giá mỗi phần (0 = tặng miễn phí)"
            value={price}
            onChange={setPrice}
            number
          />
          <Field label="Khung giờ nhận" value={slot} onChange={setSlot} />
          <Toggle
            title="Cần giải cứu trong 24 giờ"
            value={urgent}
            onChange={setUrgent}
          />
          <Field
            label="Ghi chú bảo quản và yêu cầu"
            value={notes}
            onChange={setNotes}
            multiline
          />
          <PhotoPicker uris={photos} onChange={setPhotos} />
        </>
      ) : (
        <>
          <H sub="Kiểm tra lại thông tin trước khi chia sẻ với cộng đồng.">
            Sẵn sàng chia sẻ yêu thương
          </H>
          <Hero emoji="🥬" />
          <Card>
            <Label>{money(Number(price))}</Label>
            <H>{title}</H>
            <P>
              {quantity} {unit} · {category}
            </P>
            <P>📍 {address}</P>
            <P>🕒 {slot}</P>
            <P>{notes}</P>
          </Card>
          <Stats
            items={[
              [
                `${(Number(quantity) * 2.4).toFixed(1)} kg`,
                "CO₂ ước tính tránh lãng phí",
              ],
              [
                String(Math.round(Number(quantity) * 0.8)),
                "Bữa ăn tương đương",
              ],
            ]}
          />
          <Card tint={C.soft}>
            <P>
              Bằng việc đăng mẻ, bạn cam kết thông tin đúng thực tế và thực phẩm
              còn phù hợp để chia sẻ.
            </P>
          </Card>
        </>
      )}
    </Page>
  );
}
export function Published() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const b = useDemoStore((x) => x.batches.find((z) => z.id === id));
  return (
    <Page title="Đăng mẻ thành công">
      <Hero
        emoji="✅"
        title="Mẻ đã ghim thành công!"
        sub="Cộng đồng quanh bạn đã có thể tìm thấy phần sẻ chia này."
      />
      <Label>TÍN HIỆU ĐANG PHÁT SÓNG</Label>
      {b && <BatchCard batch={b} />}
      <Button
        title="Xem vị trí ghim trên bản đồ"
        onPress={() => go("batch", { id })}
      />
      <Button
        title="Chia sẻ liên kết mẻ"
        secondary
        onPress={() => {
          void share(`${b?.title} · ${b?.address} · Nhận tại Optimeal`);
        }}
      />
      <Button
        title="Quản lý mẻ đã đăng"
        secondary
        onPress={() => go("my-batches")}
      />
    </Page>
  );
}
export function EditBatch() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const b = useDemoStore((x) => x.batches.find((z) => z.id === id));
  const update = useDemoStore((x) => x.updateBatch);
  const [title, setTitle] = useState(b?.title ?? "");
  const [quantity, setQuantity] = useState(String(b?.remaining ?? 0));
  const [confirm, setConfirm] = useState(false);
  if (!b) return <Missing />;
  return (
    <Page
      title="Chỉnh sửa mẻ"
      footer={
        <Button
          title="Lưu thay đổi"
          onPress={() => {
            const n = Number(quantity);
            if (!title.trim() || !Number.isFinite(n) || n < 0) {
              tell("Kiểm tra tên và số lượng còn lại.");
              return;
            }
            update(id, { title, remaining: n, total: Math.max(b.total, n) });
            router.back();
          }}
        />
      }
    >
      <Label>{b.closed ? "Đã đóng" : "Đang hoạt động trên bản đồ"}</Label>
      <Field label="Tên mẻ thực phẩm" value={title} onChange={setTitle} />
      <Field
        label="Số lượng còn lại"
        value={quantity}
        onChange={setQuantity}
        number
      />
      <P>{b.address}</P>
      <Toggle
        title="Tạm dừng hiển thị trên bản đồ"
        value={!!b.closed}
        onChange={(closed) => update(id, { closed })}
      />
      <Button
        title="Xem lịch sử bàn giao"
        secondary
        onPress={() => go("batch-history", { id })}
      />
      {confirm ? (
        <Card tint="#FCECEE">
          <P>
            Đóng mẻ sẽ ngừng nhận thêm giữ chỗ. Các vé đã tạo vẫn được giữ để xử
            lý.
          </P>
          <Button
            danger
            title="Xác nhận đóng mẻ"
            onPress={() => {
              update(id, { closed: true });
              router.replace({
                pathname: "/screen/[name]",
                params: { name: "my-batches" },
              });
            }}
          />
          <Button title="Giữ lại" secondary onPress={() => setConfirm(false)} />
        </Card>
      ) : (
        <Button title="Đóng mẻ này" danger onPress={() => setConfirm(true)} />
      )}
    </Page>
  );
}
export function Reserve() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const b = useDemoStore((x) => x.batches.find((z) => z.id === id));
  const reserve = useDemoStore((x) => x.reserve);
  const active = useDemoStore((x) =>
    x.tickets.find(
      (t) =>
        t.batchId === id && t.status === "active" && t.expires > Date.now(),
    ),
  );
  const [quantity, setQuantity] = useState(1);
  const [slot, setSlot] = useState(b?.slot ?? "");
  const [box, setBox] = useState(true);
  const [time, setTime] = useState(true);
  if (!b) return <Missing />;
  return (
    <Page
      title="Giữ chỗ nhận thực phẩm"
      footer={
        <Button
          title={
            active
              ? "Xem vé đã giữ chỗ"
              : `Xác nhận giữ chỗ (${quantity} ${b.unit})`
          }
          disabled={!box || !time || b.closed || b.remaining < quantity}
          onPress={() => {
            const t = active ?? reserve(id, quantity, slot);
            if (!t) {
              tell("Mẻ không còn đủ phần hoặc bạn đã có vé đang hoạt động.");
              return;
            }
            router.replace({
              pathname: "/screen/[name]",
              params: { name: "ticket", id: t.id },
            });
          }}
        />
      }
    >
      <BatchCard batch={b} />
      <Card>
        <Text style={s.bold}>Chọn số lượng nhận</Text>
        <Row between>
          <P>Tối đa 2 {b.unit} mỗi lần</P>
          <Stepper
            value={quantity}
            onChange={setQuantity}
            max={Math.min(2, b.remaining)}
          />
        </Row>
      </Card>
      <Text style={s.bold}>Khung giờ đến nhận</Text>
      <Chips
        options={[b.slot, "Trong 30 phút tới"]}
        value={slot}
        onChange={setSlot}
      />
      <Card>
        <Text style={s.bold}>Người nhận</Text>
        <P>{useDemoStore.getState().profileName} · Số điện thoại đã xác thực</P>
      </Card>
      <Toggle
        title="Tôi sẽ mang hộp/túi cá nhân"
        value={box}
        onChange={setBox}
      />
      <Toggle
        title="Tôi cam kết đến đúng giờ"
        value={time}
        onChange={setTime}
      />
      <P>Hủy vé nếu không thể đến để nhường phần cho người khác.</P>
    </Page>
  );
}
export function TicketScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const t = useDemoStore((x) => x.tickets.find((z) => z.id === id));
  const b = useDemoStore((x) => x.batches.find((z) => z.id === t?.batchId));
  const cancel = useDemoStore((x) => x.cancel);
  const [now, setNow] = useState(() => Date.now());
  const [confirm, setConfirm] = useState(false);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  if (!t || !b) return <Missing />;
  const remaining = Math.max(0, Math.floor((t.expires - now) / 1000));
  const active = t.status === "active" && remaining > 0;
  return (
    <Page title="Vé giữ chỗ · QR & PIN">
      <Label tone={active ? "green" : "orange"}>
        {active
          ? "VÉ ĐANG CÓ HIỆU LỰC"
          : t.status === "done"
            ? "ĐÃ BÀN GIAO"
            : t.status === "cancelled"
              ? "ĐÃ HỦY"
              : "VÉ ĐÃ HẾT HẠN"}
      </Label>
      <Card tint="#FFF5E5">
        <Text style={[s.bold, { textAlign: "center" }]}>
          Thời gian giữ chỗ còn lại
        </Text>
        <Text style={[s.h, { textAlign: "center", color: "#986516" }]}>
          {String(Math.floor(remaining / 60)).padStart(2, "0")}:
          {String(remaining % 60).padStart(2, "0")}
        </Text>
      </Card>
      <Card style={{ alignItems: "center", padding: 26 }}>
        {active ? (
          <QRCode
            value={JSON.stringify({ ticket: t.id, pin: t.pin })}
            size={190}
            color={C.green}
          />
        ) : (
          <Hero emoji={t.status === "done" ? "✅" : "🎫"} />
        )}
        <P>{t.id}</P>
        <Text style={s.small}>MÃ XÁC THỰC DỰ PHÒNG</Text>
        <Text
          selectable
          style={{
            fontSize: 32,
            letterSpacing: 15,
            fontWeight: "800",
            color: C.green,
          }}
        >
          {t.pin}
        </Text>
      </Card>
      <Card>
        <H>
          {quantityLabel(t.quantity, b.unit)} · {b.title}
        </H>
        <P>📍 {b.address}</P>
        <P>🕒 {t.slot}</P>
        <P>Đưa QR hoặc mã PIN này cho người bàn giao khi đến nhận.</P>
      </Card>
      <Button
        title="Chỉ đường đến điểm nhận"
        onPress={() => go("directions", { id: b.id, ticket: t.id })}
      />
      {active && (
        <Button
          title="Mô phỏng đến nơi & bàn giao"
          secondary
          onPress={() => go("scanner", { id: t.id })}
        />
      )}
      {active &&
        (confirm ? (
          <Card>
            <P>Bạn muốn hủy giữ chỗ và trả phần về cho cộng đồng?</P>
            <Button
              title="Xác nhận hủy"
              danger
              onPress={() => {
                cancel(id);
                setConfirm(false);
              }}
            />
            <Button
              title="Giữ vé"
              secondary
              onPress={() => setConfirm(false)}
            />
          </Card>
        ) : (
          <Button
            title="Hủy giữ chỗ"
            secondary
            onPress={() => setConfirm(true)}
          />
        ))}
      <Button
        title="Xem tất cả vé của tôi"
        secondary
        onPress={() => go("activity")}
      />
    </Page>
  );
}
const quantityLabel = (n: number, unit: string) => `${n} ${unit}`;
export function Directions() {
  const { id, ticket } = useLocalSearchParams<{
    id: string;
    ticket?: string;
  }>();
  const b = useDemoStore((x) => x.batches.find((z) => z.id === id));
  if (!b) return <Missing />;
  return (
    <Page
      title="Chỉ đường đến điểm nhận"
      footer={
        <Button
          title="Đã đến nơi · Quét QR"
          onPress={() => go("scanner", ticket ? { id: ticket } : {})}
        />
      }
    >
      <Card tint={C.green}>
        <Text style={[s.h, { color: "white" }]}>
          ↱ Đi theo đường Nguyễn Huệ
        </Text>
        <Text style={{ color: "#C9E7D4" }}>
          Khoảng {b.distance} km · Lộ trình minh họa
        </Text>
      </Card>
      <MapArt route />
      <Stats
        items={[
          [`${Math.ceil(b.distance * 12)} phút`, "Ước tính đi bộ"],
          [`${b.distance} km`, "Khoảng cách mẫu"],
        ]}
      />
      <Card>
        <H>{b.owner}</H>
        <P>{b.address}</P>
        <P>Khung giờ tiếp nhận: {b.slot}</P>
      </Card>
      <Button
        title="Sao chép địa chỉ"
        secondary
        onPress={() => {
          void Clipboard.setStringAsync(b.address);
          tell("Đã sao chép địa chỉ.");
        }}
      />
      <P>
        Bản demo hiển thị tuyến đường minh họa, vui lòng dùng ứng dụng bản đồ
        thực tế để di chuyển.
      </P>
    </Page>
  );
}
export function Scanner({
  error = false,
  pin = false,
}: {
  error?: boolean;
  pin?: boolean;
}) {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const tickets = useDemoStore((x) => x.tickets);
  const t = tickets.find((x) => x.id === id);
  const handover = useDemoStore((x) => x.handover);
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const verify = (value: string) => {
    if (!t) return;
    if (!handover(t.id, value)) {
      router.replace({
        pathname: "/screen/[name]",
        params: { name: "scan-error", id: t.id },
      });
      return;
    }
    router.replace({
      pathname: "/screen/[name]",
      params: { name: "receipt", id: t.id },
    });
  };
  return (
    <Page
      title={
        pin
          ? "Xác nhận PIN"
          : error
            ? "Không thể xác thực mã QR"
            : "Xác nhận bàn giao"
      }
    >
      {!t ? (
        <>
          <Hero
            emoji="🎫"
            title="Chọn vé để bàn giao"
            sub="Hãy giữ chỗ một phần thực phẩm trước khi thử bàn giao."
          />
          {tickets
            .filter((x) => x.status === "active")
            .map((x) => (
              <MenuRow
                key={x.id}
                emoji="🎫"
                title={x.id}
                sub={`${x.quantity} phần · PIN ${x.pin}`}
                onPress={() => go("scanner", { id: x.id })}
              />
            ))}
          <Button
            title="Khám phá thực phẩm"
            onPress={() => router.push("/(tabs)/map")}
          />
        </>
      ) : error ? (
        <>
          <Hero
            emoji="⚠️"
            title="QR hết hạn hoặc không hợp lệ"
            sub="Kiểm tra thời hạn vé, trạng thái đã sử dụng và mã PIN của người nhận."
          />
          <Card tint="#FCECEE">
            <P>
              Vé {t.id} ·{" "}
              {t.status === "active"
                ? "Kiểm tra mã và thời hạn nhận."
                : "Vé đã được xử lý, không thể bàn giao lần nữa."}
            </P>
          </Card>
          <Button
            title="Quét lại mã khác"
            onPress={() => go("scanner", { id: t.id })}
          />
          <Button
            title="Nhập PIN thủ công"
            secondary
            onPress={() => go("pin-code", { id: t.id })}
          />
          <Button
            title="Xem vé / tạo giữ chỗ mới"
            secondary
            onPress={() => go("ticket", { id: t.id })}
          />
        </>
      ) : pin ? (
        <>
          <Label>CHẾ ĐỘ DỰ PHÒNG QUÉT</Label>
          <P>Dùng mã PIN trên vé của người nhận để xác thực bàn giao.</P>
          <Hero emoji="🔐" />
          <Field
            label="Mã PIN 4 chữ số"
            value={code}
            onChange={(v) => {
              setCode(v.replace(/\D/g, "").slice(0, 4));
              setMsg("");
            }}
            number
          />
          <P>Mã của vé dùng thử này: {t.pin}</P>
          {msg && <P>{msg}</P>}
          <Button
            title="Xác nhận mã PIN"
            onPress={() => {
              if (code.length !== 4) {
                setMsg("Vui lòng nhập đủ 4 chữ số.");
                return;
              }
              verify(code);
            }}
          />
          <Button
            title="Bật lại máy quét QR"
            secondary
            onPress={() => go("scanner", { id: t.id })}
          />
        </>
      ) : (
        <>
          <Chips
            options={["Bàn giao (Giao)", "Nhận phần"]}
            value="Bàn giao (Giao)"
            onChange={() => go("ticket", { id: t.id })}
          />
          <Card
            tint="#15392F"
            style={{
              height: 300,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <View
              style={{
                borderWidth: 3,
                borderColor: "#91DBA5",
                padding: 35,
                borderRadius: 20,
              }}
            >
              <QRCode
                value={JSON.stringify({ ticket: t.id, pin: t.pin })}
                size={130}
              />
            </View>
            <Text style={{ color: "white", fontSize: 12 }}>
              Máy quét mô phỏng · không sử dụng camera
            </Text>
          </Card>
          <Card>
            <Text style={s.bold}>Bàn giao minh bạch 2 chiều</Text>
            <P>Đối chiếu người nhận và thực phẩm trước khi xác nhận.</P>
          </Card>
          <Button
            title="Mô phỏng quét QR hợp lệ"
            onPress={() => verify(t.pin)}
          />
          <Button
            title="Thử QR lỗi / hết hạn"
            secondary
            onPress={() => go("scan-error", { id: t.id })}
          />
          <Button
            title="Nhập mã PIN 4 số thủ công"
            secondary
            onPress={() => go("pin-code", { id: t.id })}
          />
        </>
      )}
    </Page>
  );
}
export function Receipt() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const t = useDemoStore((x) => x.tickets.find((z) => z.id === id));
  const b = useDemoStore((x) => x.batches.find((z) => z.id === t?.batchId));
  return (
    <Page title="Biên nhận bàn giao">
      <Hero
        emoji="🤝"
        title="Bàn giao hoàn tất!"
        sub="Mỗi suất ăn trao đi là một phần thực phẩm được trân trọng."
      />
      <Label>XÁC THỰC 2 CHIỀU THÀNH CÔNG</Label>
      <Stats
        items={[
          [t ? "+25" : "0", "Điểm xanh"],
          [String(t?.quantity ?? 0), "Phần đã trao"],
          [`${((t?.quantity ?? 0) * 2.4).toFixed(1)} kg`, "CO₂ tương đương"],
        ]}
      />
      <Card>
        <H>Thông tin biên nhận</H>
        <P>{t?.id ?? "Chưa có biên nhận"}</P>
        <P>{b?.title}</P>
        <P>Người nhận: {useDemoStore.getState().profileName}</P>
        <P>
          Trạng thái:{" "}
          {t?.status === "done" ? "Đã xác nhận bàn giao" : "Chưa xác nhận"}
        </P>
      </Card>
      <Button title="Xem tác động & huy hiệu" onPress={() => go("impact")} />
      {t?.status === "done" && (
        <Button
          title="Gợi ý nấu từ món đã nhận"
          secondary
          onPress={() => go("menu-options", { sourceMode: "recent" })}
        />
      )}
      <Button
        title="Xem lịch sử thực phẩm"
        secondary
        onPress={() => go("activity")}
      />
      <Button
        title="Quay lại bản đồ"
        secondary
        onPress={() => router.replace("/(tabs)/map")}
      />
    </Page>
  );
}
export function BatchHistory() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const b = useDemoStore((x) => x.batches.find((z) => z.id === id));
  const allTickets = useDemoStore((x) => x.tickets);
  const tickets = allTickets.filter((t) => t.batchId === id);
  if (!b) return <Missing />;
  return (
    <Page title="Tiến độ & lịch sử bàn giao">
      <H>{b.title}</H>
      <Label>{b.closed ? "Đã đóng" : "Đang phát"}</Label>
      <Stats
        items={[
          [String(b.total - b.remaining), "Đã giữ / trao"],
          [String(b.remaining), "Khả dụng"],
        ]}
      />
      <Progress value={(1 - b.remaining / b.total) * 100} />
      <H>Nhật ký trao tặng</H>
      {tickets.length ? (
        tickets.map((t) => (
          <MenuRow
            key={t.id}
            emoji={t.status === "done" ? "✅" : "🎫"}
            title={`${t.quantity} ${b.unit} · ${t.id}`}
            sub={
              t.status === "done"
                ? "Đã bàn giao"
                : t.status === "cancelled"
                  ? "Đã hủy"
                  : "Đang giữ chỗ"
            }
            onPress={() => go("ticket", { id: t.id })}
          />
        ))
      ) : (
        <Card>
          <P>Chưa có lượt giữ chỗ. Chia sẻ mẻ để nhiều người biết đến.</P>
        </Card>
      )}
      <Button
        title="Cập nhật số lượng còn lại"
        onPress={() => go("edit-batch", { id })}
      />
    </Page>
  );
}
export function Missing() {
  return (
    <Page title="Không tìm thấy dữ liệu">
      <Hero
        emoji="🧺"
        title="Dữ liệu không còn khả dụng"
        sub="Mẻ hoặc vé có thể đã bị thay đổi. Hãy chọn lại từ danh sách."
      />
      <Button title="Về bản đồ" onPress={() => router.replace("/(tabs)/map")} />
    </Page>
  );
}
