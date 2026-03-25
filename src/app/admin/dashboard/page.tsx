'use client';
import { kpiStats, revenueChart, orders, products, formatVND } from '@/lib/adminMockData';
import {
  TrendingUp, ShoppingCart, Package, Clock, ArrowUpRight, ArrowDownRight,
  AlertTriangle, Plus, FileText, Printer
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const statusConfig: Record<string, { label: string; color: string }> = {
  new:        { label: 'Mới',          color: 'bg-blue-100 text-blue-700' },
  confirmed:  { label: 'Đã chốt',      color: 'bg-purple-100 text-purple-700' },
  processing: { label: 'Đang xử lý',   color: 'bg-yellow-100 text-yellow-700' },
  shipping:   { label: 'Đang giao',    color: 'bg-orange-100 text-orange-700' },
  done:       { label: 'Hoàn thành',   color: 'bg-green-100 text-green-700' },
  returned:   { label: 'Đổi trả',      color: 'bg-red-100 text-red-700' },
};

function KpiCard({ label, value, change, icon: Icon, accent }: {
  label: string; value: string; change: number; icon: React.ElementType; accent: string;
}) {
  const up = change >= 0;
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-start gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${accent}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs text-gray-500 font-medium mb-1">{label}</div>
        <div className="text-xl font-bold text-gray-900 truncate">{value}</div>
        <div className={`flex items-center gap-1 text-xs font-semibold mt-1 ${up ? 'text-green-600' : 'text-red-500'}`}>
          {up ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
          {Math.abs(change)}% so hôm qua
        </div>
      </div>
    </div>
  );
}

function formatM(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(0) + 'M';
  return n.toString();
}

export default function DashboardPage() {
  const lowStock = products.filter(p => p.status === 'in_stock').length <= 3
    ? products.filter(p => p.status === 'in_stock')
    : products.filter(p => p.status === 'in_stock').slice(0, 3);

  const recentOrders = [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tổng quan</h1>
          <p className="text-sm text-gray-500">25 tháng 3, 2024</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            <Printer className="w-4 h-4" /> Xuất báo cáo
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 rounded-xl text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm">
            <Plus className="w-4 h-4" /> Thêm sản phẩm
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Doanh thu hôm nay"  value={formatVND(kpiStats.revenueToday)}    change={kpiStats.revenueChangePct}    icon={TrendingUp}   accent="bg-blue-500" />
        <KpiCard label="Đơn hàng mới"        value={kpiStats.newOrders.toString()}        change={kpiStats.ordersChangePct}     icon={ShoppingCart} accent="bg-purple-500" />
        <KpiCard label="Tổng tồn kho"        value={`${kpiStats.totalInventory} máy`}    change={kpiStats.inventoryChangePct}  icon={Package}      accent="bg-emerald-500" />
        <KpiCard label="Chờ xử lý"           value={`${kpiStats.pendingOrders} đơn`}     change={kpiStats.pendingChangePct}    icon={Clock}        accent="bg-orange-500" />
      </div>

      {/* Revenue Chart & Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900">Doanh thu 7 ngày</h2>
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">triệu VNĐ</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueChart} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v: any) => formatM(Number(v))} />
              <Tooltip formatter={(v: any) => formatVND(Number(v))} labelStyle={{ fontWeight: 600 }} />
              <Area type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={2.5} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-orange-500" />
            <h2 className="font-bold text-gray-900">Gần hết hàng</h2>
          </div>
          <div className="space-y-3">
            {products.filter(p => p.status === 'in_stock').slice(0, 5).map(p => (
              <div key={p.id} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-xs font-bold text-gray-600 flex-shrink-0">
                  {p.id}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-gray-900 truncate">{p.model}</div>
                  <div className="text-xs text-gray-400">{p.storage} · {p.color}</div>
                </div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${p.status === 'in_stock' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                  Còn
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900">Đơn hàng gần đây</h2>
          <a href="/admin/orders" className="text-xs text-blue-600 hover:underline font-medium">Xem tất cả</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-xs text-gray-500 border-b border-gray-100">
                <th className="text-left px-5 py-3 font-medium">Mã đơn</th>
                <th className="text-left px-5 py-3 font-medium">Khách hàng</th>
                <th className="text-left px-5 py-3 font-medium hidden md:table-cell">Kênh</th>
                <th className="text-left px-5 py-3 font-medium">Tổng tiền</th>
                <th className="text-left px-5 py-3 font-medium">Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => {
                const s = statusConfig[order.status];
                return (
                  <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 text-sm font-mono font-semibold text-gray-700">{order.id}</td>
                    <td className="px-5 py-3">
                      <div className="text-sm font-medium text-gray-900">{order.customer.name}</div>
                      <div className="text-xs text-gray-400">{order.customer.phone}</div>
                    </td>
                    <td className="px-5 py-3 hidden md:table-cell text-xs text-gray-500 capitalize">{order.channel}</td>
                    <td className="px-5 py-3 text-sm font-bold text-gray-900">{formatVND(order.total)}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${s.color}`}>{s.label}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
