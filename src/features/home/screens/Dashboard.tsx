import React, { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { useDemoStore } from "../../../demo/store";
import { useAuthStore } from "../../auth/store/authStore";
import { TooltipGuideModal } from "../components/TooltipGuideModal";
import { BatchCard } from "../../map/screens/MapFlows";
import {
  Button,
  Card,
  Chips,
  Field,
  H,
  MenuRow,
  P,
  Page,
  Row,
  Stats,
  s,
  C,
  go,
  share,
  tell,
} from "../../../ui/kit";
export function Dashboard() {
  const batches = useDemoStore((x) => x.batches);
  const points = useDemoStore((x) => x.points);
  const tickets = useDemoStore((x) => x.tickets);
  const name = useDemoStore((x) => x.profileName);
  const guide = useAuthStore((x) => x.showFirstTimeGuide);
  const close = useAuthStore((x) => x.dismissFirstTimeGuide);
  const [query, setQuery] = useState("");
  return (
    <>
      <Page
        title="Optimeal"
        back={false}
        subtitle="📍 Bến Nghé, Quận 1"
        action={
          <Pressable
            accessibilityLabel="Thông báo"
            onPress={() => go("notifications")}
          >
            <Text style={{ fontSize: 22 }}>🔔</Text>
          </Pressable>
        }
      >
        <H sub="Hôm nay, bạn muốn chia sẻ điều gì?">
          Chào {name.split(" ").at(-1)}, một ngày xanh! 🌱
        </H>
        <Field
          label="Tìm phần sẻ chia"
          value={query}
          onChange={setQuery}
          placeholder="Món ăn, tiệm bánh, bếp 0 đồng…"
        />
        <Card tint={C.green}>
          <Text style={{ fontSize: 11, color: "#BEE3CD" }}>
            MỖI BỮA ĂN, MỘT NỤ CƯỜI
          </Text>
          <Text style={[s.h, { color: "white" }]}>
            Cứu thực phẩm ngon,{"\n"}kết nối cộng đồng.
          </Text>
          <Text style={{ color: "#CCE6D6", fontSize: 13, lineHeight: 21 }}>
            Những phần còn đủ đầy đang chờ một người cần đến.
          </Text>
          <Button
            title="Khám phá quanh tôi"
            secondary
            onPress={() => router.push("/(tabs)/map")}
          />
        </Card>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          {[
            ["🧺", "Ghim mẻ", "pin"],
            ["📷", "Quét QR", "scanner"],
            ["🥣", "Bếp AI", "kitchen"],
            ["🍱", "Điểm phát", "distribution"],
          ].map(([emoji, label, route]) => (
            <Pressable
              key={route}
              onPress={() =>
                route === "kitchen" ? router.push("/(tabs)/kitchen") : go(route)
              }
              style={{ alignItems: "center", gap: 8 }}
            >
              <View
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 18,
                  backgroundColor: C.soft,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 27 }}>{emoji}</Text>
              </View>
              <Text style={s.small}>{label}</Text>
            </Pressable>
          ))}
        </View>
        <Stats
          items={[
            [String(points), "Điểm xanh của bạn"],
            [
              String(tickets.filter((t) => t.status === "active").length),
              "Vé đang giữ chỗ",
            ],
          ]}
        />
        <Row between>
          <H>Cần giải cứu hôm nay</H>
          <Pressable onPress={() => router.push("/(tabs)/map")}>
            <Text style={{ color: C.green }}>Xem tất cả ›</Text>
          </Pressable>
        </Row>
        {batches
          .filter(
            (b) =>
              !b.closed &&
              b.remaining > 0 &&
              `${b.title} ${b.owner}`
                .toLowerCase()
                .includes(query.toLowerCase()),
          )
          .slice(0, 4)
          .map((b) => (
            <BatchCard batch={b} key={b.id} />
          ))}
        <MenuRow
          emoji="🎫"
          title="Vé của tôi"
          sub="Mở QR & PIN cho lần nhận tiếp theo"
          onPress={() => go("activity")}
        />
        <Card tint="#FFF2DB">
          <H>Có một bữa cơm đang chờ</H>
          <P>
            Nhận phần vừa đủ, mang theo hộp cá nhân và nhường cơ hội cho người
            cần hơn.
          </P>
          <Button
            title="Tìm bếp 0 đồng"
            secondary
            onPress={() =>
              router.push({
                pathname: "/(tabs)/map",
                params: { category: "Cơm 0đ" },
              })
            }
          />
        </Card>
        <Button
          title="Xem trạng thái chưa có mẻ"
          secondary
          onPress={() => go("empty-home")}
        />
      </Page>
      <TooltipGuideModal visible={guide} onClose={close} />
    </>
  );
}
const posts = [
  {
    id: "p1",
    name: "Bếp thiện nguyện Sen Hồng",
    time: "15 phút trước · Quận 3",
    title: "150 suất cơm, 150 nụ cười 💚",
    body: "Cảm ơn các bạn tình nguyện viên đã cùng chuẩn bị bữa trưa hôm nay. Những phần cơm nóng hổi đang sẵn sàng đến với người cần!",
    image: true,
    likes: 128,
  },
  {
    id: "p2",
    name: "Nhóm Sống Xanh Sài Gòn",
    time: "1 giờ trước · Quận 1",
    title: "Nhận vừa đủ, sẻ chia nhiều hơn 🌿",
    body: "Một chiếc hộp mang theo, một phần rác bớt đi. Cùng tạo thói quen nhỏ cho ngày xanh hơn nhé!",
    image: false,
    likes: 86,
  },
];
export function Community() {
  const points = useDemoStore((x) => x.points);
  const likes = useDemoStore((x) => x.likes);
  const toggle = useDemoStore((x) => x.toggleLike);
  const [tab, setTab] = useState("Dành cho bạn");
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<string[]>([]);
  return (
    <Page
      title="Cộng đồng xanh"
      back={false}
      action={
        <Pressable onPress={() => go("leaderboard")}>
          <Text style={{ fontSize: 24 }}>🏆</Text>
        </Pressable>
      }
    >
      <H sub="Những câu chuyện nhỏ, những thay đổi lớn.">
        Cùng nhau gieo điều tử tế
      </H>
      <Chips
        options={["Dành cho bạn", "Bếp thiện nguyện", "Thành tích"]}
        value={tab}
        onChange={setTab}
      />
      {tab === "Thành tích" ? (
        <>
          <Stats
            items={[
              [String(points), "Điểm Eco của bạn"],
              ["12", "Huy hiệu mẫu"],
            ]}
          />
          <Button title="Xem bảng xếp hạng" onPress={() => go("leaderboard")} />
          <Button
            title="Bộ sưu tập huy hiệu"
            secondary
            onPress={() => go("badges")}
          />
        </>
      ) : (
        posts
          .filter((p) => tab !== "Bếp thiện nguyện" || p.id === "p1")
          .map((p) => (
            <Card key={p.id}>
              <Row>
                <Text style={{ fontSize: 30 }}>🌿</Text>
                <View style={{ flex: 1 }}>
                  <Text style={s.bold}>{p.name}</Text>
                  <Text style={s.small}>{p.time}</Text>
                </View>
              </Row>
              <H>{p.title}</H>
              <P>{p.body}</P>
              {p.image && (
                <Image
                  source={require("../../../../assets/food/salad.jpeg")}
                  style={{ width: "100%", height: 185, borderRadius: 14 }}
                />
              )}
              <Row between>
                <Pressable
                  accessibilityLabel={`Thích bài ${p.id}`}
                  onPress={() => toggle(p.id)}
                >
                  <Text
                    style={{
                      color: likes.includes(p.id) ? C.red : C.muted,
                      fontWeight: "700",
                    }}
                  >
                    ♡ {p.likes + (likes.includes(p.id) ? 1 : 0)} yêu thích
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    void share(`${p.title}\n${p.body}`);
                  }}
                >
                  <Text style={{ color: C.green }}>Chia sẻ ↗</Text>
                </Pressable>
              </Row>
            </Card>
          ))
      )}
      <Card>
        <Text style={s.bold}>Góc trò chuyện cộng đồng</Text>
        {comments.map((c, i) => (
          <P key={i}>Bạn: {c}</P>
        ))}
        <Field label="Viết lời nhắn" value={comment} onChange={setComment} />
        <Button
          title="Đăng lời nhắn trong phiên"
          secondary
          onPress={() => {
            if (!comment.trim()) {
              tell("Nhập lời nhắn trước khi đăng.");
              return;
            }
            setComments((v) => [...v, comment.trim()]);
            setComment("");
          }}
        />
      </Card>
      <Button title="Chia sẻ một mẻ thực phẩm" onPress={() => go("pin")} />
    </Page>
  );
}
export function Notifications() {
  const tickets = useDemoStore((x) => x.tickets);
  return (
    <Page title="Thông báo">
      <H>Những điều mới quanh bạn</H>
      <MenuRow
        emoji="🥬"
        title="Có rau củ đang cần giải cứu"
        sub="Xem các mẻ miễn phí quanh Bến Nghé"
        onPress={() => router.push("/(tabs)/map")}
      />
      <MenuRow
        emoji="🍲"
        title="Bếp AI đã sẵn sàng"
        sub="Tận dụng nguyên liệu trước khi hết hạn"
        onPress={() => router.push("/(tabs)/kitchen")}
      />
      {tickets
        .filter((t) => t.status === "active")
        .map((t) => (
          <MenuRow
            key={t.id}
            emoji="🎫"
            title="Bạn có một vé đang giữ chỗ"
            sub={t.id}
            onPress={() => go("ticket", { id: t.id })}
          />
        ))}
      <MenuRow
        emoji="✨"
        title="Khám phá tính năng mới"
        onPress={() => go("whats-new")}
      />
      <P>Thông báo minh họa trong bản dùng thử, không gửi push thực tế.</P>
    </Page>
  );
}
