import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiTrash2, FiX, FiDownload } from 'react-icons/fi';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useExpense } from '../contexts/ExpenseContext';
import { useCurrency } from '../contexts/CurrencyContext';
import './Transactions.css';

const Transactions = () => {
  const { transactions, addTransaction, deleteTransaction } = useExpense();
  const { currency, currencySymbol } = useCurrency();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !category || !date) return;
    
    addTransaction({
      type,
      amount: parseFloat(amount),
      category,
      date,
      description
    });
    
    // Reset and close
    setAmount('');
    setCategory('');
    setDescription('');
    setIsModalOpen(false);
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    
    // Title
    doc.setFontSize(20);
    doc.text('FinTrack - Financial Report', 14, 22);
    
    // Add Date
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);

    // Calculate Totals
    let totalIncome = 0;
    let totalExpense = 0;
    transactions.forEach(t => {
      if(t.type === 'income') totalIncome += t.amount;
      else totalExpense += t.amount;
    });

    const displaySymbol = ['INR', 'AED', 'SAR'].includes(currency) ? `${currency} ` : currencySymbol;

    // Summary Box
    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text(`Total Income: +${displaySymbol}${totalIncome.toFixed(2)}`, 14, 42);
    doc.text(`Total Expense: -${displaySymbol}${totalExpense.toFixed(2)}`, 14, 48);
    doc.text(`Net Balance: ${displaySymbol}${(totalIncome - totalExpense).toFixed(2)}`, 14, 54);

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
      className="transactions-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <header className="transactions-header">
        <div>
          <h1>Transactions</h1>
          <p>Manage your income and expenses.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-outline" onClick={generatePDF} disabled={transactions.length === 0}>
            <FiDownload /> Export PDF
          </button>
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
            <FiPlus /> Add Transaction
          </button>
        </div>
      </header>

      <div className="transactions-list glass-panel">
        <div className="list-header">
          <div className="col">Date</div>
          <div className="col">Description</div>
          <div className="col">Category</div>
          <div className="col">Amount</div>
          <div className="col action-col">Action</div>
        </div>
        
        {transactions.length === 0 ? (
          <div className="empty-state">No transactions found. Add one to get started!</div>
        ) : (
          <div className="list-body">
            {transactions.map(t => (
              <div className="list-row" key={t.id}>
                <div className="col">{t.date}</div>
                <div className="col">{t.description || '-'}</div>
                <div className="col">
                  <span className={`category-badge ${t.type}`}>{t.category}</span>
                </div>
                <div className={`col amount ${t.type}`}>
                  {t.type === 'income' ? '+' : '-'}{currencySymbol}{t.amount.toFixed(2)}
                </div>
                <div className="col action-col">
                  <button className="delete-btn" onClick={() => deleteTransaction(t.id)}>
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Transaction Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <motion.div 
            className="modal-content glass-panel"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <div className="modal-header">
              <h2>Add Transaction</h2>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}><FiX /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group type-toggle">
                <button 
                  type="button" 
                  className={`toggle-btn ${type === 'expense' ? 'active expense' : ''}`}
                  onClick={() => setType('expense')}
                >
                  Expense
                </button>
                <button 
                  type="button" 
                  className={`toggle-btn ${type === 'income' ? 'active income' : ''}`}
                  onClick={() => setType('income')}
                >
                  Income
                </button>
              </div>

              <div className="form-group">
                <label>Amount ({currencySymbol})</label>
                <input 
                  type="number" 
                  step="0.01" 
                  value={amount} 
                  onChange={e => setAmount(e.target.value)} 
                  required 
                  placeholder="0.00"
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <input 
                  type="text" 
                  value={category} 
                  onChange={e => setCategory(e.target.value)} 
                  required 
                  placeholder="e.g. Food, Salary"
                />
              </div>

              <div className="form-group">
                <label>Date</label>
                <input 
                  type="date" 
                  value={date} 
                  onChange={e => setDate(e.target.value)} 
                  required 
                />
              </div>

              <div className="form-group">
                <label>Description (Optional)</label>
                <input 
                  type="text" 
                  value={description} 
                  onChange={e => setDescription(e.target.value)} 
                  placeholder="Notes..."
                />
              </div>

              <button type="submit" className="btn btn-primary submit-btn">
                Save Transaction
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default Transactions;
