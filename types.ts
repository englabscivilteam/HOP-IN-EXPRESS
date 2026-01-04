
export interface Sale {
  id: string;
  date: string;
  amount: number;
  method: 'Cash' | 'Card' | 'WhatsApp Pay';
  category: string;
}

export interface Expense {
  id: string;
  date: string;
  amount: number;
  category: string;
  description: string;
}

export interface Purchase {
  id: string;
  date: string;
  supplier: string;
  item: string;
  amount: number;
  unitCost: number;
}

export interface Salary {
  id: string;
  employeeName: string;
  month: string;
  amount: number;
  status: 'Paid' | 'Pending';
}

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  stock: number;
  minStock: number;
  price: number;
}

export interface BusinessData {
  sales: Sale[];
  expenses: Expense[];
  purchases: Purchase[];
  salaries: Salary[];
  inventory: InventoryItem[];
}
