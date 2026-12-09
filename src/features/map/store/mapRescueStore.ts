import { create } from 'zustand';
import { BatchUnit, FoodBatch, FoodCategory, Reservation } from '../../../shared/types';

export type AudienceFilter = 'all' | 'students_workers' | 'shelter';
export type SortOption = 'nearest' | 'expiring' | 'most_qty';

export interface MapFilterState {
  searchQuery: string;
  radiusKm: number; // 1, 2, 3, 5, 8, 15, 50 (Toàn thành phố)
  categories: FoodCategory[];
  onlyUrgent24h: boolean;
  onlyInStock: boolean;
  onlyOpenNow: boolean;
  audience: AudienceFilter;
  sortBy: SortOption;
}

export interface RescueBatchItem extends FoodBatch {
  distanceMeters: number;
  walkMinutes: number;
  expiresInLabel: string;
  rating: number;
  ratingCountLabel: string;
  organizationTag: string;
  ecoFriendlyNote?: string;
  isClusterHighlight?: boolean;
  mapX: number; // percentage 0..100 for interactive map layout
  mapY: number; // percentage 0..100
  deliveredCount: number;
  reservedCount: number;
  contactCount: number;
}

export interface HandoverLogItem {
  id: string;
  batchId: string;
  receiverName: string;
  receiverNote?: string;
  timeLabel: string;
  quantity: number;
  unitLabel: string;
  handshakeCode: string;
  methodLabel: string;
  status: 'verified' | 'pending';
}

export interface PinBatchDraft {
  latitude: number;
  longitude: number;
  address: string;
  district: string;
  locationNotes: string;
  title: string;
  description: string;
  category: FoodCategory;
  quantityTotal: number;
  unit: BatchUnit;
  pickupDate: string;
  pickupStartTime: string;
  pickupEndTime: string;
  storageNotes: string;
  images: string[];
}

interface MapRescueState {
  batches: RescueBatchItem[];
  reservations: Reservation[];
  handoverLogs: HandoverLogItem[];
  filter: MapFilterState;
  draft: PinBatchDraft;
  notifyOnNewBatch: boolean;

  setSearchQuery: (q: string) => void;
  setRadiusKm: (km: number) => void;
  toggleCategory: (cat: FoodCategory) => void;
  clearCategories: () => void;
  setFilterPartial: (partial: Partial<MapFilterState>) => void;
  resetFilter: () => void;
  setNotifyOnNewBatch: (v: boolean) => void;

  updateDraft: (partial: Partial<PinBatchDraft>) => void;
  resetDraft: () => void;
  publishDraftBatch: () => RescueBatchItem;

  updateBatch: (id: string, partial: Partial<RescueBatchItem>) => void;
  deleteBatch: (id: string) => void;

  reserveBatch: (params: {
    batchId: string;
    quantity: number;
    pickupSlot: string;
    receiverName: string;
    receiverPhone: string;
    bringOwnBag: boolean;
  }) => Reservation;

  verifyHandoverByPin: (pin: string) => {
    ok: boolean;
    reservation?: Reservation;
    batch?: RescueBatchItem;
    reason?: 'expired' | 'used' | 'not_found';
  };
}

const DEFAULT_FILTER: MapFilterState = {
  searchQuery: '',
  radiusKm: 3,
  categories: [],
  onlyUrgent24h: false,
  onlyInStock: true,
  onlyOpenNow: false,
  audience: 'all',
  sortBy: 'nearest',
};

const DEFAULT_DRAFT: PinBatchDraft = {
  latitude: 10.7758,
  longitude: 106.6889,
  address: '142 Nguyễn Thị Minh Khai',
  district: 'Phường Võ Thị Sáu, Quận 3, TP. Hồ Chí Minh',
  locationNotes: 'Mặt tiền dễ đỗ xe',
  title: '45kg Rau Củ Hỗn Hợp & Trái Cây Tươi Trong Ngày',
  description: 'Rau củ hữu cơ, cải thìa, cà rốt & quả bưởi tươi thu hoạch trong ngày.',
  category: 'produce',
  quantityTotal: 45,
  unit: 'kg',
  pickupDate: 'Hôm nay',
  pickupStartTime: '14:00',
  pickupEndTime: '17:30',
  storageNotes: 'Vui lòng tự mang theo túi đựng hoặc thùng xốp để giữ độ tươi.',
  images: [],
};

