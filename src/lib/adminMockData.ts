// ===================== MOCK DATA for Admin Dashboard =====================

// ---- KPI Stats ----
export const kpiStats = {
  revenueToday: 145_000_000,
  newOrders: 12,
  totalInventory: 87,
  pendingOrders: 5,
  revenueChangePct: +18.4,
  ordersChangePct: +6.2,
  inventoryChangePct: -3.1,
  pendingChangePct: +2,
};

// ---- Revenue 7 days ----
export const revenueChart = [
  { date: '19/3', revenue: 89_500_000, orders: 3, profit: 12_000_000 },
  { date: '20/3', revenue: 112_000_000, orders: 5, profit: 22_400_000 },
  { date: '21/3', revenue: 67_000_000, orders: 2, profit: 10_050_000 },
  { date: '22/3', revenue: 198_000_000, orders: 8, profit: 39_600_000 },
  { date: '23/3', revenue: 134_500_000, orders: 6, profit: 26_900_000 },
  { date: '24/3', revenue: 215_000_000, orders: 9, profit: 43_000_000 },
  { date: '25/3', revenue: 145_000_000, orders: 12, profit: 29_000_000 },
];

// ---- Products / Inventory ----
export type ProductQuality = 'New Seal' | 'LikeNew 99%' | '98%' | '97%' | '95%';
export type ProductStatus = 'in_stock' | 'reserved' | 'sold';

export type Product = {
  id: string;
  model: string;
  storage: string;
  color: string;
  imei: string;
  quality: ProductQuality;
  status: ProductStatus;
  buyPrice: number;
  sellPrice: number;
  importDate: string;
  importDoc: string;
};

export const products: Product[] = [
  { id: 'P001', model: 'iPhone 15 Pro Max', storage: '256GB', color: 'Titan Tự Nhiên',   imei: '358297412683741', quality: 'LikeNew 99%', status: 'in_stock',  buyPrice: 22_000_000, sellPrice: 29_990_000, importDate: '2024-03-10', importDoc: 'invoice_p001.pdf' },
  { id: 'P002', model: 'iPhone 15 Pro Max', storage: '512GB', color: 'Titan Đen',        imei: '358297412683742', quality: 'New Seal',    status: 'in_stock',  buyPrice: 25_000_000, sellPrice: 33_990_000, importDate: '2024-03-12', importDoc: 'invoice_p002.pdf' },
  { id: 'P003', model: 'iPhone 15 Pro',     storage: '128GB', color: 'Titan Xanh',       imei: '358297412683743', quality: '98%',         status: 'reserved',  buyPrice: 17_500_000, sellPrice: 24_990_000, importDate: '2024-03-08', importDoc: 'invoice_p003.pdf' },
  { id: 'P004', model: 'iPhone 14 Pro Max', storage: '256GB', color: 'Tím Đậm',          imei: '358297412683744', quality: 'LikeNew 99%', status: 'in_stock',  buyPrice: 15_500_000, sellPrice: 22_190_000, importDate: '2024-03-05', importDoc: 'invoice_p004.pdf' },
  { id: 'P005', model: 'iPhone 14 Pro',     storage: '128GB', color: 'Vàng Gold',        imei: '358297412683745', quality: '97%',         status: 'sold',      buyPrice: 13_000_000, sellPrice: 18_990_000, importDate: '2024-02-28', importDoc: 'invoice_p005.pdf' },
  { id: 'P006', model: 'iPhone 13',          storage: '128GB', color: 'Trắng',            imei: '358297412683746', quality: '95%',         status: 'in_stock',  buyPrice:  9_000_000, sellPrice: 13_590_000, importDate: '2024-02-20', importDoc: 'invoice_p006.pdf' },
  { id: 'P007', model: 'iPad Pro M4',        storage: '256GB', color: 'Space Gray',       imei: '358297412683747', quality: 'New Seal',    status: 'in_stock',  buyPrice: 28_000_000, sellPrice: 37_990_000, importDate: '2024-03-15', importDoc: 'invoice_p007.pdf' },
  { id: 'P008', model: 'iPad Air M2',        storage: '256GB', color: 'Xanh Dương',       imei: '358297412683748', quality: 'LikeNew 99%', status: 'reserved',  buyPrice: 15_000_000, sellPrice: 21_490_000, importDate: '2024-03-11', importDoc: 'invoice_p008.pdf' },
  { id: 'P009', model: 'iPhone 15 Plus',     storage: '256GB', color: 'Hồng',             imei: '358297412683749', quality: '98%',         status: 'in_stock',  buyPrice: 16_000_000, sellPrice: 22_490_000, importDate: '2024-03-09', importDoc: 'invoice_p009.pdf' },
  { id: 'P010', model: 'iPhone 12 Pro Max',  storage: '256GB', color: 'Pacific Blue',     imei: '358297412683750', quality: '95%',         status: 'in_stock',  buyPrice:  8_000_000, sellPrice: 11_890_000, importDate: '2024-02-15', importDoc: 'invoice_p010.pdf' },
];

