import React from 'react';
import Header from './components/Header';
import KPICards from './components/KPICards';
import PassFailChart from './components/PassFailChart';
import MarksDistributionChart from './components/MarksDistributionChart';


const App = () => {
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


        </div>

      </div>
    </div>
  );
};

export default App;
