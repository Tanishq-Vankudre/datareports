import React, { useRef, useState } from 'react';
import Header from './components/Header';
import KPICards from './components/KPICards';
import PassFailChart from './components/PassFailChart';
import MarksDistributionChart from './components/MarksDistributionChart';
import ClassPerformanceChart from './components/ClassPerformanceChart';
import Leaderboard from './components/Leaderboard';
import WeakStudentsList from './components/WeakStudentsList';
import SubjectPerformance from './components/SubjectPerformance';
import PrintReport from './components/PrintReport';
import EntryForm from './components/EntryForm';
import StudentEditor from './components/StudentEditor';
import { Download, Edit3, Users, Trash2 } from 'lucide-react';
import { useReactToPrint } from 'react-to-print';


const App = () => {
  const [selectedClass, setSelectedClass] = useState('Class 5');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isStudentEditorOpen, setIsStudentEditorOpen] = useState(false);
  const componentRef = useRef();

  // Real Data Snapshot - now managed as state
  const [data, setData] = useState({
    schoolName: "Nehru Nagar Vidya Mandir MSB",
    city: "Kolhapur, Maharashtra",
    medium: "Marathi",
    testName: "Composite Test",
    testDate: "12 Oct 2024",
    date: "2025 - 2026",
    stats: {
      total: 649,
      pass: 568,
      fail: 81,
      duration: "45 min",
      questions: "30"
    },
    distribution: [
      { range: '0-34', count: 81 },
      { range: '35-50', count: 202 },
      { range: '51-65', count: 183 },
      { range: '66-80', count: 132 },
      { range: '81-100', count: 51 },
    ],
    classPerformance: [
      { className: 'Class 1', pass: 67, fail: 13 },
      { className: 'Class 2', pass: 76, fail: 7 },
      { className: 'Class 3', pass: 72, fail: 11 },
      { className: 'Class 4', pass: 130, fail: 15 },
      { className: 'Class 5', pass: 89, fail: 11 },
      { className: 'Class 6', pass: 69, fail: 14 },
      { className: 'Class 7', pass: 65, fail: 10 },
    ],
    subjectPerformance: [
      { name: 'Marathi', color: 'bg-orange-500', average: 22 },
      { name: 'Mathematics', color: 'bg-emerald-500', average: 24 },
      { name: 'Science', color: 'bg-blue-500', average: 21 },
      { name: 'Social Science', color: 'bg-amber-500', average: 23 },
      { name: 'History & Civics', color: 'bg-purple-500', average: 20 },
      { name: 'Geography', color: 'bg-teal-500', average: 22 },
      { name: 'Political Science', color: 'bg-rose-500', average: 19 },
    ]
  });

  // Leaderboard students data (managed as state)
  const [leaderboardStudents, setLeaderboardStudents] = useState([
    { id: 1, rollNo: '101', name: 'Aarav Sharma', marks: 98, class: 'Class 5' },
    { id: 2, rollNo: '105', name: 'Vivaan Gupta', marks: 95, class: 'Class 5' },
    { id: 3, rollNo: '112', name: 'Aditya Kumar', marks: 92, class: 'Class 5' },
    { id: 4, rollNo: '108', name: 'Vihaan Patel', marks: 89, class: 'Class 5' },
    { id: 5, rollNo: '103', name: 'Arjun Singh', marks: 88, class: 'Class 5' },
    { id: 6, rollNo: '201', name: 'Sai Reddy', marks: 96, class: 'Class 6' },
    { id: 7, rollNo: '205', name: 'Rohan Das', marks: 91, class: 'Class 6' },
    { id: 8, rollNo: '202', name: 'Ishaan Verma', marks: 89, class: 'Class 6' },
    { id: 9, rollNo: '309', name: 'Reyansh Malhotra', marks: 94, class: 'Class 7' },
    { id: 10, rollNo: '318', name: 'Dhruv Joshi', marks: 88, class: 'Class 7' },
  ]);

  // Weak students data (managed as state)
  const [weakStudents, setWeakStudents] = useState([
    { id: 1, name: 'Ayaan Khan', roll: '110', class: 'Class 5', section: 'A', subject: 'Maths', marks: 32 },
    { id: 2, name: 'Krishna Iyer', roll: '113', class: 'Class 5', section: 'B', subject: 'Science', marks: 28 },
    { id: 3, name: 'Rohan Verma', roll: '122', class: 'Class 6', section: 'A', subject: 'History', marks: 30 },
    { id: 4, name: 'Sneha Patel', roll: '109', class: 'Class 7', section: 'C', subject: 'English', marks: 34 },
    { id: 5, name: 'Arjun Das', roll: '131', class: 'Class 5', section: 'A', subject: 'Maths', marks: 25 },
  ]);

  // Target the PrintReport component for printing
  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: 'Student_Performance_Report',
  });

  // Handle form submission - update dashboard data
  const handleFormSubmit = (formData) => {
    setData(prev => ({
      ...prev,
      schoolName: formData.schoolName,
      city: formData.city,
      medium: formData.medium || prev.medium,
      stats: {
        ...prev.stats,
        total: formData.stats.total,
        pass: formData.stats.pass,
        fail: formData.stats.fail,
        questions: formData.stats.questions || prev.stats.questions,
      },
      classPerformance: formData.classPerformance || prev.classPerformance,
      distribution: formData.distribution || prev.distribution,
      subjectPerformance: formData.subjectPerformance || prev.subjectPerformance,
    }));
  };

  // Clear all data
  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      setData({
        schoolName: "",
        city: "",
        medium: "Marathi",
        testName: "Composite Test",
        testDate: "",
        date: "2025 - 2026",
        stats: {
          total: 0,
          pass: 0,
          fail: 0,
          duration: "45 min",
          questions: "30"
        },
        distribution: [
          { range: '0-34', count: 0 },
          { range: '35-50', count: 0 },
          { range: '51-65', count: 0 },
          { range: '66-80', count: 0 },
          { range: '81-100', count: 0 },
        ],
        classPerformance: [
          { className: 'Class 1', pass: 0, fail: 0 },
          { className: 'Class 2', pass: 0, fail: 0 },
          { className: 'Class 3', pass: 0, fail: 0 },
          { className: 'Class 4', pass: 0, fail: 0 },
          { className: 'Class 5', pass: 0, fail: 0 },
          { className: 'Class 6', pass: 0, fail: 0 },
          { className: 'Class 7', pass: 0, fail: 0 },
        ],
        subjectPerformance: [
          { name: 'Marathi', color: 'bg-orange-500', average: 0 },
          { name: 'Mathematics', color: 'bg-emerald-500', average: 0 },
          { name: 'Science', color: 'bg-blue-500', average: 0 },
          { name: 'Social Science', color: 'bg-amber-500', average: 0 },
          { name: 'History & Civics', color: 'bg-purple-500', average: 0 },
          { name: 'Geography', color: 'bg-teal-500', average: 0 },
          { name: 'Political Science', color: 'bg-rose-500', average: 0 },
        ]
      });
      setLeaderboardStudents([]);
      setWeakStudents([]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans relative">

      {/* Entry Form Modal */}
      <EntryForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={data}
      />

      {/* Student Editor Modal */}
      <StudentEditor
        isOpen={isStudentEditorOpen}
        onClose={() => setIsStudentEditorOpen(false)}
        leaderboardData={leaderboardStudents}
        weakStudentsData={weakStudents}
        onSaveLeaderboard={setLeaderboardStudents}
        onSaveWeakStudents={setWeakStudents}
      />

      {/* Floating Buttons */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-3 no-print">
        {/* Clear All Button */}
        <button
          onClick={handleClearAll}
          className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-3 rounded-full font-bold shadow-lg flex items-center gap-2 transition-all hover:scale-105"
        >
          <Trash2 size={20} />
          Clear All
        </button>
        {/* Edit Students Button */}
        <button
          onClick={() => setIsStudentEditorOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-full font-bold shadow-lg flex items-center gap-2 transition-all hover:scale-105"
        >
          <Users size={20} />
          Edit Students
        </button>
        {/* Edit Data Button */}
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full font-bold shadow-lg flex items-center gap-2 transition-all hover:scale-105"
        >
          <Edit3 size={20} />
          Edit Data
        </button>
        {/* Download Button */}
        <button
          onClick={handlePrint}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-full font-bold shadow-lg flex items-center gap-2 transition-all hover:scale-105"
        >
          <Download size={20} />
          Download / Print Report
        </button>
      </div>

      {/* --- SCREEN VIEW (Hidden when printing) --- */}
      <div className="max-w-[1400px] mx-auto p-6 md:p-10 screen-only">

        {/* --- PAGE 1: Overview & Analytics --- */}
        <div className="bg-slate-50 p-4 mb-8">
          {/* Header */}
          <Header
            schoolName={data.schoolName}
            city={data.city}
            medium={data.medium}
            testName={data.testName}
            testDate={data.testDate}
            date={data.date}
          />

          {/* KPI Cards */}
          <KPICards stats={data.stats} />

          {/* Analytics Grid */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <PassFailChart passCount={data.stats.pass} failCount={data.stats.fail} />
            <MarksDistributionChart data={data.distribution} />
            <ClassPerformanceChart data={data.classPerformance} />
          </div>
        </div>

        {/* FORCE PAGE BREAK */}
        <div className="page-break" />

        {/* --- PAGE 2: Leaderboard & Class Insights --- */}
        <div className="bg-slate-50 p-4">
          {/* Section Helper Title (Optional for PDF context) */}
          <div className="mb-6 pb-4 border-b border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800">Class Insights & Detailed Analysis</h2>
            <p className="text-slate-500">Breakdown of top performers and subject-wise metrics</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <Leaderboard
              selectedClass={selectedClass}
              onClassChange={setSelectedClass}
              studentsData={leaderboardStudents}
              totalQuestions={data.stats.questions}
            />
            <div className="flex flex-col gap-6">
              <WeakStudentsList
                selectedClass={selectedClass}
                studentsData={weakStudents}
              />
              <SubjectPerformance
                selectedClass={selectedClass}
                subjectData={data.subjectPerformance}
                totalQuestions={data.stats.questions}
                totalStudents={data.stats.total}
              />
            </div>
          </div>
        </div>

      </div>

      {/* --- PRINT TEMPLATE (Hidden on screen, Visible on print) --- */}
      <PrintReport
        ref={componentRef}
        data={data}
        selectedClass={selectedClass}
      />

    </div>
  );
};

export default App;
