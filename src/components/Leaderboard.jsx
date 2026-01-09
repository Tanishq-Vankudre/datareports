import React from 'react';
import { Medal, Trophy, TrendingDown, TrendingUp, ChevronDown } from 'lucide-react';

const studentsData = [
    { rollNo: '101', name: 'Aarav Sharma', marks: 98, result: 'Pass', class: 'Class 5' },
    { rollNo: '105', name: 'Vivaan Gupta', marks: 95, result: 'Pass', class: 'Class 5' },
    { rollNo: '112', name: 'Aditya Kumar', marks: 92, result: 'Pass', class: 'Class 5' },
    { rollNo: '108', name: 'Vihaan Patel', marks: 89, result: 'Pass', class: 'Class 5' },
    { rollNo: '103', name: 'Arjun Singh', marks: 88, result: 'Pass', class: 'Class 5' },
    { rollNo: '201', name: 'Sai Reddy', marks: 96, result: 'Pass', class: 'Class 6' },
    { rollNo: '205', name: 'Rohan Das', marks: 91, result: 'Pass', class: 'Class 6' },
    { rollNo: '202', name: 'Ishaan Verma', marks: 89, result: 'Pass', class: 'Class 6' },
    { rollNo: '309', name: 'Reyansh Malhotra', marks: 94, result: 'Pass', class: 'Class 7' },
    { rollNo: '318', name: 'Dhruv Joshi', marks: 88, result: 'Pass', class: 'Class 7' },
    { rollNo: '104', name: 'Kabir Mehta', marks: 45, result: 'Pass', class: 'Class 5' },
    { rollNo: '110', name: 'Ayaan Khan', marks: 32, result: 'Fail', class: 'Class 5' },
    { rollNo: '113', name: 'Krishna Iyer', marks: 28, result: 'Fail', class: 'Class 5' },
    // Adding more mock data for other classes to make filtering meaningful
    { rollNo: '210', name: 'Ananya Gupta', marks: 99, result: 'Pass', class: 'Class 6' },
    { rollNo: '315', name: 'Meera Rao', marks: 97, result: 'Pass', class: 'Class 7' },
];

const Leaderboard = ({ selectedClass, onClassChange }) => {

    // Filter students based on the selected class passed via props
    const filteredStudents = studentsData.filter(student => student.class === selectedClass);

    const sortedStudents = [...filteredStudents].sort((a, b) => b.marks - a.marks).slice(0, 10);

    const getRankBadge = (rank) => {
        if (rank === 1) return <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center border border-yellow-200 shadow-sm"><Trophy size={14} className="text-yellow-600" /></div>;
        if (rank === 2) return <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 shadow-sm"><Medal size={14} className="text-slate-500" /></div>;
        if (rank === 3) return <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center border border-orange-200 shadow-sm"><Medal size={14} className="text-orange-600" /></div>;
        return <span className="text-slate-500 font-bold text-sm w-8 text-center flex justify-center">#{rank}</span>;
    };

    const getInitials = (name) => name.split(' ').map(n => n[0]).join('').substring(0, 2);

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden h-full">
            <div className="px-8 py-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white">
                <div>
                    <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 uppercase tracking-wide">
                        <Trophy size={20} className="text-indigo-500" />
                        Class Top 10
                    </h3>
                    <p className="text-sm text-slate-400 mt-1 font-medium">Highest performing students this test</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative">
                        <select
                            value={selectedClass}
                            onChange={(e) => onClassChange(e.target.value)}
                            className="appearance-none bg-slate-50 border border-slate-200 text-slate-700 text-sm font-bold py-2 pl-4 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent cursor-pointer"
                        >
                            <option value="Class 5">Class 5</option>
                            <option value="Class 6">Class 6</option>
                            <option value="Class 7">Class 7</option>
                        </select>
                        <ChevronDown size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 pointer-events-none" />
                    </div>

                    <div className="bg-indigo-50 px-4 py-2 rounded-lg text-xs font-bold text-indigo-600 border border-indigo-100 text-center whitespace-nowrap">
                        Top {sortedStudents.length}
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/50 text-slate-400 uppercase text-xs tracking-wider border-b border-slate-100">
                            <th className="px-8 py-4 font-bold w-24">Rank</th>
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