// ---- Orders ----
export type OrderStatus = 'new' | 'confirmed' | 'processing' | 'shipping' | 'done' | 'returned';
export type SalesChannel = 'direct' | 'facebook' | 'tiktok' | 'website';

export type Order = {
  id: string;
  customer: { name: string; phone: string; address: string };
  items: { productId: string; model: string; imei: string; price: number }[];
  total: number;
  status: OrderStatus;
  channel: SalesChannel;
  shippingCode?: string;
  shippingProvider?: 'GHN' | 'GHTK' | 'VTP';
  invoiceId?: string;
  createdAt: string;
};

export const orders: Order[] = [
  {
    id: 'ORD-2024-001', status: 'done', channel: 'facebook', createdAt: '2024-03-25T08:15:00',
    customer: { name: 'Nguyễn Văn An', phone: '0912 345 678', address: '12 Lê Lợi, Q1, TP.HCM' },
    items: [{ productId: 'P005', model: 'iPhone 14 Pro 128GB', imei: '358297412683745', price: 18_990_000 }],
    total: 18_990_000, shippingCode: 'GHN-123456', shippingProvider: 'GHN', invoiceId: 'INV-2024-001',
  },
  {
    id: 'ORD-2024-002', status: 'shipping', channel: 'website', createdAt: '2024-03-25T09:30:00',
    customer: { name: 'Trần Thị Bình', phone: '0987 654 321', address: '45 Nguyễn Huệ, Q1, TP.HCM' },
    items: [{ productId: 'P001', model: 'iPhone 15 Pro Max 256GB', imei: '358297412683741', price: 29_990_000 }],
    total: 29_990_000, shippingCode: 'GHTK-789012', shippingProvider: 'GHTK',
  },
  {
    id: 'ORD-2024-003', status: 'processing', channel: 'tiktok', createdAt: '2024-03-25T10:00:00',
    customer: { name: 'Lê Minh Châu', phone: '0901 111 222', address: '78 Đinh Tiên Hoàng, Bình Thạnh' },
    items: [
      { productId: 'P009', model: 'iPhone 15 Plus 256GB', imei: '358297412683749', price: 22_490_000 },
    ],
    total: 22_490_000,
  },
  {
    id: 'ORD-2024-004', status: 'confirmed', channel: 'direct', createdAt: '2024-03-25T11:20:00',
    customer: { name: 'Phạm Tuấn Dũng', phone: '0909 333 444', address: 'Đến cửa hàng trực tiếp' },
    items: [
      { productId: 'P002', model: 'iPhone 15 Pro Max 512GB', imei: '358297412683742', price: 33_990_000 },
      { productId: 'P007', model: 'iPad Pro M4 256GB', imei: '358297412683747', price: 37_990_000 },
    ],
    total: 71_980_000,
  },
  {
    id: 'ORD-2024-005', status: 'new', channel: 'facebook', createdAt: '2024-03-25T12:05:00',
    customer: { name: 'Hoàng Thị Lan', phone: '0912 555 666', address: '5 Trần Hưng Đạo, Q5' },
    items: [{ productId: 'P004', model: 'iPhone 14 Pro Max 256GB', imei: '358297412683744', price: 22_190_000 }],
    total: 22_190_000,
  },
  {
    id: 'ORD-2024-006', status: 'new', channel: 'tiktok', createdAt: '2024-03-25T12:45:00',
    customer: { name: 'Vũ Công Bảo', phone: '0923 777 888', address: '99 Cách Mạng Tháng 8, Q3' },
    items: [{ productId: 'P006', model: 'iPhone 13 128GB', imei: '358297412683746', price: 13_590_000 }],
    total: 13_590_000,
  },
  {
    id: 'ORD-2024-007', status: 'returned', channel: 'website', createdAt: '2024-03-20T09:00:00',
    customer: { name: 'Đinh Hải Nam', phone: '0934 999 000', address: '23 Hoàng Văn Thụ, Phú Nhuận' },
    items: [{ productId: 'P003', model: 'iPhone 15 Pro 128GB', imei: '358297412683743', price: 24_990_000 }],
    total: 24_990_000, invoiceId: 'INV-2024-007',
  },
];

// ---- Finance / Transactions ----
export type TransactionCategory = 'product_sale' | 'import_cost' | 'shipping' | 'marketing' | 'other';

