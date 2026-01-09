import React from 'react';
import Header from './components/Header';
import KPICards from './components/KPICards';
import PassFailChart from './components/PassFailChart';
import MarksDistributionChart from './components/MarksDistributionChart';
import ClassPerformanceChart from './components/ClassPerformanceChart';
import Leaderboard from './components/Leaderboard';
import WeakStudentsList from './components/WeakStudentsList';
import SubjectPerformance from './components/SubjectPerformance';


const App = () => {
  const [selectedClass, setSelectedClass] = React.useState('Class 5');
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
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 font-sans">
      <div className="max-w-[1400px] mx-auto">

        {/* Step 1: Header */}
        <Header
          schoolName={data.schoolName}
          city={data.city}
          testName={data.testName}
          testDate={data.testDate}
          date={data.date}
        />

        {/* Step 1: KPI Cards */}
        <KPICards stats={data.stats} />

        {/* Step 2 & 3: Analytics Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Chart 1: Pass vs Fail */}
          <PassFailChart passCount={data.stats.pass} failCount={data.stats.fail} />

          {/* Chart 2: Marks Distribution */}
          <MarksDistributionChart data={data.distribution} />


          {/* Chart 3: Class Wise Performance */}
          <ClassPerformanceChart data={data.classPerformance} />

        </div>



        {/* Step 4: Leaderboard & Insights */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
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
  );
};

export default App;
