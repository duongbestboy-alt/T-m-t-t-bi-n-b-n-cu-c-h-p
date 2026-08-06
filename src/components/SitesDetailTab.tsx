import React, { useState } from 'react';
import { ProjectSite } from '../types';
import { MapPin, Route, Layers, ShieldAlert, CheckCircle2, Factory, Navigation, Compass, Sparkles } from 'lucide-react';

interface SitesDetailTabProps {
  sites: ProjectSite[];
  onOpenAi: () => void;
}

export const SitesDetailTab: React.FC<SitesDetailTabProps> = ({ sites, onOpenAi }) => {
  const [selectedSiteId, setSelectedSiteId] = useState<string>('all');

  const filteredSites = selectedSiteId === 'all'
    ? sites
    : sites.filter(s => s.id === selectedSiteId);

  return (
    <div className="space-y-6">
      {/* Top Description & Filter */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 mb-2">
              <Compass className="w-3.5 h-3.5" /> Danh Mục 02 Khu Đất Nông Nghiệp Chè Chọn Lọc
            </div>
            <h2 className="text-xl font-bold text-slate-900">Chi Tiết 02 KCN Chuyển Đổi Mục Đích Sử Dụng Đất</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Đánh giá hiện trạng quỹ đất chè Vinatea, định hướng phát triển hạ tầng KCN và quy hoạch kết nối giao thông.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSelectedSiteId('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedSiteId === 'all'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Xem Tất Cả (02 Khu)
            </button>
            {sites.map(site => (
              <button
                key={site.id}
                onClick={() => setSelectedSiteId(site.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedSiteId === site.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {site.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sites Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredSites.map((site) => (
          <div
            key={site.id}
            className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-all"
          >
            <div>
              {/* Site Header Banner */}
              <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-emerald-500 text-slate-950 uppercase tracking-wider">
                      MÃ DỰ ÁN: {site.code}
                    </span>
                    <h3 className="text-xl font-bold mt-2 text-white flex items-center gap-2">
                      <Factory className="w-5 h-5 text-emerald-400" />
                      {site.name}
                    </h3>
                    <p className="text-xs text-slate-300 flex items-center gap-1.5 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                      {site.location}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400 block">Diện tích dự kiến</span>
                    <span className="text-lg font-bold text-amber-300">{site.estimatedArea}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-700/80 flex items-center gap-2 text-xs text-slate-200">
                  <Route className="w-4 h-4 text-sky-400 shrink-0" />
                  <span><strong>Tuyến kết nối:</strong> {site.route}</span>
                </div>
              </div>

              {/* Site Content Body */}
              <div className="p-6 space-y-5">
                {/* Land Status Comparison */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-3">
                    <span className="text-amber-800 font-bold block text-[11px] uppercase">Hiện Trạng Đất Đai (Vinatea)</span>
                    <p className="text-slate-800 mt-1 font-medium">{site.currentType}</p>
                  </div>
                  <div className="bg-emerald-50/70 border border-emerald-200 rounded-lg p-3">
                    <span className="text-emerald-800 font-bold block text-[11px] uppercase">Mục Mục Chuyển Đổi (Viglacera)</span>
                    <p className="text-slate-800 mt-1 font-medium">{site.targetType}</p>
                  </div>
                </div>

                {/* Key Features & Advantages */}
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Ưu Thế Vị Trí & Hạ Tầng Kết Nối
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-700">
                    {site.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Challenges & Solutions */}
                <div className="bg-slate-50 rounded-lg p-3.5 border border-slate-200 text-xs">
                  <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-1.5 text-rose-700">
                    <ShieldAlert className="w-4 h-4" /> Thách Thức Cần Tháo Gỡ &amp; Pháp Lý Đất Chè
                  </h4>
                  <ul className="space-y-1.5 text-slate-600">
                    {site.challenges.map((ch, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-rose-500 font-bold">•</span>
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Site Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Trạng thái: <strong className="text-emerald-700">{site.plannedStatus}</strong></span>
              <button
                onClick={onOpenAi}
                className="inline-flex items-center gap-1 text-emerald-700 font-semibold hover:text-emerald-900 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" /> Hỏi AI về Khu đất này
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
