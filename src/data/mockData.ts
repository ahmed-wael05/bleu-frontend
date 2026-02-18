import { Order, Product, InventoryItem, StaffNote, SalesDataPoint, ShiftType } from '@/lib/types';

export const mockProducts: Product[] = [
  { id: '1', name: 'Espresso', category: 'Coffee', price: 3.50, available: true, stock: 120 },
  { id: '2', name: 'Cappuccino', category: 'Coffee', price: 4.50, available: true, stock: 85 },
  { id: '3', name: 'Latte', category: 'Coffee', price: 5.00, available: true, stock: 90 },
  { id: '4', name: 'Iced Americano', category: 'Cold Drinks', price: 4.00, available: true, stock: 60 },
  { id: '5', name: 'Matcha Latte', category: 'Cold Drinks', price: 5.50, available: true, stock: 40 },
  { id: '6', name: 'Croissant', category: 'Desserts', price: 3.00, available: true, stock: 25 },
  { id: '7', name: 'Chocolate Cake', category: 'Desserts', price: 6.00, available: true, stock: 12 },
  { id: '8', name: 'Blueberry Muffin', category: 'Desserts', price: 3.50, available: false, stock: 0 },
  { id: '9', name: 'Cold Brew', category: 'Cold Drinks', price: 4.50, available: true, stock: 55 },
  { id: '10', name: 'Flat White', category: 'Coffee', price: 4.75, available: true, stock: 70 },
];

const morningOrders: Order[] = [
  { id: '1', orderNumber: 'BL-001', items: [{ productId: '1', name: 'Espresso', quantity: 2, price: 3.50 }, { productId: '6', name: 'Croissant', quantity: 1, price: 3.00 }], total: 10.00, status: 'completed', customerName: 'Alice M.', createdAt: '2026-02-16T07:15:00', shift: 'morning' },
  { id: '2', orderNumber: 'BL-002', items: [{ productId: '2', name: 'Cappuccino', quantity: 1, price: 4.50 }], total: 4.50, status: 'completed', customerName: 'Jean D.', createdAt: '2026-02-16T08:20:00', shift: 'morning' },
  { id: '3', orderNumber: 'BL-003', items: [{ productId: '3', name: 'Latte', quantity: 1, price: 5.00 }, { productId: '7', name: 'Chocolate Cake', quantity: 1, price: 6.00 }], total: 11.00, status: 'preparing', customerName: 'Sophie R.', createdAt: '2026-02-16T09:05:00', shift: 'morning' },
  { id: '4', orderNumber: 'BL-004', items: [{ productId: '10', name: 'Flat White', quantity: 3, price: 4.75 }], total: 14.25, status: 'pending', customerName: 'Marc L.', createdAt: '2026-02-16T10:30:00', shift: 'morning' },
  { id: '5', orderNumber: 'BL-005', items: [{ productId: '1', name: 'Espresso', quantity: 1, price: 3.50 }, { productId: '6', name: 'Croissant', quantity: 2, price: 3.00 }], total: 9.50, status: 'completed', customerName: 'Claire B.', createdAt: '2026-02-16T11:00:00', shift: 'morning' },
  { id: '6', orderNumber: 'BL-006', items: [{ productId: '2', name: 'Cappuccino', quantity: 2, price: 4.50 }], total: 9.00, status: 'cancelled', customerName: 'Paul V.', createdAt: '2026-02-16T11:45:00', shift: 'morning' },
];

const eveningOrders: Order[] = [
  { id: '7', orderNumber: 'BL-007', items: [{ productId: '4', name: 'Iced Americano', quantity: 2, price: 4.00 }], total: 8.00, status: 'completed', customerName: 'Emma K.', createdAt: '2026-02-16T14:10:00', shift: 'evening' },
  { id: '8', orderNumber: 'BL-008', items: [{ productId: '5', name: 'Matcha Latte', quantity: 1, price: 5.50 }, { productId: '9', name: 'Cold Brew', quantity: 1, price: 4.50 }], total: 10.00, status: 'preparing', customerName: 'Lucas T.', createdAt: '2026-02-16T15:30:00', shift: 'evening' },
  { id: '9', orderNumber: 'BL-009', items: [{ productId: '7', name: 'Chocolate Cake', quantity: 2, price: 6.00 }, { productId: '3', name: 'Latte', quantity: 2, price: 5.00 }], total: 22.00, status: 'completed', customerName: 'Nina P.', createdAt: '2026-02-16T16:45:00', shift: 'evening' },
  { id: '10', orderNumber: 'BL-010', items: [{ productId: '9', name: 'Cold Brew', quantity: 3, price: 4.50 }], total: 13.50, status: 'pending', customerName: 'Hugo S.', createdAt: '2026-02-16T18:00:00', shift: 'evening' },
  { id: '11', orderNumber: 'BL-011', items: [{ productId: '4', name: 'Iced Americano', quantity: 1, price: 4.00 }, { productId: '5', name: 'Matcha Latte', quantity: 1, price: 5.50 }], total: 9.50, status: 'completed', customerName: 'Léa F.', createdAt: '2026-02-16T19:15:00', shift: 'evening' },
];

