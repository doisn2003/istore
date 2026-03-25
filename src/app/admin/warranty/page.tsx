'use client';
import { useState } from 'react';
import { warrantyClaims, formatVND, type WarrantyClaim, type WarrantyStatus } from '@/lib/adminMockData';
import { Search, Plus, X, AlertTriangle } from 'lucide-react';

const statusConfig: Record<WarrantyStatus, { label: string; color: string }> = {
  active:        { label: 'Đang bảo hành', color: 'bg-green-100 text-green-700' },
  claimed:       { label: 'Đã tiếp nhận',  color: 'bg-blue-100 text-blue-700' },
  in_repair:     { label: 'Đang sửa',       color: 'bg-yellow-100 text-yellow-700' },
  waiting_parts: { label: 'Chờ linh kiện',  color: 'bg-orange-100 text-orange-700' },
  completed:     { label: 'Đã sửa xong',    color: 'bg-purple-100 text-purple-700' },
  exchanged:     { label: 'Đổi máy',        color: 'bg-pink-100 text-pink-700' },
};

function daysBetween(from: string, to: string) {
  return Math.ceil((new Date(to).getTime() - new Date(from).getTime()) / (1000 * 60 * 60 * 24));
}

function WarrantyBar({ purchaseDate, expiryDate }: { purchaseDate: string; expiryDate: string }) {
  const today = '2024-03-25';
  const total = daysBetween(purchaseDate, expiryDate);
  const used  = Math.min(daysBetween(purchaseDate, today), total);
  const pct   = Math.round((used / total) * 100);
  const remaining = Math.max(0, daysBetween(today, expiryDate));
  const expired = remaining === 0;
  return (
    <div className="w-full">
      <div className="flex justify-between text-xs mb-1">
        <span className={expired ? 'text-red-500 font-semibold' : 'text-gray-400'}>
          {expired ? 'Hết hạn' : `Còn ${remaining} ngày`}
        </span>
        <span className="text-gray-400">{expiryDate}</span>
      </div>
      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${pct >= 90 ? 'bg-red-500' : pct >= 70 ? 'bg-orange-400' : 'bg-green-500'}`}
          style={{ width: `${Math.min(pct, 100)}%` }}
        />
      </div>
    </div>
  );
}

export default function WarrantyPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<WarrantyStatus | 'all'>('all');
  const [selected, setSelected] = useState<WarrantyClaim | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const filtered = warrantyClaims.filter(w => {
    const matchSearch = w.model.toLowerCase().includes(search.toLowerCase()) ||
      w.customer.name.toLowerCase().includes(search.toLowerCase()) ||
      w.imei.includes(search);
    const matchStatus = statusFilter === 'all' || w.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const today = '2024-03-25';
  const expiringSoon = warrantyClaims.filter(w => {
    const remaining = daysBetween(today, w.warrantyExpiry);
    return remaining > 0 && remaining <= 30 && w.status === 'active';
  });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bảo hành & Đổi trả</h1>
          <p className="text-sm text-gray-500">{warrantyClaims.length} hồ sơ · {warrantyClaims.filter(w=>w.status==='in_repair'||w.status==='waiting_parts').length} đang xử lý</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" /> Tiếp nhận bảo hành
        </button>
      </div>

      {/* Expiring soon alert */}
      {expiringSoon.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-semibold text-orange-800">Bảo hành sắp hết hạn</div>
            <div className="text-xs text-orange-600 mt-1">
              {expiringSoon.map(w => `${w.customer.name} (${w.model})`).join(' · ')}
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-48">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Tìm model, IMEI, khách hàng..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value as WarrantyStatus | 'all')}
          className="px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">Tất cả trạng thái</option>
          {Object.entries(statusConfig).map(([k, v]) => (
            <option key={k} value={k}>{v.label}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-500 border-b border-gray-100">
                <th className="text-left px-5 py-3 font-semibold">Khách hàng</th>
                <th className="text-left px-5 py-3 font-semibold">Model</th>
                <th className="text-left px-5 py-3 font-semibold hidden sm:table-cell">IMEI</th>
                <th className="text-left px-5 py-3 font-semibold">Bảo hành</th>
                <th className="text-left px-5 py-3 font-semibold">Trạng thái</th>
                <th className="text-left px-5 py-3 font-semibold hidden md:table-cell">Ngày yêu cầu</th>
                <th className="px-5 py-3 font-semibold">Chi tiết</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(w => {
                const s = statusConfig[w.status];
                return (
                  <tr key={w.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="font-semibold text-gray-900">{w.customer.name}</div>
                      <div className="text-xs text-gray-400">{w.customer.phone}</div>
                    </td>
                    <td className="px-5 py-4 font-medium text-gray-800 text-sm">{w.model}</td>
                    <td className="px-5 py-4 hidden sm:table-cell font-mono text-xs text-gray-400">{w.imei}</td>
                    <td className="px-5 py-4" style={{ minWidth: '140px' }}>
                      <WarrantyBar purchaseDate={w.purchaseDate} expiryDate={w.warrantyExpiry} />
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.color}`}>{s.label}</span>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell text-xs text-gray-400">
                      {w.claimDate ?? '—'}
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => setSelected(w)}
                        className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        Xem
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="text-center py-12 text-gray-400">Không có hồ sơ bảo hành nào.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-900">Hồ sơ {selected.id}</h2>
              <button onClick={() => setSelected(null)}><X className="w-5 h-5 text-gray-400 hover:text-gray-600" /></button>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Khách hàng</span>
                <span className="font-semibold text-gray-900">{selected.customer.name}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">SĐT</span>
                <span className="font-semibold text-gray-900">{selected.customer.phone}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Model</span>
                <span className="font-semibold text-gray-900">{selected.model}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">IMEI</span>
                <span className="font-mono text-xs text-gray-700">{selected.imei}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Ngày mua</span>
                <span className="text-gray-900">{selected.purchaseDate}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-500">Hết hạn BH</span>
                <span className="font-semibold text-gray-900">{selected.warrantyExpiry}</span>
              </div>
              <div className="py-2 border-b border-gray-100">
                <div className="text-gray-500 mb-1">Thời hạn bảo hành</div>
                <WarrantyBar purchaseDate={selected.purchaseDate} expiryDate={selected.warrantyExpiry} />
              </div>
              {selected.claimReason && (
                <div className="py-2 border-b border-gray-100">
                  <div className="text-gray-500 mb-1">Lý do yêu cầu</div>
                  <div className="text-gray-900 bg-red-50 rounded-xl p-3 text-xs">{selected.claimReason}</div>
                </div>
              )}
              {selected.resolution && (
                <div className="py-2">
                  <div className="text-gray-500 mb-1">Kết quả xử lý</div>
                  <div className="text-gray-900 bg-green-50 rounded-xl p-3 text-xs">{selected.resolution}</div>
                </div>
              )}
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setSelected(null)}
                className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                Đóng
              </button>
              <button className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors">
                Cập nhật
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-900">Tiếp nhận bảo hành</h2>
              <button onClick={() => setShowAddModal(false)}><X className="w-5 h-5 text-gray-400 hover:text-gray-600" /></button>
            </div>
            <form className="space-y-4" onSubmit={e => { e.preventDefault(); setShowAddModal(false); }}>
              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1 block">IMEI máy</label>
                <input className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono" placeholder="15 chữ số" />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1 block">Tên khách hàng</label>
                <input className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Nguyễn Văn A" />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1 block">Số điện thoại</label>
                <input className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="0912 345 678" />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1 block">Lý do bảo hành</label>
                <textarea className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" rows={3} placeholder="Mô tả lỗi máy..." />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">Hủy</button>
                <button type="submit"
                  className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors">Tiếp nhận</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
