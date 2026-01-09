import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const PassFailChart = ({ passCount, failCount }) => {
    const data = [
        { name: 'Pass', value: passCount, color: '#10b981' }, // Emerald-500
        { name: 'Fail', value: failCount, color: '#f43f5e' }, // Rose-500
    ];

    // Calculate percentages
    const total = passCount + failCount;
    const passPercent = ((passCount / total) * 100).toFixed(1);

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center font-sans text-slate-900 font-bold h-[360px]">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4 w-full text-left border-l-4 border-emerald-500 pl-3">
                Pass vs Fail Ratio
            </h3>

            <div className="w-full flex-1 min-h-0 relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                            cornerRadius={6}
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                        />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                </ResponsiveContainer>

                {/* Center Label */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none mb-4">
                    <p className="text-3xl font-extrabold text-slate-800">{passPercent}%</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Passing</p>
                </div>
            </div>
        </div>
    );
};

export default PassFailChart;
