import React from 'react';
import { ResponsibilityItem } from '../types';
import { Building2, Layers, ArrowRightLeft, ShieldCheck, CheckSquare } from 'lucide-react';

interface ResponsibilityMatrixTabProps {
  responsibilities: ResponsibilityItem[];
}

export const ResponsibilityMatrixTab: React.FC<ResponsibilityMatrixTabProps> = ({ responsibilities }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 mb-2">
              <ArrowRightLeft className="w-3.5 h-3.5" /> Ma Trận Phân Công Trách Nhiệm 2 Bên
            </div>
            <h2 className="text-xl font-bold text-slate-900">Phân Định Trách Nhiệm Giữa Viglacera &amp; Vinatea</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Phân chia rõ ràng công việc từ khâu quy hoạch, đền bù đòn bẩy chè, xin chủ trương đầu tư đến thi công xây dựng hạ tầng KCN.
            </p>
          </div>
        </div>
      </div>

      {/* Comparison Grid Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white border-b border-slate-800">
                <th className="p-4 font-bold uppercase tracking-wider w-1/5">Hạng Mục Công Việc</th>
                <th className="p-4 font-bold uppercase tracking-wider w-2/5 bg-teal-950/60 border-l border-slate-800">
                  <div className="flex items-center gap-2 text-teal-300">
                    <Layers className="w-4 h-4" /> TRÁCH NHIỆM CỦA VINATEA
                  </div>
                </th>
                <th className="p-4 font-bold uppercase tracking-wider w-2/5 bg-blue-950/60 border-l border-slate-800">
                  <div className="flex items-center gap-2 text-blue-300">
                    <Building2 className="w-4 h-4" /> TRÁCH NHIỆM CỦA VIGLACERA
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {responsibilities.map((item, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                  {/* Category */}
                  <td className="p-4 font-bold text-slate-900 align-top">
                    <span className="text-sm block">{item.category}</span>
                    <span className="text-[11px] text-slate-500 font-normal mt-1 block italic">{item.note}</span>
                  </td>

                  {/* Vinatea Role */}
                  <td className="p-4 align-top border-l border-slate-200 bg-teal-50/20">
                    <div className="flex items-start gap-2">
                      <CheckSquare className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span className="text-slate-800 leading-relaxed font-medium">{item.vinateaRole}</span>
                    </div>
                  </td>

                  {/* Viglacera Role */}
                  <td className="p-4 align-top border-l border-slate-200 bg-blue-50/20">
                    <div className="flex items-start gap-2">
                      <CheckSquare className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span className="text-slate-800 leading-relaxed font-medium">{item.viglaceraRole}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Note Footer */}
        <div className="p-4 bg-slate-100/70 border-t border-slate-200 text-xs text-slate-600 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            <strong>Nguyên tắc chung:</strong> Vinatea chịu trách nhiệm pháp lý đất đai &amp; giải phóng mặt bằng sạch; Viglacera thu xếp 100% tài chính, đứng tên chủ đầu tư, xây dựng và thương mại hóa toàn bộ 02 dự án KCN.
          </span>
        </div>
      </div>
    </div>
  );
};
