'use client';
import { useState } from 'react';
import { products, formatVND, type Product, type ProductQuality, type ProductStatus } from '@/lib/adminMockData';
import { Search, Plus, Upload, ExternalLink, Edit2, X, Check } from 'lucide-react';

const qualityColor: Record<ProductQuality, string> = {
  'New Seal':    'bg-emerald-100 text-emerald-700',
  'LikeNew 99%': 'bg-blue-100 text-blue-700',
  '98%':         'bg-cyan-100 text-cyan-700',
  '97%':         'bg-yellow-100 text-yellow-700',
  '95%':         'bg-orange-100 text-orange-700',
};

const statusColor: Record<ProductStatus, string> = {
  in_stock:  'bg-green-100 text-green-700',
  reserved:  'bg-purple-100 text-purple-700',
  sold:      'bg-gray-100 text-gray-500',
};

const statusLabel: Record<ProductStatus, string> = {
  in_stock: 'Còn hàng',
  reserved: 'Đặt trước',
  sold:     'Đã bán',
};

type EditingPrice = { id: string; value: string } | null;

export default function InventoryPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProductStatus | 'all'>('all');
  const [qualityFilter, setQualityFilter] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingPrice, setEditingPrice] = useState<EditingPrice>(null);
  const [data, setData] = useState<Product[]>(products);

  const filtered = data.filter(p => {
    const matchSearch = p.model.toLowerCase().includes(search.toLowerCase()) ||
      p.imei.includes(search) || p.color.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || p.status === statusFilter;
    const matchQuality = qualityFilter === 'all' || p.quality === qualityFilter;
    return matchSearch && matchStatus && matchQuality;
  });

  function savePrice(id: string) {
    if (!editingPrice) return;
    const newPrice = parseInt(editingPrice.value.replace(/\D/g, ''), 10);
    if (!isNaN(newPrice)) {
      setData(prev => prev.map(p => p.id === id ? { ...p, sellPrice: newPrice } : p));
    }
    setEditingPrice(null);
  }

  const totalInStock = data.filter(p => p.status === 'in_stock').length;
  const totalValue = data.filter(p => p.status === 'in_stock').reduce((s, p) => s + p.sellPrice, 0);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kho hàng</h1>
          <p className="text-sm text-gray-500">{totalInStock} sản phẩm còn hàng · Tổng giá trị: <strong>{formatVND(totalValue)}</strong></p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
            <Upload className="w-4 h-4" /> Nhập kho
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" /> Thêm sản phẩm
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-48">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Tìm model, IMEI, màu..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value as ProductStatus | 'all')}
          className="px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="in_stock">Còn hàng</option>
          <option value="reserved">Đặt trước</option>
          <option value="sold">Đã bán</option>
        </select>
        <select
          value={qualityFilter}
          onChange={e => setQualityFilter(e.target.value)}
          className="px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="all">Tất cả chất lượng</option>
          <option>New Seal</option>
          <option>LikeNew 99%</option>
          <option>98%</option>
          <option>97%</option>
          <option>95%</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-500 border-b border-gray-100">
                <th className="text-left px-5 py-3 font-semibold">Mã SP</th>
                <th className="text-left px-5 py-3 font-semibold">Model</th>
                <th className="text-left px-5 py-3 font-semibold hidden sm:table-cell">IMEI</th>
                <th className="text-left px-5 py-3 font-semibold">Chất lượng</th>
                <th className="text-left px-5 py-3 font-semibold hidden md:table-cell">Giá nhập</th>
                <th className="text-left px-5 py-3 font-semibold">Giá bán</th>
                <th className="text-left px-5 py-3 font-semibold">Trạng thái</th>
                <th className="text-left px-5 py-3 font-semibold hidden lg:table-cell">Ngày nhập</th>
                <th className="px-5 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => {
                const margin = Math.round(((p.sellPrice - p.buyPrice) / p.buyPrice) * 100);
                return (
                  <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 font-mono text-xs text-gray-500">{p.id}</td>
                    <td className="px-5 py-3">
                      <div className="font-semibold text-gray-900">{p.model}</div>
                      <div className="text-xs text-gray-400">{p.storage} · {p.color}</div>
                    </td>
                    <td className="px-5 py-3 hidden sm:table-cell font-mono text-xs text-gray-500">{p.imei}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${qualityColor[p.quality]}`}>
                        {p.quality}
                      </span>
                    </td>
                    <td className="px-5 py-3 hidden md:table-cell text-gray-500">{formatVND(p.buyPrice)}</td>
                    <td className="px-5 py-3">
                      {editingPrice?.id === p.id ? (
                        <div className="flex items-center gap-1">
                          <input
                            autoFocus
                            className="w-28 px-2 py-1 text-xs border border-blue-400 rounded-lg focus:outline-none"
                            value={editingPrice.value}
                            onChange={e => setEditingPrice({ id: p.id, value: e.target.value })}
                            onKeyDown={e => {
                              if (e.key === 'Enter') savePrice(p.id);
                              if (e.key === 'Escape') setEditingPrice(null);
                            }}
                          />
                          <button onClick={() => savePrice(p.id)} className="text-green-600 hover:text-green-700">
                            <Check className="w-4 h-4" />
                          </button>
                          <button onClick={() => setEditingPrice(null)} className="text-red-400 hover:text-red-500">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 group cursor-pointer"
                          onClick={() => setEditingPrice({ id: p.id, value: p.sellPrice.toString() })}>
                          <span className="font-bold text-gray-900">{formatVND(p.sellPrice)}</span>
                          <Edit2 className="w-3.5 h-3.5 text-gray-300 group-hover:text-blue-500 transition-colors" />
                          <span className="text-xs text-emerald-600 font-semibold hidden lg:inline">+{margin}%</span>
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusColor[p.status]}`}>
                        {statusLabel[p.status]}
                      </span>
                    </td>
                    <td className="px-5 py-3 hidden lg:table-cell text-xs text-gray-400">{p.importDate}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <a href="#" className="text-blue-500 hover:text-blue-700 transition-colors">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="text-center py-12 text-gray-400">Không tìm thấy sản phẩm nào.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-900">Thêm sản phẩm mới</h2>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form className="space-y-4" onSubmit={e => { e.preventDefault(); setShowAddModal(false); }}>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-600 mb-1 block">Model</label>
                  <input className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. iPhone 15 Pro Max" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600 mb-1 block">Dung lượng</label>
                  <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                    <option>128GB</option><option>256GB</option><option>512GB</option><option>1TB</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600 mb-1 block">Màu sắc</label>
                  <input className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Titan Tự Nhiên" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600 mb-1 block">IMEI</label>
                  <input className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono" placeholder="15 chữ số" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600 mb-1 block">Chất lượng</label>
                  <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                    <option>New Seal</option><option>LikeNew 99%</option><option>98%</option><option>97%</option><option>95%</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600 mb-1 block">Ngày nhập</label>
                  <input type="date" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600 mb-1 block">Giá nhập (₫)</label>
                  <input type="number" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="22000000" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600 mb-1 block">Giá bán (₫)</label>
                  <input type="number" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="29990000" />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1 block">Tài liệu nhập kho</label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:border-blue-400 transition-colors">
                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                  <p className="text-xs text-gray-500">Upload hóa đơn nhập kho (PDF/Ảnh)</p>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                  Hủy
                </button>
                <button type="submit"
                  className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors">
                  Lưu sản phẩm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
