import React, { useState } from 'react';
import { X, Plus, Trash2, Trophy, AlertTriangle, Save } from 'lucide-react';

const StudentEditor = ({ isOpen, onClose, leaderboardData, weakStudentsData, onSaveLeaderboard, onSaveWeakStudents }) => {
    const [activeTab, setActiveTab] = useState('leaderboard');
    const [leaderboard, setLeaderboard] = useState(leaderboardData || []);
    const [weakStudents, setWeakStudents] = useState(weakStudentsData || []);

    // Add new student to leaderboard
    const addLeaderboardStudent = () => {
        setLeaderboard([...leaderboard, {
            id: Date.now(),
            rollNo: '',
            name: '',
            marks: '',
            class: 'Class 5',
            result: 'Pass'
        }]);
    };

    // Add new student to weak students
    const addWeakStudent = () => {
        setWeakStudents([...weakStudents, {
            id: Date.now(),
            name: '',
            roll: '',
            class: 'Class 5',
            section: 'A',
            subject: 'Maths',
            marks: ''
        }]);
    };

    // Update leaderboard student
    const updateLeaderboardStudent = (id, field, value) => {
        setLeaderboard(leaderboard.map(s =>
            s.id === id ? { ...s, [field]: value } : s
        ));
    };

    // Update weak student
    const updateWeakStudent = (id, field, value) => {
        setWeakStudents(weakStudents.map(s =>
            s.id === id ? { ...s, [field]: value } : s
        ));
    };

    // Remove student from leaderboard
    const removeLeaderboardStudent = (id) => {
        setLeaderboard(leaderboard.filter(s => s.id !== id));
    };

    // Remove weak student
    const removeWeakStudent = (id) => {
        setWeakStudents(weakStudents.filter(s => s.id !== id));
    };

    // Save all changes
    const handleSave = () => {
        onSaveLeaderboard(leaderboard);
        onSaveWeakStudents(weakStudents);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">

                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-5 flex justify-between items-center shrink-0">
                    <h2 className="text-xl font-bold text-white">Edit Student Data</h2>
                    <button
                        onClick={onClose}
                        className="text-white/80 hover:text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-slate-200 shrink-0">
                    <button
                        onClick={() => setActiveTab('leaderboard')}
                        className={`flex-1 py-4 px-6 font-semibold flex items-center justify-center gap-2 transition-colors ${activeTab === 'leaderboard'
                                ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50'
                                : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        <Trophy size={18} />
                        Leaderboard ({leaderboard.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('needsAttention')}
                        className={`flex-1 py-4 px-6 font-semibold flex items-center justify-center gap-2 transition-colors ${activeTab === 'needsAttention'
                                ? 'text-rose-600 border-b-2 border-rose-600 bg-rose-50'
                                : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        <AlertTriangle size={18} />
                        Needs Attention ({weakStudents.length})
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">

                    {/* Leaderboard Tab */}
                    {activeTab === 'leaderboard' && (
                        <div className="space-y-4">
                            <div className="flex justify-between items-center mb-4">
                                <p className="text-sm text-slate-500">Add top performing students for the leaderboard</p>
                                <button
                                    onClick={addLeaderboardStudent}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 text-sm transition-colors"
                                >
                                    <Plus size={16} />
                                    Add Student
                                </button>
                            </div>

                            {leaderboard.length === 0 ? (
                                <div className="text-center py-12 text-slate-400">
                                    <Trophy size={48} className="mx-auto mb-4 opacity-50" />
                                    <p>No students added yet. Click "Add Student" to begin.</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {leaderboard.map((student, index) => (
                                        <div key={student.id} className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                                            <div className="flex items-center gap-3 mb-3">
                                                <span className="text-xs font-bold text-slate-400 bg-white px-2 py-1 rounded">#{index + 1}</span>
                                                <div className="flex-1" />
                                                <button
                                                    onClick={() => removeLeaderboardStudent(student.id)}
                                                    className="text-rose-500 hover:text-rose-700 hover:bg-rose-50 p-2 rounded-lg transition-colors"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                                <input
                                                    type="text"
                                                    placeholder="Roll No"
                                                    value={student.rollNo}
                                                    onChange={(e) => updateLeaderboardStudent(student.id, 'rollNo', e.target.value)}
                                                    className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-200 outline-none"
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="Student Name"
                                                    value={student.name}
                                                    onChange={(e) => updateLeaderboardStudent(student.id, 'name', e.target.value)}
                                                    className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-200 outline-none md:col-span-2"
                                                />
                                                <input
                                                    type="number"
                                                    placeholder="Marks"
                                                    value={student.marks}
                                                    onChange={(e) => updateLeaderboardStudent(student.id, 'marks', e.target.value)}
                                                    className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-200 outline-none"
                                                />
                                                <select
                                                    value={student.class}
                                                    onChange={(e) => updateLeaderboardStudent(student.id, 'class', e.target.value)}
                                                    className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-200 outline-none"
                                                >
                                                    <option value="Class 1">Class 1</option>
                                                    <option value="Class 2">Class 2</option>
                                                    <option value="Class 3">Class 3</option>
                                                    <option value="Class 4">Class 4</option>
                                                    <option value="Class 5">Class 5</option>
                                                    <option value="Class 6">Class 6</option>
                                                    <option value="Class 7">Class 7</option>
                                                </select>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Needs Attention Tab */}
                    {activeTab === 'needsAttention' && (
                        <div className="space-y-4">
                            <div className="flex justify-between items-center mb-4">
                                <p className="text-sm text-slate-500">Add students who need academic attention</p>
                                <button
                                    onClick={addWeakStudent}
                                    className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 text-sm transition-colors"
                                >
                                    <Plus size={16} />
                                    Add Student
                                </button>
                            </div>

                            {weakStudents.length === 0 ? (
                                <div className="text-center py-12 text-slate-400">
                                    <AlertTriangle size={48} className="mx-auto mb-4 opacity-50" />
                                    <p>No students added yet. Click "Add Student" to begin.</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {weakStudents.map((student, index) => (
                                        <div key={student.id} className="bg-rose-50 rounded-xl p-4 border border-rose-200">
                                            <div className="flex items-center gap-3 mb-3">
                                                <span className="text-xs font-bold text-rose-400 bg-white px-2 py-1 rounded">#{index + 1}</span>
                                                <div className="flex-1" />
                                                <button
                                                    onClick={() => removeWeakStudent(student.id)}
                                                    className="text-rose-500 hover:text-rose-700 hover:bg-rose-100 p-2 rounded-lg transition-colors"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                                <input
                                                    type="text"
                                                    placeholder="Student Name"
                                                    value={student.name}
                                                    onChange={(e) => updateWeakStudent(student.id, 'name', e.target.value)}
                                                    className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-rose-500 focus:ring-1 focus:ring-rose-200 outline-none md:col-span-2"
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="Roll No"
                                                    value={student.roll}
                                                    onChange={(e) => updateWeakStudent(student.id, 'roll', e.target.value)}
                                                    className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-rose-500 focus:ring-1 focus:ring-rose-200 outline-none"
                                                />
                                                <select
                                                    value={student.class}
                                                    onChange={(e) => updateWeakStudent(student.id, 'class', e.target.value)}
                                                    className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-rose-500 focus:ring-1 focus:ring-rose-200 outline-none"
                                                >
                                                    <option value="Class 1">Class 1</option>
                                                    <option value="Class 2">Class 2</option>
                                                    <option value="Class 3">Class 3</option>
                                                    <option value="Class 4">Class 4</option>
                                                    <option value="Class 5">Class 5</option>
                                                    <option value="Class 6">Class 6</option>
                                                    <option value="Class 7">Class 7</option>
                                                </select>
                                                <select
                                                    value={student.section}
                                                    onChange={(e) => updateWeakStudent(student.id, 'section', e.target.value)}
                                                    className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-rose-500 focus:ring-1 focus:ring-rose-200 outline-none"
                                                >
                                                    <option value="A">Section A</option>
                                                    <option value="B">Section B</option>
                                                    <option value="C">Section C</option>
                                                </select>
                                                <input
                                                    type="text"
                                                    placeholder="Subject"
                                                    value={student.subject}
                                                    onChange={(e) => updateWeakStudent(student.id, 'subject', e.target.value)}
                                                    className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-rose-500 focus:ring-1 focus:ring-rose-200 outline-none"
                                                />
                                                <input
                                                    type="number"
                                                    placeholder="Marks"
                                                    value={student.marks}
                                                    onChange={(e) => updateWeakStudent(student.id, 'marks', e.target.value)}
                                                    className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-rose-500 focus:ring-1 focus:ring-rose-200 outline-none"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="border-t border-slate-200 px-6 py-4 bg-slate-50 flex justify-end gap-3 shrink-0">
                    <button
                        onClick={onClose}
                        className="px-6 py-3 rounded-xl font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all"
                    >
                        <Save size={18} />
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default StudentEditor;
