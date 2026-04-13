import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Package } from 'lucide-react';

const stats = [
  {
    title: 'Total Revenue',
    value: '$84,254',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'bg-blue-500',
    lightColor: 'bg-blue-50',
    textColor: 'text-blue-600'
  },
  {
    title: 'Total Orders',
    value: '3,842',
    change: '+8.2%',
    trend: 'up',
    icon: ShoppingCart,
    color: 'bg-emerald-500',
    lightColor: 'bg-emerald-50',
    textColor: 'text-emerald-600'
  },
  {
    title: 'Total Customers',
    value: '12,643',
    change: '+3.1%',
    trend: 'up',
    icon: Users,
    color: 'bg-violet-500',
    lightColor: 'bg-violet-50',
    textColor: 'text-violet-600'
  },
  {
    title: 'Products Sold',
    value: '9,281',
    change: '-2.4%',
    trend: 'down',
    icon: Package,
    color: 'bg-amber-500',
    lightColor: 'bg-amber-50',
    textColor: 'text-amber-600'
  }
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const isUp = stat.trend === 'up';
        return (
          <div
            key={stat.title}
            className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500 font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.lightColor} p-3 rounded-xl`}>
                <Icon size={22} className={stat.textColor} />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-1">
              {isUp ? (
                <TrendingUp size={16} className="text-emerald-500" />
              ) : (
                <TrendingDown size={16} className="text-red-500" />
              )}
              <span
                className={`text-sm font-semibold ${
                  isUp ? 'text-emerald-500' : 'text-red-500'
                }`}
              >
                {stat.change}
              </span>
              <span className="text-slate-400 text-xs ml-1">vs last month</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
