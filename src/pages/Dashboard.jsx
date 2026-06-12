import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  FiDollarSign, 
  FiArrowUpRight, 
  FiArrowDownRight,
  FiTrendingUp
} from 'react-icons/fi';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useExpense } from '../contexts/ExpenseContext';
import { useCurrency } from '../contexts/CurrencyContext';
import './Dashboard.css';

const COLORS = ['#38bdf8', '#22c55e', '#ef4444', '#f59e0b', '#8b5cf6'];

const Dashboard = () => {
  const { transactions } = useExpense();
  const { currency, currencySymbol } = useCurrency();

  // Compute Summary
  const { totalIncome, totalExpense, balance } = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach(t => {
      if (t.type === 'income') income += t.amount;
      if (t.type === 'expense') expense += t.amount;
    });
    return {
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense
    };
  }, [transactions]);

  // Compute Pie Chart Data
  const pieData = useMemo(() => {
    const categories = {};
    transactions.forEach(t => {
      if (t.type === 'expense') {
        categories[t.category] = (categories[t.category] || 0) + t.amount;
      }
    });
    return Object.keys(categories).map(key => ({
      name: key,
      value: categories[key]
    })).sort((a, b) => b.value - a.value);
  }, [transactions]);

  // Compute Monthly Data for Area Chart dynamically
  const monthlyData = useMemo(() => {
    if (transactions.length === 0) {
      // If no data, show just the current month as empty
      const currentMonth = new Date().toLocaleString('default', { month: 'short' });
      return [{ name: currentMonth, income: 0, expense: 0 }];
    }

    const grouped = {};

    transactions.forEach(t => {
      // Get month short name (e.g., "Jan", "Feb")
      const dateObj = new Date(t.date);
      const monthName = dateObj.toLocaleString('default', { month: 'short' });
      // To handle multiple years better, you could do `${monthName} ${dateObj.getFullYear()}`
      // but for a simple chart "short month" is fine if it's within the same year.
      const yearMonth = `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}`;

      if (!grouped[yearMonth]) {
        grouped[yearMonth] = { name: monthName, income: 0, expense: 0, timestamp: dateObj.getTime() };
      }

      if (t.type === 'income') {
        grouped[yearMonth].income += t.amount;
      } else {
        grouped[yearMonth].expense += t.amount;
      }
    });

    // Convert to array and sort chronologically
    return Object.values(grouped).sort((a, b) => a.timestamp - b.timestamp);
  }, [transactions]);

  const generatePDF = () => {
    const doc = new jsPDF();
    
    // Title
    doc.setFontSize(20);
    doc.text('FinTrack - Financial Report', 14, 22);
    
    // Add Date
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);

    const displaySymbol = ['INR', 'AED', 'SAR'].includes(currency) ? `${currency} ` : currencySymbol;

    // Summary Box
    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text(`Total Income: +${displaySymbol}${totalIncome.toFixed(2)}`, 14, 42);
    doc.text(`Total Expense: -${displaySymbol}${totalExpense.toFixed(2)}`, 14, 48);
    doc.text(`Net Balance: ${displaySymbol}${balance.toFixed(2)}`, 14, 54);

    // Transactions Table
    const tableColumn = ["Date", "Description", "Category", "Type", "Amount"];
    const tableRows = [];

    transactions.forEach(t => {
      const transactionData = [
        t.date,
        t.description || '-',
        t.category,
        t.type === 'income' ? 'Income' : 'Expense',
        `${displaySymbol}${t.amount.toFixed(2)}`
      ];
      tableRows.push(transactionData);
    });

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 62,
      theme: 'striped',
      headStyles: { fillColor: [56, 189, 248] },
      styles: { fontSize: 10 }
    });

    doc.save(`FinTrack_Report_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  return (
    <motion.div 
      className="dashboard-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <header className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back, here's your financial overview.</p>
        </div>
        <button 
          className="btn btn-outline" 
          onClick={generatePDF} 
          disabled={transactions.length === 0}
          style={{ opacity: transactions.length === 0 ? 0.5 : 1, cursor: transactions.length === 0 ? 'not-allowed' : 'pointer' }}
        >
          Export PDF
        </button>
      </header>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="card glass-panel">
          <div className="card-icon balance">
            <FiDollarSign />
          </div>
          <div className="card-info">
            <h3>Total Balance</h3>
            <h2>{currencySymbol}{balance.toFixed(2)}</h2>
            <span className="trend positive"><FiTrendingUp /> Calculated from data</span>
          </div>
        </div>

        <div className="card glass-panel">
          <div className="card-icon income">
            <FiArrowUpRight />
          </div>
          <div className="card-info">
            <h3>Total Income</h3>
            <h2>{currencySymbol}{totalIncome.toFixed(2)}</h2>
          </div>
        </div>

        <div className="card glass-panel">
          <div className="card-icon expense">
            <FiArrowDownRight />
          </div>
          <div className="card-info">
            <h3>Total Expense</h3>
            <h2>{currencySymbol}{totalExpense.toFixed(2)}</h2>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-card glass-panel">
          <h3>Income vs Expense</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Area type="monotone" dataKey="income" stroke="#22c55e" fillOpacity={1} fill="url(#colorIncome)" />
                <Area type="monotone" dataKey="expense" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpense)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card glass-panel">
          <h3>Expense Categories</h3>
          <div className="chart-container">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: '#f8fafc' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94a3b8' }}>
                No expenses to display
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
