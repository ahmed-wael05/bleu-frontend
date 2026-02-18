import { useAuth } from '@/contexts/AuthContext';
import { getOrdersByShift, getMorningSalesData, getEveningSalesData, mockProducts, mockInventory } from '@/data/mockData';
import { DollarSign, ShoppingCart, TrendingUp, AlertTriangle, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const { user } = useAuth();
  const shift = user?.shift || 'morning';
  const orders = getOrdersByShift(shift);
  const salesData = shift === 'morning' ? getMorningSalesData() : getEveningSalesData();

  const totalSales = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = orders.length;
  const completedOrders = orders.filter(o => o.status === 'completed').length;
  const lowStockItems = mockInventory.filter(i => i.currentStock <= i.minStock);

  // Best sellers
  const itemCounts: Record<string, { name: string; count: number }> = {};
  orders.forEach(o => o.items.forEach(i => {
    if (!itemCounts[i.name]) itemCounts[i.name] = { name: i.name, count: 0 };
    itemCounts[i.name].count += i.quantity;
  }));
  const bestSellers = Object.values(itemCounts).sort((a, b) => b.count - a.count).slice(0, 5);

  const stats = [
    { label: "Today's Sales", value: `$${totalSales.toFixed(2)}`, icon: DollarSign, accent: true },
    { label: 'Total Orders', value: totalOrders.toString(), icon: ShoppingCart },
    { label: 'Completed', value: `${completedOrders}/${totalOrders}`, icon: TrendingUp },
    { label: 'Low Stock', value: lowStockItems.length.toString(), icon: AlertTriangle, warning: lowStockItems.length > 0 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">
          Good {shift === 'morning' ? 'Morning' : 'Evening'}, {user?.name?.split(' ')[0]}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Here's your {shift} shift overview for today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`bg-card rounded-xl p-5 card-shadow border border-border hover:card-shadow-hover transition-shadow ${
              stat.accent ? 'ring-1 ring-accent/20' : ''
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground font-medium">{stat.label}</span>
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                stat.warning ? 'bg-warning/10 text-warning' : stat.accent ? 'bg-accent/10 text-accent' : 'bg-secondary text-muted-foreground'
              }`}>
                <stat.icon className="w-4.5 h-4.5" />
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Chart + Best Sellers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-card rounded-xl p-6 card-shadow border border-border">
          <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Hourly Sales</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(204, 67%, 52%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(204, 67%, 52%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis dataKey="hour" tick={{ fontSize: 12, fill: 'hsl(215, 16%, 47%)' }} />
              <YAxis tick={{ fontSize: 12, fill: 'hsl(215, 16%, 47%)' }} />
              <Tooltip
                contentStyle={{
                  background: 'hsl(0, 0%, 100%)',
                  border: '1px solid hsl(214, 20%, 90%)',
                  borderRadius: '8px',
                  fontSize: '13px',
                }}
              />
              <Area type="monotone" dataKey="sales" stroke="hsl(204, 67%, 52%)" fill="url(#salesGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-xl p-6 card-shadow border border-border">
          <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Best Sellers</h3>
          <div className="space-y-3">
            {bestSellers.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-accent/10 text-accent text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span className="text-sm font-medium text-foreground">{item.name}</span>
                </div>
                <span className="text-sm text-muted-foreground">{item.count} sold</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders + Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-card rounded-xl p-6 card-shadow border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading text-lg font-semibold text-foreground">Recent Orders</h3>
            <a href="/orders" className="text-sm text-accent flex items-center gap-1 hover:underline">
              View All <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2.5 text-muted-foreground font-medium">Order</th>
                  <th className="text-left py-2.5 text-muted-foreground font-medium">Customer</th>
                  <th className="text-left py-2.5 text-muted-foreground font-medium">Total</th>
                  <th className="text-left py-2.5 text-muted-foreground font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                    <td className="py-3 font-medium text-foreground">{order.orderNumber}</td>
                    <td className="py-3 text-muted-foreground">{order.customerName}</td>
                    <td className="py-3 text-foreground">${order.total.toFixed(2)}</td>
                    <td className="py-3">
                      <OrderBadge status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-card rounded-xl p-6 card-shadow border border-border">
          <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Low Stock Alerts</h3>
          {lowStockItems.length === 0 ? (
            <p className="text-sm text-muted-foreground">All items well stocked ✓</p>
          ) : (
            <div className="space-y-3">
              {lowStockItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.name}</p>
                    <p className="text-xs text-muted-foreground">Min: {item.minStock} {item.unit}</p>
                  </div>
                  <span className="text-sm font-semibold text-warning">{item.currentStock} {item.unit}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function OrderBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    pending: 'bg-warning/10 text-warning',
    preparing: 'bg-info/10 text-info',
    completed: 'bg-success/10 text-success',
    cancelled: 'bg-destructive/10 text-destructive',
  };
  return (
    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${styles[status] || ''}`}>
      {status}
    </span>
  );
}
