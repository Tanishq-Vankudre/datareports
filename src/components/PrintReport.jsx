import React from 'react';
import Header from './Header';
import KPICards from './KPICards';
import PassFailChart from './PassFailChart';
import MarksDistributionChart from './MarksDistributionChart';
import ClassPerformanceChart from './ClassPerformanceChart';
import Leaderboard from './Leaderboard';
import WeakStudentsList from './WeakStudentsList';
import SubjectPerformance from './SubjectPerformance';

const PrintReport = React.forwardRef(({ data, selectedClass, leaderboardStudents, weakStudents }, ref) => {
    return (
        <div ref={ref} className="print-only bg-white text-slate-900 font-sans">

            {/* --- PAGE 1: Overview --- */}
            <div
                className="page-break-after-always overflow-hidden bg-white"
                style={{
                    width: '297mm',
                    height: '210mm',
                    position: 'relative'
                }}
            >
                {/* Scaled Content Wrapper */}
                <div
                    style={{
                        transform: 'scale(0.78)',
                        transformOrigin: 'top left',
                        width: '128%', /* Compensate for scale to use available space */
                        padding: '20px'
                    }}
                >
                    {/* Header Section */}
                    <Header
                        schoolName={data.schoolName}
                        city={data.city}
                        testName={data.testName}
                        testDate={data.testDate}
                        date={data.date}
                    />

                    {/* KPI Cards */}
                    <div className="mt-6">
                        <KPICards stats={data.stats} />
                    </div>

                    {/* Charts Grid */}
                    <div className="mt-8 grid grid-cols-3 gap-6">
                        <PassFailChart passCount={data.stats.pass} failCount={data.stats.fail} />
                        <MarksDistributionChart data={data.distribution} />
                        <ClassPerformanceChart data={data.classPerformance} />
                    </div>
                </div>

                {/* Page Number */}
                <div className="absolute top-4 right-6 text-xs text-slate-400">
                    Page 1 of 2
                </div>
            </div>

            {/* --- PAGE 2: Detailed Insights --- */}
            <div
                className="overflow-hidden bg-white"
                style={{
                    width: '297mm',
                    height: '210mm',
                    position: 'relative'
                }}
            >
                {/* Scaled Content Wrapper */}
                <div
                    style={{
                        transform: 'scale(0.78)',
                        transformOrigin: 'top left',
                        width: '128%',
                        padding: '20px'
                    }}
                >
                    {/* Section Header */}
                    <div className="mb-6 pb-4 border-b border-slate-200">
                        <h2 className="text-2xl font-bold text-slate-800">Class Insights & Detailed Analysis</h2>
                        <p className="text-slate-500">Breakdown of top performers and subject-wise metrics for {selectedClass}</p>
                    </div>

                    {/* Content Grid */}
                    <div className="grid grid-cols-2 gap-6 items-start">
                        <Leaderboard
                            selectedClass={selectedClass}
                            onClassChange={() => { }}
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

                {/* Page Number */}
                <div className="absolute top-4 right-6 text-xs text-slate-400">
                    Page 2 of 2
                </div>
            </div>

        </div>
    );
});

export default PrintReport;
