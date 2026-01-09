import React from 'react';
import { Users, CheckCircle2, XCircle, Clock, FileQuestion } from 'lucide-react';

const KPICard = ({ label, value, icon: Icon, color, bg, border }) => {
    return (
        <div className={`relative overflow-hidden bg-white p-5 rounded-2xl border ${border} shadow-sm group hover:shadow-md transition-all duration-300`}>
            {/* Background decoration */}
            <div className={`absolute -right-4 -top-4 w-20 h-20 rounded-full ${bg} opacity-20 group-hover:scale-125 transition-transform duration-500`}></div>

            <div className="flex justify-between items-start relative z-10">
                <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
                    <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
                </div>
                <div className={`p-3 rounded-xl ${bg} ${color}`}>
                    <Icon size={24} />
                </div>
            </div>
        </div>
    );
};

const KPICards = ({ stats }) => {
    const cards = [
        {
            label: "Total Appeared",
            value: stats.total,
            icon: Users,
            color: "text-blue-600",
            bg: "bg-blue-50",
            border: "border-blue-100"
        },
        {
            label: "Pass Count",
            value: stats.pass,
            icon: CheckCircle2,
            color: "text-emerald-600",
            bg: "bg-emerald-50",
            border: "border-emerald-100"
        },
        {
            label: "Fail Count",
            value: stats.fail,
            icon: XCircle,
            color: "text-rose-600",
            bg: "bg-rose-50",
            border: "border-rose-100"
        },
        {
            label: "Duration",
            value: stats.duration,
            icon: Clock,
            color: "text-amber-600",
            bg: "bg-amber-50",
            border: "border-amber-100"
        },
        {
            label: "Total Questions",
            value: stats.questions,
            icon: FileQuestion,
            color: "text-purple-600",
            bg: "bg-purple-50",
            border: "border-purple-100"
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {cards.map((card, idx) => (
                <KPICard key={idx} {...card} />
            ))}
        </div>
    );
};

export default KPICards;
