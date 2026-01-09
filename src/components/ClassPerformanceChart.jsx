import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const ClassPerformanceChart = () => {
    // Mock data for Classes 1-7 (Summing roughly to 649 total)
    const data = [
        { name: 'Class 1', pass: 85, fail: 5 },
        { name: 'Class 2', pass: 88, fail: 7 },
        { name: 'Class 3', pass: 82, fail: 10 },
        { name: 'Class 4', pass: 78, fail: 15 },
        { name: 'Class 5', pass: 80, fail: 12 },
        { name: 'Class 6', pass: 75, fail: 18 },
        { name: 'Class 7', pass: 80, fail: 14 },
    ];

    const toPercent = (decimal, fixed = 0) => `${(decimal * 100).toFixed(fixed)}%`;

    const renderTooltipContent = (o) => {
        const { payload, label } = o;
        const total = payload.reduce((result, entry) => result + entry.value, 0);

        return (
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-lg text-xs">
                <p className="font-bold text-slate-700 mb-2">{label}</p>
                <ul className="list-none">
                    {payload.map((entry, index) => (
                        <li key={`item-${index}`} style={{ color: entry.color }} className="flex items-center gap-2 mb-1">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></span>
                            <span className="font-medium">{entry.name}: {entry.value}</span>
                            <span className="text-slate-400">({toPercent(entry.value / total, 1)})</span>
                        </li>
                    ))}
                </ul>
            </div>
        );
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[300px]">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4 border-l-4 border-indigo-500 pl-3">
                Class-wise Performance
            </h3>

            <div className="flex-1 min-h-0 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        layout="vertical"
                        data={data}
                        stackOffset="expand" // This makes it a 100% stacked bar
                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                        barSize={20}
                    >
                        <XAxis type="number" tickFormatter={toPercent} fontSize={10} tick={{ fill: '#94a3b8' }} />
                        <YAxis dataKey="name" type="category" fontSize={11} fontWeight={600} tick={{ fill: '#475569' }} width={50} />
                        <Tooltip content={renderTooltipContent} cursor={{ fill: 'transparent' }} />
                        <Legend iconType="circle" fontSize={10} verticalAlign="top" height={36} />

                        <Bar dataKey="pass" name="Pass" fill="#10b981" stackId="a" radius={[0, 0, 0, 0]} />
                        <Bar dataKey="fail" name="Fail" fill="#f43f5e" stackId="a" radius={[0, 4, 4, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default ClassPerformanceChart;