export const STITCH_IMAGES = {
  produce:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAWieXHZg_vkfnU1HlgotKwMjKUj0i5hqi6jTeqyFCtXAhuIw6vts8KMhwkSpcFMCPmKvA--uYGlc86aGh0OyZ2O0uhstjKLyZq-B_-NCp6JFl3R6zwTgCqVBsemS7RdhqYRd5Bst9Xv8GOzEqabCbrr9uGdvOlrD_49bs-F6IR8xPh19egEvEBTpDEi2SKOFiESlgCr-VuS1x7dDLjVordDl_brIkGJzAOwO8Uw4Q',
  cooked_meal:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAwKd5rlAfcFcrTo5hxH5Au_tll66iy7ZTuIHCN5tz1Y36We9svZrYrbmrVhYtdQsjr0BRhK_bHC_LRIa-IYvdO3f5iQYU-wzGuBTQL6OJqfm-Np948we4ClK4snj8o4ziXjnYXNJPTWkTjTAGedGLlllcgrbiIC5JsHENXnm2FQQIdcdBI38LWEBdhlVJok0hvKkx2UPyuBMjo676x0Gvj6IzWSj2ygiHrCj8SnXY',
  dry_goods:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAMj4PYBDnIKkONXFi0cDnKvbFuL0s6Lqdmh0bFiEBvUHs8SJTvexv97tjmVqZpQ6rphulQMKFyDfX_PjPIlpLeOPKGrjre_ca3YZQhrSyTlNvFs9N6PoBBIlpjpldLdlb2f4lib5POCCGXmFW7GRPHxnfPXsOOIsYHcHTKQbpjIlbV4Ge3vQ6FD23YADO8hmGwlholuNoqX1al9N-lylSHqZ_rYX6QVxX5Etc2boQ',
  fresh_raw:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBGJcZ6zvu19DqOHi1QwcW_D8nYhnKMLh8F8g4QvbroXJ9zTq4yPWxs8VTlvQzJ0Aq3rMsyNC-lLUzT8Vt2PBUeLAWcHc315bQyJGj9-zlJZ-1_LP1b3MP9k1YJWfq2guXre1X7v5Letxh2jXnDK8cixn-rMKc-b4LDNIcNwhsqbwfycO2lZEuAtGaI8P6YoQWBiiDq47emcLhJxt8fePevZLi64FAVuqJz9uA_6HA',
};

