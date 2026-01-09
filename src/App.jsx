import React, { useRef, useState } from 'react';
import Header from './components/Header';
import KPICards from './components/KPICards';
import PassFailChart from './components/PassFailChart';
import MarksDistributionChart from './components/MarksDistributionChart';
import ClassPerformanceChart from './components/ClassPerformanceChart';
import Leaderboard from './components/Leaderboard';
import WeakStudentsList from './components/WeakStudentsList';
import SubjectPerformance from './components/SubjectPerformance';
import PrintReport from './components/PrintReport'; // Import Print Template
import { Download } from 'lucide-react';
import { useReactToPrint } from 'react-to-print';


const App = () => {
  const [selectedClass, setSelectedClass] = useState('Class 5');
  const componentRef = useRef();

  // Target the PrintReport component for printing
  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: 'Student_Performance_Report',
  });

  // Real Data Snapshot based on user input
  const data = {
    schoolName: "Nehru Nagar Vidya Mandir MSB",
    city: "Kolhapur, Maharashtra",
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
    ]
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans relative">

      {/* Floating Download Button (Hidden when printing the template itself) */}
      <button
        onClick={handlePrint}
        className="fixed bottom-8 right-8 z-50 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-full font-bold shadow-lg flex items-center gap-2 transition-all hover:scale-105 no-print"
      >
        <Download size={20} />
        Download / Print Report
      </button>

      {/* --- SCREEN VIEW (Hidden when printing) --- */}
      <div className="max-w-[1400px] mx-auto p-6 md:p-10 screen-only">

        {/* --- PAGE 1: Overview & Analytics --- */}
        <div className="bg-slate-50 p-4 mb-8">
          {/* Header */}
          <Header
            schoolName={data.schoolName}
            city={data.city}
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
            />
            <div className="flex flex-col gap-6">
              <WeakStudentsList selectedClass={selectedClass} />
              <SubjectPerformance selectedClass={selectedClass} />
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