export type Transaction = {
  id: string;
  date: string;
  type: 'income' | 'expense';
  category: TransactionCategory;
  description: string;
  amount: number;
  relatedOrderId?: string;
};

export const transactions: Transaction[] = [
  { id: 'T001', date: '2024-03-25', type: 'income',  category: 'product_sale', description: 'Bán iPhone 14 Pro 128GB',           amount: 18_990_000, relatedOrderId: 'ORD-2024-001' },
  { id: 'T002', date: '2024-03-24', type: 'income',  category: 'product_sale', description: 'Bán iPhone 15 Pro Max 512GB',        amount: 33_990_000, relatedOrderId: 'ORD-2024-004' },
  { id: 'T003', date: '2024-03-24', type: 'expense', category: 'import_cost',  description: 'Nhập 2 iPhone 15 Pro Max',           amount: 47_000_000 },
  { id: 'T004', date: '2024-03-23', type: 'income',  category: 'product_sale', description: 'Bán iPad Pro M4 + iPhone 15 Pro Max', amount: 71_980_000, relatedOrderId: 'ORD-2024-004' },
  { id: 'T005', date: '2024-03-23', type: 'expense', category: 'shipping',     description: 'Phí giao hàng GHN tháng 3',          amount: 850_000 },
  { id: 'T006', date: '2024-03-22', type: 'expense', category: 'marketing',    description: 'Chạy quảng cáo Facebook tháng 3',    amount: 2_000_000 },
  { id: 'T007', date: '2024-03-21', type: 'income',  category: 'product_sale', description: 'Bán iPhone 15 Plus 256GB',           amount: 22_490_000, relatedOrderId: 'ORD-2024-003' },
  { id: 'T008', date: '2024-03-20', type: 'expense', category: 'import_cost',  description: 'Nhập iPad Pro M4 + iPad Air M2',     amount: 43_000_000 },
  { id: 'T009', date: '2024-03-19', type: 'income',  category: 'product_sale', description: 'Bán iPhone 13 128GB',                amount: 13_590_000, relatedOrderId: 'ORD-2024-006' },
  { id: 'T010', date: '2024-03-18', type: 'expense', category: 'other',        description: 'Chi phí văn phòng tháng 3',          amount: 1_500_000 },
];

// ---- Invoices ----
export type Invoice = {
  id: string;
  orderId: string;
  customer: string;
  date: string;
  total: number;
  taxAmount: number;
  status: 'issued' | 'paid' | 'voided';
};

export const invoices: Invoice[] = [
  { id: 'INV-2024-001', orderId: 'ORD-2024-001', customer: 'Nguyễn Văn An',   date: '2024-03-25', total: 18_990_000, taxAmount: 1_726_000, status: 'paid' },
  { id: 'INV-2024-002', orderId: 'ORD-2024-004', customer: 'Phạm Tuấn Dũng',  date: '2024-03-24', total: 71_980_000, taxAmount: 6_543_000, status: 'paid' },
  { id: 'INV-2024-003', orderId: 'ORD-2024-003', customer: 'Lê Minh Châu',    date: '2024-03-23', total: 22_490_000, taxAmount: 2_044_000, status: 'issued' },
  { id: 'INV-2024-004', orderId: 'ORD-2024-006', customer: 'Vũ Công Bảo',     date: '2024-03-21', total: 13_590_000, taxAmount: 1_235_000, status: 'paid' },
  { id: 'INV-2024-005', orderId: 'ORD-2024-007', customer: 'Đinh Hải Nam',    date: '2024-03-20', total: 24_990_000, taxAmount: 2_272_000, status: 'voided' },
];

// ---- Statistics ----
export const revenueByDay = [
  { date: 'T3/1',  revenue: 45_000_000, orders: 2, profit: 9_000_000  },
  { date: 'T3/5',  revenue: 89_500_000, orders: 4, profit: 17_900_000 },
  { date: 'T3/8',  revenue: 134_000_000,orders: 5, profit: 26_800_000 },
  { date: 'T3/10', revenue: 198_000_000,orders: 8, profit: 39_600_000 },
  { date: 'T3/12', revenue: 112_000_000,orders: 4, profit: 22_400_000 },
  { date: 'T3/15', revenue: 267_000_000,orders: 9, profit: 53_400_000 },
  { date: 'T3/18', revenue: 89_000_000, orders: 3, profit: 17_800_000 },
  { date: 'T3/20', revenue: 321_000_000,orders: 11,profit: 64_200_000 },
  { date: 'T3/22', revenue: 178_000_000,orders: 7, profit: 35_600_000 },
  { date: 'T3/25', revenue: 145_000_000,orders: 12,profit: 29_000_000 },
];

