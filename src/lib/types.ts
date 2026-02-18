export type ShiftType = 'morning' | 'evening';

export interface User {
  id: string;
  email: string;
  name: string;
  shift: ShiftType;
  avatar?: string;
}

export type OrderStatus = 'pending' | 'preparing' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  orderNumber: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  customerName: string;
  createdAt: string;
  shift: ShiftType;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image?: string;
  available: boolean;
  stock: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  unit: string;
  currentStock: number;
  minStock: number;
  lastUpdated: string;
}

export interface StaffNote {
  id: string;
  authorId: string;
  authorName: string;
  shift: ShiftType;
  content: string;
  createdAt: string;
}

export interface SalesDataPoint {
  hour: string;
  sales: number;
  orders: number;
}
