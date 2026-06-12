import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { useExpense } from '../contexts/ExpenseContext';
import './Analytics.css';

const Analytics = () => {
  const { transactions } = useExpense();

  const categoryData = useMemo(() => {
    const data = {};
    transactions.forEach(t => {
      if (!data[t.category]) {
        data[t.category] = { name: t.category, income: 0, expense: 0 };
      }
      if (t.type === 'income') {
        data[t.category].income += t.amount;
      } else {
        data[t.category].expense += t.amount;
      }
    });
    return Object.values(data).sort((a, b) => b.expense - a.expense);
  }, [transactions]);

  return (
    <motion.div 
      className="analytics-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <header className="analytics-header">
        <div>
          <h1>Analytics</h1>
          <p>Detailed breakdown of your finances.</p>
        </div>
      </header>

      <div className="analytics-content">
        <div className="chart-card glass-panel full-width">
          <h3>Income & Expense by Category</h3>
          <div className="chart-container large">
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={categoryData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: '#f8fafc' }}
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  />
                  <Legend />
                  <Bar dataKey="income" name="Income" fill="#22c55e" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expense" name="Expense" fill="#ef4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="empty-chart">No data available for analytics yet.</div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Analytics;
