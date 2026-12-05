import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import * as Clipboard from "expo-clipboard";
import { useDemoStore } from "../../../demo/store";
import { useAuthStore } from "../../auth/store/authStore";
import { BatchCard } from "../../map/screens/MapFlows";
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
  Toggle,
  PhotoPicker,
  C,
  s,
  go,
  share,
  tell,
} from "../../../ui/kit";
export function ProfileHome() {
  const name = useDemoStore((x) => x.profileName);
  const points = useDemoStore((x) => x.points);
  const done = useDemoStore(
    (x) => x.tickets.filter((t) => t.status === "done").length,
  );
  return (
    <Page
      title="Hồ sơ cá nhân"
      back={false}
      action={
        <Pressable onPress={() => go("account")}>
          <Text style={{ fontSize: 24 }}>⚙</Text>
        </Pressable>
      }
    >
      <Card tint="#EEF8ED" style={{ alignItems: "center" }}>
        <Label>✦ Cấp 5 · Người gieo mầm</Label>
        <View
          style={{
            width: 84,
            height: 84,
            borderRadius: 42,
            backgroundColor: "#D3E9D7",
            alignItems: "center",
            justifyContent: "center",
            borderWidth: 5,
            borderColor: "white",
          }}
        >
          <Text style={{ fontSize: 35 }}>👨🏻‍🌾</Text>
        </View>
        <H>{name}</H>
        <P>📍 Bến Nghé, Quận 1 · Thành viên cộng đồng xanh</P>
        <Text style={[s.p, { textAlign: "center", fontStyle: "italic" }]}>
          “Cùng nhau lan tỏa bữa cơm đủ đầy, bớt lãng phí quanh xóm mình.”
        </Text>
        <Button
          title="Chia sẻ hồ sơ"
          secondary
          onPress={() => {
            void share(
              `${name} · ${points} điểm Eco · Cùng Optimeal cứu thực phẩm, kết nối cộng đồng!`,
            );
          }}
        />
      </Card>
      <H>Dấu ấn đóng góp</H>
      <Stats
        items={[
          [`${142.5 + done} kg`, "Đã chia sẻ"],
          [String(28 + done), "Lần giải cứu"],
          [`${650 + done} suất`, "Đã phục vụ"],
          [points.toLocaleString("vi-VN"), "Điểm Eco"],
        ]}
      />
      <Card>
        <MenuRow
          emoji="🏅"
          title="Huy hiệu đã đạt"
          sub="12/20 · Hành trình của những điều tốt đẹp"
          onPress={() => go("badges")}
        />
        <MenuRow
          emoji="🏆"
          title="Bảng xếp hạng cộng đồng"
          onPress={() => go("leaderboard")}
        />
        <MenuRow
          emoji="🧺"
          title="Mẻ thực phẩm của tôi"
          onPress={() => go("my-batches")}
        />
        <MenuRow
          emoji="🍲"
          title="Điểm phát cơm của tôi"
          onPress={() => go("distribution")}
        />
        <MenuRow
          emoji="🕒"
          title="Lịch sử bàn giao món"
          onPress={() => go("activity")}
        />
        <MenuRow
          emoji="🎫"
          title="Vé giữ chỗ đã lưu"
          onPress={() => go("offline")}
        />
      </Card>
      <Card tint={C.soft}>
        <Row between>
          <Text style={s.bold}>Mã của bạn: CK-MINH77</Text>
          <Pressable
            onPress={() => {
              void Clipboard.setStringAsync("CK-MINH77");
              tell("Đã sao chép mã giới thiệu.");
            }}
          >
            <Label>Sao chép</Label>
          </Pressable>
        </Row>
        <P>Chia sẻ một lời mời, gieo thêm một mầm xanh.</P>
      </Card>
      <MenuRow
        emoji="🛡️"
        title="Cam kết vệ sinh an toàn thực phẩm"
        sub="Trao món bằng sự tử tế, nhận món bằng niềm tin"
        onPress={() => go("help")}
      />
      <MenuRow
        emoji="⚙️"
        title="Cài đặt & hỗ trợ"
        onPress={() => go("account")}
      />
    </Page>
  );
}
export function Leaderboard() {
  const [period, setPeriod] = useState("Tuần này");
  const [metric, setMetric] = useState("Tổng kg thực phẩm");
  const leaders =
    period === "Tuần này"
      ? ["Nụ Cười 04", "Trần Thu Hà", "Lê Hoàng Nam"]
      : ["Bếp Sen Hồng", "Cô Lan", "Nụ Cười 04"];
  return (
    <Page title="Bảng xếp hạng cứu trợ">
      <Card tint={C.soft}>
        <H>Vinh danh tấm lòng vàng</H>
        <P>Mỗi đóng góp nhỏ tạo nên sự thay đổi lớn.</P>
      </Card>
      <Chips
        options={["Tuần này", "Tháng này", "Tất cả"]}
        value={period}
        onChange={setPeriod}
      />
      <Chips
        options={["Tổng kg thực phẩm", "Suất cơm", "Điểm Eco"]}
        value={metric}
        onChange={setMetric}
      />
      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingTop: 30,
          gap: 8,
        }}
      >
        {[1, 0, 2].map((i) => (
          <View key={i} style={{ flex: 1, alignItems: "center", gap: 10 }}>
            <Text style={{ fontSize: i === 0 ? 48 : 36 }}>
              {["👑", "🥈", "🥉"][i]}
            </Text>
            <Text style={[s.bold, { fontSize: 12, textAlign: "center" }]}>
              {leaders[i]}
            </Text>
            <Label>
              {[320, 198, 142][i]}{" "}
              {metric === "Điểm Eco"
                ? "điểm"
                : metric === "Suất cơm"
                  ? "suất"
                  : "kg"}
            </Label>
            <View
              style={{
                height: [110, 75, 55][i],
                width: "100%",
                backgroundColor: ["#FFE4A4", "#E9EFF1", "#FBE1D7"][i],
                borderTopLeftRadius: 12,
                borderTopRightRadius: 12,
                alignItems: "center",
                paddingTop: 15,
              }}
            >
              <Text style={s.h}>{i + 1}</Text>
            </View>
          </View>
        ))}
      </View>
      <Card tint={C.green}>
        <Text style={{ color: "white", fontWeight: "700" }}>
          Bạn đang ở Top 3% cộng đồng
        </Text>
        <Text style={{ color: "#C8E7D5" }}>
          Tiếp tục chia sẻ để cùng tiến xa hơn.
        </Text>
      </Card>
      {[
        "Nguyễn Văn Minh",
        "Siêu thị Xanh Minimart",
        "Hội Nấu Cơm Thiện Tâm",
        "Bếp Phường 3",
      ].map((n, i) => (
        <MenuRow
          key={n}
          emoji={String(i + 4)}
          title={n}
          sub={`${114 - i * 12} kg · ${period}`}
          onPress={() =>
            tell(
              `${n}: ${114 - i * 12} kg thực phẩm đã sẻ chia trong dữ liệu mẫu.`,
            )
          }
        />
      ))}
      <Button title="Chia sẻ ngay hôm nay" onPress={() => go("pin")} />
      <P>Bảng xếp hạng là dữ liệu cộng đồng mô phỏng.</P>
    </Page>
  );
}
const badges = [
  ["🌱", "Ghim 5 mẻ", "5 lần sẻ chia"],
  ["🤝", "Nhận 10 lần", "Kết nối cộng đồng"],
  ["🍱", "Bếp 50 suất", "Bữa ăn yêu thương"],
  ["⚡", "Đội sổ 24h", "Giải cứu đúng lúc"],
  ["🍃", "Không phí", "Sống xanh mỗi ngày"],
  ["🏅", "Bếp gia đình", "Còn 30/100 suất"],
  ["🔒", "Ghim thần tốc", "Còn 8/20 mẻ"],
  ["🔒", "Triệu bữa cơm", "Còn 650/1000 suất"],
];
export function Badges() {
  const [filter, setFilter] = useState("Tất cả");
  return (
    <Page title="Hệ thống huy hiệu">
      <Card tint={C.green}>
        <Text style={{ color: "#B8E8C9", fontSize: 11 }}>BẬC HIỆN TẠI</Text>
        <Text style={[s.h, { color: "white" }]}>Hiệp sĩ cứu trợ hạng vàng</Text>
        <Text style={{ color: "white" }}>1.450 điểm danh dự tích lũy</Text>
        <Progress value={82} />
        <Text style={{ color: "#C9EBD3", fontSize: 12 }}>
          Tiến đến Đại hiệp · 82%
        </Text>
      </Card>
      <Chips
        options={["Tất cả", "Đã mở", "Nhận cứu trợ"]}
        value={filter}
        onChange={setFilter}
      />
      <View style={s.grid}>
        {badges
          .filter((_, i) => filter !== "Đã mở" || i < 5)
          .map(([emoji, title, sub], i) => (
            <Pressable
              key={title}
              onPress={() =>
                tell(
                  `${title}: ${sub}. ${i < 5 ? "Bạn đã đạt huy hiệu trong hồ sơ mẫu." : "Tiếp tục hành trình để mở khóa."}`,
                )
              }
              style={{ width: "48%" }}
            >
              <Card
                tint={i < 5 ? C.soft : C.lavender}
                style={{ alignItems: "center", minHeight: 160 }}
              >
                <Text style={{ fontSize: 36 }}>{emoji}</Text>
                <Text style={[s.bold, { textAlign: "center" }]}>{title}</Text>
                <P>{sub}</P>
                <Label>{i < 5 ? "ĐÃ ĐẠT" : "ĐANG TIẾN TỚI"}</Label>
              </Card>
            </Pressable>
          ))}
      </View>
      <P>Huy hiệu minh họa cho hành trình đóng góp của cộng đồng.</P>
    </Page>
  );
}
export function Account() {
  const name = useDemoStore((x) => x.profileName);
  const setName = useDemoStore((x) => x.setProfileName);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(name);
  const notifications = useDemoStore((x) => x.notifications);
  const setNotifications = useDemoStore((x) => x.setNotifications);
  const offline = useDemoStore((x) => x.offline);
  const setOffline = useDemoStore((x) => x.setOffline);
  const logout = useAuthStore((x) => x.logout);
  const [confirm, setConfirm] = useState(false);
  return (
    <Page title="Cài đặt tài khoản">
      <MenuRow
        emoji="👤"
        title={name}
        sub="Chỉnh sửa tên hiển thị"
        onPress={() => setEditing(!editing)}
      />
      {editing && (
        <Card>
          <Field label="Tên hiển thị" value={draft} onChange={setDraft} />
          <Button
            title="Lưu tên"
            onPress={() => {
              if (!draft.trim()) {
                tell("Vui lòng nhập tên.");
                return;
              }
              setName(draft.trim());
              setEditing(false);
            }}
          />
        </Card>
      )}
      <Label>TÙY CHỌN ỨNG DỤNG</Label>
      <Toggle
        title="Thông báo đẩy (mô phỏng)"
        sub="Nhận tin từ cộng đồng và mẻ gần bạn"
        value={notifications}
        onChange={setNotifications}
      />
      <Toggle
        title="Thử chế độ ngoại tuyến"
        sub="Xem các vé và dữ liệu đã lưu trên thiết bị"
        value={offline}
        onChange={(v) => {
          setOffline(v);
          if (v) go("offline");
        }}
      />
      <MenuRow
        emoji="🧭"
        title="Thay đổi vai trò cộng đồng"
        onPress={() => router.push("/auth/RoleSelection")}
      />
      <MenuRow
        emoji="🤖"
        title="Cài đặt gợi ý AI"
        onPress={() => go("ai-settings")}
      />
      <MenuRow
        emoji="❓"
        title="Trung tâm trợ giúp"
        onPress={() => go("help")}
      />
      <MenuRow
        emoji="✨"
        title="Giới thiệu tính năng mới"
        onPress={() => go("whats-new")}
      />
      <MenuRow
        emoji="📜"
        title="Điều khoản & quyền riêng tư"
        onPress={() => go("legal")}
      />
      <Button
        title="Đăng xuất tài khoản"
        secondary
        onPress={() => {
          logout();
          router.replace("/auth/Login");
        }}
      />
      {confirm ? (
        <Card tint="#FCECEE">
          <P>
            Xóa dữ liệu demo sẽ xóa các mẻ, vé, nguyên liệu và điểm trên thiết
            bị này. Bạn có chắc chắn?
          </P>
          <Button
            title="Xác nhận xóa dữ liệu demo"
            danger
            onPress={() => {
              useDemoStore.getState().reset();
              logout();
              router.replace("/auth/Login");
            }}
          />
          <Button
            title="Giữ lại dữ liệu"
            secondary
            onPress={() => setConfirm(false)}
          />
        </Card>
      ) : (
        <Button
          title="Xóa dữ liệu demo trên thiết bị"
          danger
          onPress={() => setConfirm(true)}
        />
      )}
    </Page>
  );
}
const questions = [
  [
    "Làm sao để biết thực phẩm được ghim còn an toàn?",
    "Kiểm tra hạn sử dụng, ảnh và ghi chú của người chia sẻ. Khi nhận, tự kiểm tra tình trạng thực phẩm; nếu có dấu hiệu bất thường, không sử dụng và gửi báo cáo.",
  ],
  [
    "Tôi có phải trả phí khi nhận đồ cứu trợ không?",
    "Mẻ có nhãn Miễn phí được trao tặng. Một số túi thực phẩm từ cửa hàng có giá giảm và hiển thị rõ trước khi giữ chỗ. Bản demo không xử lý thanh toán.",
  ],
  [
    "Làm thế nào để đăng ký tình nguyện tại bếp?",
    "Vào Điểm phát cơm hoặc liên hệ người phụ trách bếp. Trong bản demo, bạn có thể trải nghiệm luồng quản lý điểm phát ở mục Hồ sơ.",
  ],
  [
    "Mã QR bàn giao không đọc được thì làm sao?",
    "Mở vé đã giữ chỗ và dùng mã PIN 4 số dự phòng. Vé phải còn hiệu lực và chưa bàn giao.",
  ],
  [
    "Tôi gặp người ghim không đến điểm nhận?",
    "Bạn có thể hủy giữ chỗ để nhường phần hoặc gửi báo cáo sự cố. Không chia sẻ thêm thông tin cá nhân nếu chưa xác minh được điểm phát.",
  ],
];
export function Help() {
  const [query, setQuery] = useState("");
  const [opened, setOpened] = useState(0);
  const [cat, setCat] = useState("Tất cả");
  return (
    <Page title="Trung tâm trợ giúp">
      <Label>HỖ TRỢ CỘNG ĐỒNG</Label>
      <H sub="Cẩm nang hướng dẫn nhận suất ăn, chia sẻ thực phẩm và cứu trợ.">
        Chúng tôi có thể giúp gì cho bạn?
      </H>
      <Field
        label="Tìm câu hỏi"
        value={query}
        onChange={setQuery}
        placeholder="Tìm cách nhận đồ, vé cứu trợ…"
      />
      <Chips
        options={["Tất cả", "An toàn món ăn", "Quy tắc ghim"]}
        value={cat}
        onChange={setCat}
      />
      {questions
        .filter(
          ([q], i) =>
            q.toLowerCase().includes(query.toLowerCase()) &&
            (cat === "Tất cả" ||
              (cat === "An toàn món ăn" && i < 2) ||
              (cat === "Quy tắc ghim" && i >= 2)),
        )
        .map(([q, a]) => {
          const index = questions.findIndex((v) => v[0] === q);
          return (
            <Pressable
              key={q}
              onPress={() => setOpened(opened === index ? -1 : index)}
            >
              <Card>
                <Text style={s.bold}>
                  {q} {opened === index ? "⌃" : "⌄"}
                </Text>
                {opened === index && <P>{a}</P>}
              </Card>
            </Pressable>
          );
        })}
      <Card tint={C.soft}>
        <H>Vẫn cần thêm trợ giúp?</H>
        <P>Trợ lý mẫu có thể hướng dẫn bạn đi qua các tính năng trong app.</P>
        <Button
          title="Chat với trợ lý ngay"
          onPress={() => go("support-chat")}
        />
      </Card>
    </Page>
  );
}
export function SupportChat() {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([
    {
      mine: false,
      text: "Chào bạn! Mình là trợ lý Optimeal bản dùng thử. Bạn muốn ghim mẻ, nhận phần hay tìm hiểu Bếp AI?",
    },
  ]);
  const send = () => {
    if (!text.trim()) return;
    const reply = /ghim|chia sẻ/i.test(text)
      ? "Để ghim mẻ: mở Bản đồ → Ghim mẻ mới → chọn vị trí → nhập thông tin → xác nhận đăng."
      : /otp|đăng ký/i.test(text)
        ? "Mã OTP dùng thử là 123456. Sau xác nhận, bạn sẽ chọn vai trò và hoàn tất hồ sơ."
        : /bếp|nấu|ai/i.test(text)
          ? "Vào Bếp AI → Xem kho để thêm nguyên liệu → Tạo thực đơn mới → kiểm tra nguyên liệu trước khi nấu."
          : "Bạn có thể xem vé đã lưu trong Hồ sơ → Lịch sử bàn giao. Với QR không đọc được, dùng PIN 4 số trên vé.";
    setMessages((v) => [
      ...v,
      { mine: true, text: text.trim() },
      { mine: false, text: reply },
    ]);
    setText("");
  };
  return (
    <Page
      title="Trợ lý hỗ trợ Optimeal"
      subtitle="Trả lời tự động theo dữ liệu mẫu"
      footer={
        <Row>
          <View style={{ flex: 1 }}>
            <Field label="Nhập câu hỏi" value={text} onChange={setText} />
          </View>
          <Pressable
            accessibilityLabel="Gửi câu hỏi"
            onPress={send}
            style={[s.icon, { backgroundColor: C.green }]}
          >
            <Text style={{ color: "white", fontSize: 22 }}>↑</Text>
          </Pressable>
        </Row>
      }
    >
      {messages.map((m, i) => (
        <View
          key={i}
          style={{
            alignSelf: m.mine ? "flex-end" : "flex-start",
            maxWidth: "92%",
          }}
        >
          <Card tint={m.mine ? C.green : C.lavender}>
            <Text
              style={{
                fontSize: 13,
                lineHeight: 22,
                color: m.mine ? "white" : C.dark,
              }}
            >
              {m.text}
            </Text>
          </Card>
        </View>
      ))}
      <Button title="Mở form ghim ngay" secondary onPress={() => go("pin")} />
      <Button
        title="Xem hướng dẫn bàn giao"
        secondary
        onPress={() => go("scanner")}
      />
    </Page>
  );
}
export function MyBatches() {
  const all = useDemoStore((x) => x.batches);
  const [tab, setTab] = useState("Đang mở");
  const list = all.filter(
    (b) =>
      b.mine &&
      (tab === "Đang mở"
        ? !b.closed && b.remaining > 0
        : tab === "Đã hết"
          ? b.remaining === 0
          : !!b.closed),
  );
  return (
    <Page
      title="Mẻ thực phẩm của tôi"
      footer={<Button title="Ghim mẻ mới ngay" onPress={() => go("pin")} />}
    >
      <Card tint={C.soft}>
        <H>Bạn đang cứu thực phẩm mỗi ngày!</H>
        <P>Cập nhật số lượng và khung giờ để người nhận không lỡ hẹn.</P>
      </Card>
      <Chips
        options={["Đang mở", "Đã hết", "Đã đóng"]}
        value={tab}
        onChange={setTab}
      />
      {list.length ? (
        list.map((b) => (
          <View key={b.id} style={{ gap: 8 }}>
            <BatchCard batch={b} />
            <Button
              title="Cập nhật & quản lý mẻ"
              secondary
              onPress={() => go("edit-batch", { id: b.id })}
            />
          </View>
        ))
      ) : (
        <Hero
          emoji="🧺"
          title="Chưa có mẻ ở mục này"
          sub="Ghim mẻ đầu tiên để chia sẻ thực phẩm quanh bạn."
        />
      )}
    </Page>
  );
}
export function Distribution() {
  const open = useDemoStore((x) => x.distributionOpen);
  const set = useDemoStore((x) => x.setDistributionOpen);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [points, setPoints] = useState<{ name: string; address: string }[]>([]);
  return (
    <Page
      title="Điểm phát cơm của tôi"
      action={
        <Pressable onPress={() => setAdding(!adding)}>
          <Label>＋ Thêm mới</Label>
        </Pressable>
      }
    >
      <H>Tổng quan hôm nay</H>
      <Stats
        items={[
          [open ? "150" : "0", "Tổng suất chuẩn bị"],
          [open ? "120" : "0", "Đã phát theo mẫu"],
        ]}
      />
      <Card>
        <Label>{open ? "Đang mở phát" : "Đã đóng phiên"}</Label>
        <H>Bếp thiện nguyện Sen Hồng</H>
        <P>45 Nguyễn Đình Chiểu, Quận 3, TP. HCM</P>
        <Progress value={open ? 80 : 0} />
        <Toggle title="Mở điểm phát hôm nay" value={open} onChange={set} />
        <Row>
          <Button title="Quét QR" secondary onPress={() => go("scanner")} />
          <Button title="Ghim suất cơm" onPress={() => go("pin")} />
        </Row>
      </Card>
      {points.map((p) => (
        <Card key={p.name}>
          <H>{p.name}</H>
          <P>{p.address}</P>
          <Button title="Tạo mẻ tại điểm phát" onPress={() => go("pin")} />
        </Card>
      ))}
      {adding && (
        <Card>
          <Field label="Tên điểm phát" value={name} onChange={setName} />
          <Field label="Địa chỉ" value={address} onChange={setAddress} />
          <Button
            title="Lưu điểm phát trong phiên"
            onPress={() => {
              if (!name.trim() || !address.trim()) {
                tell("Nhập tên và địa chỉ điểm phát.");
                return;
              }
              setPoints((v) => [...v, { name, address }]);
              setAdding(false);
              setName("");
              setAddress("");
            }}
          />
        </Card>
      )}
      <Card tint="#FFF4DF">
        <P>
          Kiểm tra số lượng thực tế và cập nhật trạng thái trước khi mở phiên
          nhận phần.
        </P>
      </Card>
    </Page>
  );
}
export function Report() {
  const [photos, setPhotos] = useState<string[]>([]);
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [reason, setReason] = useState("Thực phẩm có dấu hiệu hư hỏng");
  const [text, setText] = useState("");
  const [agree, setAgree] = useState(true);
  const [sent, setSent] = useState(false);
  const add = useDemoStore((x) => x.addReport);
  return (
    <Page
      title="Báo cáo sự cố thực phẩm"
      footer={
        !sent ? (
          <Button
            title="Gửi báo cáo sự cố"
            danger
            onPress={() => {
              if (!text.trim() || !agree) {
                tell("Mô tả sự cố và xác nhận thông tin trước khi gửi.");
                return;
              }
              add(
                `${id ?? "Chung"}: ${reason} · ${text} · ${photos.length} ảnh minh chứng`,
              );
              setSent(true);
            }}
          />
        ) : undefined
      }
    >
      {sent ? (
        <>
          <Hero
            emoji="🛡️"
            title="Đã lưu báo cáo của bạn"
            sub="Báo cáo được lưu trên thiết bị trong bản demo. Cảm ơn bạn đã góp phần xây dựng cộng đồng an toàn."
          />
          <Button title="Về trung tâm trợ giúp" onPress={() => go("help")} />
        </>
      ) : (
        <>
          <Label tone="red">KIỂM DUYỆT AN TOÀN THỰC PHẨM</Label>
          <H>Giúp cộng đồng minh bạch hơn</H>
          {[
            "Thực phẩm có dấu hiệu hư hỏng",
            "Không có mặt tại điểm bàn giao",
            "Hành vi thu tiền trái phép",
            "Mạo danh bếp thiện nguyện",
            "Lý do khác",
          ].map((x) => (
            <MenuRow
              key={x}
              emoji={x === reason ? "🔴" : "⚪"}
              title={x}
              onPress={() => setReason(x)}
            />
          ))}
          <Field
            label="Mô tả chi tiết sự cố *"
            value={text}
            onChange={setText}
            multiline
          />
          <PhotoPicker uris={photos} onChange={setPhotos} />
          <Toggle
            title="Tôi cam kết thông tin đúng thực tế"
            value={agree}
            onChange={setAgree}
          />
          <P>
            Không đăng thông tin riêng tư của người khác vào mô tả công khai.
          </P>
        </>
      )}
    </Page>
  );
}
export function Activity() {
  const tickets = useDemoStore((x) => x.tickets);
  const batches = useDemoStore((x) => x.batches);
  const [filter, setFilter] = useState("Tất cả");
  const [search, setSearch] = useState("");
  const list = tickets.filter(
    (t) =>
      (filter === "Tất cả" ||
        (filter === "Đã bàn giao" && t.status === "done") ||
        (filter === "Đang giữ chỗ" && t.status === "active") ||
        (filter === "Đã hủy" && t.status === "cancelled")) &&
      `${t.id} ${batches.find((b) => b.id === t.batchId)?.title}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <Page title="Lịch sử tất cả hoạt động">
      <Field
        label="Tìm mẻ, vé, người nhận"
        value={search}
        onChange={setSearch}
      />
      <Chips
        options={["Tất cả", "Đã bàn giao", "Đang giữ chỗ", "Đã hủy"]}
        value={filter}
        onChange={setFilter}
      />
      <Stats
        items={[
          [
            String(tickets.filter((t) => t.status === "done").length),
            "Lần bàn giao",
          ],
          [`${useDemoStore((x) => x.points)}`, "Điểm xanh"],
        ]}
      />
      {list.length ? (
        list.map((t) => (
          <MenuRow
            key={t.id}
            emoji={t.status === "done" ? "✅" : "🎫"}
            title={batches.find((b) => b.id === t.batchId)?.title ?? t.id}
            sub={`${t.quantity} phần · ${t.status === "done" ? "Đã bàn giao" : t.status === "cancelled" ? "Đã hủy" : "Đang giữ chỗ"}`}
            onPress={() =>
              go(t.status === "done" ? "receipt" : "ticket", { id: t.id })
            }
          />
        ))
      ) : (
        <Hero
          emoji="📒"
          title="Chưa có hoạt động phù hợp"
          sub="Những phần thực phẩm bạn giữ chỗ và trao đi sẽ được lưu ở đây."
        />
      )}
      <Button
        title="Khám phá mẻ quanh bạn"
        onPress={() => router.push("/(tabs)/map")}
      />
    </Page>
  );
}
export function Impact() {
  const points = useDemoStore((x) => x.points);
  const done = useDemoStore((x) =>
    x.tickets
      .filter((t) => t.status === "done")
      .reduce((v, t) => v + t.quantity, 0),
  );
  return (
    <Page title="Cảm ơn sau bàn giao">
      <Hero
        emoji="💚"
        title="Cảm ơn tấm lòng vàng của bạn!"
        sub="Một phần sẻ chia nhỏ làm nên một ngày đủ đầy hơn."
      />
      <Card tint="#FFF3D5">
        <Label>VỪA MỞ KHÓA TRONG HỒ SƠ MẪU</Label>
        <H>Hiệp sĩ bữa trưa xanh</H>
        <P>Hành trình không lãng phí bắt đầu từ bạn.</P>
      </Card>
      <Stats
        items={[
          [String(done), "Phần đã bàn giao"],
          [`${(done * 2.4).toFixed(1)} kg`, "CO₂ tương đương"],
          [String(points), "Điểm Eco hiện tại"],
        ]}
      />
      <Card tint={C.green}>
        <Text style={[s.h, { color: "white" }]}>
          Mỗi bữa ăn là một nụ cười 🌿
        </Text>
        <Text style={{ color: "white", lineHeight: 23 }}>
          Tôi vừa cùng Optimeal chia sẻ thực phẩm và kết nối những tấm lòng.
        </Text>
      </Card>
      <Button
        title="Chia sẻ kỷ niệm"
        onPress={() => {
          void share(
            `Tôi đã trao ${done} phần thực phẩm với Optimeal! Cùng nhau giảm lãng phí, lan tỏa yêu thương. 🌱`,
          );
        }}
      />
      <Button
        title="Xem bộ sưu tập huy hiệu"
        secondary
        onPress={() => go("badges")}
      />
      <Button
        title="Về trang chủ"
        secondary
        onPress={() => router.replace("/(tabs)/home")}
      />
    </Page>
  );
}
export function WhatsNew() {
  const [slide, setSlide] = useState("Bếp AI");
  return (
    <Page title="Có gì mới trong phiên bản này?">
      <Label>BẢN DÙNG THỬ · 1.0</Label>
      <Chips
        options={["Bếp AI", "Bàn giao QR", "Cộng đồng"]}
        value={slide}
        onChange={setSlide}
      />
      <Hero
        emoji={
          slide === "Bếp AI" ? "🥣" : slide === "Bàn giao QR" ? "🤝" : "🌱"
        }
        title={
          slide === "Bếp AI"
            ? "Từ kho đến bữa ngon"
            : slide === "Bàn giao QR"
              ? "Trao đúng người, nhận đúng phần"
              : "Cùng nhau tạo thay đổi"
        }
        sub={
          slide === "Bếp AI"
            ? "Quản lý kho, gợi ý thực đơn và theo dõi quá trình nấu ngay trong app."
            : slide === "Bàn giao QR"
              ? "Vé QR và PIN dự phòng giúp mô phỏng bàn giao minh bạch."
              : "Lan tỏa câu chuyện tử tế, theo dõi điểm xanh và huy hiệu."
        }
      />
      <Button
        title="Trải nghiệm ngay bây giờ"
        onPress={() =>
          router.replace(
            slide === "Bếp AI"
              ? "/(tabs)/kitchen"
              : slide === "Bàn giao QR"
                ? "/(tabs)/map"
                : "/(tabs)/community",
          )
        }
      />
      <Button
        title="Để tôi khám phá sau"
        secondary
        onPress={() => router.back()}
      />
    </Page>
  );
}
export function Offline() {
  const tickets = useDemoStore((x) => x.tickets);
  const offline = useDemoStore((x) => x.offline);
  const set = useDemoStore((x) => x.setOffline);
  return (
    <Page title="Tiện ích ngoại tuyến">
      <Label tone="orange">
        {offline ? "Đang mô phỏng ngoại tuyến" : "Dữ liệu lưu cục bộ"}
      </Label>
      <Hero
        emoji="🍲"
        title="Luôn giữ phần sẻ chia bên bạn"
        sub="Các vé đã tạo được lưu trên thiết bị. Bạn có thể mở QR và PIN ngay khi cần."
      />
      {tickets
        .filter((t) => t.status === "active")
        .map((t) => (
          <MenuRow
            key={t.id}
            emoji="🎫"
            title={`${t.quantity} phần · ${t.id}`}
            sub="Mở vé QR và mã PIN dự phòng"
            onPress={() => go("ticket", { id: t.id })}
          />
        ))}
      {!tickets.some((t) => t.status === "active") && (
        <Card>
          <P>
            Chưa có vé đang giữ chỗ. Hãy nhận phần từ bản đồ để lưu một vé mới.
          </P>
        </Card>
      )}
      <Button
        title={offline ? "Tắt mô phỏng ngoại tuyến" : "Thử chế độ ngoại tuyến"}
        onPress={() => {
          set(!offline);
          tell(
            offline
              ? "Đã tắt mô phỏng ngoại tuyến."
              : "Đang hiển thị dữ liệu cục bộ. Không thay đổi kết nối mạng thiết bị.",
          );
        }}
      />
      <Button
        title="Xem lịch sử đã lưu"
        secondary
        onPress={() => go("activity")}
      />
      <Button
        title="Mở bản đồ"
        secondary
        onPress={() => router.push("/(tabs)/map")}
      />
    </Page>
  );
}
export function Legal() {
  return (
    <Page title="Quyền riêng tư & cộng đồng">
      <H>Chia sẻ có trách nhiệm</H>
      <Card>
        <P>
          Optimeal trong dự án này là bản mô phỏng học tập. Dữ liệu đăng ký, vé,
          kho và báo cáo được xử lý trên thiết bị, không gửi đến máy chủ.
        </P>
        <P>
          Không dùng dữ liệu mẫu để đưa ra quyết định nhận hoặc trao thực phẩm
          thực tế. Luôn kiểm tra nguồn gốc, hạn dùng và tình trạng thực phẩm.
        </P>
        <P>
          Bạn có thể xóa dữ liệu dùng thử trong Cài đặt tài khoản. Chức năng
          chia sẻ chỉ mở khi bạn chủ động bấm nút.
        </P>
      </Card>
      <Button
        title="Liên hệ trợ lý hỗ trợ"
        onPress={() => go("support-chat")}
      />
    </Page>
  );
}
