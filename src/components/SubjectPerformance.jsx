import React from 'react';
import { BookOpen, TrendingUp, GraduationCap } from 'lucide-react';

const subjectData = {
    'Class 5': {
        overallAverage: 78,
        totalStudents: 124,
        subjects: [
            { name: 'Mathematics', average: 85, color: 'bg-emerald-500' },
            { name: 'Science', average: 72, color: 'bg-blue-500' },
            { name: 'English', average: 79, color: 'bg-indigo-500' },
            { name: 'Social Studies', average: 81, color: 'bg-amber-500' },
            { name: 'Hindi', average: 76, color: 'bg-rose-500' },
        ]
    },
    'Class 6': {
        overallAverage: 72,
        totalStudents: 118,
        subjects: [
            { name: 'Mathematics', average: 68, color: 'bg-emerald-500' },
            { name: 'Science', average: 75, color: 'bg-blue-500' },
            { name: 'English', average: 71, color: 'bg-indigo-500' },
            { name: 'Social Studies', average: 78, color: 'bg-amber-500' },
            { name: 'Hindi', average: 80, color: 'bg-rose-500' },
        ]
    },
    'Class 7': {
        overallAverage: 81,
        totalStudents: 130,
        subjects: [
            { name: 'Mathematics', average: 88, color: 'bg-emerald-500' },
            { name: 'Science', average: 82, color: 'bg-blue-500' },
            { name: 'English', average: 76, color: 'bg-indigo-500' },
            { name: 'Social Studies', average: 84, color: 'bg-amber-500' },
            { name: 'Hindi', average: 79, color: 'bg-rose-500' },
        ]
    }
};

const SubjectPerformance = ({ selectedClass }) => {
    // Fallback to Class 5 if data missing or default
    const data = subjectData[selectedClass] || subjectData['Class 5'];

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
                    <p className="text-3xl font-bold text-slate-800">{data.overallAverage}</p>
                    <p className="text-xs font-bold text-emerald-500 flex items-center justify-end gap-1">
                        <TrendingUp size={12} /> Class Avg
                    </p>
                </div>
            </div>

            <div className="space-y-5">
                {data.subjects.map((subject, index) => (
                    <div key={index}>
                        <div className="flex justify-between items-center mb-1.5">
                            <span className="font-bold text-slate-700 text-sm">{subject.name}</span>
                            <span className="font-bold text-slate-700 text-sm">{subject.average}</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                            <div
                                className={`h-full rounded-full ${subject.color}`}
                                style={{ width: `${subject.average}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
                <span className="flex items-center gap-1"><GraduationCap size={14} /> {data.totalStudents} Students Evaluated</span>
                <span>Max Marks: 100</span>
            </div>
        </div>
    );
};

export default SubjectPerformance;
