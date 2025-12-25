
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Label } from 'recharts';

interface RiskGaugeProps {
  score: number;
  label: string;
}

const RiskGauge: React.FC<RiskGaugeProps> = ({ score, label }) => {
  const data = [
    { value: score },
    { value: 100 - score },
  ];

  const getColor = (val: number) => {
    if (val < 30) return '#10B981'; // Green (Safe)
    if (val < 60) return '#F59E0B'; // Amber (Caution)
    return '#FE2C55'; // TikTok Red (Danger)
  };

  const gradientId = `gauge-gradient-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="flex flex-col items-center">
      <div className="h-72 w-72 relative group">
        {/* Glow Layer */}
        <div 
          className="absolute inset-10 rounded-full blur-[60px] opacity-10 transition-all duration-1000 group-hover:opacity-30" 
          style={{ backgroundColor: getColor(score) }}
        ></div>
        
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={getColor(score)} stopOpacity={1} />
                <stop offset="100%" stopColor={getColor(score)} stopOpacity={0.6} />
              </linearGradient>
            </defs>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={85}
              outerRadius={110}
              startAngle={210}
              endAngle={-30}
              paddingAngle={0}
              dataKey="value"
              stroke="none"
              animationBegin={0}
              animationDuration={2500}
              animationEasing="ease-out"
            >
              <Cell key="cell-0" fill={`url(#${gradientId})`} />
              <Cell key="cell-1" fill="rgba(255,255,255,0.05)" />
              <Label
                value={`${Math.round(score)}%`}
                position="center"
                className="text-5xl font-[900] tracking-tighter italic fill-white"
                style={{ 
                  filter: 'drop-shadow(0 0 20px rgba(0,0,0,0.8))',
                  fill: 'white'
                }}
              />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-[-25px] text-[12px] font-[900] uppercase tracking-[0.6em] text-slate-500 italic drop-shadow-sm">{label}</p>
    </div>
  );
};

export default RiskGauge;
