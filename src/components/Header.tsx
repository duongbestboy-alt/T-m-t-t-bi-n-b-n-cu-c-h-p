import React from 'react';
import { FileText, Printer, Download, Sparkles, Building2, Trees, CheckCircle2 } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAi: () => void;
  onExportTxt: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenAi,
  onExportTxt,
}) => {
  const tabs = [
    { id: 'summary', label: 'Tóm Tắt Executive' },
    { id: 'sites', label: '2 Khu Đất KCN (847A & Thanh Ba)' },
    { id: 'matrix', label: 'Phân Công Trách Nhiệm' },
    { id: 'roadmap', label: 'Lộ Trình Triển Khai' },
    { id: 'actions', label: 'Danh Mục Công Việc' },
    { id: 'risks', label: 'Phân Tích Rủi Ro' },
    { id: 'pdf', label: '📄 Báo Cáo PDF A4' },
  ];

  const handlePrint = () => {
    setActiveTab('pdf');
    setTimeout(() => {
      window.print();
    }, 100);
  };

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-md">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Brand & Title */}
          <div className="flex items-start gap-3">
            <div className="p-3 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-xl shadow-inner border border-emerald-500/30 shrink-0 mt-1">
              <Building2 className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  <Trees className="w-3.5 h-3.5" /> VINATEA
                </span>
                <span className="text-slate-500 text-xs">✕</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  <Building2 className="w-3.5 h-3.5" /> VIGLACERA
                </span>
                <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded text-[11px] font-medium">
                  Chuyển Đổi Đất Chè Sang Đất KCN
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Biên Bản & Tóm Tắt Cuộc Họp Hợp Tác Chiến Lược
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                Chốt Định Hướng 2 Khu Đất: <strong className="text-emerald-300">KCN Đoan Hùng II (Đoạn 847A)</strong> &amp; <strong className="text-teal-300">KCN Thanh Ba II</strong>
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center flex-wrap gap-2 shrink-0 self-start lg:self-center">
            <button
              onClick={onOpenAi}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-slate-950 font-semibold rounded-lg text-xs sm:text-sm shadow-md transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Trợ Lý Gemini AI</span>
            </button>

            <button
              onClick={onExportTxt}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer"
              title="Xuất văn bản tóm tắt"
            >
              <Download className="w-4 h-4 text-emerald-400" />
              <span className="hidden sm:inline">Xuất File</span>
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer"
              title="In hoặc Lưu thành PDF"
            >
              <Printer className="w-4 h-4 text-blue-400" />
              <span className="hidden sm:inline">In / PDF</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none border-t border-slate-800/80 pt-3">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