const INITIAL_BATCHES: RescueBatchItem[] = [
  {
    id: 'batch-1',
    ownerId: 'owner-1',
    ownerName: 'Siêu thị Co.opmart Cống Quỳnh',
    ownerRole: 'merchant',
    title: '45kg Rau Củ Hỗn Hợp & Trái Cây Tươi',
    description: 'Rau củ hữu cơ, cải thìa, cà rốt & quả bưởi tươi',
    category: 'produce',
    quantityTotal: 60,
    quantityRemaining: 45,
    unit: 'kg',
    priceVnd: 0,
    images: [STITCH_IMAGES.produce],
    latitude: 10.7689,
    longitude: 106.6881,
    address: '189C Cống Quỳnh, P. Nguyễn Cư Trinh, Q.1',
    district: 'Quận 1',
    pickupDate: 'Hôm nay',
    pickupStartTime: '14:00',
    pickupEndTime: '17:30',
    isUrgent24h: true,
    storageNotes: 'Vui lòng tự mang theo túi đựng hoặc thùng xốp để giữ độ tươi của rau cải.',
    status: 'open',
    distanceMeters: 350,
    walkMinutes: 4,
    expiresInLabel: 'Hết hạn trong 3h',
    rating: 4.9,
    ratingCountLabel: '120+',
    organizationTag: 'Đối tác bảo trợ thực phẩm',
    ecoFriendlyNote: 'Túi giấy thân thiện môi trường',
    mapX: 20,
    mapY: 32,
    deliveredCount: 32,
    reservedCount: 5,
    contactCount: 3,
  },
  {
    id: 'batch-2',
    ownerId: 'owner-2',
    ownerName: 'Bếp Ăn Thiện Tâm',
    ownerRole: 'charity_kitchen',
    title: 'Bếp Ăn Thiện Tâm - Cơm Trưa 0 Đồng & Canh Rau Củ',
    description: 'Cơm trưa dinh dưỡng ấm nóng kèm canh rau củ thanh đạm',
    category: 'cooked_meal',
    quantityTotal: 150,
    quantityRemaining: 38,
    unit: 'suat',
    priceVnd: 0,
    images: [STITCH_IMAGES.cooked_meal],
    latitude: 10.7734,
    longitude: 106.6912,
    address: 'Số 68 Cách Mạng Tháng 8, Phường Võ Thị Sáu, Quận 3, TP.HCM',
    district: 'Quận 3',
    pickupDate: 'Hôm nay',
    pickupStartTime: '11:00',
    pickupEndTime: '13:30',
    isUrgent24h: true,
    storageNotes: 'Vui lòng mang theo hộp đựng cá nhân để cùng chung tay giảm thiểu rác thải nhựa.',
    status: 'open',
    distanceMeters: 420,
    walkMinutes: 5,
    expiresInLabel: 'Còn 90 phút',
    rating: 4.9,
    ratingCountLabel: '120+',
    organizationTag: 'CLB Tình Nguyện Sen Xanh',
    ecoFriendlyNote: 'Đã cứu 112 suất trưa nay',
    mapX: 60,
    mapY: 58,
    deliveredCount: 112,
    reservedCount: 8,
    contactCount: 6,
  },
  {
    id: 'batch-3',
    ownerId: 'owner-3',
    ownerName: 'Bếp Ăn Không Đồng',
    ownerRole: 'charity_kitchen',
    title: 'Bếp Ăn Không Đồng - 120 Suất Cơm Chay Trưa',
    description: 'Cơm chay thập cẩm, đậu hũ sốt cà & canh bí đỏ',
    category: 'cooked_meal',
    quantityTotal: 120,
    quantityRemaining: 42,
    unit: 'suat',
    priceVnd: 0,
    images: [STITCH_IMAGES.cooked_meal],
    latitude: 10.7758,
    longitude: 106.6889,
    address: '142 Nguyễn Thị Minh Khai, P.6, Q.3',
    district: 'Quận 3',
    pickupDate: 'Hôm nay',
    pickupStartTime: '11:00',
    pickupEndTime: '13:00',
    isUrgent24h: true,
    storageNotes: 'Đang mở cửa phát trực tiếp, xếp hàng trật tự.',
    status: 'open',
    distanceMeters: 350,
    walkMinutes: 4,
    expiresInLabel: 'CẤP THIẾT • Còn 2 giờ',
    rating: 4.8,
    ratingCountLabel: '95+',
    organizationTag: 'Bếp Cộng Đồng Q.3',
    mapX: 48,
    mapY: 42,
    deliveredCount: 78,
    reservedCount: 6,
    contactCount: 4,
  },
  {
    id: 'batch-4',
    ownerId: 'owner-4',
    ownerName: 'Cửa Hàng Organic Garden',
    ownerRole: 'merchant',
    title: 'Cửa Hàng Organic Garden - 35kg Rau Củ Hỗn Hợp',
    description: 'Bắp cải, cà chua, xà lách thủy canh tươi sạch',
    category: 'produce',
    quantityTotal: 35,
    quantityRemaining: 35,
    unit: 'kg',
    priceVnd: 0,
    images: [STITCH_IMAGES.produce],
    latitude: 10.7791,
    longitude: 106.6978,
    address: '88 Hai Bà Trưng, Bến Nghé, Q.1',
    district: 'Quận 1',
    pickupDate: 'Hôm nay',
    pickupStartTime: '14:30',
    pickupEndTime: '18:00',
    isUrgent24h: false,
    storageNotes: '4 TNV đã đăng ký nhận gom hàng.',
    status: 'open',
    distanceMeters: 650,
    walkMinutes: 8,
    expiresInLabel: 'Hạn 18:00 hôm nay',
    rating: 4.7,
    ratingCountLabel: '64',
    organizationTag: 'Organic Partner',
    mapX: 74,
    mapY: 30,
    deliveredCount: 0,
    reservedCount: 4,
    contactCount: 4,
  },
  {
    id: 'batch-5',
    ownerId: 'owner-5',
    ownerName: 'Tiệm Bánh Tous Les Jours',
    ownerRole: 'merchant',
    title: '32 Phần Bánh Ngọt & Bánh Mì Ngũ Cốc Tươi',
    description: 'Đóng gói kỹ lưỡng trong túi giấy bảo vệ môi trường',
    category: 'dry_goods',
    quantityTotal: 32,
    quantityRemaining: 6,
    unit: 'phan',
    priceVnd: 0,
    images: [STITCH_IMAGES.dry_goods],
    latitude: 10.7812,
    longitude: 106.6952,
    address: '180 Pasteur, P. Bến Nghé, Q.1',
    district: 'Quận 1',
    pickupDate: 'Hôm nay',
    pickupStartTime: '19:00',
    pickupEndTime: '21:00',
    isUrgent24h: true,
    storageNotes: 'Ưu tiên sinh viên và người lao động.',
    status: 'open',
    distanceMeters: 1100,
    walkMinutes: 13,
    expiresInLabel: 'Gấp thiết • Còn 45 phút',
    rating: 4.9,
    ratingCountLabel: '210+',
    organizationTag: 'Bakery Rescue',
    ecoFriendlyNote: 'Túi giấy tái chế',
    mapX: 82,
    mapY: 48,
    deliveredCount: 26,
    reservedCount: 2,
    contactCount: 5,
  },
  {
    id: 'batch-6',
    ownerId: 'owner-6',
    ownerName: 'Nông Trại Xanh Organic Hub',
    ownerRole: 'merchant',
    title: 'Gạo 25kg & Nông Sản Sạch',
    description: 'Gạo ST25 đóng bao 5kg, đậu xanh & bí đỏ',
    category: 'dry_goods',
    quantityTotal: 25,
    quantityRemaining: 25,
    unit: 'kg',
    priceVnd: 0,
    images: [STITCH_IMAGES.fresh_raw],
    latitude: 10.7662,
    longitude: 106.6835,
    address: '215 Nguyễn Văn Cừ, Q.5',
    district: 'Quận 5',
    pickupDate: 'Hôm nay',
    pickupStartTime: '13:00',
    pickupEndTime: '18:00',
    isUrgent24h: false,
    storageNotes: 'Phù hợp cho bếp thiện nguyện và hộ gia đình.',
    status: 'open',
    distanceMeters: 1450,
    walkMinutes: 17,
    expiresInLabel: 'Hôm nay',
    rating: 4.8,
    ratingCountLabel: '48',
    organizationTag: 'Nông sản sạch',
    mapX: 16,
    mapY: 74,
    deliveredCount: 0,
    reservedCount: 3,
    contactCount: 2,
  },
  {
    id: 'batch-7',
    ownerId: 'owner-7',
    ownerName: 'Bếp Chay Từ Tâm',
    ownerRole: 'charity_kitchen',
    title: '25 Phần Cháo Nấm Dinh Dưỡng',
    description: 'Cháo nấm đông cô nóng hổi cho người cao tuổi & bệnh nhân',
    category: 'cooked_meal',
    quantityTotal: 25,
    quantityRemaining: 25,
    unit: 'phan',
    priceVnd: 0,
    images: [STITCH_IMAGES.cooked_meal],
    latitude: 10.7854,
    longitude: 106.6871,
    address: '102 Nam Kỳ Khởi Nghĩa, P.7, Q.3',
    district: 'Quận 3',
    pickupDate: 'Hôm nay',
    pickupStartTime: '15:00',
    pickupEndTime: '18:00',
    isUrgent24h: false,
    storageNotes: 'Có sẵn hộp giấy sinh học.',
    status: 'open',
    distanceMeters: 2200,
    walkMinutes: 25,
    expiresInLabel: 'Đến 18:00',
    rating: 5.0,
    ratingCountLabel: '80+',
    organizationTag: 'Bếp Chay Từ Tâm',
    mapX: 44,
    mapY: 22,
    deliveredCount: 0,
    reservedCount: 1,
    contactCount: 2,
  },
];

