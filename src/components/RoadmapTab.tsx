import React from 'react';
import { RoadmapMilestone } from '../types';
import { Calendar, CheckCircle, Clock, AlertCircle, Award, Flag, ChevronRight } from 'lucide-react';

interface RoadmapTabProps {
  roadmap: RoadmapMilestone[];
}

export const RoadmapTab: React.FC<RoadmapTabProps> = ({ roadmap }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 mb-2">
              <Calendar className="w-3.5 h-3.5" /> Lộ Trình Triển Khai Chi Tiết
            </div>
            <h2 className="text-xl font-bold text-slate-900">5 Giai Đoạn Chuyển Đổi Đất Chè Sang KCN (2026 - 2027+)</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Tiến độ chi tiết từng mốc thời gian, cơ quan chủ trì và sản phẩm đầu ra hoàn thành của dự án.
            </p>
          </div>
        </div>
      </div>

      {/* Timeline Steps */}
      <div className="relative space-y-6 before:absolute before:inset-0 before:left-6 sm:before:left-8 before:w-1 before:bg-slate-200 before:z-0">
        {roadmap.map((milestone) => {
          const isCompleted = milestone.status === 'completed';
          const isInProgress = milestone.status === 'in_progress';

          return (
            <div key={milestone.phase} className="relative z-10 flex items-start gap-4 sm:gap-6 pl-2 sm:pl-3">
              {/* Phase Badge */}
              <div className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-bold text-sm sm:text-base shrink-0 shadow-md ${
                isCompleted
                  ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                  : isInProgress
                  ? 'bg-amber-500 text-white ring-4 ring-amber-100 animate-pulse'
                  : 'bg-slate-700 text-slate-200 ring-4 ring-slate-100'
              }`}>
                {milestone.phase}
              </div>

              {/* Milestone Content Card */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6 flex-1 hover:border-slate-300 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3 mb-3">
                  <div>
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                      GIAI ĐOẠN {milestone.phase} • {milestone.leadUnit}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                      {milestone.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 self-start sm:self-center">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      {milestone.timeframe}
                    </span>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      isCompleted
                        ? 'bg-emerald-100 text-emerald-800'
                        : isInProgress
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {isCompleted ? 'Hoàn thành' : isInProgress ? 'Đang thực hiện' : 'Sắp diễn ra'}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                  {milestone.description}
                </p>

                {/* Deliverables checklist */}
                <div className="bg-slate-50/80 rounded-lg p-3.5 border border-slate-200">
                  <span className="text-xs font-bold text-slate-700 block mb-2 uppercase tracking-wider flex items-center gap-1.5">
                    <Flag className="w-3.5 h-3.5 text-emerald-600" /> Kết Quả / Sản Phẩm Đầu Ra Đạt Được
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
                    {milestone.deliverables.map((deliv, idx) => (
                      <div key={idx} className="flex items-center gap-2 p-2 bg-white rounded border border-slate-200/80 text-slate-700 font-medium">
                        <ChevronRight className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
