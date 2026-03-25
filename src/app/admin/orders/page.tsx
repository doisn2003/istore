'use client';
import { useState } from 'react';
import { orders, formatVND, type Order, type OrderStatus } from '@/lib/adminMockData';
import { Search, Package, Truck, CheckCircle2, XCircle, Eye, X, Printer } from 'lucide-react';

const STATUSES: { key: OrderStatus; label: string; color: string; icon: React.ElementType }[] = [
  { key: 'new',        label: 'Mới',          color: 'bg-blue-100 text-blue-700 border-blue-200',      icon: Package },
  { key: 'confirmed',  label: 'Đã chốt',      color: 'bg-purple-100 text-purple-700 border-purple-200', icon: CheckCircle2 },
  { key: 'processing', label: 'Đang xử lý',   color: 'bg-yellow-100 text-yellow-700 border-yellow-200', icon: Package },
  { key: 'shipping',   label: 'Đang giao',    color: 'bg-orange-100 text-orange-700 border-orange-200', icon: Truck },
  { key: 'done',       label: 'Hoàn thành',   color: 'bg-green-100 text-green-700 border-green-200',    icon: CheckCircle2 },
  { key: 'returned',   label: 'Đổi trả',      color: 'bg-red-100 text-red-700 border-red-200',          icon: XCircle },
];

const channelLabel: Record<string, string> = {
  direct: 'Trực tiếp', facebook: 'Facebook', tiktok: 'TikTok', website: 'Website'
};

export default function OrdersPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [data, setData] = useState<Order[]>(orders);

  const filtered = data.filter(o => {
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.name.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.phone.includes(search);
    const matchStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  function updateStatus(id: string, newStatus: OrderStatus) {
    setData(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
    if (selectedOrder?.id === id) setSelectedOrder(prev => prev ? { ...prev, status: newStatus } : null);
  }

  const statusCount = (key: OrderStatus) => data.filter(o => o.status === key).length;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Đơn hàng</h1>
          <p className="text-sm text-gray-500">{data.length} đơn tổng · {statusCount('new')} đơn mới cần xử lý</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm">
          + Tạo đơn
        </button>
      </div>

      {/* Status tabs */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setStatusFilter('all')}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${statusFilter === 'all' ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}
        >
          Tất cả ({data.length})
        </button>
        {STATUSES.map(s => (
          <button
            key={s.key}
            onClick={() => setStatusFilter(s.key)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${statusFilter === s.key ? 'bg-gray-900 text-white border-gray-900' : `bg-white border-gray-200 hover:border-gray-400 text-gray-600`}`}
          >
            {s.label} ({statusCount(s.key)})
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 flex items-center gap-3">
        <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
        <input
          className="flex-1 text-sm focus:outline-none"
          placeholder="Tìm theo mã đơn, tên khách, SĐT..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-500 border-b border-gray-100">
                <th className="text-left px-5 py-3 font-semibold">Mã đơn</th>
                <th className="text-left px-5 py-3 font-semibold">Khách hàng</th>
                <th className="text-left px-5 py-3 font-semibold hidden md:table-cell">Sản phẩm</th>
                <th className="text-left px-5 py-3 font-semibold hidden sm:table-cell">Kênh</th>
                <th className="text-left px-5 py-3 font-semibold">Tổng tiền</th>
                <th className="text-left px-5 py-3 font-semibold">Trạng thái</th>
                <th className="px-5 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(order => {
                const s = STATUSES.find(x => x.key === order.status)!;
                return (
                  <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="font-mono text-xs font-bold text-gray-700">{order.id}</div>
                      <div className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString('vi-VN')}</div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="font-semibold text-gray-900 text-sm">{order.customer.name}</div>
                      <div className="text-xs text-gray-400">{order.customer.phone}</div>
                    </td>
                    <td className="px-5 py-3 hidden md:table-cell text-xs text-gray-600">
                      {order.items.map(i => <div key={i.productId}>{i.model}</div>)}
                    </td>
                    <td className="px-5 py-3 hidden sm:table-cell">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{channelLabel[order.channel]}</span>
                    </td>
                    <td className="px-5 py-3 font-bold text-gray-900">{formatVND(order.total)}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${s.color}`}>{s.label}</span>
                    </td>
                    <td className="px-5 py-3">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500 hover:text-blue-700 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="text-center py-12 text-gray-400">Không tìm thấy đơn hàng nào.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-bold text-gray-900">{selectedOrder.id}</h2>
                <div className="text-xs text-gray-400">{new Date(selectedOrder.createdAt).toLocaleString('vi-VN')}</div>
              </div>
              <button onClick={() => setSelectedOrder(null)}>
                <X className="w-5 h-5 text-gray-400 hover:text-gray-600" />
              </button>
            </div>

            {/* Customer */}
            <div className="bg-gray-50 rounded-xl p-4 mb-4 space-y-1">
              <div className="font-semibold text-gray-900">{selectedOrder.customer.name}</div>
              <div className="text-sm text-gray-500">{selectedOrder.customer.phone}</div>
              <div className="text-sm text-gray-500">{selectedOrder.customer.address}</div>
            </div>

            {/* Items */}
            <div className="space-y-2 mb-4">
              {selectedOrder.items.map(item => (
                <div key={item.productId} className="flex items-center justify-between py-2 border-b border-gray-100">
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{item.model}</div>
                    <div className="text-xs text-gray-400 font-mono">IMEI: {item.imei}</div>
                  </div>
                  <div className="font-bold text-gray-900">{formatVND(item.price)}</div>
                </div>
              ))}
              <div className="flex justify-between pt-2">
                <span className="font-bold text-gray-900">Tổng</span>
                <span className="font-bold text-blue-600 text-lg">{formatVND(selectedOrder.total)}</span>
              </div>
            </div>

            {/* Shipping */}
            {selectedOrder.shippingCode && (
              <div className="bg-orange-50 border border-orange-100 rounded-xl p-3 mb-4">
                <div className="text-xs text-orange-600 font-semibold mb-1">Thông tin giao hàng</div>
                <div className="text-sm font-mono text-gray-800">{selectedOrder.shippingProvider}: {selectedOrder.shippingCode}</div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-2">
              {selectedOrder.status === 'new' && (
                <button onClick={() => updateStatus(selectedOrder.id, 'confirmed')}
                  className="flex-1 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors">
                  ✅ Chốt đơn
                </button>
              )}
              {selectedOrder.status === 'confirmed' && (
                <button onClick={() => updateStatus(selectedOrder.id, 'processing')}
                  className="flex-1 py-2 bg-yellow-500 text-white rounded-xl text-sm font-semibold hover:bg-yellow-600 transition-colors">
                  📦 Bắt đầu xử lý
                </button>
              )}
              {selectedOrder.status === 'processing' && (
                <button onClick={() => updateStatus(selectedOrder.id, 'shipping')}
                  className="flex-1 py-2 bg-orange-500 text-white rounded-xl text-sm font-semibold hover:bg-orange-600 transition-colors">
                  🚚 Giao hàng
                </button>
              )}
              {selectedOrder.status === 'shipping' && (
                <button onClick={() => updateStatus(selectedOrder.id, 'done')}
                  className="flex-1 py-2 bg-green-600 text-white rounded-xl text-sm font-semibold hover:bg-green-700 transition-colors">
                  ✔️ Hoàn thành
                </button>
              )}
              <button className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                <Printer className="w-4 h-4" /> Xuất HĐ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