const INITIAL_RESERVATIONS: Reservation[] = [
  {
    id: 'res-demo-1',
    ticketCode: '#FD-89240',
    batchId: 'batch-2',
    receiverId: 'user-an',
    quantity: 1,
    pickupSlot: '11:15 - 11:45',
    qrPayload: 'OPTIMEAL|RES|#FD-89240|PIN:8924|BATCH:batch-2',
    pinCode: '8924',
    expiresAt: new Date(Date.now() + 38 * 60 * 1000).toISOString(),
    status: 'active',
  },
];

const INITIAL_LOGS: HandoverLogItem[] = [
  {
    id: 'log-1',
    batchId: 'batch-1',
    receiverName: 'Nguyễn Văn An',
    timeLabel: '11:32',
    quantity: 2,
    unitLabel: 'suất',
    handshakeCode: '#HS-99420',
    methodLabel: 'Xác thực mã QR thành công',
    status: 'verified',
  },
  {
    id: 'log-2',
    batchId: 'batch-1',
    receiverName: 'Trần Thị Mai',
    timeLabel: '11:25',
    quantity: 1,
    unitLabel: 'suất',
    handshakeCode: '#HS-99419',
    methodLabel: 'Xác thực mã PIN thủ công tại chỗ',
    status: 'verified',
  },
  {
    id: 'log-3',
    batchId: 'batch-1',
    receiverName: 'Bác Lê Văn Tám',
    receiverNote: 'Hộ khó khăn',
    timeLabel: '11:18',
    quantity: 2,
    unitLabel: 'suất',
    handshakeCode: '#HS-99415',
    methodLabel: 'Tình nguyện viên trực quầy bảo lãnh',
    status: 'verified',
  },
];

