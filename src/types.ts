export type Language = 'th' | 'en' | 'mm';

export type TabId = 'summary' | 'record' | 'quotation' | 'account';

export type TxType = 'income' | 'expense';

export type ProductCategory = 'all' | 'fresh' | 'grilled' | 'promo';

export interface Product {
  id: string;
  name: string;
  nameEn: string;
  nameMm: string;
  pack: string;
  price: number;
  unitKg: number;
  cat: Exclude<ProductCategory, 'all'>;
  img?: string;
}

export interface TransactionItem {
  productId: string;
  name: string;
  qty: number;
  unitKg: number;
  pricePerKg: number;
  subtotal: number;
}

export interface Transaction {
  id: string;
  type: TxType;
  title: string;
  customer: string;
  amount: number;
  totalKg?: number;
  items?: TransactionItem[];
  date: string;
  isoDate: string;
  isUser?: boolean;
}

export interface QuotationItem {
  productId: string;
  name: string;
  pack: string;
  qty: number;
  unitKg: number;
  pricePerKg: number;
}

export interface SavedQuotation {
  id: string;
  quoteNumber: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  validityDays: number;
  deliveryFee: number;
  discount: number;
  notes: string;
  items: QuotationItem[];
  totalAmount: number;
  createdAt: string;
}

export interface BusinessProfile {
  companyName: string;
  branchName: string;
  email: string;
  phone: string;
  taxId: string;
  bankAccount: string;
  address: string;
  lastBackupAt?: string;
}
