import { useState } from 'react';
import { mockInventory } from '@/data/mockData';
import { InventoryItem } from '@/lib/types';
import { AlertTriangle, Package, Minus, Plus } from 'lucide-react';

export default function Inventory() {
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventory);

  const adjustStock = (id: string, delta: number) => {
    setInventory(prev => prev.map(item =>
      item.id === id ? { ...item, currentStock: Math.max(0, item.currentStock + delta), lastUpdated: new Date().toISOString() } : item
    ));
  };

  const lowStock = inventory.filter(i => i.currentStock <= i.minStock);
  const normalStock = inventory.filter(i => i.currentStock > i.minStock);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">Inventory</h1>
        <p className="text-sm text-muted-foreground mt-1">Track ingredients and supplies</p>
      </div>

      {/* Low Stock Alert */}
      {lowStock.length > 0 && (
        <div className="bg-warning/5 border border-warning/20 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-warning mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-foreground">Low Stock Alert</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {lowStock.length} item{lowStock.length > 1 ? 's' : ''} below minimum level: {lowStock.map(i => i.name).join(', ')}
            </p>
          </div>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card rounded-xl p-5 card-shadow border border-border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
              <Package className="w-4 h-4 text-accent" />
            </div>
            <span className="text-sm text-muted-foreground">Total Items</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{inventory.length}</p>
        </div>
        <div className="bg-card rounded-xl p-5 card-shadow border border-border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-warning/10 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-warning" />
            </div>
            <span className="text-sm text-muted-foreground">Low Stock</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{lowStock.length}</p>
        </div>
        <div className="bg-card rounded-xl p-5 card-shadow border border-border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-success/10 flex items-center justify-center">
              <Package className="w-4 h-4 text-success" />
            </div>
            <span className="text-sm text-muted-foreground">Well Stocked</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{normalStock.length}</p>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-card rounded-xl card-shadow border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                <th className="text-left px-6 py-3 text-muted-foreground font-medium">Item</th>
                <th className="text-left px-6 py-3 text-muted-foreground font-medium">Current Stock</th>
                <th className="text-left px-6 py-3 text-muted-foreground font-medium">Min Level</th>
                <th className="text-left px-6 py-3 text-muted-foreground font-medium">Status</th>
                <th className="text-left px-6 py-3 text-muted-foreground font-medium">Adjust</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map(item => {
                const isLow = item.currentStock <= item.minStock;
                return (
                  <tr key={item.id} className="border-b border-border last:border-0 hover:bg-secondary/20 transition-colors">
                    <td className="px-6 py-4 font-medium text-foreground">{item.name}</td>
                    <td className="px-6 py-4 text-foreground">{item.currentStock} {item.unit}</td>
                    <td className="px-6 py-4 text-muted-foreground">{item.minStock} {item.unit}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${isLow ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'}`}>
                        {isLow ? 'Low' : 'OK'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button onClick={() => adjustStock(item.id, -1)}
                          className="w-7 h-7 rounded-md bg-secondary flex items-center justify-center text-foreground hover:bg-secondary/80 transition-colors">
                          <Minus className="w-3 h-3" />
                        </button>
                        <button onClick={() => adjustStock(item.id, 1)}
                          className="w-7 h-7 rounded-md bg-secondary flex items-center justify-center text-foreground hover:bg-secondary/80 transition-colors">
                          <Plus className="w-3 h-3" />
                        </button>
                        <button onClick={() => adjustStock(item.id, 10)}
                          className="px-2 py-1 rounded-md bg-accent/10 text-accent text-xs font-medium hover:bg-accent/20 transition-colors">
                          +10
                        </button>
                      </div>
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