export const useMapRescueStore = create<MapRescueState>((set, get) => ({
  batches: INITIAL_BATCHES,
  reservations: INITIAL_RESERVATIONS,
  handoverLogs: INITIAL_LOGS,
  filter: DEFAULT_FILTER,
  draft: DEFAULT_DRAFT,
  notifyOnNewBatch: false,

  setSearchQuery: (searchQuery) =>
    set((s) => ({ filter: { ...s.filter, searchQuery } })),

  setRadiusKm: (radiusKm) =>
    set((s) => ({ filter: { ...s.filter, radiusKm } })),

  toggleCategory: (cat) =>
    set((s) => {
      const exists = s.filter.categories.includes(cat);
      return {
        filter: {
          ...s.filter,
          categories: exists
            ? s.filter.categories.filter((c) => c !== cat)
            : [...s.filter.categories, cat],
        },
      };
    }),

  clearCategories: () =>
    set((s) => ({ filter: { ...s.filter, categories: [] } })),

  setFilterPartial: (partial) =>
    set((s) => ({ filter: { ...s.filter, ...partial } })),

  resetFilter: () => set({ filter: DEFAULT_FILTER }),

  setNotifyOnNewBatch: (notifyOnNewBatch) => set({ notifyOnNewBatch }),

  updateDraft: (partial) =>
    set((s) => ({ draft: { ...s.draft, ...partial } })),

  resetDraft: () => set({ draft: DEFAULT_DRAFT }),

  publishDraftBatch: () => {
    const { draft } = get();
    const newBatch: RescueBatchItem = {
      id: `batch-${Date.now()}`,
      ownerId: 'current-user',
      ownerName: 'Điểm chia sẻ cộng đồng',
      ownerRole: 'individual',
      title: draft.title.trim() || 'Mẻ thực phẩm cứu trợ mới',
      description: draft.description.trim() || draft.storageNotes,
      category: draft.category,
      quantityTotal: draft.quantityTotal,
      quantityRemaining: draft.quantityTotal,
      unit: draft.unit,
      priceVnd: 0,
      images: draft.images,
      latitude: draft.latitude,
      longitude: draft.longitude,
      address: `${draft.address}, ${draft.district}`,
      district: draft.district.includes('Quận 1') ? 'Quận 1' : 'Quận 3',
      pickupDate: draft.pickupDate,
      pickupStartTime: draft.pickupStartTime,
      pickupEndTime: draft.pickupEndTime,
      isUrgent24h: true,
      storageNotes: draft.storageNotes || draft.locationNotes,
      status: 'open',
      distanceMeters: 280,
      walkMinutes: 3,
      expiresInLabel: `Hết hạn ${draft.pickupEndTime}`,
      rating: 5.0,
      ratingCountLabel: 'Mới',
      organizationTag: 'Thành viên Optimeal',
      mapX: 38,
      mapY: 48,
      deliveredCount: 0,
      reservedCount: 0,
      contactCount: 0,
    };
    set((s) => ({ batches: [newBatch, ...s.batches], draft: DEFAULT_DRAFT }));
    return newBatch;
  },

  updateBatch: (id, partial) =>
    set((s) => ({
      batches: s.batches.map((b) => (b.id === id ? { ...b, ...partial } : b)),
    })),

  deleteBatch: (id) =>
    set((s) => ({
      batches: s.batches.filter((b) => b.id !== id),
    })),

  reserveBatch: ({ batchId, quantity, pickupSlot }) => {
    const randomNum = Math.floor(10000 + Math.random() * 89999);
    const pin = String(Math.floor(1000 + Math.random() * 9000));
    const ticketCode = `#FD-${randomNum}`;
    const newRes: Reservation = {
      id: `res-${Date.now()}`,
      ticketCode,
      batchId,
      receiverId: 'user-current',
      quantity,
      pickupSlot,
      qrPayload: `OPTIMEAL|RES|${ticketCode}|PIN:${pin}|BATCH:${batchId}`,
      pinCode: pin,
      expiresAt: new Date(Date.now() + 40 * 60 * 1000).toISOString(),
      status: 'active',
    };
    set((s) => ({
      reservations: [newRes, ...s.reservations],
      batches: s.batches.map((b) =>
        b.id === batchId
          ? {
              ...b,
              quantityRemaining: Math.max(0, b.quantityRemaining - quantity),
              reservedCount: b.reservedCount + 1,
            }
          : b
      ),
    }));
    return newRes;
  },

  verifyHandoverByPin: (pin) => {
    const { reservations, batches } = get();
    const found = reservations.find((r) => r.pinCode === pin);
    if (!found) {
      return { ok: false, reason: 'not_found' };
    }
    if (found.status === 'handed_over') {
      return { ok: false, reservation: found, reason: 'used' };
    }
    if (found.status === 'expired') {
      return { ok: false, reservation: found, reason: 'expired' };
    }
    const handshakeCode = `#HS-${Math.floor(10000 + Math.random() * 89999)}`;
    const updatedRes: Reservation = {
      ...found,
      status: 'handed_over',
      handshakeCode,
      handedOverAt: new Date().toISOString(),
    };
    const batch = batches.find((b) => b.id === found.batchId);
    const newLog: HandoverLogItem = {
      id: `log-${Date.now()}`,
      batchId: found.batchId,
      receiverName: 'Nguyễn Văn An',
      timeLabel: 'Vừa xong',
      quantity: found.quantity,
      unitLabel: batch?.unit === 'kg' ? 'kg' : 'suất',
      handshakeCode,
      methodLabel: 'Xác thực mã PIN / QR thành công',
      status: 'verified',
    };
    set((s) => ({
      reservations: s.reservations.map((r) => (r.id === found.id ? updatedRes : r)),
      handoverLogs: [newLog, ...s.handoverLogs],
      batches: s.batches.map((b) =>
        b.id === found.batchId
          ? {
              ...b,
              deliveredCount: b.deliveredCount + found.quantity,
              reservedCount: Math.max(0, b.reservedCount - 1),
            }
          : b
      ),
    }));
    return { ok: true, reservation: updatedRes, batch };
  },
}));

