import React from 'react';
import { BookOpen, TrendingUp, GraduationCap } from 'lucide-react';

const SubjectPerformance = ({ selectedClass, subjectData = [], totalQuestions = 30, totalStudents = 0 }) => {
    // Filter out subjects with zero average
    const filteredSubjects = subjectData.filter(s => (s.average || 0) > 0);

    // Calculate overall average from filtered subject averages
    const overallAverage = filteredSubjects.length > 0
        ? Math.round(filteredSubjects.reduce((acc, s) => acc + (s.average || 0), 0) / filteredSubjects.length)
        : 0;

    // Calculate percentage for progress bar (based on total questions as max)
    const getPercentage = (average) => {
        const maxMarks = parseInt(totalQuestions) || 30;
        return Math.round((average / maxMarks) * 100);
    };

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 h-full">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <BookOpen size={20} className="text-indigo-500" />
                        Subject Performance
                    </h3>
                    <p className="text-sm text-slate-400 mt-1 font-medium">Average marks by subject</p>
                </div>
                <div className="text-right">
                    <p className="text-3xl font-bold text-slate-800">{overallAverage}</p>
                    <p className="text-xs font-bold text-emerald-500 flex items-center justify-end gap-1">
                        <TrendingUp size={12} /> Overall Avg
                    </p>
                </div>
            </div>

            <div className="space-y-5">
                {filteredSubjects.length > 0 ? (
                    filteredSubjects.map((subject, index) => (
                        <div key={index}>
                            <div className="flex justify-between items-center mb-1.5">
                                <span className="font-bold text-slate-700 text-sm">{subject.name}</span>
                                <span className="font-bold text-slate-700 text-sm">{subject.average || 0}</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                                <div
                                    className={`h-full rounded-full ${subject.color || 'bg-indigo-500'}`}
                                    style={{ width: `${getPercentage(subject.average || 0)}%` }}
                                ></div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-8 text-slate-400">
                        <BookOpen size={40} className="mx-auto mb-3 opacity-50" />
                        <p className="text-sm">No subject data. Use "Edit Data" to add subjects.</p>
                    </div>
                )}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
                <span className="flex items-center gap-1"><GraduationCap size={14} /> {totalStudents} Students Evaluated</span>
                <span>Max Marks: {totalQuestions}</span>
            </div>
        </div>
    );
};

export default SubjectPerformance;
