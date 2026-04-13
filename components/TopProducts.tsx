import { TrendingUp, TrendingDown } from 'lucide-react';

const products = [
  { name: 'MacBook Pro 14"', sales: 842, revenue: '$2.1M', change: '+14%', trend: 'up', color: 'bg-blue-500' },
  { name: 'iPhone 15 Pro', sales: 1240, revenue: '$1.5M', change: '+22%', trend: 'up', color: 'bg-violet-500' },
  { name: 'iPad Air', sales: 631, revenue: '$473K', change: '+8%', trend: 'up', color: 'bg-emerald-500' },
  { name: 'AirPods Pro', sales: 2180, revenue: '$545K', change: '-3%', trend: 'down', color: 'bg-amber-500' },
  { name: 'Apple Watch S9', sales: 954, revenue: '$381K', change: '+6%', trend: 'up', color: 'bg-pink-500' }
];

const maxSales = Math.max(...products.map((p) => p.sales));

export default function TopProducts() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 h-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-bold text-slate-800">Top Products</h2>
          <p className="text-sm text-slate-500 mt-0.5">By sales volume</p>
        </div>
        <button className="text-sm text-blue-600 font-medium hover:underline">See all</button>
      </div>

      <div className="space-y-4">
        {products.map((product, idx) => (
          <div key={product.name}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400 w-4">{idx + 1}</span>
                <span className="text-sm font-medium text-slate-700">{product.name}</span>
              </div>
              <div className="flex items-center gap-1">
                {product.trend === 'up' ? (
                  <TrendingUp size={12} className="text-emerald-500" />
                ) : (
                  <TrendingDown size={12} className="text-red-500" />
                )}
                <span
                  className={`text-xs font-semibold ${
                    product.trend === 'up' ? 'text-emerald-500' : 'text-red-500'
                  }`}
                >
                  {product.change}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-slate-100 rounded-full h-1.5">
                <div
                  className={`${product.color} h-1.5 rounded-full transition-all duration-500`}
                  style={{ width: `${(product.sales / maxSales) * 100}%` }}
                />
              </div>
              <span className="text-xs text-slate-500 w-10 text-right">{product.sales}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-blue-50 rounded-xl p-3">
            <p className="text-xs text-blue-600 font-medium">Total Sales</p>
            <p className="text-lg font-bold text-blue-700 mt-0.5">5,847</p>
          </div>
          <div className="bg-emerald-50 rounded-xl p-3">
            <p className="text-xs text-emerald-600 font-medium">Total Revenue</p>
            <p className="text-lg font-bold text-emerald-700 mt-0.5">$5.0M</p>
          </div>
        </div>
      </div>
    </div>
  );
}
