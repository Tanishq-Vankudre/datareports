import React from 'react';
import { Medal, Trophy, TrendingDown, TrendingUp } from 'lucide-react';

const studentsData = [
    { rollNo: '101', name: 'Aarav Sharma', marks: 98, result: 'Pass' },
    { rollNo: '105', name: 'Vivaan Gupta', marks: 95, result: 'Pass' },
    { rollNo: '112', name: 'Aditya Kumar', marks: 92, result: 'Pass' },
    { rollNo: '108', name: 'Vihaan Patel', marks: 89, result: 'Pass' },
    { rollNo: '103', name: 'Arjun Singh', marks: 88, result: 'Pass' },
    { rollNo: '115', name: 'Sai Reddy', marks: 85, result: 'Pass' },
    { rollNo: '120', name: 'Rohan Das', marks: 78, result: 'Pass' },
    { rollNo: '102', name: 'Ishaan Verma', marks: 76, result: 'Pass' },
    { rollNo: '109', name: 'Reyansh Malhotra', marks: 65, result: 'Pass' },
    { rollNo: '118', name: 'Dhruv Joshi', marks: 54, result: 'Pass' },
    { rollNo: '104', name: 'Kabir Mehta', marks: 45, result: 'Pass' },
    { rollNo: '110', name: 'Ayaan Khan', marks: 32, result: 'Fail' },
    { rollNo: '113', name: 'Krishna Iyer', marks: 28, result: 'Fail' },
];

const Leaderboard = () => {
    const sortedStudents = [...studentsData].sort((a, b) => b.marks - a.marks);

    const getRankBadge = (rank) => {
        if (rank === 1) return <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center"><Trophy size={16} className="text-yellow-600" /></div>;
        if (rank === 2) return <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"><Medal size={16} className="text-gray-500" /></div>;
        if (rank === 3) return <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center"><Medal size={16} className="text-orange-600" /></div>;
        return <span className="text-slate-400 font-semibold text-sm">#{rank}</span>;
    };

    const getInitials = (name) => name.split(' ').map(n => n[0]).join('').substring(0, 2);

    return (
        <div className="bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-card)] border border-[var(--border-subtle)] overflow-hidden mb-12">
            <div className="px-8 py-6 border-b border-[var(--border-subtle)] flex justify-between items-center bg-white">
                <div>
                    <h3 className="text-xl font-bold text-[var(--text-main)] flex items-center gap-2">
                        Class Leaderboard
                    </h3>
                    <p className="text-sm text-[var(--text-muted)] mt-1">Top performing students for this academic session</p>
                </div>
                <div className="bg-slate-50 px-3 py-1 rounded-md text-xs font-semibold text-slate-500 border border-slate-100">
                    {sortedStudents.length} Students
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/50 text-[var(--text-muted)] uppercase text-xs tracking-wider border-b border-slate-100">
                            <th className="px-8 py-4 font-semibold w-24">Rank</th>
                            <th className="px-6 py-4 font-semibold">Student</th>
                            <th className="px-6 py-4 font-semibold">Roll No</th>
                            <th className="px-6 py-4 font-semibold text-right">Marks</th>
                            <th className="px-6 py-4 font-semibold text-right">%</th>
                            <th className="px-6 py-4 font-semibold text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedStudents.map((student, index) => {
                            const rank = index + 1;
                            const isTop3 = rank <= 3;
                            const isFail = student.result === 'Fail';

                            return (
                                <tr key={index} className={`group hover:bg-slate-50/80 transition-colors border-b last:border-0 border-slate-50 ${isTop3 ? 'bg-indigo-50/10' : ''}`}>
                                    <td className="px-8 py-4">
                                        {getRankBadge(rank)}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white
                        ${rank === 1 ? 'bg-yellow-500' :
                                                    rank === 2 ? 'bg-slate-400' :
                                                        rank === 3 ? 'bg-orange-500' : 'bg-indigo-400'}`}>
                                                {getInitials(student.name)}
                                            </div>
                                            <span className={`font-medium ${isTop3 ? 'text-indigo-900' : 'text-slate-700'}`}>{student.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-mono text-sm text-slate-500">{student.rollNo}</td>
                                    <td className="px-6 py-4 text-right font-bold text-slate-700">{student.marks}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-1">
                                            <span className="text-slate-600 font-medium">{student.marks}%</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border
                      ${isFail
                                                ? 'bg-rose-50 text-rose-600 border-rose-100'
                                                : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                                            {isFail ? <TrendingDown size={14} /> : <TrendingUp size={14} />}
                                            {student.result}
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Leaderboard;
