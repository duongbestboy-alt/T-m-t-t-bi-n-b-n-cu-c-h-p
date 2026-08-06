import React from 'react';
import { ShieldAlert, ShieldCheck, AlertTriangle } from 'lucide-react';

interface RiskItem {
  risk: string;
  level: 'Cao' | 'Trung bình' | 'Thấp';
  mitigation: string;
}

interface RiskAnalysisTabProps {
  risks: RiskItem[];
  onOpenAi: () => void;
}

export const RiskAnalysisTab: React.FC<RiskAnalysisTabProps> = ({ risks, onOpenAi }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 mb-2">
              <ShieldAlert className="w-3.5 h-3.5" /> Phân Tích Rủi Ro &amp; Phương Án Dự Phòng
            </div>
            <h2 className="text-xl font-bold text-slate-900">Quản Lược Rủi Ro Chuyển Đổi Đất Chè Viglacera - Vinatea</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Nhận diện các vướng mắc pháp lý, đền bù đòn bẩy chè cho hộ dân và giải pháp tháo gỡ với chính quyền Tỉnh Phú Thọ.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {risks.map((item, idx) => (
          <div key={idx} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between hover:border-slate-300 transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">RỦI RO #{idx + 1}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  item.level === 'Cao'
                    ? 'bg-rose-100 text-rose-800 border border-rose-200'
                    : 'bg-amber-100 text-amber-800 border border-amber-200'
                }`}>
                  Mức độ: {item.level}
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 leading-snug flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-1" />
                {item.risk}
              </h3>

              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs text-slate-700 space-y-1">
                <span className="font-bold text-emerald-700 flex items-center gap-1.5 mb-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> Giải Pháp Tháo Gỡ &amp; Phòng Năng:
                </span>
                <p className="leading-relaxed font-medium">{item.mitigation}</p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 text-right">
              <button
                onClick={onOpenAi}
                className="text-xs text-emerald-700 font-semibold hover:text-emerald-900 cursor-pointer"
              >
                Tư vấn thêm qua Gemini AI →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