export function getFilteredBatches(
  batches: RescueBatchItem[],
  filter: MapFilterState
): RescueBatchItem[] {
  const q = filter.searchQuery.trim().toLowerCase();
  const maxMeters = filter.radiusKm * 1000;

  const list = batches.filter((b) => {
    if (b.distanceMeters > maxMeters) return false;
    if (filter.onlyInStock && b.quantityRemaining <= 0) return false;
    if (filter.onlyUrgent24h && !b.isUrgent24h) return false;
    if (filter.categories.length > 0 && !filter.categories.includes(b.category)) {
      return false;
    }
    if (q) {
      const hay = `${b.title} ${b.ownerName} ${b.address} ${b.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (filter.sortBy === 'nearest') {
    return [...list].sort((a, b) => a.distanceMeters - b.distanceMeters);
  }
  if (filter.sortBy === 'expiring') {
    return [...list].sort((a, b) => Number(b.isUrgent24h) - Number(a.isUrgent24h));
  }
  return [...list].sort((a, b) => b.quantityRemaining - a.quantityRemaining);
}

export function formatCategoryLabel(cat: FoodCategory): string {
  switch (cat) {
    case 'produce':
      return 'Rau củ';
    case 'cooked_meal':
      return 'Cơm 0đ';
    case 'dry_goods':
      return 'Đồ khô';
    case 'fresh_raw':
      return 'Tươi sống';
  }
}

export function formatUnitLabel(unit: BatchUnit): string {
  switch (unit) {
    case 'suat':
      return 'suất';
    case 'phan':
      return 'phần';
    case 'kg':
      return 'kg';
    case 'thung':
      return 'thùng';
  }
}

export function formatDistance(meters: number): string {
  if (meters < 1000) return `${meters}m`;
  return `${(meters / 1000).toFixed(1)}km`;
}
