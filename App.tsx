
import React, { useState, useEffect, useMemo } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, Cell 
} from 'recharts';
import { Sale, Expense, Purchase, Salary, InventoryItem, BusinessData } from './types';
import { getBusinessInsights } from './services/geminiService';

// Initial Mock Data
const INITIAL_SALES: Sale[] = [
  { id: '1', date: '2023-10-01', amount: 450, method: 'Card', category: 'Groceries' },
  { id: '2', date: '2023-10-02', amount: 320, method: 'Cash', category: 'Snacks' },
  { id: '3', date: '2023-10-03', amount: 580, method: 'Card', category: 'Dairy' },
];

const INITIAL_INVENTORY: InventoryItem[] = [
  { id: '1', name: 'Milk 2L', sku: 'MLK-001', stock: 15, minStock: 20, price: 1.50 },
  { id: '2', name: 'Bread Loaf', sku: 'BRD-002', stock: 10, minStock: 15, price: 1.20 },
  { id: '3', name: 'Crisps Multipack', sku: 'CRP-003', stock: 45, minStock: 30, price: 3.50 },
];

const SHOP_WHATSAPP = "447453313017";

const EXPENSE_CATEGORIES = [
  'Alcohal', 
  'Alternative Smoking', 
  'Chiller', 
  'Confect Lonery', 
  'Drinks', 
  'Grocertes', 
  'House hold', 
  'Miscellaneus', 
  'Snacks', 
  'Tabacco Sundr', 
  'Unclassified', 
  'Tabacco', 
  'Paypoint', 
  'Pet'
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'sales' | 'expenses' | 'purchases' | 'salary' | 'inventory'>('dashboard');
  const [sales, setSales] = useState<Sale[]>(() => JSON.parse(localStorage.getItem('sales') || JSON.stringify(INITIAL_SALES)));
  const [expenses, setExpenses] = useState<Expense[]>(() => JSON.parse(localStorage.getItem('expenses') || '[]'));
  const [purchases, setPurchases] = useState<Purchase[]>(() => JSON.parse(localStorage.getItem('purchases') || '[]'));
  const [salaries, setSalaries] = useState<Salary[]>(() => JSON.parse(localStorage.getItem('salaries') || '[]'));
  const [inventory, setInventory] = useState<InventoryItem[]>(() => JSON.parse(localStorage.getItem('inventory') || JSON.stringify(INITIAL_INVENTORY)));
  
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiInsight, setAiInsight] = useState<string | undefined>('');

  useEffect(() => {
    localStorage.setItem('sales', JSON.stringify(sales));
    localStorage.setItem('expenses', JSON.stringify(expenses));
    localStorage.setItem('purchases', JSON.stringify(purchases));
    localStorage.setItem('salaries', JSON.stringify(salaries));
    localStorage.setItem('inventory', JSON.stringify(inventory));
  }, [sales, expenses, purchases, salaries, inventory]);

  const handleGetInsights = async () => {
    setIsAiLoading(true);
    const data: BusinessData = { sales, expenses, purchases, salaries, inventory };
    const insight = await getBusinessInsights(data);
    setAiInsight(insight);
    setIsAiLoading(false);
  };

  // Stats
  const totalSales = sales.reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const lowStockItems = inventory.filter(item => item.stock <= item.minStock);

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <nav className="w-full md:w-64 bg-indigo-900 text-white p-6 space-y-8 sticky top-0 h-auto md:h-screen overflow-y-auto z-10">
        <div className="border-b border-indigo-700 pb-4">
          <h1 className="text-xl font-bold uppercase tracking-wider">Hop In Express</h1>
          <p className="text-xs text-indigo-300 mt-1">37 High Street, SO50 5LG</p>
        </div>
        
        <ul className="space-y-4">
          <li>
            <button onClick={() => setActiveTab('dashboard')} className={`w-full text-left px-4 py-2 rounded-lg transition ${activeTab === 'dashboard' ? 'bg-indigo-700 font-bold' : 'hover:bg-indigo-800'}`}>
              <i className="fas fa-chart-line mr-3 w-5"></i> Dashboard
            </button>
          </li>
          <li>
            <button onClick={() => setActiveTab('sales')} className={`w-full text-left px-4 py-2 rounded-lg transition ${activeTab === 'sales' ? 'bg-indigo-700 font-bold' : 'hover:bg-indigo-800'}`}>
              <i className="fas fa-cash-register mr-3 w-5"></i> Daily Sales
            </button>
          </li>
          <li>
            <button onClick={() => setActiveTab('expenses')} className={`w-full text-left px-4 py-2 rounded-lg transition ${activeTab === 'expenses' ? 'bg-indigo-700 font-bold' : 'hover:bg-indigo-800'}`}>
              <i className="fas fa-receipt mr-3 w-5"></i> Weekly Expenses
            </button>
          </li>
          <li>
            <button onClick={() => setActiveTab('purchases')} className={`w-full text-left px-4 py-2 rounded-lg transition ${activeTab === 'purchases' ? 'bg-indigo-700 font-bold' : 'hover:bg-indigo-800'}`}>
              <i className="fas fa-shopping-cart mr-3 w-5"></i> Monthly Purchases
            </button>
          </li>
          <li>
            <button onClick={() => setActiveTab('salary')} className={`w-full text-left px-4 py-2 rounded-lg transition ${activeTab === 'salary' ? 'bg-indigo-700 font-bold' : 'hover:bg-indigo-800'}`}>
              <i className="fas fa-users mr-3 w-5"></i> Monthly Salary
            </button>
          </li>
          <li>
            <button onClick={() => setActiveTab('inventory')} className={`w-full text-left px-4 py-2 rounded-lg transition ${activeTab === 'inventory' ? 'bg-indigo-700 font-bold' : 'hover:bg-indigo-800'}`}>
              <i className="fas fa-boxes-stacked mr-3 w-5"></i> Inventory
            </button>
          </li>
        </ul>

        <div className="pt-8 mt-8 border-t border-indigo-700">
           <a href={`https://wa.me/${SHOP_WHATSAPP}`} target="_blank" rel="noreferrer" className="flex items-center space-x-2 text-indigo-300 hover:text-white transition">
             <i className="fab fa-whatsapp text-green-400 text-lg"></i>
             <span className="text-sm font-mono">+{SHOP_WHATSAPP}</span>
           </a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-10 bg-gray-50 overflow-y-auto">
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-800">Business Overview</h2>
                <p className="text-gray-500">Welcome back, Shop Owner!</p>
              </div>
              <button 
                onClick={handleGetInsights}
                disabled={isAiLoading}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-full font-semibold shadow-lg transition-all flex items-center justify-center disabled:opacity-50"
              >
                {isAiLoading ? <i className="fas fa-circle-notch fa-spin mr-2"></i> : <i className="fas fa-wand-magic-sparkles mr-2"></i>}
                Ask Gemini for Insights
              </button>
            </header>

            {/* Insight Card */}
            {aiInsight && (
              <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl shadow-sm">
                <div className="flex items-center space-x-2 mb-3">
                  <i className="fas fa-robot text-indigo-600"></i>
                  <h3 className="font-bold text-indigo-900">Gemini Business Analysis</h3>
                </div>
                <div className="text-gray-700 leading-relaxed whitespace-pre-wrap text-sm md:text-base">
                  {aiInsight}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <p className="text-gray-500 text-sm mb-1 uppercase tracking-wider font-semibold">Total Sales (Period)</p>
                <p className="text-4xl font-bold text-green-600">£{totalSales.toFixed(2)}</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <p className="text-gray-500 text-sm mb-1 uppercase tracking-wider font-semibold">Total Expenses</p>
                <p className="text-4xl font-bold text-red-600">£{totalExpenses.toFixed(2)}</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <p className="text-gray-500 text-sm mb-1 uppercase tracking-wider font-semibold">Low Stock Alerts</p>
                <p className="text-4xl font-bold text-orange-500">{lowStockItems.length}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-[400px]">
                <h3 className="text-lg font-bold mb-6">Sales Trend</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={sales}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(value: number) => `£${value.toFixed(2)}`} />
                    <Legend />
                    <Line type="monotone" dataKey="amount" stroke="#4f46e5" strokeWidth={3} activeDot={{ r: 8 }} name="Sales Amount" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-[400px]">
                <h3 className="text-lg font-bold mb-6">Inventory Status</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={inventory}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="stock" fill="#6366f1" radius={[4, 4, 0, 0]} name="Current Stock" />
                    <Bar dataKey="minStock" fill="#e2e8f0" radius={[4, 4, 0, 0]} name="Min Threshold" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'sales' && (
          <SalesTracker sales={sales} setSales={setSales} />
        )}

        {activeTab === 'expenses' && (
          <ExpenseTracker expenses={expenses} setExpenses={setExpenses} />
        )}

        {activeTab === 'purchases' && (
          <PurchaseTracker purchases={purchases} setPurchases={setPurchases} />
        )}

        {activeTab === 'salary' && (
          <SalaryManager salaries={salaries} setSalaries={setSalaries} />
        )}

        {activeTab === 'inventory' && (
          <InventoryManager inventory={inventory} setInventory={setInventory} />
        )}
      </main>
    </div>
  );
};

