'use client';

import { CheckCircle2, Circle, ListChecks } from 'lucide-react';
import { useState } from 'react';

export function ChecklistWidget({ title, items }: { title: string; items: string[] }) {
  const [checkedState, setCheckedState] = useState<boolean[]>(
    new Array(items.length).fill(false)
  );

  const handleOnChange = (position: number) => {
    const updatedCheckedState = checkedState.map((item, index) =>
      index === position ? !item : item
    );
    setCheckedState(updatedCheckedState);
  };

  const completedCount = checkedState.filter(Boolean).length;
  const progress = (completedCount / items.length) * 100;

  return (
    <div className="rounded-2xl bg-white p-5 shadow-xl w-full hover:shadow-2xl transition-shadow duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
            <ListChecks className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">{title}</h3>
            <p className="text-sm text-slate-500">{completedCount} of {items.length} completed</p>
          </div>
        </div>
      </div>
      
      {/* Progress bar */}
      <div className="h-2 bg-slate-100 rounded-full mb-4 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <ul className="space-y-2">
        {items.map((item, index) => (
          <li 
            key={index} 
            onClick={() => handleOnChange(index)}
            className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 ${
              checkedState[index] 
                ? 'bg-emerald-50 border border-emerald-200' 
                : 'bg-slate-50 border border-slate-100 hover:bg-slate-100'
            }`}
          >
            {checkedState[index] ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
            ) : (
              <Circle className="w-5 h-5 text-slate-300 flex-shrink-0" />
            )}
            <span
              className={`text-sm flex-1 transition-all duration-200 ${
                checkedState[index] ? 'text-emerald-700 line-through' : 'text-slate-700'
              }`}
            >
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
