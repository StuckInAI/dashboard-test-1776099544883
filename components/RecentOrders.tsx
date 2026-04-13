'use client';

import { useState } from 'react';
import { MoreHorizontal } from 'lucide-react';

const orders = [
  { id: '#ORD-001', customer: 'Alice Johnson', product: 'MacBook Pro 14"', amount: '$2,499', status: 'Completed', date: 'Jul 12, 2024', avatar: 'AJ' },
  { id: '#ORD-002', customer: 'Bob Smith', product: 'iPhone 15 Pro', amount: '$1,199', status: 'Processing', date: 'Jul 11, 2024', avatar: 'BS' },
  { id: '#ORD-003', customer: 'Carol White', product: 'iPad Air', amount: '$749', status: 'Pending', date: 'Jul 11, 2024', avatar: 'CW' },
  { id: '#ORD-004', customer: 'David Brown', product: 'AirPods Pro', amount: '$249', status: 'Completed', date: 'Jul 10, 2024', avatar: 'DB' },
  { id: '#ORD-005', customer: 'Eva Green', product: 'Apple Watch S9', amount: '$399', status: 'Cancelled', date: 'Jul 10, 2024', avatar: 'EG' },
  { id: '#ORD-006', customer: 'Frank Lee', product: 'Mac Mini M2', amount: '$699', status: 'Processing', date: 'Jul 09, 2024', avatar: 'FL' }
];

const statusStyles: Record<string, string> = {
  Completed: 'bg-emerald-100 text-emerald-700',
  Processing: 'bg-blue-100 text-blue-700',
  Pending: 'bg-amber-100 text-amber-700',
  Cancelled: 'bg-red-100 text-red-700'
};

const avatarColors = [
  'from-blue-400 to-blue-600',
  'from-emerald-400 to-emerald-600',
  'from-violet-400 to-violet-600',
  'from-amber-400 to-amber-600',
  'from-pink-400 to-pink-600',
  'from-teal-400 to-teal-600'
];

export default function RecentOrders() {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'Completed', 'Processing', 'Pending', 'Cancelled'];

  const filteredOrders = filter === 'All' ? orders : orders.filter((o) => o.status === filter);

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-bold text-slate-800">Recent Orders</h2>
          <p className="text-sm text-slate-500 mt-0.5">Latest customer orders</p>
        </div>
        <button className="text-sm text-blue-600 font-medium hover:underline">View All</button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap transition-colors ${
              filter === f
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="text-left text-xs font-semibold text-slate-400 pb-3 pr-4">Order ID</th>
              <th className="text-left text-xs font-semibold text-slate-400 pb-3 pr-4">Customer</th>
              <th className="text-left text-xs font-semibold text-slate-400 pb-3 pr-4 hidden md:table-cell">Product</th>
              <th className="text-left text-xs font-semibold text-slate-400 pb-3 pr-4">Amount</th>
              <th className="text-left text-xs font-semibold text-slate-400 pb-3 pr-4">Status</th>
              <th className="text-left text-xs font-semibold text-slate-400 pb-3 hidden lg:table-cell">Date</th>
              <th className="text-right text-xs font-semibold text-slate-400 pb-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredOrders.map((order, idx) => (
              <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-3 pr-4">
                  <span className="text-xs font-mono font-semibold text-slate-600">{order.id}</span>
                </td>
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-full bg-gradient-to-br ${avatarColors[idx % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                    >
                      {order.avatar}
                    </div>
                    <span className="text-sm text-slate-700 font-medium whitespace-nowrap">{order.customer}</span>
                  </div>
                </td>
                <td className="py-3 pr-4 hidden md:table-cell">
                  <span className="text-sm text-slate-500">{order.product}</span>
                </td>
                <td className="py-3 pr-4">
                  <span className="text-sm font-semibold text-slate-800">{order.amount}</span>
                </td>
                <td className="py-3 pr-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[order.status]}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="py-3 hidden lg:table-cell">
                  <span className="text-xs text-slate-400">{order.date}</span>
                </td>
                <td className="py-3 text-right">
                  <button className="p-1 text-slate-400 hover:text-slate-600 rounded hover:bg-slate-100 transition-colors">
                    <MoreHorizontal size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
