'use client';
import { useState } from 'react';
import { transactions, invoices, formatVND, type Transaction } from '@/lib/adminMockData';
import { TrendingUp, TrendingDown, DollarSign, Download, FileText } from 'lucide-react';

const categoryLabel: Record<string, string> = {
  product_sale: 'Bán hàng',
  import_cost:  'Nhập hàng',
  shipping:     'Giao hàng',
  marketing:    'Marketing',
  other:        'Khác',
};

const totalIncome  = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
const netProfit    = totalIncome - totalExpense;

export default function FinancePage() {
  const [tab, setTab] = useState<'ledger' | 'invoices'>('ledger');
  const [typeFilter, setTypeFilter] = useState<'all' | 'income' | 'expense'>('all');

  const filtered = transactions.filter(t => typeFilter === 'all' || t.type === typeFilter);

  // Running balance
  let running = 0;
  const withBalance: (Transaction & { balance: number })[] = [...transactions]
    .reverse()
    .map(t => {
      running += t.type === 'income' ? t.amount : -t.amount;
      return { ...t, balance: running };
    })
    .reverse();

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tài chính</h1>
          <p className="text-sm text-gray-500">Kế toán & hóa đơn tháng 3/2024</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm">
          <Download className="w-4 h-4" /> Xuất Excel
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-green-50 border border-green-100 rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 bg-green-500 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-semibold text-green-800">Tổng thu</span>
          </div>
          <div className="text-2xl font-bold text-green-700">{formatVND(totalIncome)}</div>
        </div>
        <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 bg-red-500 rounded-xl flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-semibold text-red-800">Tổng chi</span>
          </div>
          <div className="text-2xl font-bold text-red-600">{formatVND(totalExpense)}</div>
        </div>
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 bg-blue-500 rounded-xl flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-semibold text-blue-800">Lợi nhuận</span>
          </div>
          <div className={`text-2xl font-bold ${netProfit >= 0 ? 'text-blue-700' : 'text-red-600'}`}>
            {netProfit >= 0 ? '+' : ''}{formatVND(netProfit)}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {[{ key: 'ledger', label: 'Sổ giao dịch' }, { key: 'invoices', label: 'Hóa đơn' }].map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key as 'ledger' | 'invoices')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${tab === t.key ? 'bg-gray-900 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'ledger' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Filter */}
          <div className="flex gap-2 p-4 border-b border-gray-100">
            {[['all', 'Tất cả'], ['income', 'Thu'], ['expense', 'Chi']].map(([k, l]) => (
              <button
                key={k}
                onClick={() => setTypeFilter(k as 'all' | 'income' | 'expense')}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${typeFilter === k ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-xs text-gray-500 border-b border-gray-100">
                  <th className="text-left px-5 py-3 font-semibold">Ngày</th>
                  <th className="text-left px-5 py-3 font-semibold">Mô tả</th>
                  <th className="text-left px-5 py-3 font-semibold hidden md:table-cell">Danh mục</th>
                  <th className="text-right px-5 py-3 font-semibold">Số tiền</th>
                  <th className="text-right px-5 py-3 font-semibold hidden lg:table-cell">Số dư</th>
                </tr>
              </thead>
              <tbody>
                {withBalance.filter(t => typeFilter === 'all' || t.type === typeFilter).map(t => (
                  <tr key={t.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 text-xs text-gray-400">{t.date}</td>
                    <td className="px-5 py-3">
                      <div className="font-medium text-gray-900 text-sm">{t.description}</div>
                      {t.relatedOrderId && (
                        <div className="text-xs text-blue-500 font-mono">{t.relatedOrderId}</div>
                      )}
                    </td>
                    <td className="px-5 py-3 hidden md:table-cell">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{categoryLabel[t.category]}</span>
                    </td>
                    <td className={`px-5 py-3 text-right font-bold ${t.type === 'income' ? 'text-green-600' : 'text-red-500'}`}>
                      {t.type === 'income' ? '+' : '-'}{formatVND(t.amount)}
                    </td>
                    <td className="px-5 py-3 hidden lg:table-cell text-right text-xs text-gray-500">{formatVND(t.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'invoices' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-xs text-gray-500 border-b border-gray-100">
                  <th className="text-left px-5 py-3 font-semibold">Số HĐ</th>
                  <th className="text-left px-5 py-3 font-semibold">Khách hàng</th>
                  <th className="text-left px-5 py-3 font-semibold hidden sm:table-cell">Ngày</th>
                  <th className="text-right px-5 py-3 font-semibold">Tổng tiền</th>
                  <th className="text-right px-5 py-3 font-semibold hidden md:table-cell">VAT</th>
                  <th className="text-left px-5 py-3 font-semibold">Trạng thái</th>
                  <th className="px-5 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map(inv => (
                  <tr key={inv.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 font-mono text-xs text-gray-600">{inv.id}</td>
                    <td className="px-5 py-3 font-semibold text-gray-900">{inv.customer}</td>
                    <td className="px-5 py-3 hidden sm:table-cell text-xs text-gray-400">{inv.date}</td>
                    <td className="px-5 py-3 text-right font-bold text-gray-900">{formatVND(inv.total)}</td>
                    <td className="px-5 py-3 text-right hidden md:table-cell text-xs text-gray-500">{formatVND(inv.taxAmount)}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        inv.status === 'paid' ? 'bg-green-100 text-green-700' :
                        inv.status === 'issued' ? 'bg-blue-100 text-blue-700' :
                        'bg-red-100 text-red-500 line-through'
                      }`}>
                        {inv.status === 'paid' ? 'Đã thanh toán' : inv.status === 'issued' ? 'Đã phát hành' : 'Hủy bỏ'}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500 hover:text-blue-700 transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
