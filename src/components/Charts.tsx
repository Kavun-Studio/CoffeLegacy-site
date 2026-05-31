import React from 'react';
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
  Cell,
} from 'recharts';

const financialData = [
  { day: 'Day 1', revenue: 0, expenses: 50 },
  { day: 'Day 5', revenue: 30, expenses: 60 },
  { day: 'Day 10', revenue: 80, expenses: 70 },
  { day: 'Day 15', revenue: 120, expenses: 90 },
  { day: 'Day 20', revenue: 180, expenses: 100 },
  { day: 'Day 25', revenue: 260, expenses: 130 },
  { day: 'Day 30', revenue: 400, expenses: 180 },
];

const demographicData = [
  { name: '18-22', value: 25 },
  { name: '22-35 (Core)', value: 55 },
  { name: '35-40', value: 20 },
];
const COLORS = ['#d4a373', '#4b3832', '#2d2926'];

export function FinancialChart({ lang }: { lang: 'ru' | 'en' | 'pl' }) {
  const revLabel = lang === 'ru' ? 'Доход' : lang === 'pl' ? 'Przychody' : 'Revenue';
  const expLabel = lang === 'ru' ? 'Расходы' : lang === 'pl' ? 'Wydatki' : 'Expenses';

  return (
    <div className="h-64 w-full text-xs font-mono">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={financialData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4b3832" stopOpacity={0.5} />
              <stop offset="95%" stopColor="#4b3832" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#d4a373" stopOpacity={0.5} />
              <stop offset="95%" stopColor="#d4a373" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="day" stroke="#4b3832" tick={{ fill: '#2d2926', opacity: 0.7 }} tickLine={false} axisLine={false} />
          <YAxis stroke="#4b3832" tick={{ fill: '#2d2926', opacity: 0.7 }} tickLine={false} axisLine={false} />
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
          <Tooltip 
            contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.7)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255, 255, 255, 1)', borderRadius: '16px' }}
            itemStyle={{ color: '#2d2926', fontWeight: 'bold' }}
          />
          <Area type="monotone" dataKey="revenue" name={revLabel} stroke="#4b3832" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
          <Area type="monotone" dataKey="expenses" name={expLabel} stroke="#d4a373" strokeWidth={2} fillOpacity={1} fill="url(#colorExp)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function DemographicChart({ lang }: { lang: 'ru' | 'en' | 'pl' }) {
  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={demographicData}
            cx="50%"
            cy="50%"
            innerRadius={40}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {demographicData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
             contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.7)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255, 255, 255, 1)', borderRadius: '16px', fontSize: '12px', fontFamily: 'monospace' }}
             itemStyle={{ color: '#2d2926', fontWeight: 'bold' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
