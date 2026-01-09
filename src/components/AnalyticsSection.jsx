import React from 'react';
import {
    PieChart, Pie, Cell,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    LineChart, Line, AreaChart, Area
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-slate-900/90 backdrop-blur-sm text-white px-4 py-3 rounded-lg shadow-xl border border-slate-700 text-sm">
                <p className="font-semibold mb-1 border-b border-slate-700 pb-1">{label || payload[0].name}</p>
                {payload.map((entry, index) => (
                    <div key={index} className="flex items-center gap-2 mt-1">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></span>
                        <span className="text-slate-300">{entry.name}:</span>
                        <span className="font-bold">{entry.value}</span>
                    </div>
                ))}
            </div>
        );
    }
    return null;
};

// Data
const passFailData = [
    { name: 'Passed', value: 90 },
    { name: 'Failed', value: 10 },
];
// Emerald-500 & Rose-500
const PASS_FAIL_COLORS = ['#10b981', '#f43f5e'];

const marksDistData = [
    { range: '0-35', count: 12, fill: '#f43f5e' }, // Fail - Red
    { range: '36-50', count: 20, fill: '#f97316' }, // Orange
    { range: '51-65', count: 35, fill: '#eab308' }, // Yellow
    { range: '66-80', count: 40, fill: '#3b82f6' }, // Blue
    { range: '81-100', count: 18, fill: '#8b5cf6' }, // Violet
];

const subjectAvgData = [
    { subject: 'Math', avg: 78 },
    { subject: 'Science', avg: 82 },
    { subject: 'English', avg: 74 },
    { subject: 'History', avg: 69 },
    { subject: 'Comp. Sci', avg: 88 },
];

const comparisonData = [
    { name: 'You', marks: 85, fill: '#4f46e5' },    // Primary
    { name: 'Avg', marks: 76, fill: '#94a3b8' },      // Muted
    { name: 'Top', marks: 98, fill: '#10b981' },      // Success
];

const subjectPerfData = [
    { subject: 'Math', A: 85, fullMark: 100 },
    { subject: 'Sci', A: 90, fullMark: 100 },
    { subject: 'Eng', A: 75, fullMark: 100 },
    { subject: 'Hist', A: 80, fullMark: 100 },
    { subject: 'CS', A: 95, fullMark: 100 },
    { subject: 'Art', A: 70, fullMark: 100 },
];

const trendData = [
    { test: 'T1', score: 75 },
    { test: 'T2', score: 78 },
    { test: 'T3', score: 72 },
    { test: 'T4', score: 85 },
    { test: 'T5', score: 88 },
];

const ChartCard = ({ title, subtitle, children }) => (
    <div className="card bg-white p-6 rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] border border-[var(--border-subtle)] hover:shadow-[var(--shadow-hover)] transition-all duration-300 flex flex-col h-full">
        <div className="mb-6">
            <h3 className="text-lg font-bold text-[var(--text-main)] mb-1">{title}</h3>
            {subtitle && <p className="text-sm text-[var(--text-muted)]">{subtitle}</p>}
        </div>
        <div className="flex-grow min-h-[220px] w-full relative">
            {children}
        </div>
    </div>
);

const AnalyticsSection = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10 w-full">

            {/* 1. Pass/Fail Ratio - Donut */}
            <ChartCard title="Overall Result" subtitle="Pass vs Fail Ratio">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={passFailData}
                            cx="50%"
                            cy="50%"
                            innerRadius={70}
                            outerRadius={90}
                            paddingAngle={5}
                            dataKey="value"
                            cornerRadius={8}
                            stroke="none"
                        >
                            {passFailData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={PASS_FAIL_COLORS[index % PASS_FAIL_COLORS.length]} />
                            ))}
                        </Pie>
                        <text x="50%" y="50%" dy={-5} textAnchor="middle" fill="#1e293b" className="text-2xl font-bold">90%</text>
                        <text x="50%" y="50%" dy={20} textAnchor="middle" fill="#64748b" className="text-sm font-medium">Pass Rate</text>
                        <RechartsTooltip content={<CustomTooltip />} />
                    </PieChart>
                </ResponsiveContainer>
            </ChartCard>

            {/* 2. Marks Distribution - Bar */}
            <ChartCard title="Performance Distribution" subtitle="Students count by mark range">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={marksDistData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="range" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                        <RechartsTooltip cursor={{ fill: 'transparent' }} content={<CustomTooltip />} />
                        <Bar dataKey="count" radius={[6, 6, 6, 6]} barSize={32}>
                            {marksDistData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </ChartCard>

            {/* 3. Subject Averages - Vertical Bar */}
            <ChartCard title="Subject Performance" subtitle="Average marks per subject">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={subjectAvgData} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                        <XAxis type="number" hide />
                        <YAxis dataKey="subject" type="category" tick={{ fontSize: 12, fill: '#475569', fontWeight: 500 }} width={70} axisLine={false} tickLine={false} />
                        <RechartsTooltip cursor={{ fill: '#f8fafc' }} content={<CustomTooltip />} />
                        <Bar dataKey="avg" fill="url(#colorGradient)" radius={[0, 4, 4, 0]} barSize={16} />
                        <defs>
                            <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#818cf8" />
                                <stop offset="100%" stopColor="#4f46e5" />
                            </linearGradient>
                        </defs>
                    </BarChart>
                </ResponsiveContainer>
            </ChartCard>

            {/* 4. Benchmark - Bar */}
            <ChartCard title="Benchmark Comparison" subtitle="You vs Class Avg vs Topper">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={comparisonData} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" tick={{ fontSize: 12, fontWeight: 600, fill: '#334155' }} axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} hide />
                        <RechartsTooltip cursor={{ fill: 'transparent' }} content={<CustomTooltip />} />
                        <Bar dataKey="marks" radius={[8, 8, 8, 8]} barSize={48}>
                            {comparisonData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </ChartCard>

            {/* 5. Subject Radar */}
            <ChartCard title="Skill Analysis" subtitle="Strength across subjects">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="75%" data={subjectPerfData}>
                        <PolarGrid stroke="#e2e8f0" />
                        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#64748b', fontWeight: 600 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar name="Student" dataKey="A" stroke="#4f46e5" strokeWidth={3} fill="#4f46e5" fillOpacity={0.2} />
                        <RechartsTooltip content={<CustomTooltip />} />
                    </RadarChart>
                </ResponsiveContainer>
            </ChartCard>

            {/* 6. Lines Trend */}
            <ChartCard title="Progress Trend" subtitle="Score improvement over time">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="test" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                        <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                        <RechartsTooltip content={<CustomTooltip />} />
                        <Area type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                    </AreaChart>
                </ResponsiveContainer>
            </ChartCard>

        </div>
    );
};

export default AnalyticsSection;
