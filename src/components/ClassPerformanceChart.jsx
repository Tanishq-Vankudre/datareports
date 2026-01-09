import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, LabelList } from 'recharts';

const ClassPerformanceChart = ({ data }) => {
    // Filter out classes with 0 students (pass + fail = 0)
    const filteredData = data.filter(item => (item.pass + item.fail) > 0);

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[360px]">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4 border-l-4 border-indigo-500 pl-3">
                Class Wise Performance
            </h3>

            <div className="flex-1 min-h-0 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={filteredData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <XAxis
                            dataKey="className"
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
                            cursor={{ fill: '#f8fafc' }}
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Legend iconType="circle" verticalAlign="top" align="right" wrapperStyle={{ paddingBottom: '20px' }} />
                        <Bar name="Pass" dataKey="pass" fill="#10b981" radius={[4, 4, 0, 0]} barSize={12}>
                            <LabelList dataKey="pass" position="top" fill="#10b981" fontSize={10} fontWeight={700} />
                        </Bar>
                        <Bar name="Fail" dataKey="fail" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={12}>
                            <LabelList dataKey="fail" position="top" fill="#f43f5e" fontSize={10} fontWeight={700} />
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default ClassPerformanceChart;
