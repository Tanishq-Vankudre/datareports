import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';

const data = [
    { subject: 'Maths', avg: 72, color: '#6366f1' },
    { subject: 'Science', avg: 78, color: '#8b5cf6' },
    { subject: 'English', avg: 85, color: '#ec4899' },
    { subject: 'History', avg: 68, color: '#f43f5e' },
    { subject: 'Geography', avg: 74, color: '#f59e0b' },
    { subject: 'Computer', avg: 92, color: '#10b981' },
];

const SubjectWiseComparison = () => {
    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[400px]">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                Subject Wise Performance
            </h3>

            <div className="flex-1 min-h-0 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis
                            dataKey="subject"
                            fontSize={12}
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
                            domain={[0, 100]}
                        />
                        <Tooltip
                            cursor={{ fill: '#f8fafc' }}
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar dataKey="avg" radius={[6, 6, 0, 0]} barSize={40}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default SubjectWiseComparison;
