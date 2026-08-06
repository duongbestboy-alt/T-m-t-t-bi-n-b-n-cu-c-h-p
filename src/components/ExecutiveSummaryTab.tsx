import React from 'react';
import { MeetingData } from '../types';
import { Building2, MapPin, CheckCircle, ShieldCheck, FileCheck, Users, Calendar, ArrowRight, Award, Layers } from 'lucide-react';

interface ExecutiveSummaryTabProps {
  data: MeetingData;
  onNavigateToSites: () => void;
  onNavigateToRoadmap: () => void;
}

export const ExecutiveSummaryTab: React.FC<ExecutiveSummaryTabProps> = ({
  data,
  onNavigateToSites,
  onNavigateToRoadmap,
}) => {
  return (
    <div className="space-y-8">
      {/* Key Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">2 Khu Đất Ưu Tiên</span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <MapPin className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-slate-900">02 KCN</div>
            <p className="text-xs text-slate-600 mt-1">Đoan Hùng II (847A) &amp; Thanh Ba II</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Chủ Đầu Tư & Thầu</span>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Building2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-slate-900">Viglacera</div>
            <p className="text-xs text-slate-600 mt-1">Tổng thầu hạ tầng & Vận hành KCN</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Đơn Vị Quản Lý Đất</span>
            <div className="p-2 bg-teal-50 text-teal-600 rounded-lg">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-slate-900">Vinatea</div>
            <p className="text-xs text-slate-600 mt-1">Nguồn gốc đất chè & GPMB sạch</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Tiến Độ Quy Hoạch</span>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-slate-900">05 Giai Đoạn</div>
            <p className="text-xs text-slate-600 mt-1">Từ ký MOU đến Khởi công 2027</p>
          </div>
        </div>
      </div>

      {/* Main Narrative Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900">1. Nội Dung Tóm Tắt & Bối Cảnh Cuộc Họp</h2>
          </div>
          <span className="text-xs text-slate-500 bg-slate-200/70 px-2.5 py-1 rounded-full font-medium">
            Ngày họp: {data.date}
          </span>
        </div>

        <div className="p-6 space-y-6 text-slate-700 leading-relaxed text-sm">
          <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-xl p-5">
            <h3 className="font-bold text-emerald-950 text-base mb-2 flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-600" />
              Mục Tiêu & Tinh Thần Hợp Tác Cốt Lõi
            </h3>
            <p className="text-emerald-900/90 text-sm leading-relaxed">
              {data.executiveSummary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/50">
              <h4 className="font-bold text-slate-900 text-sm mb-3 text-blue-700 flex items-center gap-2">
                <Building2 className="w-4 h-4" /> Vai trò & Cam kết của Viglacera
              </h4>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span><strong>Chủ đầu tư duy nhất:</strong> Đứng tên pháp lý trình xin Chấp thuận Chủ trương đầu tư KCN.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span><strong>Tổng thầu xây dựng:</strong> Thu xếp 100% nguồn vốn tài chính, trực tiếp thi công san lấp & hạ tầng giao thông, điện, nước thải.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span><strong>Thương mại hóa:</strong> Xúc tiến thu hút các nhà đầu tư thứ cấp (FDI / DDI) thuê đất vận hành.</span>
                </li>
              </ul>
            </div>

            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/50">
              <h4 className="font-bold text-slate-900 text-sm mb-3 text-teal-700 flex items-center gap-2">
                <Layers className="w-4 h-4" /> Vai trò & Cam kết của Vinatea
              </h4>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="text-teal-500 font-bold">✓</span>
                  <span><strong>Quản lý quỹ đất:</strong> Rà soát nguồn gốc pháp lý đất nông nghiệp trồng chè do các nông trường quản lý.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-500 font-bold">✓</span>
                  <span><strong>Giải phóng mặt bằng:</strong> Đền bù đòn bẩy tài sản cây chè, thương lượng di dời các hộ nhận khoán.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-500 font-bold">✓</span>
                  <span><strong>Thủ tục Phú Thọ:</strong> Phối hợp với UBND Tỉnh Phú Thọ xin chuyển mục đích sử dụng đất sang KCN.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Key Decisions Finalized */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">2. Các Vấn Đề Quan Trọng Đã Thống Nhất & Chốt</h3>
          </div>
          <button
            onClick={onNavigateToSites}
            className="text-xs text-emerald-700 font-semibold hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
          >
            Chi tiết 2 Khu đất <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.keyDecisions.map((dec) => (
            <div key={dec.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/40 hover:bg-slate-50 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  {dec.status}
                </span>
              </div>
              <h4 className="font-bold text-slate-900 text-sm mb-1">{dec.title}</h4>
              <p className="text-xs text-slate-600 mb-2 leading-relaxed">{dec.summary}</p>
              <div className="pt-2 border-t border-slate-200/80 text-[11px] text-slate-500">
                <strong className="text-slate-700">Tác động:</strong> {dec.impact}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Participants & Chairpersons */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-600" />
          3. Thành Phần Tham Dự & Đại Diện Lãnh Đạo 2 Tổng Công Ty
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg border border-slate-200 bg-slate-50">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Chủ trì cuộc họp</div>
            <ul className="space-y-2 text-xs text-slate-700">
              {data.chairpersons.map((chair, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{chair}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-lg border border-slate-200 bg-slate-50">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Đầu mối làm việc 2 bên</div>
            <div className="grid grid-cols-1 gap-2 text-xs">
              {data.participants.map((p, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 bg-white rounded border border-slate-200/80">
                  <div>
                    <span className="font-semibold text-slate-800">{p.name}</span>
                    <span className="text-slate-500 block text-[11px]">{p.role}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    p.organization === 'Viglacera' ? 'bg-blue-100 text-blue-700' : 'bg-teal-100 text-teal-700'
                  }`}>
                    {p.organization}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
