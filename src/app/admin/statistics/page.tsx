'use client';
import { revenueByDay, revenueByProduct, salesByChannel, formatVND } from '@/lib/adminMockData';
import { Download } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

function formatM(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(0) + 'M';
  return n.toString();
}

const totalRevenue = revenueByDay.reduce((s, d) => s + d.revenue, 0);
const totalProfit  = revenueByDay.reduce((s, d) => s + d.profit, 0);
const totalOrders  = revenueByDay.reduce((s, d) => s + d.orders, 0);
const avgOrder     = Math.round(totalRevenue / totalOrders);

export default function StatisticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Thống kê & Báo cáo</h1>
          <p className="text-sm text-gray-500">Tháng 3/2024</p>
        </div>
        <div className="flex gap-2">
          <select className="px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Tháng 3/2024</option>
            <option>Tháng 2/2024</option>
            <option>Quý 1/2024</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm">
            <Download className="w-4 h-4" /> Xuất PDF
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Tổng doanh thu', value: formatVND(totalRevenue), sub: `${totalOrders} đơn hàng`, color: 'text-blue-600' },
          { label: 'Lợi nhuận gộp',  value: formatVND(totalProfit),  sub: `${Math.round((totalProfit/totalRevenue)*100)}% margin`, color: 'text-green-600' },
          { label: 'Trung bình đơn', value: formatVND(avgOrder),      sub: 'mỗi đơn hàng', color: 'text-purple-600' },
          { label: 'Sản phẩm bán',   value: revenueByProduct.reduce((s,p)=>s+p.unitsSold,0).toString(), sub: 'thiết bị', color: 'text-orange-600' },
        ].map(card => (
          <div key={card.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="text-xs text-gray-500 font-medium mb-1">{card.label}</div>
            <div className={`text-xl font-bold ${card.color} truncate`}>{card.value}</div>
            <div className="text-xs text-gray-400 mt-1">{card.sub}</div>
          </div>
        ))}
      </div>

      {/* Revenue trend */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h2 className="font-bold text-gray-900 mb-4">Xu hướng doanh thu</h2>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={revenueByDay} margin={{ top: 5, right: 15, left: -5, bottom: 0 }}>
            <defs>
              <linearGradient id="revGrad2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={(v: any) => formatM(Number(v))} />
            <Tooltip formatter={(v: any) => formatVND(Number(v))} labelStyle={{ fontWeight: 600 }} />
            <Legend />
            <Area type="monotone" dataKey="revenue" name="Doanh thu" stroke="#3B82F6" strokeWidth={2.5} fill="url(#revGrad2)" />
            <Area type="monotone" dataKey="profit"  name="Lợi nhuận" stroke="#10B981" strokeWidth={2.5} fill="url(#profitGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Product revenue + Channel pie side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top products bar chart */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="font-bold text-gray-900 mb-4">Sản phẩm bán chạy</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={revenueByProduct} layout="vertical" margin={{ left: 10, right: 20, top: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={(v: any) => formatM(Number(v))} />
              <YAxis type="category" dataKey="model" tick={{ fontSize: 11 }} width={120} />
              <Tooltip formatter={(v: any) => formatVND(Number(v))} />
              <Bar dataKey="revenue" name="Doanh thu" fill="#3B82F6" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Sales channel pie */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="font-bold text-gray-900 mb-4">Kênh bán hàng</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={salesByChannel} dataKey="orders" nameKey="channel"
                cx="50%" cy="50%" outerRadius={90} label={(props: any) => `${props.channel} ${(Number(props.percent) * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {salesByChannel.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v: any, name: any) => [v + ' đơn', name]} />
            </PieChart>
          </ResponsiveContainer>
          {/* Legend */}
          <div className="grid grid-cols-2 gap-2 mt-3">
            {salesByChannel.map(c => (
              <div key={c.channel} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: c.color }} />
                <span className="text-xs text-gray-600">{c.channel}</span>
                <span className="text-xs font-bold text-gray-900 ml-auto">{formatVND(c.revenue)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Profit margin table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900">Biên lợi nhuận theo dòng máy</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-500 border-b border-gray-100">
                <th className="text-left px-5 py-3 font-semibold">Dòng máy</th>
                <th className="text-right px-5 py-3 font-semibold">Số lượng bán</th>
                <th className="text-right px-5 py-3 font-semibold">Doanh thu</th>
                <th className="text-right px-5 py-3 font-semibold">Lợi nhuận</th>
                <th className="text-right px-5 py-3 font-semibold">Margin %</th>
              </tr>
            </thead>
            <tbody>
              {revenueByProduct.map(p => {
                const margin = Math.round((p.profit / p.revenue) * 100);
                return (
                  <tr key={p.model} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 font-semibold text-gray-900">{p.model}</td>
                    <td className="px-5 py-3 text-right text-gray-600">{p.unitsSold}</td>
                    <td className="px-5 py-3 text-right font-bold text-gray-900">{formatVND(p.revenue)}</td>
                    <td className="px-5 py-3 text-right font-bold text-green-600">{formatVND(p.profit)}</td>
                    <td className="px-5 py-3 text-right">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${margin >= 25 ? 'bg-green-100 text-green-700' : margin >= 20 ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {margin}%
                      </span>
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
