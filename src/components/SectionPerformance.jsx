import React from 'react';
import { BarChart3, Users, TrendingUp } from 'lucide-react';

const sectionData = {
    'Class 5': {
        overallAverage: 78,
        totalStudents: 124,
        sections: [
            { name: 'Section A', average: 82, students: 42, color: 'bg-emerald-500' },
            { name: 'Section B', average: 74, students: 40, color: 'bg-blue-500' },
            { name: 'Section C', average: 79, students: 42, color: 'bg-indigo-500' },
        ]
    },
    'Class 6': {
        overallAverage: 72,
        totalStudents: 118,
        sections: [
            { name: 'Section A', average: 75, students: 40, color: 'bg-emerald-500' },
            { name: 'Section B', average: 69, students: 38, color: 'bg-blue-500' },
            { name: 'Section C', average: 71, students: 40, color: 'bg-indigo-500' },
        ]
    },
    'Class 7': {
        overallAverage: 81,
        totalStudents: 130,
        sections: [
            { name: 'Section A', average: 85, students: 45, color: 'bg-emerald-500' },
            { name: 'Section B', average: 78, students: 42, color: 'bg-blue-500' },
            { name: 'Section C', average: 80, students: 43, color: 'bg-indigo-500' },
        ]
    }
};

const SectionPerformance = ({ selectedClass }) => {
    // Fallback to Class 5 if data missing or default
    const data = sectionData[selectedClass] || sectionData['Class 5'];

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <BarChart3 size={20} className="text-indigo-500" />
                        Section Performance
                    </h3>
                    <p className="text-sm text-slate-400 mt-1 font-medium">Average marks by section</p>
                </div>
                <div className="text-right">
                    <p className="text-3xl font-bold text-slate-800">{data.overallAverage}%</p>
                    <p className="text-xs font-bold text-emerald-500 flex items-center justify-end gap-1">
                        <TrendingUp size={12} /> Class Avg
                    </p>
                </div>
            </div>

            <div className="space-y-6">
                {data.sections.map((section, index) => (
                    <div key={index}>
                        <div className="flex justify-between items-center mb-2">
                            <div className="flex items-center gap-2">
                                <span className="font-bold text-slate-700">{section.name}</span>
                                <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                                    <Users size={10} /> {section.students}
                                </span>
                            </div>
                            <span className="font-bold text-slate-700">{section.average}%</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                            <div
                                className={`h-full rounded-full ${section.color}`}
                                style={{ width: `${section.average}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
                <span>Total Students: {data.totalStudents}</span>
                <span>Max Marks: 100</span>
            </div>
        </div>
    );
};

export default SectionPerformance;
