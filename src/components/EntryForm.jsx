import React, { useState } from 'react';
import { School, MapPin, Users, CheckCircle2, XCircle, X, Save, BarChart3, PieChart, BookOpen } from 'lucide-react';

const SUBJECTS = [
    { name: 'Marathi', color: 'bg-orange-500' },
    { name: 'Mathematics', color: 'bg-emerald-500' },
    { name: 'Science', color: 'bg-blue-500' },
    { name: 'Social Science', color: 'bg-amber-500' },
    { name: 'History & Civics', color: 'bg-purple-500' },
    { name: 'Geography', color: 'bg-teal-500' },
    { name: 'Political Science', color: 'bg-rose-500' },
];

const EntryForm = ({ isOpen, onClose, onSubmit, initialData }) => {
    const [activeTab, setActiveTab] = useState('basic');
    const [formData, setFormData] = useState({
        schoolName: initialData?.schoolName || '',
        district: initialData?.city || '',
        medium: initialData?.medium || 'Marathi',
        totalAppeared: initialData?.stats?.total || '',
        passCount: initialData?.stats?.pass || '',
        failCount: initialData?.stats?.fail || '',
        totalQuestions: initialData?.stats?.questions || '30',
    });

    const [classPerformance, setClassPerformance] = useState(
        initialData?.classPerformance || [
            { className: 'Class 1', pass: 0, fail: 0 },
            { className: 'Class 2', pass: 0, fail: 0 },
            { className: 'Class 3', pass: 0, fail: 0 },
            { className: 'Class 4', pass: 0, fail: 0 },
            { className: 'Class 5', pass: 0, fail: 0 },
            { className: 'Class 6', pass: 0, fail: 0 },
            { className: 'Class 7', pass: 0, fail: 0 },
            { className: 'Class 8', pass: 0, fail: 0 },
            { className: 'Class 9', pass: 0, fail: 0 },
            { className: 'Class 10', pass: 0, fail: 0 },
        ]
    );

    const [distribution, setDistribution] = useState(
        initialData?.distribution || [
            { range: '0-34', count: 0 },
            { range: '35-50', count: 0 },
            { range: '51-65', count: 0 },
            { range: '66-80', count: 0 },
            { range: '81-100', count: 0 },
        ]
    );

    const [subjectPerformance, setSubjectPerformance] = useState(
        initialData?.subjectPerformance || SUBJECTS.map(s => ({
            name: s.name,
            color: s.color,
            average: 0,
        }))
    );

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const updateClassPerformance = (index, field, value) => {
        setClassPerformance(prev => prev.map((item, i) =>
            i === index ? { ...item, [field]: parseInt(value) || 0 } : item
        ));
    };

    const updateDistribution = (index, value) => {
        setDistribution(prev => prev.map((item, i) =>
            i === index ? { ...item, count: parseInt(value) || 0 } : item
        ));
    };

    const updateSubjectPerformance = (index, value) => {
        const maxMarks = parseInt(formData.totalQuestions) || 30;
        const clampedValue = Math.min(Math.max(0, parseInt(value) || 0), maxMarks);
        setSubjectPerformance(prev => prev.map((item, i) =>
            i === index ? { ...item, average: clampedValue } : item
        ));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({
            schoolName: formData.schoolName,
            city: formData.district,
            medium: formData.medium,
            stats: {
                total: parseInt(formData.totalAppeared) || 0,
                pass: parseInt(formData.passCount) || 0,
                fail: parseInt(formData.failCount) || 0,
                questions: formData.totalQuestions,
            },
            classPerformance: classPerformance,
            distribution: distribution,
            subjectPerformance: subjectPerformance,
        });
        onClose();
    };

    if (!isOpen) return null;

    const totalQuestions = parseInt(formData.totalQuestions) || 30;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-5 flex justify-between items-center shrink-0">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <School size={24} />
                        Edit Dashboard Data
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-white/80 hover:text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-slate-200 shrink-0 overflow-x-auto">
                    <button
                        onClick={() => setActiveTab('basic')}
                        className={`flex-1 py-3 px-3 font-semibold flex items-center justify-center gap-1.5 text-xs transition-colors whitespace-nowrap ${activeTab === 'basic'
                            ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50'
                            : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        <School size={14} />
                        Basic Info
                    </button>
                    <button
                        onClick={() => setActiveTab('classwise')}
                        className={`flex-1 py-3 px-3 font-semibold flex items-center justify-center gap-1.5 text-xs transition-colors whitespace-nowrap ${activeTab === 'classwise'
                            ? 'text-emerald-600 border-b-2 border-emerald-600 bg-emerald-50'
                            : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        <BarChart3 size={14} />
                        Class Perf.
                    </button>
                    <button
                        onClick={() => setActiveTab('distribution')}
                        className={`flex-1 py-3 px-3 font-semibold flex items-center justify-center gap-1.5 text-xs transition-colors whitespace-nowrap ${activeTab === 'distribution'
                            ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                            : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        <PieChart size={14} />
                        Distribution
                    </button>
                    <button
                        onClick={() => setActiveTab('subjects')}
                        className={`flex-1 py-3 px-3 font-semibold flex items-center justify-center gap-1.5 text-xs transition-colors whitespace-nowrap ${activeTab === 'subjects'
                            ? 'text-teal-600 border-b-2 border-teal-600 bg-teal-50'
                            : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        <BookOpen size={14} />
                        Subjects
                    </button>
                </div>

                {/* Form Content */}
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
                    <div className="p-6 space-y-5">

                        {/* Basic Info Tab */}
                        {activeTab === 'basic' && (
                            <>
                                {/* School Name */}
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        <School size={16} className="inline mr-2 text-indigo-500" />
                                        School Name
                                    </label>
                                    <input
                                        type="text"
                                        name="schoolName"
                                        value={formData.schoolName}
                                        onChange={handleChange}
                                        placeholder="Enter school name"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-slate-700"
                                        required
                                    />
                                </div>

                                {/* District & Medium */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                                            <MapPin size={16} className="inline mr-2 text-indigo-500" />
                                            District
                                        </label>
                                        <input
                                            type="text"
                                            name="district"
                                            value={formData.district}
                                            onChange={handleChange}
                                            placeholder="e.g., Kolhapur, Maharashtra"
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-slate-700"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                                            Medium
                                        </label>
                                        <select
                                            name="medium"
                                            value={formData.medium}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-slate-700 bg-white"
                                        >
                                            <option value="Marathi">Marathi</option>
                                            <option value="English">English</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Total Questions */}
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Total Questions (Max Marks)
                                    </label>
                                    <input
                                        type="number"
                                        name="totalQuestions"
                                        value={formData.totalQuestions}
                                        onChange={handleChange}
                                        placeholder="30"
                                        min="1"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-slate-700"
                                    />
                                </div>

                                {/* Stats Row */}
                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                                            <Users size={16} className="inline mr-1 text-blue-500" />
                                            Appeared
                                        </label>
                                        <input
                                            type="number"
                                            name="totalAppeared"
                                            value={formData.totalAppeared}
                                            onChange={handleChange}
                                            placeholder="0"
                                            min="0"
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-slate-700 text-center font-bold"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                                            <CheckCircle2 size={16} className="inline mr-1 text-emerald-500" />
                                            Pass
                                        </label>
                                        <input
                                            type="number"
                                            name="passCount"
                                            value={formData.passCount}
                                            onChange={handleChange}
                                            placeholder="0"
                                            min="0"
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all text-slate-700 text-center font-bold"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                                            <XCircle size={16} className="inline mr-1 text-rose-500" />
                                            Fail
                                        </label>
                                        <input
                                            type="number"
                                            name="failCount"
                                            value={formData.failCount}
                                            onChange={handleChange}
                                            placeholder="0"
                                            min="0"
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition-all text-slate-700 text-center font-bold"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Validation Message */}
                                {formData.totalAppeared && formData.passCount && formData.failCount && (
                                    parseInt(formData.passCount) + parseInt(formData.failCount) !== parseInt(formData.totalAppeared)
                                ) && (
                                        <div className="bg-amber-50 border border-amber-200 text-amber-700 px-4 py-3 rounded-xl text-sm">
                                            ⚠️ Pass + Fail ({parseInt(formData.passCount) + parseInt(formData.failCount)}) should equal Total Appeared ({formData.totalAppeared})
                                        </div>
                                    )}
                            </>
                        )}

                        {/* Class Performance Tab */}
                        {activeTab === 'classwise' && (
                            <div className="space-y-4">
                                <p className="text-sm text-slate-500 mb-4">Enter pass and fail counts for each class</p>

                                <div className="grid grid-cols-3 gap-3 text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
                                    <span>Class</span>
                                    <span className="text-center">Pass</span>
                                    <span className="text-center">Fail</span>
                                </div>

                                {classPerformance.map((item, index) => (
                                    <div key={index} className="grid grid-cols-3 gap-3 items-center bg-slate-50 rounded-xl p-3 border border-slate-200">
                                        <span className="font-semibold text-slate-700">{item.className}</span>
                                        <input
                                            type="number"
                                            value={item.pass}
                                            onChange={(e) => updateClassPerformance(index, 'pass', e.target.value)}
                                            min="0"
                                            className="px-3 py-2 rounded-lg border border-slate-200 text-center font-bold text-emerald-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-200 outline-none"
                                        />
                                        <input
                                            type="number"
                                            value={item.fail}
                                            onChange={(e) => updateClassPerformance(index, 'fail', e.target.value)}
                                            min="0"
                                            className="px-3 py-2 rounded-lg border border-slate-200 text-center font-bold text-rose-600 focus:border-rose-500 focus:ring-1 focus:ring-rose-200 outline-none"
                                        />
                                    </div>
                                ))}

                                {/* Summary */}
                                <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-200 mt-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-indigo-700 font-medium">Total from classes:</span>
                                        <span className="font-bold text-indigo-700">
                                            {classPerformance.reduce((acc, c) => acc + c.pass + c.fail, 0)} students
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Marks Distribution Tab */}
                        {activeTab === 'distribution' && (
                            <div className="space-y-4">
                                <p className="text-sm text-slate-500 mb-4">Enter student counts for each marks range</p>

                                <div className="grid grid-cols-2 gap-3 text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
                                    <span>Marks Range</span>
                                    <span className="text-center">No. of Students</span>
                                </div>

                                {distribution.map((item, index) => (
                                    <div key={index} className="grid grid-cols-2 gap-3 items-center bg-slate-50 rounded-xl p-3 border border-slate-200">
                                        <div className="flex items-center gap-2">
                                            <span className={`w-3 h-3 rounded-full ${item.range === '0-34' ? 'bg-rose-500' :
                                                item.range === '35-50' ? 'bg-amber-500' :
                                                    item.range === '51-65' ? 'bg-yellow-500' :
                                                        item.range === '66-80' ? 'bg-lime-500' :
                                                            'bg-emerald-500'
                                                }`}></span>
                                            <span className="font-semibold text-slate-700">{item.range}%</span>
                                        </div>
                                        <input
                                            type="number"
                                            value={item.count}
                                            onChange={(e) => updateDistribution(index, e.target.value)}
                                            min="0"
                                            className="px-3 py-2 rounded-lg border border-slate-200 text-center font-bold text-slate-700 focus:border-purple-500 focus:ring-1 focus:ring-purple-200 outline-none"
                                        />
                                    </div>
                                ))}

                                {/* Summary */}
                                <div className="bg-purple-50 rounded-xl p-4 border border-purple-200 mt-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-purple-700 font-medium">Total students:</span>
                                        <span className="font-bold text-purple-700">
                                            {distribution.reduce((acc, d) => acc + d.count, 0)} students
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Subject Performance Tab */}
                        {activeTab === 'subjects' && (
                            <div className="space-y-4">
                                <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 mb-4">
                                    <p className="text-sm text-teal-700">
                                        <strong>Max Marks:</strong> {totalQuestions} (from Total Questions)
                                    </p>
                                    <p className="text-xs text-teal-600 mt-1">
                                        Enter average marks for each subject (0 to {totalQuestions})
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-3 text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
                                    <span>Subject</span>
                                    <span className="text-center">Average Marks</span>
                                </div>

                                {subjectPerformance.map((subject, index) => (
                                    <div key={index} className="grid grid-cols-2 gap-3 items-center bg-slate-50 rounded-xl p-3 border border-slate-200">
                                        <div className="flex items-center gap-2">
                                            <span className={`w-3 h-3 rounded-full ${subject.color}`}></span>
                                            <span className="font-semibold text-slate-700">{subject.name}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="number"
                                                value={subject.average}
                                                onChange={(e) => updateSubjectPerformance(index, e.target.value)}
                                                min="0"
                                                max={totalQuestions}
                                                className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-center font-bold text-teal-600 focus:border-teal-500 focus:ring-1 focus:ring-teal-200 outline-none"
                                            />
                                            <span className="text-xs text-slate-400">/ {totalQuestions}</span>
                                        </div>
                                    </div>
                                ))}

                                {/* Summary */}
                                <div className="bg-teal-50 rounded-xl p-4 border border-teal-200 mt-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-teal-700 font-medium">Overall Average:</span>
                                        <span className="font-bold text-teal-700">
                                            {subjectPerformance.length > 0
                                                ? Math.round(subjectPerformance.reduce((acc, s) => acc + s.average, 0) / subjectPerformance.length)
                                                : 0
                                            } / {totalQuestions}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Submit Button */}
                    <div className="border-t border-slate-200 px-6 py-4 bg-slate-50 shrink-0">
                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:shadow-lg"
                        >
                            <Save size={20} />
                            Save & Update Dashboard
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EntryForm;
