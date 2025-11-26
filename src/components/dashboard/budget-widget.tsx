'use client';

import { Wallet, TrendingUp, TrendingDown, Receipt } from 'lucide-react';

export function BudgetWidget({ initialBudget, expenses }: { initialBudget: number; expenses: { item: string; cost: number }[] }) {
  const totalExpenses = expenses.reduce((acc, curr) => acc + curr.cost, 0);
  const remaining = initialBudget - totalExpenses;
  const spentPercentage = Math.min((totalExpenses / initialBudget) * 100, 100);

  return (
    <div className="rounded-2xl bg-white p-5 shadow-xl w-full hover:shadow-2xl transition-shadow duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">Budget Overview</h3>
            <p className="text-sm text-slate-500">{expenses.length} expenses tracked</p>
          </div>
        </div>
      </div>
      
      {/* Budget summary cards */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-100">
          <div className="flex items-center gap-1 text-emerald-600 mb-1">
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs font-medium">Budget</span>
          </div>
          <p className="text-xl font-bold text-emerald-700">${initialBudget.toLocaleString()}</p>
        </div>
        <div className={`rounded-xl p-3 border ${
          remaining < 0 
            ? 'bg-gradient-to-br from-red-50 to-rose-50 border-red-100' 
            : 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100'
        }`}>
          <div className={`flex items-center gap-1 mb-1 ${
            remaining < 0 ? 'text-red-600' : 'text-blue-600'
          }`}>
            {remaining < 0 ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
            <span className="text-xs font-medium">Remaining</span>
          </div>
          <p className={`text-xl font-bold ${remaining < 0 ? 'text-red-700' : 'text-blue-700'}`}>
            ${Math.abs(remaining).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-slate-500 mb-1">
          <span>Spent</span>
          <span>{spentPercentage.toFixed(0)}%</span>
        </div>
        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-500 ${
              spentPercentage > 90 
                ? 'bg-gradient-to-r from-red-500 to-rose-500' 
                : spentPercentage > 70 
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500'
                  : 'bg-gradient-to-r from-emerald-500 to-teal-500'
            }`}
            style={{ width: `${spentPercentage}%` }}
          />
        </div>
      </div>

      {/* Expenses list */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          <Receipt className="w-3 h-3" />
          <span>Expenses</span>
        </div>
        {expenses.map((expense, index) => (
          <div key={index} className="flex justify-between items-center py-2 border-b border-slate-100 last:border-0">
            <span className="text-sm text-slate-700">{expense.item}</span>
            <span className="text-sm font-medium text-slate-600">${expense.cost.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
