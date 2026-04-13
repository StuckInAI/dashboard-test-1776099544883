import { ShoppingCart, UserPlus, Package, AlertCircle, CheckCircle, Star } from 'lucide-react';

const activities = [
  {
    icon: ShoppingCart,
    color: 'bg-blue-100 text-blue-600',
    message: 'New order #ORD-007 received',
    time: '2 min ago',
    type: 'order'
  },
  {
    icon: UserPlus,
    color: 'bg-emerald-100 text-emerald-600',
    message: 'New customer Sarah Connor registered',
    time: '15 min ago',
    type: 'customer'
  },
  {
    icon: CheckCircle,
    color: 'bg-emerald-100 text-emerald-600',
    message: 'Order #ORD-003 has been completed',
    time: '1 hr ago',
    type: 'complete'
  },
  {
    icon: Star,
    color: 'bg-amber-100 text-amber-600',
    message: 'Product review received 5 stars',
    time: '2 hrs ago',
    type: 'review'
  },
  {
    icon: AlertCircle,
    color: 'bg-red-100 text-red-600',
    message: 'Low stock alert: AirPods Pro',
    time: '3 hrs ago',
    type: 'alert'
  },
  {
    icon: Package,
    color: 'bg-violet-100 text-violet-600',
    message: 'Shipment #SHP-042 dispatched',
    time: '5 hrs ago',
    type: 'shipment'
  },
  {
    icon: ShoppingCart,
    color: 'bg-blue-100 text-blue-600',
    message: 'Order #ORD-001 payment confirmed',
    time: '6 hrs ago',
    type: 'order'
  },
  {
    icon: UserPlus,
    color: 'bg-emerald-100 text-emerald-600',
    message: 'New customer Mike Ross registered',
    time: '8 hrs ago',
    type: 'customer'
  }
];

export default function ActivityFeed() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-bold text-slate-800">Activity Feed</h2>
          <p className="text-sm text-slate-500 mt-0.5">Recent activity</p>
        </div>
        <button className="text-sm text-blue-600 font-medium hover:underline">View all</button>
      </div>

      <div className="space-y-0">
        {activities.map((activity, idx) => {
          const Icon = activity.icon;
          return (
            <div
              key={idx}
              className="flex items-start gap-3 py-3 border-b border-slate-50 last:border-b-0"
            >
              <div className={`p-2 rounded-lg flex-shrink-0 ${activity.color}`}>
                <Icon size={14} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-700 font-medium leading-snug">{activity.message}</p>
                <p className="text-xs text-slate-400 mt-0.5">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