export const revenueByProduct = [
  { model: 'iPhone 15 Pro Max', unitsSold: 12, revenue: 359_880_000, profit: 95_760_000 },
  { model: 'iPhone 14 Pro Max', unitsSold: 8,  revenue: 177_520_000, profit: 52_000_000 },
  { model: 'iPad Pro M4',       unitsSold: 5,  revenue: 189_950_000, profit: 49_950_000 },
  { model: 'iPhone 15 Pro',     unitsSold: 9,  revenue: 224_910_000, profit: 65_700_000 },
  { model: 'iPhone 14 Pro',     unitsSold: 7,  revenue: 132_930_000, profit: 41_300_000 },
  { model: 'iPhone 13',         unitsSold: 10, revenue: 135_900_000, profit: 46_500_000 },
];

export const salesByChannel = [
  { channel: 'Facebook',  orders: 45, percent: 38, revenue: 512_000_000, color: '#3B82F6' },
  { channel: 'TikTok',    orders: 28, percent: 24, revenue: 318_000_000, color: '#8B5CF6' },
  { channel: 'Website',   orders: 22, percent: 18, revenue: 249_000_000, color: '#10B981' },
  { channel: 'Trực tiếp', orders: 23, percent: 20, revenue: 276_000_000, color: '#F59E0B' },
];

// ---- Warranty ----
export type WarrantyStatus = 'active' | 'claimed' | 'in_repair' | 'waiting_parts' | 'completed' | 'exchanged';

export type WarrantyClaim = {
  id: string;
  orderId: string;
  imei: string;
  customer: { name: string; phone: string };
  model: string;
  purchaseDate: string;
  warrantyExpiry: string;
  status: WarrantyStatus;
  claimDate?: string;
  claimReason?: string;
  resolution?: string;
};

export const warrantyClaims: WarrantyClaim[] = [
  {
    id: 'W001', orderId: 'ORD-2024-001', imei: '358297412683745',
    customer: { name: 'Nguyễn Văn An', phone: '0912 345 678' },
    model: 'iPhone 14 Pro 128GB', purchaseDate: '2024-01-15', warrantyExpiry: '2025-01-15', status: 'active',
  },
  {
    id: 'W002', orderId: 'ORD-2024-002', imei: '358297412683741',
    customer: { name: 'Trần Thị Bình', phone: '0987 654 321' },
    model: 'iPhone 15 Pro Max 256GB', purchaseDate: '2024-02-10', warrantyExpiry: '2025-02-10',
    status: 'in_repair', claimDate: '2024-03-20', claimReason: 'Màn hình bị sọc sau khi rớt nhẹ',
  },
  {
    id: 'W003', orderId: 'ORD-2024-003', imei: '358297412683746',
    customer: { name: 'Đinh Hải Nam', phone: '0934 999 000' },
    model: 'iPhone 13 128GB', purchaseDate: '2023-08-05', warrantyExpiry: '2024-08-05',
    status: 'completed', claimDate: '2024-03-10', claimReason: 'Pin chai, sạc không vào',
    resolution: 'Đã thay pin mới, bảo hành pin 3 tháng',
  },
  {
    id: 'W004', orderId: 'ORD-2024-004', imei: '358297412683742',
    customer: { name: 'Phạm Tuấn Dũng', phone: '0909 333 444' },
    model: 'iPhone 15 Pro Max 512GB', purchaseDate: '2024-03-24', warrantyExpiry: '2025-03-24', status: 'active',
  },
  {
    id: 'W005', orderId: 'ORD-2024-007', imei: '358297412683743',
    customer: { name: 'Hoàng Thị Lan', phone: '0912 555 666' },
    model: 'iPhone 15 Pro 128GB', purchaseDate: '2023-12-01', warrantyExpiry: '2024-12-01',
    status: 'waiting_parts', claimDate: '2024-03-15', claimReason: 'Camera sau mờ, lỗi phần cứng',
  },
  {
    id: 'W006', orderId: 'ORD-2024-005', imei: '358297412683748',
    customer: { name: 'Vũ Công Bảo', phone: '0923 777 888' },
    model: 'iPad Air M2 256GB', purchaseDate: '2023-06-10', warrantyExpiry: '2024-06-10',
    status: 'exchanged', claimDate: '2024-03-01', claimReason: 'Lỗi bo mạch, không thể sửa',
    resolution: 'Đã đổi máy mới cùng dòng (iPad Air M2)',
  },
];

// ---- Helper: format VNĐ ----
export function formatVND(amount: number) {
  return new Intl.NumberFormat('vi-VN').format(amount) + '₫';
}
