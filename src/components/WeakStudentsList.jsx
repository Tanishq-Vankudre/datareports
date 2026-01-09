import React from 'react';
import { AlertTriangle, TrendingDown } from 'lucide-react';

const weakStudents = [
    { name: 'Ayaan Khan', roll: '110', class: 'Class 5', section: 'A', subject: 'Maths', marks: 32 },
    { name: 'Krishna Iyer', roll: '113', class: 'Class 5', section: 'B', subject: 'Science', marks: 28 },
    { name: 'Rohan Verma', roll: '122', class: 'Class 6', section: 'A', subject: 'History', marks: 30 },
    { name: 'Sneha Patel', roll: '109', class: 'Class 7', section: 'C', subject: 'English', marks: 34 },
    { name: 'Arjun Das', roll: '131', class: 'Class 5', section: 'A', subject: 'Maths', marks: 25 },
    { name: 'Ananya Gupta', roll: '210', class: 'Class 6', section: 'B', subject: 'Science', marks: 33 },
    { name: 'Meera Rao', roll: '315', class: 'Class 7', section: 'A', subject: 'Maths', marks: 31 },
];

const WeakStudentsList = ({ selectedClass }) => {
    const filteredStudents = weakStudents.filter(student => student.class === selectedClass);

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
            <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-white">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <AlertTriangle size={20} className="text-rose-500" />
                    Needs Attention
                </h3>
                <span className="text-xs font-semibold text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
                    {filteredStudents.length} Students
                </span>
            </div>

            <div className="overflow-x-auto flex-1">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/50 text-slate-400 uppercase text-xs tracking-wider border-b border-slate-100">
                            <th className="px-6 py-3 font-bold">Student</th>
                            <th className="px-6 py-3 font-bold">Subject</th>
                            <th className="px-6 py-3 font-bold text-center">Marks</th>
                            <th className="px-6 py-3 font-bold text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.length > 0 ? (
                            filteredStudents.map((student, index) => (
                                <tr key={index} className="border-b last:border-0 border-slate-50 hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-3">
                                        <div>
                                            <p className="font-bold text-slate-700 text-sm">{student.name}</p>
                                            <p className="text-xs text-slate-400">{student.class} {student.section} • Roll {student.roll}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-3 text-sm font-medium text-slate-600">
                                        {student.subject}
                                    </td>
                                    <td className="px-6 py-3 text-center">
                                        <span className="font-bold text-rose-600">{student.marks}</span>
                                    </td>
                                    <td className="px-6 py-3 text-center">
                                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold bg-rose-50 text-rose-600 border border-rose-100 uppercase tracking-wide">
                                            <TrendingDown size={12} /> Fail
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="px-6 py-8 text-center text-slate-400 text-sm">
                                    No students require attention in this class. Good job!
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default WeakStudentsList;
