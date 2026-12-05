import React from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Switch,
  Share,
  Platform,
  Alert,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Leaf,
  MapPin,
  Plus,
  Minus,
} from "lucide-react-native";
export const C = {
  green: "#146C43",
  dark: "#102A23",
  muted: "#728078",
  line: "#E3E9E5",
  bg: "#F8F9FE",
  soft: "#EAF7EF",
  orange: "#ECA23B",
  lavender: "#EFF1FF",
  red: "#C44048",
};
export const go = (name: string, params: Record<string, string> = {}) =>
  router.push({ pathname: "/screen/[name]", params: { name, ...params } });
export const tell = (message: string) => {
  if (Platform.OS === "web") globalThis.alert(message);
  else Alert.alert("Optimeal", message);
};
export const share = (message: string) =>
  Share.share({ message }).catch(() =>
    tell("Chưa thể chia sẻ. Vui lòng thử lại."),
  );
export function Label({
  children,
  tone = "green",
}: {
  children: React.ReactNode;
  tone?: "green" | "orange" | "red";
}) {
  return (
    <View
      style={[
        s.label,
        {
          backgroundColor:
            tone === "orange" ? "#FFF1DA" : tone === "red" ? "#FCECEE" : C.soft,
        },
      ]}
    >
      <Text
        style={{
          fontSize: 11,
          fontWeight: "700",
          color:
            tone === "orange" ? "#A46619" : tone === "red" ? C.red : C.green,
        }}
      >
        {children}
      </Text>
    </View>
  );
}
export function Page({
  title,
  children,
  footer,
  back = true,
  action,
  subtitle,
}: {
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  back?: boolean;
  action?: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        {back ? (
          <Pressable
            accessibilityLabel="Quay lại"
            onPress={() =>
              router.canGoBack()
                ? router.back()
                : router.replace("/(tabs)/home")
            }
            style={s.icon}
          >
            <ArrowLeft size={21} color={C.dark} />
          </Pressable>
        ) : (
          <View style={[s.icon, { backgroundColor: C.soft }]}>
            <Leaf size={21} color={C.green} />
          </View>
        )}
        <View style={{ flex: 1 }}>
          <Text style={s.headerTitle}>{title}</Text>
          {subtitle && <Text style={s.small}>{subtitle}</Text>}
        </View>
        {action ?? (
          <View style={s.brand}>
            <Text style={{ fontSize: 17 }}>🌱</Text>
          </View>
        )}
      </View>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.body}
      >
        {children}
      </ScrollView>
      {footer && <View style={s.footer}>{footer}</View>}
    </SafeAreaView>
  );
}
export function Card({
  children,
  tint,
  style,
}: {
  children: React.ReactNode;
  tint?: string;
  style?: object;
}) {
  return (
    <View style={[s.card, tint ? { backgroundColor: tint } : undefined, style]}>
      {children}
    </View>
  );
}
export function H({
  children,
  sub,
}: {
  children: React.ReactNode;
  sub?: string;
}) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={s.h}>{children}</Text>
      {sub && <Text style={s.p}>{sub}</Text>}
    </View>
  );
}
export function P({ children }: { children: React.ReactNode }) {
  return <Text style={s.p}>{children}</Text>;
}
export function Row({
  children,
  between = false,
}: {
  children: React.ReactNode;
  between?: boolean;
}) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        justifyContent: between ? "space-between" : undefined,
      }}
    >
      {children}
    </View>
  );
}
export function Button({
  title,
  onPress,
  secondary = false,
  danger = false,
  disabled = false,
}: {
  title: string;
  onPress: () => void;
  secondary?: boolean;
  danger?: boolean;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        s.button,
        {
          backgroundColor: secondary ? C.soft : danger ? C.red : C.green,
          opacity: disabled ? 0.4 : pressed ? 0.75 : 1,
        },
      ]}
    >
      <Text
        style={{
          color: secondary ? C.green : "white",
          fontSize: 14,
          fontWeight: "700",
          textAlign: "center",
        }}
      >
        {title}
      </Text>
      <ArrowRight size={17} color={secondary ? C.green : "white"} />
    </Pressable>
  );
}
export function Field({
  label,
  value,
  onChange,
  placeholder,
  number = false,
  multiline = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  number?: boolean;
  multiline?: boolean;
}) {
  return (
    <View style={{ gap: 8 }}>
      <Text style={s.bold}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder ?? label}
        placeholderTextColor="#A1AAA5"
        keyboardType={number ? "decimal-pad" : "default"}
        multiline={multiline}
        style={[s.input, multiline && { height: 96, textAlignVertical: "top" }]}
      />
    </View>
  );
}
export function Chips({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 8, paddingVertical: 3 }}
    >
      {options.map((x) => (
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: x === value }}
          key={x}
          onPress={() => onChange(x)}
          style={[
            s.chip,
            x === value && { backgroundColor: C.green, borderColor: C.green },
          ]}
        >
          <Text
            style={{
              fontSize: 12,
              fontWeight: "600",
              color: x === value ? "white" : C.muted,
            }}
          >
            {x}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
export function Stepper({
  value,
  onChange,
  max = 200,
  min = 1,
}: {
  value: number;
  onChange: (v: number) => void;
  max?: number;
  min?: number;
}) {
  return (
    <Row>
      <Pressable
        accessibilityLabel="Giảm số lượng"
        onPress={() => onChange(Math.max(min, value - 1))}
        style={s.icon}
      >
        <Minus size={18} color={C.green} />
      </Pressable>
      <Text style={[s.h, { minWidth: 40, textAlign: "center" }]}>{value}</Text>
      <Pressable
        accessibilityLabel="Tăng số lượng"
        onPress={() => onChange(Math.min(max, value + 1))}
        style={s.icon}
      >
        <Plus size={18} color={C.green} />
      </Pressable>
    </Row>
  );
}
export function Toggle({
  title,
  sub,
  value,
  onChange,
}: {
  title: string;
  sub?: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <Card>
      <Row>
        <View style={{ flex: 1, gap: 5 }}>
          <Text style={s.bold}>{title}</Text>
          {sub && <Text style={s.small}>{sub}</Text>}
        </View>
        <Switch
          accessibilityLabel={title}
          value={value}
          onValueChange={onChange}
          trackColor={{ true: C.green, false: C.line }}
        />
      </Row>
    </Card>
  );
}
export function MenuRow({
  emoji,
  title,
  sub,
  onPress,
}: {
  emoji: string;
  title: string;
  sub?: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={s.menu}>
      <View style={s.menuIcon}>
        <Text style={{ fontSize: 22 }}>{emoji}</Text>
      </View>
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={s.bold}>{title}</Text>
        {sub && <Text style={s.small}>{sub}</Text>}
      </View>
      <ChevronRight size={17} color={C.muted} />
    </Pressable>
  );
}
export function Hero({
  emoji,
  title,
  sub,
}: {
  emoji: string;
  title?: string;
  sub?: string;
}) {
  return (
    <View style={s.hero}>
      <View style={s.halo}>
        <Text style={{ fontSize: 65 }}>{emoji}</Text>
      </View>
      {title && <Text style={[s.h, { textAlign: "center" }]}>{title}</Text>}
      {sub && <Text style={[s.p, { textAlign: "center" }]}>{sub}</Text>}
    </View>
  );
}
export function Stats({ items }: { items: [string, string][] }) {
  return (
    <View style={s.grid}>
      {items.map(([v, l]) => (
        <View key={l} style={s.stat}>
          <Text style={[s.h, { color: C.green }]}>{v}</Text>
          <Text style={s.small}>{l}</Text>
        </View>
      ))}
    </View>
  );
}
export function Progress({ value }: { value: number }) {
  return (
    <View
      style={{
        height: 6,
        backgroundColor: "#E6EBF0",
        borderRadius: 9,
        overflow: "hidden",
      }}
    >
      <View
        style={{
          width: `${Math.max(0, Math.min(100, value))}%`,
          height: 6,
          borderRadius: 9,
          backgroundColor: C.green,
        }}
      />
    </View>
  );
}
export function MapArt({
  onPin,
  route = false,
}: {
  onPin?: (id: string) => void;
  route?: boolean;
}) {
  return (
    <View style={s.map}>
      <Image
        source={require("../../assets/food/map.jpg")}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0.85,
        }}
      />
      {[
        ["b1", "🍱 0đ", 65, 38],
        ["b2", "🥐 15.000đ", 120, 155],
        ["b3", "🥬 0đ", 205, 35],
      ].map(([id, text, top, left]) => (
        <Pressable
          key={id}
          accessibilityLabel={`Xem ${text}`}
          onPress={() => onPin?.(String(id))}
          style={[s.pin, { top: Number(top), left: Number(left) }]}
        >
          <Text style={{ fontSize: 12, color: "white", fontWeight: "700" }}>
            {text}
          </Text>
        </Pressable>
      ))}
      <View style={[s.you, route && { borderWidth: 3, borderColor: C.green }]}>
        <MapPin size={20} color="white" />
      </View>
      {route && (
        <View
          style={{
            position: "absolute",
            left: "38%",
            top: 125,
            width: 6,
            height: 135,
            backgroundColor: C.green,
            transform: [{ rotate: "30deg" }],
          }}
        />
      )}
    </View>
  );
}
export function PhotoPicker({
  uris,
  onChange,
}: {
  uris: string[];
  onChange: (uris: string[]) => void;
}) {
  const pick = async () => {
    try {
      const picker = await import("expo-image-picker");
      const result = await picker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsMultipleSelection: true,
        selectionLimit: 4 - uris.length,
        quality: 0.7,
      });
      if (!result.canceled)
        onChange([...uris, ...result.assets.map((x) => x.uri)].slice(0, 4));
    } catch {
      tell("Chưa mở được thư viện ảnh. Bạn có thể tiếp tục bằng ảnh mẫu.");
    }
  };
  return (
    <Card>
      <Text style={s.bold}>Ảnh thực tế · {uris.length}/4</Text>
      <Row>
        {uris.map((uri) => (
          <Pressable
            key={uri}
            accessibilityLabel="Xóa ảnh đã chọn"
            onPress={() => onChange(uris.filter((x) => x !== uri))}
          >
            <Image
              source={{ uri }}
              style={{ height: 58, width: 58, borderRadius: 10 }}
            />
          </Pressable>
        ))}
      </Row>
      {uris.length < 4 && (
        <Button
          title="Chọn ảnh từ thư viện"
          secondary
          onPress={() => {
            void pick();
          }}
        />
      )}
      <Text style={s.small}>
        Chạm ảnh để xóa. Ảnh được dùng cục bộ trong bản demo.
      </Text>
    </Card>
  );
}
export const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: {
    height: 62,
    paddingHorizontal: 18,
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#EDF0EE",
  },
  headerTitle: { fontSize: 16, fontWeight: "700", color: C.dark },
  icon: {
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  brand: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  body: { padding: 20, gap: 18, paddingBottom: 36 },
  footer: {
    padding: 16,
    gap: 8,
    borderTopWidth: 1,
    borderColor: C.line,
    backgroundColor: "white",
  },
  card: {
    padding: 16,
    borderRadius: 18,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: C.line,
    gap: 12,
  },
  h: { fontSize: 22, fontWeight: "800", lineHeight: 29, color: C.dark },
  p: { fontSize: 13, lineHeight: 21, color: "#64736B" },
  small: { fontSize: 11, lineHeight: 17, color: C.muted },
  bold: { fontSize: 14, fontWeight: "700", color: C.dark },
  label: {
    alignSelf: "flex-start",
    paddingVertical: 5,
    paddingHorizontal: 9,
    borderRadius: 8,
  },
  button: {
    minHeight: 48,
    padding: 13,
    borderRadius: 28,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 12,
    backgroundColor: "white",
    minHeight: 48,
    padding: 13,
    fontSize: 14,
    color: C.dark,
  },
  chip: {
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 22,
    paddingVertical: 9,
    paddingHorizontal: 14,
    backgroundColor: "white",
  },
  menu: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderColor: "#EEF1EE",
  },
  menuIcon: {
    height: 42,
    width: 42,
    borderRadius: 13,
    backgroundColor: C.soft,
    alignItems: "center",
    justifyContent: "center",
  },
  hero: { alignItems: "center", paddingVertical: 22, gap: 16 },
  halo: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#E4F5E9",
    borderWidth: 15,
    borderColor: "#EFFAF2",
    alignItems: "center",
    justifyContent: "center",
  },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  stat: {
    flexGrow: 1,
    flexBasis: "44%",
    backgroundColor: "white",
    padding: 16,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 14,
    gap: 4,
  },
  map: {
    height: 320,
    borderRadius: 18,
    backgroundColor: "#EBF0EA",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: C.line,
  },
  park: {
    position: "absolute",
    width: 140,
    height: 180,
    backgroundColor: "#CDE4CC",
    top: 20,
    left: 90,
    borderRadius: 40,
    transform: [{ rotate: "15deg" }],
  },
  mapText: {
    position: "absolute",
    fontSize: 10,
    color: "#8A9C8D",
    letterSpacing: 2,
  },
  river: {
    position: "absolute",
    width: 55,
    height: 450,
    backgroundColor: "#BFE3E6",
    right: 0,
    top: 0,
    transform: [{ rotate: "20deg" }],
  },
  pin: {
    position: "absolute",
    backgroundColor: C.green,
    padding: 9,
    borderRadius: 14,
    borderWidth: 3,
    borderColor: "white",
    elevation: 3,
  },
  you: {
    position: "absolute",
    left: "49%",
    top: 150,
    backgroundColor: "#599AD6",
    padding: 7,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: "white",
  },
});
