import { useAuth } from '@/contexts/AuthContext';
import { getMorningSalesData, getEveningSalesData, mockOrders, mockProducts } from '@/data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['hsl(204, 67%, 52%)', 'hsl(213, 72%, 14%)', 'hsl(152, 60%, 42%)', 'hsl(38, 92%, 50%)', 'hsl(0, 72%, 51%)'];

export default function Reports() {
  const { user } = useAuth();
  const morningData = getMorningSalesData();
  const eveningData = getEveningSalesData();

  const morningSales = morningData.reduce((s, d) => s + d.sales, 0);
  const eveningSales = eveningData.reduce((s, d) => s + d.sales, 0);

  // Sales by product
  const productSales: Record<string, number> = {};
  mockOrders.forEach(o => o.items.forEach(i => {
    productSales[i.name] = (productSales[i.name] || 0) + i.price * i.quantity;
  }));
  const pieData = Object.entries(productSales)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }));

  // Shift comparison
  const comparisonData = [
    { shift: 'Morning', sales: morningSales, orders: morningData.reduce((s, d) => s + d.orders, 0) },
    { shift: 'Evening', sales: eveningSales, orders: eveningData.reduce((s, d) => s + d.orders, 0) },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-sm text-muted-foreground mt-1">Business insights at a glance</p>
        </div>
        <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
          Download PDF
        </button>
      </div>

      {/* Shift Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card rounded-xl p-6 card-shadow border border-border">
          <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Shift Comparison</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis dataKey="shift" tick={{ fontSize: 12, fill: 'hsl(215, 16%, 47%)' }} />
              <YAxis tick={{ fontSize: 12, fill: 'hsl(215, 16%, 47%)' }} />
              <Tooltip contentStyle={{ background: 'hsl(0,0%,100%)', border: '1px solid hsl(214,20%,90%)', borderRadius: '8px', fontSize: '13px' }} />
              <Bar dataKey="sales" fill="hsl(204, 67%, 52%)" radius={[6, 6, 0, 0]} name="Sales ($)" />
              <Bar dataKey="orders" fill="hsl(213, 72%, 14%)" radius={[6, 6, 0, 0]} name="Orders" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-xl p-6 card-shadow border border-border">
          <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Sales by Product</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="value">
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: 'hsl(0,0%,100%)', border: '1px solid hsl(214,20%,90%)', borderRadius: '8px', fontSize: '13px' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Hourly Breakdown */}
      <div className="bg-card rounded-xl p-6 card-shadow border border-border">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Sales by Hour (All Shifts)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={[...morningData, ...eveningData]}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
            <XAxis dataKey="hour" tick={{ fontSize: 11, fill: 'hsl(215, 16%, 47%)' }} />
            <YAxis tick={{ fontSize: 12, fill: 'hsl(215, 16%, 47%)' }} />
            <Tooltip contentStyle={{ background: 'hsl(0,0%,100%)', border: '1px solid hsl(214,20%,90%)', borderRadius: '8px', fontSize: '13px' }} />
            <Bar dataKey="sales" fill="hsl(204, 67%, 52%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Summary Table */}
      <div className="bg-card rounded-xl p-6 card-shadow border border-border">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Product Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2.5 text-muted-foreground font-medium">Product</th>
                <th className="text-left py-2.5 text-muted-foreground font-medium">Category</th>
                <th className="text-left py-2.5 text-muted-foreground font-medium">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(productSales).sort((a, b) => b[1] - a[1]).map(([name, revenue]) => {
                const prod = mockProducts.find(p => p.name === name);
                return (
                  <tr key={name} className="border-b border-border last:border-0">
                    <td className="py-3 font-medium text-foreground">{name}</td>
                    <td className="py-3 text-muted-foreground">{prod?.category || '—'}</td>
                    <td className="py-3 text-foreground">${revenue.toFixed(2)}</td>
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