export const mockOrders: Order[] = [...morningOrders, ...eveningOrders];

export const getOrdersByShift = (shift: ShiftType) => mockOrders.filter(o => o.shift === shift);

export const mockInventory: InventoryItem[] = [
  { id: '1', name: 'Coffee Beans (Arabica)', unit: 'kg', currentStock: 8, minStock: 5, lastUpdated: '2026-02-16T06:00:00' },
  { id: '2', name: 'Whole Milk', unit: 'L', currentStock: 12, minStock: 10, lastUpdated: '2026-02-16T06:00:00' },
  { id: '3', name: 'Oat Milk', unit: 'L', currentStock: 3, minStock: 5, lastUpdated: '2026-02-16T06:00:00' },
  { id: '4', name: 'Sugar', unit: 'kg', currentStock: 4, minStock: 3, lastUpdated: '2026-02-16T06:00:00' },
  { id: '5', name: 'Matcha Powder', unit: 'g', currentStock: 150, minStock: 200, lastUpdated: '2026-02-16T06:00:00' },
  { id: '6', name: 'Chocolate Syrup', unit: 'L', currentStock: 2, minStock: 2, lastUpdated: '2026-02-16T06:00:00' },
  { id: '7', name: 'Vanilla Extract', unit: 'ml', currentStock: 80, minStock: 50, lastUpdated: '2026-02-16T06:00:00' },
  { id: '8', name: 'Flour', unit: 'kg', currentStock: 6, minStock: 4, lastUpdated: '2026-02-16T06:00:00' },
  { id: '9', name: 'Butter', unit: 'kg', currentStock: 1.5, minStock: 2, lastUpdated: '2026-02-16T06:00:00' },
  { id: '10', name: 'Blueberries', unit: 'kg', currentStock: 0.5, minStock: 1, lastUpdated: '2026-02-16T06:00:00' },
];

export const mockStaffNotes: StaffNote[] = [
  { id: '1', authorId: '1', authorName: 'Marie (Morning)', shift: 'morning', content: 'Espresso machine needs descaling by end of week. Running a bit slow on extraction.', createdAt: '2026-02-16T11:30:00' },
  { id: '2', authorId: '2', authorName: 'Thomas (Evening)', shift: 'evening', content: 'We ran out of oat milk around 7pm. Ordered more — arriving tomorrow morning.', createdAt: '2026-02-15T20:45:00' },
  { id: '3', authorId: '1', authorName: 'Marie (Morning)', shift: 'morning', content: 'New blueberry muffin recipe tested today. Customers loved it! Recipe card is in the kitchen drawer.', createdAt: '2026-02-15T12:00:00' },
  { id: '4', authorId: '2', authorName: 'Thomas (Evening)', shift: 'evening', content: 'Reminder: Health inspection scheduled for Thursday. Let\'s make sure everything is spotless.', createdAt: '2026-02-14T21:00:00' },
];

export const getMorningSalesData = (): SalesDataPoint[] => [
  { hour: '6 AM', sales: 45, orders: 8 },
  { hour: '7 AM', sales: 120, orders: 22 },
  { hour: '8 AM', sales: 185, orders: 34 },
  { hour: '9 AM', sales: 150, orders: 28 },
  { hour: '10 AM', sales: 95, orders: 18 },
  { hour: '11 AM', sales: 75, orders: 14 },
  { hour: '12 PM', sales: 110, orders: 20 },
  { hour: '1 PM', sales: 65, orders: 12 },
];

export const getEveningSalesData = (): SalesDataPoint[] => [
  { hour: '2 PM', sales: 80, orders: 15 },
  { hour: '3 PM', sales: 95, orders: 18 },
  { hour: '4 PM', sales: 130, orders: 24 },
  { hour: '5 PM', sales: 160, orders: 30 },
  { hour: '6 PM', sales: 140, orders: 26 },
  { hour: '7 PM', sales: 110, orders: 20 },
  { hour: '8 PM', sales: 70, orders: 13 },
  { hour: '9 PM', sales: 40, orders: 8 },
];

export const categories = ['Coffee', 'Cold Drinks', 'Desserts'];
