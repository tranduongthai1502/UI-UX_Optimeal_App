export type Batch = {
  photos?: string[];
  id: string;
  title: string;
  owner: string;
  category: string;
  emoji: string;
  total: number;
  remaining: number;
  unit: string;
  price: number;
  distance: number;
  address: string;
  slot: string;
  urgent: boolean;
  mine?: boolean;
  closed?: boolean;
  description: string;
};
export type StockItem = {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  days: number;
  emoji: string;
};
export type Ticket = {
  id: string;
  batchId: string;
  quantity: number;
  slot: string;
  pin: string;
  expires: number;
  receivedAt?: number;
  status: "active" | "done" | "cancelled" | "expired";
};
export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  tags: string[];
  ingredients: { name: string; amount: number; unit: string }[];
  steps: string[];
  baseServings?: number;
  aiGenerated?: boolean;
  safetyNotes?: string[];
};
export const initialBatches: Batch[] = [
  {
    id: "b1",
    title: "Cơm chay yêu thương",
    owner: "Bếp thiện nguyện Sen Hồng",
    category: "Cơm 0đ",
    emoji: "🍱",
    total: 150,
    remaining: 38,
    unit: "suất",
    price: 0,
    distance: 0.4,
    address: "124 Nguyễn Huệ, Bến Nghé, Quận 1, TP. HCM",
    slot: "11:00 – 13:00",
    urgent: true,
    description:
      "Cơm chay nóng hổi gồm cơm trắng, rau xào, đậu hũ và canh. Mời bạn mang hộp cá nhân và nhận đúng khung giờ đã hẹn.",
  },
  {
    id: "b2",
    title: "Túi bánh tươi cuối ngày",
    owner: "Boulangerie Sài Gòn Artisan",
    category: "Đồ khô",
    emoji: "🥐",
    total: 24,
    remaining: 12,
    unit: "túi",
    price: 15000,
    distance: 0.8,
    address: "42 Lê Lợi, Bến Nghé, Quận 1, TP. HCM",
    slot: "19:30 – 21:00",
    urgent: true,
    description:
      "Túi bánh bất ngờ với bánh mì, croissant và bánh ngọt làm trong ngày. Thành phần có thể chứa sữa, trứng và gluten.",
  },
  {
    id: "b3",
    title: "Rau củ xanh từ Đà Lạt",
    owner: "Cửa hàng Xanh Mỗi Ngày",
    category: "Rau củ",
    emoji: "🥬",
    total: 40,
    remaining: 18,
    unit: "kg",
    price: 0,
    distance: 1.2,
    address: "85 Nguyễn Thị Minh Khai, Quận 1, TP. HCM",
    slot: "16:00 – 18:00",
    urgent: false,
    description:
      "Rau củ còn tươi, đã được phân loại. Một phần sẻ chia nhỏ để bữa cơm gia đình thêm xanh.",
  },
  {
    id: "b4",
    title: "Trứng gà & đậu phụ sạch",
    owner: "Gia đình cô Lan",
    category: "Tươi sống",
    emoji: "🥚",
    total: 20,
    remaining: 8,
    unit: "phần",
    price: 0,
    distance: 2.4,
    address: "20 Đinh Tiên Hoàng, Bình Thạnh, TP. HCM",
    slot: "17:00 – 19:00",
    urgent: false,
    description:
      "Thực phẩm được bảo quản mát. Vui lòng nhận trong hôm nay và sử dụng sớm.",
  },
  {
    id: "b5",
    title: "100 suất cơm sẻ chia",
    owner: "Bếp Thiện Tâm",
    category: "Cơm 0đ",
    emoji: "🍚",
    total: 100,
    remaining: 60,
    unit: "suất",
    price: 0,
    distance: 1.6,
    address: "16 Hai Bà Trưng, Quận 1, TP. HCM",
    slot: "11:30 – 13:30",
    urgent: false,
    description:
      "Một bữa cơm đủ đầy dành cho sinh viên và người lao động. Mỗi người tối đa 2 suất.",
  },
];
export const initialStock: StockItem[] = [
  {
    id: "s1",
    name: "Cải bó xôi",
    quantity: 12,
    unit: "kg",
    days: 1,
    emoji: "🥬",
  },
  { id: "s2", name: "Đậu phụ", quantity: 8, unit: "kg", days: 1, emoji: "🧈" },
  { id: "s3", name: "Gạo", quantity: 35, unit: "kg", days: 30, emoji: "🍚" },
  { id: "s4", name: "Nấm", quantity: 4, unit: "kg", days: 2, emoji: "🍄" },
  { id: "s5", name: "Cà rốt", quantity: 6, unit: "kg", days: 4, emoji: "🥕" },
];
export const recipes: Recipe[] = [
  {
    id: "r1",
    title: "Canh cải bó xôi đậu phụ",
    emoji: "🥣",
    minutes: 45,
    tags: ["Món chay", "Giàu chất xơ", "Ưu tiên dùng hôm nay"],
    ingredients: [
      { name: "Cải bó xôi", amount: 5, unit: "kg" },
      { name: "Đậu phụ", amount: 4, unit: "kg" },
      { name: "Nấm", amount: 1, unit: "kg" },
    ],
    steps: [
      "Rửa sạch cải bó xôi và nấm, để ráo. Cắt đậu phụ thành miếng vừa ăn.",
      "Đun sôi nước trong nồi lớn, cho nấm vào nấu mềm.",
      "Thêm đậu phụ, sau đó cho cải bó xôi vào. Đảo nhẹ, nêm gia vị theo khẩu vị.",
      "Kiểm tra món ăn chín đều. Chia vào hộp sạch và giữ nóng đến khi phát.",
    ],
  },
  {
    id: "r2",
    title: "Cải bó xôi xào nấm",
    emoji: "🥗",
    minutes: 30,
    tags: ["Món chay", "Ít dầu"],
    ingredients: [
      { name: "Cải bó xôi", amount: 6, unit: "kg" },
      { name: "Nấm", amount: 3, unit: "kg" },
      { name: "Cà rốt", amount: 2, unit: "kg" },
    ],
    steps: [
      "Sơ chế rau, nấm và cà rốt, cắt vừa ăn.",
      "Làm nóng chảo, xào cà rốt và nấm trước.",
      "Cho cải vào, đảo nhanh, nêm vừa ăn.",
      "Chia suất và bảo quản đúng cách trước khi trao.",
    ],
  },
  {
    id: "r3",
    title: "Cháo cải bó xôi đậu xanh",
    emoji: "🍲",
    minutes: 60,
    tags: ["Dễ tiêu hóa", "Tiết kiệm"],
    ingredients: [
      { name: "Gạo", amount: 5, unit: "kg" },
      { name: "Cải bó xôi", amount: 3, unit: "kg" },
      { name: "Đậu xanh", amount: 2, unit: "kg" },
    ],
    steps: [
      "Vo gạo, ngâm đậu xanh và rửa sạch cải.",
      "Nấu gạo cùng đậu xanh đến khi nở mềm.",
      "Thêm cải cắt nhỏ, nấu chín và nêm nhẹ.",
      "Chia cháo vào hộp sạch, giữ nóng trước khi trao.",
    ],
  },
];
export const money = (n: number) =>
  n === 0 ? "Miễn phí" : `${n.toLocaleString("vi-VN")}đ`;