// --- Sub Components ---

const SalesTracker: React.FC<{ sales: Sale[], setSales: React.Dispatch<React.SetStateAction<Sale[]>> }> = ({ sales, setSales }) => {
  const [formData, setFormData] = useState({ date: new Date().toISOString().split('T')[0], amount: '', method: 'Card' as const, category: '' });

  const addSale = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.amount || !formData.category) return;
    const newSale: Sale = {
      id: Math.random().toString(36).substr(2, 9),
      date: formData.date,
      amount: parseFloat(formData.amount),
      method: formData.method,
      category: formData.category
    };
    setSales(prev => [newSale, ...prev]);
    setFormData({ ...formData, amount: '', category: '' });
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold">Daily Sales</h2>
      <form onSubmit={addSale} className="bg-white p-6 rounded-2xl border border-gray-100 grid grid-cols-1 md:grid-cols-4 gap-4 items-end shadow-sm">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Amount (£)</label>
          <input type="number" step="0.01" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="0.00" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <input type="text" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Groceries, Soft Drinks..." />
        </div>
        <button type="submit" className="bg-indigo-600 text-white font-bold py-2 rounded-lg hover:bg-indigo-700 transition shadow-md">Add Sale</button>
      </form>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 font-semibold text-sm">Date</th>
                <th className="px-6 py-4 font-semibold text-sm">Category</th>
                <th className="px-6 py-4 font-semibold text-sm">Amount</th>
                <th className="px-6 py-4 font-semibold text-sm">Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sales.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-gray-400">No sales recorded yet.</td>
                </tr>
              ) : sales.map(sale => (
                <tr key={sale.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 text-sm">{sale.date}</td>
                  <td className="px-6 py-4 text-sm font-medium">{sale.category}</td>
                  <td className="px-6 py-4 text-sm font-bold text-green-600">£{sale.amount.toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    <span className="bg-gray-100 px-2 py-1 rounded-md text-xs">{sale.method}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ExpenseTracker: React.FC<{ expenses: Expense[], setExpenses: React.Dispatch<React.SetStateAction<Expense[]>> }> = ({ expenses, setExpenses }) => {
  const [formData, setFormData] = useState({ date: new Date().toISOString().split('T')[0], amount: '', category: '', description: '' });
  
  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  const addExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.amount || !formData.category) return;
    const newExpense: Expense = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      amount: parseFloat(formData.amount)
    };
    setExpenses(prev => [newExpense, ...prev]);
    setFormData({ date: new Date().toISOString().split('T')[0], amount: '', category: '', description: '' });
  };

  // Filtered Expenses
  const filteredExpenses = useMemo(() => {
    return expenses.filter(exp => {
      const matchesSearch = exp.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            exp.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === '' || exp.category === filterCategory;
      const matchesDate = (startDate === '' || exp.date >= startDate) && 
                          (endDate === '' || exp.date <= endDate);
      return matchesSearch && matchesCategory && matchesDate;
    });
  }, [expenses, searchTerm, filterCategory, startDate, endDate]);

  // Chart data calculation (based on filtered data)
  const categoryTotals = useMemo(() => {
    const totals = EXPENSE_CATEGORIES.reduce((acc, cat) => {
      acc[cat] = 0;
      return acc;
    }, {} as Record<string, number>);

    filteredExpenses.forEach(exp => {
      if (totals[exp.category] !== undefined) {
        totals[exp.category] += exp.amount;
      } else {
        totals['Unclassified'] = (totals['Unclassified'] || 0) + exp.amount;
      }
    });

    return Object.entries(totals)
      .map(([name, total]) => ({ name, total }))
      .filter(item => item.total > 0 || EXPENSE_CATEGORIES.includes(item.name));
  }, [filteredExpenses]);

  const clearFilters = () => {
    setSearchTerm('');
    setStartDate('');
    setEndDate('');
    setFilterCategory('');
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold">Weekly Expenses</h2>

      {/* Filter Bar */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 flex items-center">
          <i className="fas fa-filter mr-2"></i> Search & Filters
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <i className="fas fa-search absolute left-3 top-3 text-gray-400"></i>
            <input 
              type="text" 
              placeholder="Search description..." 
              value={searchTerm} 
              onChange={e => setSearchTerm(e.target.value)} 
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <select 
              value={filterCategory} 
              onChange={e => setFilterCategory(e.target.value)} 
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
            >
              <option value="">All Categories</option>
              {EXPENSE_CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <input 
              type="date" 
              value={startDate} 
              onChange={e => setStartDate(e.target.value)} 
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              title="Start Date"
            />
            <span className="text-gray-400">to</span>
            <input 
              type="date" 
              value={endDate} 
              onChange={e => setEndDate(e.target.value)} 
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              title="End Date"
            />
          </div>
          <button 
            onClick={clearFilters}
            className="px-4 py-2 text-gray-500 hover:text-indigo-600 font-medium transition flex items-center justify-center"
          >
            <i className="fas fa-undo mr-2 text-xs"></i> Reset Filters
          </button>
        </div>
      </div>

      {/* Expense Chart */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-lg font-bold mb-6 flex items-center justify-between">
          <div className="flex items-center">
            <i className="fas fa-chart-bar mr-2 text-red-500"></i>
            Expenses by Category {filteredExpenses.length !== expenses.length && <span className="ml-2 text-sm font-normal text-gray-400">(Filtered)</span>}
          </div>
          <span className="text-sm font-bold text-red-600 bg-red-50 px-3 py-1 rounded-full">
            Total: £{filteredExpenses.reduce((sum, e) => sum + e.amount, 0).toFixed(2)}
          </span>
        </h3>
        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryTotals} margin={{ top: 10, right: 30, left: 20, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" angle={-45} textAnchor="end" interval={0} height={80} fontSize={10} />
              <YAxis />
              <Tooltip formatter={(value: number) => `£${value.toFixed(2)}`} />
              <Bar dataKey="total" fill="#ef4444" radius={[4, 4, 0, 0]} name="Total Spend">
                {categoryTotals.map((entry, index) => (
                   <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#ef4444' : '#f87171'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <form onSubmit={addExpense} className="bg-white p-6 rounded-2xl border border-gray-100 grid grid-cols-1 md:grid-cols-5 gap-4 items-end shadow-sm">
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-red-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Amount (£)</label>
          <input type="number" step="0.01" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-red-500 outline-none" placeholder="0.00" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full border rounded-lg p-2 bg-white focus:ring-2 focus:ring-red-500 outline-none">
            <option value="">Select...</option>
            {EXPENSE_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <input type="text" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-red-500 outline-none" placeholder="Detail..." />
        </div>
        <button type="submit" className="bg-red-600 text-white font-bold py-2 rounded-lg hover:bg-red-700 transition shadow-md">Add Expense</button>
      </form>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 font-semibold text-sm">Date</th>
                <th className="px-6 py-4 font-semibold text-sm">Category</th>
                <th className="px-6 py-4 font-semibold text-sm">Description</th>
                <th className="px-6 py-4 font-semibold text-sm">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredExpenses.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-gray-400">No matching expenses found.</td>
                </tr>
              ) : filteredExpenses.map(exp => (
                <tr key={exp.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 text-sm">{exp.date}</td>
                  <td className="px-6 py-4 text-sm font-medium">
                    <span className="bg-red-50 text-red-700 px-2 py-1 rounded text-xs">{exp.category}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{exp.description}</td>
                  <td className="px-6 py-4 text-sm font-bold text-red-600">£{exp.amount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const PurchaseTracker: React.FC<{ purchases: Purchase[], setPurchases: React.Dispatch<React.SetStateAction<Purchase[]>> }> = ({ purchases, setPurchases }) => {
  const [formData, setFormData] = useState({ date: new Date().toISOString().split('T')[0], supplier: '', item: '', amount: '', unitCost: '' });

  const addPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.supplier || !formData.amount || !formData.unitCost) return;
    const newPurchase: Purchase = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      amount: parseFloat(formData.amount),
      unitCost: parseFloat(formData.unitCost)
    };
    setPurchases(prev => [newPurchase, ...prev]);
    setFormData({ date: new Date().toISOString().split('T')[0], supplier: '', item: '', amount: '', unitCost: '' });
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold">Monthly Purchases (Stock Buy)</h2>
      <form onSubmit={addPurchase} className="bg-white p-6 rounded-2xl border border-gray-100 grid grid-cols-1 md:grid-cols-6 gap-4 items-end shadow-sm">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Supplier</label>
          <input type="text" value={formData.supplier} onChange={e => setFormData({...formData, supplier: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Bestway, Booker..." />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Item/Batch</label>
          <input type="text" value={formData.item} onChange={e => setFormData({...formData, item: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Case of Pepsi..." />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Unit Cost (£)</label>
          <input type="number" step="0.01" value={formData.unitCost} onChange={e => setFormData({...formData, unitCost: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="0.00" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Total Cost (£)</label>
          <input type="number" step="0.01" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="0.00" />
        </div>
        <button type="submit" className="bg-indigo-600 text-white font-bold py-2 rounded-lg hover:bg-indigo-700 transition shadow-md">Log Purchase</button>
      </form>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 font-semibold text-sm">Date</th>
                <th className="px-6 py-4 font-semibold text-sm">Supplier</th>
                <th className="px-6 py-4 font-semibold text-sm">Item</th>
                <th className="px-6 py-4 font-semibold text-sm">Unit Cost</th>
                <th className="px-6 py-4 font-semibold text-sm">Total Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {purchases.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-400">No purchases logged.</td>
                </tr>
              ) : purchases.map(p => (
                <tr key={p.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 text-sm">{p.date}</td>
                  <td className="px-6 py-4 text-sm font-medium">{p.supplier}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{p.item}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-indigo-600">£{(p.unitCost || 0).toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm font-bold">£{p.amount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const SalaryManager: React.FC<{ salaries: Salary[], setSalaries: React.Dispatch<React.SetStateAction<Salary[]>> }> = ({ salaries, setSalaries }) => {
  const currentDefaultMonth = `${new Date().toLocaleString('default', { month: 'long' })} ${new Date().getFullYear()}`;
  const [formData, setFormData] = useState({ employeeName: '', month: currentDefaultMonth, amount: '', status: 'Pending' as const });
  const [reportMonth, setReportMonth] = useState(currentDefaultMonth);

  const addSalary = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.employeeName || !formData.amount) return;
    const newSalary: Salary = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      amount: parseFloat(formData.amount)
    };
    setSalaries(prev => [newSalary, ...prev]);
    setFormData({ ...formData, employeeName: '', amount: '' });
  };

  const toggleStatus = (id: string) => {
    setSalaries(prev => prev.map(s => s.id === id ? { ...s, status: s.status === 'Paid' ? 'Pending' : 'Paid' } : s));
  };

  const deleteSalary = (id: string) => {
    setSalaries(prev => prev.filter(s => s.id !== id));
  };

  // Get unique months for report selector
  const availableMonths = useMemo(() => {
    const months = Array.from(new Set(salaries.map(s => s.month)));
    if (!months.includes(currentDefaultMonth)) months.push(currentDefaultMonth);
    return months.sort();
  }, [salaries, currentDefaultMonth]);

  // Compute stats for selected report month
  const reportStats = useMemo(() => {
    const monthlySalaries = salaries.filter(s => s.month === reportMonth);
    const total = monthlySalaries.reduce((sum, s) => sum + s.amount, 0);
    const paid = monthlySalaries.filter(s => s.status === 'Paid').reduce((sum, s) => sum + s.amount, 0);
    const pending = total - paid;
    const count = monthlySalaries.length;
    return { total, paid, pending, count };
  }, [salaries, reportMonth]);

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Monthly Salary</h2>
      </div>

      {/* Monthly Report Summary */}
      <div className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
              <i className="fas fa-file-invoice-dollar"></i>
            </div>
            <h3 className="text-lg font-bold">Monthly Summary Report</h3>
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-500">Select Month:</label>
            <select 
              value={reportMonth} 
              onChange={e => setReportMonth(e.target.value)}
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50 text-sm font-semibold"
            >
              {availableMonths.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Total Employees</p>
            <p className="text-2xl font-bold">{reportStats.count}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Total Salary Owed</p>
            <p className="text-2xl font-bold text-indigo-700">£{reportStats.total.toFixed(2)}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-xl border border-green-100">
            <p className="text-xs font-semibold text-green-600 uppercase mb-1">Paid Amount</p>
            <p className="text-2xl font-bold text-green-700">£{reportStats.paid.toFixed(2)}</p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100">
            <p className="text-xs font-semibold text-yellow-600 uppercase mb-1">Pending Amount</p>
            <p className="text-2xl font-bold text-yellow-700">£{reportStats.pending.toFixed(2)}</p>
          </div>
        </div>

        {reportStats.total > 0 && (
          <div className="mt-6">
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-gray-500">PAYMENT PROGRESS</span>
              <span className="text-indigo-600">{Math.round((reportStats.paid / reportStats.total) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-600 h-full transition-all duration-1000" 
                style={{ width: `${(reportStats.paid / reportStats.total) * 100}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={addSalary} className="bg-white p-6 rounded-2xl border border-gray-100 grid grid-cols-1 md:grid-cols-4 gap-4 items-end shadow-sm">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Employee Name</label>
          <input type="text" value={formData.employeeName} onChange={e => setFormData({...formData, employeeName: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Name" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Month</label>
          <input type="text" value={formData.month} onChange={e => setFormData({...formData, month: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Amount (£)</label>
          <input type="number" step="0.01" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="0.00" />
        </div>
        <button type="submit" className="bg-indigo-600 text-white font-bold py-2 rounded-lg hover:bg-indigo-700 transition shadow-md">Record Salary</button>
      </form>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 font-semibold text-sm">Employee</th>
                <th className="px-6 py-4 font-semibold text-sm">Month</th>
                <th className="px-6 py-4 font-semibold text-sm">Amount</th>
                <th className="px-6 py-4 font-semibold text-sm">Status</th>
                <th className="px-6 py-4 font-semibold text-sm">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {salaries.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-400">No salary records found.</td>
                </tr>
              ) : salaries.map(s => (
                <tr key={s.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 text-sm font-medium">{s.employeeName}</td>
                  <td className="px-6 py-4 text-sm">{s.month}</td>
                  <td className="px-6 py-4 text-sm font-bold text-indigo-600">£{s.amount.toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${s.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm space-x-4">
                    <button onClick={() => toggleStatus(s.id)} className="text-indigo-600 hover:underline">Mark as {s.status === 'Paid' ? 'Pending' : 'Paid'}</button>
                    <button onClick={() => deleteSalary(s.id)} className="text-red-600 hover:text-red-800 transition"><i className="fas fa-trash"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const InventoryManager: React.FC<{ inventory: InventoryItem[], setInventory: React.Dispatch<React.SetStateAction<InventoryItem[]>> }> = ({ inventory, setInventory }) => {
  const [formData, setFormData] = useState({ name: '', sku: '', stock: '', minStock: '', price: '' });

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.stock) return;
    const newItem: InventoryItem = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      sku: formData.sku,
      stock: parseInt(formData.stock) || 0,
      minStock: parseInt(formData.minStock) || 0,
      price: parseFloat(formData.price) || 0
    };
    setInventory(prev => [...prev, newItem]);
    setFormData({ name: '', sku: '', stock: '', minStock: '', price: '' });
  };

  const updateStock = (id: string, delta: number) => {
    setInventory(prev => prev.map(item => item.id === id ? { ...item, stock: Math.max(0, item.stock + delta) } : item));
  };

  const updatePrice = (id: string, newPrice: number) => {
    setInventory(prev => prev.map(item => item.id === id ? { ...item, price: newPrice } : item));
  };

  const deleteItem = (id: string) => {
    if (confirm("Are you sure you want to remove this item from inventory?")) {
      setInventory(prev => prev.filter(item => item.id !== id));
    }
  };

  const sendWhatsAppAlert = (item?: InventoryItem) => {
    let message = "";
    if (item) {
      message = `*Hop In Express Inventory Alert*%0AItem: *${item.name}*%0AStock: *${item.stock}*%0AMin Threshold: *${item.minStock}*%0APlease restock immediately.`;
    } else {
      const lowStock = inventory.filter(i => i.stock <= i.minStock);
      if (lowStock.length === 0) return alert("No items are below minimum stock.");
      message = `*Hop In Express Low Stock Report*%0AThe following items need attention:%0A` + 
                lowStock.map(i => `• ${i.name} (Stock: ${i.stock}/${i.minStock})`).join('%0A');
    }
    window.open(`https://wa.me/${SHOP_WHATSAPP}?text=${message}`, '_blank');
  };

  const lowStockCount = inventory.filter(i => i.stock <= i.minStock).length;

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Inventory Management</h2>
        
        {lowStockCount > 0 && (
          <button 
            onClick={() => sendWhatsAppAlert()}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-full font-bold shadow-lg transition-all flex items-center justify-center animate-bounce"
          >
            <i className="fab fa-whatsapp mr-2 text-xl"></i>
            Notify Low Stock ({lowStockCount})
          </button>
        )}
      </div>

      {/* Alert Banner */}
      {lowStockCount > 0 && (
        <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-r-xl flex items-center justify-between shadow-sm">
          <div className="flex items-center">
            <i className="fas fa-exclamation-triangle text-orange-500 mr-3 text-lg"></i>
            <div>
              <p className="font-bold text-orange-800 text-sm">Stock Alert!</p>
              <p className="text-orange-700 text-xs">{lowStockCount} items have fallen below their minimum threshold.</p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={addItem} className="bg-white p-6 rounded-2xl border border-gray-100 grid grid-cols-1 md:grid-cols-6 gap-4 items-end shadow-sm">
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Item Name</label>
          <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Bread..." />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">SKU/Code</label>
          <input type="text" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="BRD-01" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
          <input type="number" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="0" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Min. Stock</label>
          <input type="number" value={formData.minStock} onChange={e => setFormData({...formData, minStock: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="0" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Price (£)</label>
          <input type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="0.00" />
        </div>
        <button type="submit" className="bg-indigo-600 text-white font-bold py-2 rounded-lg hover:bg-indigo-700 transition shadow-md">Add Item</button>
      </form>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 font-semibold text-sm">Item</th>
                <th className="px-6 py-4 font-semibold text-sm">SKU</th>
                <th className="px-6 py-4 font-semibold text-sm">Stock</th>
                <th className="px-6 py-4 font-semibold text-sm">Min. Alert</th>
                <th className="px-6 py-4 font-semibold text-sm">Price</th>
                <th className="px-6 py-4 font-semibold text-sm text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {inventory.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-gray-400">Inventory is empty.</td>
                </tr>
              ) : inventory.map(item => (
                <tr key={item.id} className={`${item.stock <= item.minStock ? 'bg-red-50 hover:bg-red-100' : 'hover:bg-gray-50'} transition`}>
                  <td className="px-6 py-4 text-sm font-medium">
                    {item.name}
                    {item.stock <= item.minStock && <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">Low Stock</span>}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{item.sku}</td>
                  <td className={`px-6 py-4 text-sm font-bold ${item.stock <= item.minStock ? 'text-red-600' : 'text-green-600'}`}>{item.stock}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{item.minStock}</td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center space-x-1 group">
                      <span className="text-gray-400 font-bold">£</span>
                      <input 
                        type="number" 
                        step="0.01" 
                        value={item.price} 
                        onChange={(e) => updatePrice(item.id, parseFloat(e.target.value) || 0)}
                        className="w-20 px-1 py-0.5 border-b border-transparent focus:border-indigo-500 hover:border-gray-300 outline-none bg-transparent transition text-sm font-semibold"
                        title="Click to edit price"
                      />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center justify-center space-x-2">
                      <button onClick={() => updateStock(item.id, 1)} className="p-1 px-3 bg-white border border-gray-200 hover:bg-gray-100 rounded text-gray-700 font-bold transition shadow-sm">+</button>
                      <button onClick={() => updateStock(item.id, -1)} className="p-1 px-3 bg-white border border-gray-200 hover:bg-gray-100 rounded text-gray-700 font-bold transition shadow-sm">-</button>
                      
                      {item.stock <= item.minStock && (
                        <button 
                          onClick={() => sendWhatsAppAlert(item)} 
                          className="p-1 px-3 bg-green-500 hover:bg-green-600 text-white rounded transition shadow-sm flex items-center"
                          title="Notify on WhatsApp"
                        >
                          <i className="fab fa-whatsapp"></i>
                          <span className="ml-1 text-xs font-bold hidden sm:inline">Alert</span>
                        </button>
                      )}

                      <button onClick={() => deleteItem(item.id)} className="p-1 px-3 text-red-500 hover:bg-white rounded transition" title="Delete"><i className="fas fa-trash-alt"></i></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default App;
