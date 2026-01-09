import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid, LabelList } from 'recharts';

const MarksDistributionChart = ({ data }) => {
    // Define colors for each bucket
    const getBarColor = (index) => {
        const colors = [
            '#ef4444', // 0-35 (Fail) - Red
            '#f97316', // 35-50 - Orange
            '#eab308', // 51-65 - Yellow
            '#3b82f6', // 66-80 - Blue
            '#8b5cf6', // 81-100 - Purple
        ];
        return colors[index % colors.length];
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[360px]">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4 border-l-4 border-blue-500 pl-3">
                Marks Distribution
            </h3>

            <div className="flex-1 min-h-0 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis
                            dataKey="range"
                            fontSize={11}
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontWeight: 600 }}
                            dy={10}
                        />
                        <YAxis
                            fontSize={11}
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748b' }}
                        />
                        <Tooltip
                            cursor={{ fill: 'transparent' }}
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar dataKey="count" radius={[6, 6, 0, 0]} barSize={40}>
                            <LabelList dataKey="count" position="top" fill="#64748b" fontSize={12} fontWeight={600} />
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={getBarColor(index)} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default MarksDistributionChart;
