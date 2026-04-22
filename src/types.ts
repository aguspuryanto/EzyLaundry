export type UserRole = 'owner' | 'cashier' | 'employee';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  baseSalary: number;
  photoURL?: string;
  status: 'active' | 'inactive';
  createdAt: number;
  fcmTokens?: string[];
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
  totalOrders: number;
  loyaltyPoints: number;
  fcmTokens?: string[];
  lastOrderAt?: number;
}

export type OrderStatus = 'pending' | 'processing' | 'ready' | 'delivered' | 'cancelled';
export type PaymentStatus = 'unpaid' | 'paid';
export type LaundryUnit = 'kg' | 'pcs' | 'm';

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  items: string;
  unit: LaundryUnit;
  quantity: number;
  category: string;
  perfume: string;
  discount: number;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  estimateReadyAt: number;
  createdAt: number;
  createdBy: string;
  pickupDeliveryStatus?: 'pickup' | 'delivery' | 'none';
}

export interface Attendance {
  id: string;
  userId: string;
  userName: string;
  date: string; // YYYY-MM-DD
  checkIn?: number;
  checkOut?: number;
  photoIn?: string;
  photoOut?: string;
  locationIn?: string;
  locationOut?: string;
}

export interface Expense {
  id: string;
  date: number;
  amount: number;
  category: string;
  description: string;
  recordedBy: string;
}

export interface CashAdvance {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  installments: number;
  remainingAmount: number;
  status: 'pending' | 'active' | 'completed';
  createdAt: number;
}

export interface Payroll {
  id: string;
  userId: string;
  userName: string;
  month: number; // 0-11
  year: number;
  baseSalary: number;
  overtimeBonus: number;
  cashAdvanceDeduction: number;
  netSalary: number;
  status: 'paid' | 'pending';
  createdAt: number;
}
