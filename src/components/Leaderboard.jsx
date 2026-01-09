import React from 'react';
import { Medal, Trophy, TrendingDown, TrendingUp, ChevronDown } from 'lucide-react';

const Leaderboard = ({ selectedClass, onClassChange, studentsData = [], totalQuestions = 30 }) => {

    // Filter students based on the selected class passed via props
    const filteredStudents = studentsData.filter(student => student.class === selectedClass);

    const sortedStudents = [...filteredStudents].sort((a, b) => Number(b.marks) - Number(a.marks)).slice(0, 8);

    // Calculate passing threshold (35% of total)
    const passingMarks = Math.ceil(parseInt(totalQuestions) * 0.35);

    const getRankBadge = (rank) => {
        if (rank === 1) return <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center border border-yellow-200 shadow-sm"><Trophy size={14} className="text-yellow-600" /></div>;
        if (rank === 2) return <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 shadow-sm"><Medal size={14} className="text-slate-500" /></div>;
        if (rank === 3) return <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center border border-orange-200 shadow-sm"><Medal size={14} className="text-orange-600" /></div>;
        return <span className="text-slate-500 font-bold text-sm w-8 text-center flex justify-center">#{rank}</span>;
    };

    const getInitials = (name) => name ? name.split(' ').map(n => n[0]).join('').substring(0, 2) : '?';

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden h-full">
            <div className="px-8 py-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white">
                <div>
                    <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 uppercase tracking-wide">
                        <Trophy size={20} className="text-indigo-500" />
                        Class Top 8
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
                            <option value="Class 1">Class 1</option>
                            <option value="Class 2">Class 2</option>
                            <option value="Class 3">Class 3</option>
                            <option value="Class 4">Class 4</option>
                            <option value="Class 5">Class 5</option>
                            <option value="Class 6">Class 6</option>
                            <option value="Class 7">Class 7</option>
                            <option value="Class 8">Class 8</option>
                            <option value="Class 9">Class 9</option>
                            <option value="Class 10">Class 10</option>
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
                        <tr className="bg-slate-50 text-slate-400 uppercase text-xs tracking-wider border-b border-slate-100">
                            <th className="px-8 py-4 font-bold w-24">Rank</th>
                            <th className="px-6 py-4 font-semibold">Student</th>
                            <th className="px-6 py-4 font-semibold">Roll No</th>
                            <th className="px-6 py-4 font-semibold text-right">Marks</th>
                            <th className="px-6 py-4 font-semibold text-right">%</th>
                            <th className="px-6 py-4 font-semibold text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedStudents.length > 0 ? (
                            sortedStudents.map((student, index) => {
                                const rank = index + 1;
                                const isTop3 = rank <= 3;
                                const marks = Number(student.marks) || 0;
                                const maxMarks = parseInt(totalQuestions) || 30;
                                const percentage = Math.round((marks / maxMarks) * 100);
                                const isFail = marks < passingMarks;

                                return (
                                    <tr key={student.id || index} className={`group hover:bg-slate-50 transition-colors border-b last:border-0 border-slate-50 ${isTop3 ? 'bg-indigo-50' : ''}`}>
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
                                        <td className="px-6 py-4 text-right font-bold text-slate-700">{marks}/{maxMarks}</td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-1">
                                                <span className="text-slate-600 font-medium">{percentage}%</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border
                                                ${isFail
                                                    ? 'bg-rose-50 text-rose-600 border-rose-100'
                                                    : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                                                {isFail ? <TrendingDown size={14} /> : <TrendingUp size={14} />}
                                                {isFail ? 'Fail' : 'Pass'}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <td colSpan="6" className="px-6 py-12 text-center text-slate-400">
                                    <Trophy size={40} className="mx-auto mb-3 opacity-50" />
                                    <p>No students in this class. Use "Edit Students" to add data.</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Leaderboard;
