import React from 'react';
import { School, Calendar, ClipboardCheck, MapPin } from 'lucide-react';

const Header = ({ schoolName, city, testName, testDate, date }) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-6">

      {/* Left: School & Test Info */}
      <div className="flex items-center gap-5">
        <div className="bg-indigo-600 p-3 rounded-xl shadow-lg shadow-indigo-200">
          <School className="text-white w-8 h-8" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">{schoolName}</h1>
          <div className="flex items-center gap-1 mt-0.5 text-slate-500">
            <MapPin size={14} className="text-red-500" />
            <span className="text-sm font-semibold">{city}</span>
          </div>
          <div className="flex items-center gap-4 mt-1">
            <div className="flex items-center gap-2 text-slate-500 font-medium">
              <ClipboardCheck size={16} />
              <span className="text-xs uppercase tracking-wide">{testName}</span>
            </div>
            <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
            <span className="text-xs font-bold text-slate-500">{testDate}</span>
          </div>
        </div>
      </div>

      {/* Right: Date Badge */}
      <div className="flex items-center gap-3 bg-slate-50 px-5 py-2.5 rounded-xl border border-slate-100">
        <div className="bg-white p-2 rounded-lg text-indigo-600 shadow-sm border border-slate-100">
          <Calendar size={20} />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Academic Year</span>
          <span className="text-sm font-bold text-slate-700">{date}</span>
        </div>
      </div>

    </div>
  );
};

export default Header;
