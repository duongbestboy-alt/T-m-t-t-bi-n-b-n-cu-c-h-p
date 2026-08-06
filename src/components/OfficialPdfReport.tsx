import React from 'react';
import { MeetingData } from '../types';
import { Building2, Trees, MapPin, CheckCircle2, ShieldCheck, Calendar, FileText, Award, Layers, CheckSquare } from 'lucide-react';

interface OfficialPdfReportProps {
  data: MeetingData;
  onPrint?: () => void;
}

export const OfficialPdfReport: React.FC<OfficialPdfReportProps> = ({ data, onPrint }) => {
  return (
    <div className="pdf-report-root bg-slate-200/60 print:bg-white p-2 sm:p-6 min-h-screen">
      {/* Top Action Bar in Preview Mode */}
      <div className="no-print max-w-4xl mx-auto mb-6 bg-slate-900 text-white p-4 rounded-xl shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-sm sm:text-base text-emerald-400 flex items-center gap-2">
            <FileText className="w-5 h-5" /> Bản Xem Trước PDF Báo Cáo Chính Thức (A4 Document Layout)
          </h3>
          <p className="text-xs text-slate-300">
            Đã tối ưu hóa bố cục, lề A4, font chữ và chữ ký để xuất PDF nộp báo cáo hoặc in trực tiếp.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onPrint ? onPrint() : window.print()}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center gap-2"
          >
            <FileText className="w-4 h-4" />
            <span>Xuất PDF / In Báo Cáo</span>
          </button>
        </div>
      </div>

      {/* Printable A4 Paper Container */}
      <div className="pdf-paper-page max-w-4xl mx-auto bg-white border border-slate-300 print:border-none shadow-xl print:shadow-none p-6 sm:p-12 text-slate-900 rounded-lg print:rounded-none">
        
        {/* Republic & Header Section */}
        <div className="border-b-2 border-slate-900 pb-6 mb-8">
          <div className="grid grid-cols-2 gap-4 text-xs font-semibold uppercase tracking-wider text-slate-700 mb-6">
            <div>
              <div className="font-bold text-slate-900 text-sm">TỔNG CÔNG TY VIGLACERA - CTCP</div>
              <div className="text-slate-600 text-[11px]">Ban Quản lý Dự án & Đầu tư KCN</div>
              <div className="text-slate-500 text-[10px] lowercase italic mt-0.5">Số: VGL-VNT-2026/BB-HT</div>
            </div>
            <div className="text-right">
              <div className="font-bold text-slate-900 text-sm">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</div>
              <div className="text-slate-700 text-[11px] font-bold">Độc lập - Tự do - Hạnh phúc</div>
              <div className="text-slate-500 text-[10px] lowercase italic mt-0.5">Phú Thọ, ngày {data.date}</div>
            </div>
          </div>

          <div className="text-center space-y-2 pt-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-[11px] font-bold tracking-widest uppercase">
              BIÊN BẢN BÁO CÁO THỰC ĐỊA & HỢP TÁC ĐẦU TƯ
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-950 uppercase tracking-tight max-w-2xl mx-auto leading-snug">
              BẢN TÓM TẮT CUỘC HỌP HỢP TÁC CHIẾN LƯỢC CHUYỂN ĐỔI MỤC ĐÍCH SỬ DỤNG ĐẤT NÔNG NGHIỆP CHÈ SANG ĐẤT KHU CÔNG NGHIỆP
            </h1>
            <p className="text-xs font-semibold text-emerald-800">
              DỰ ÁN: KCN ĐOAN HÙNG II (847A) &amp; KCN THANH BA II - TỈNH PHÚ THỌ
            </p>
          </div>
        </div>

        {/* Section 1: Parties Overview */}
        <div className="space-y-6">
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs">
            <h2 className="font-bold text-slate-900 text-sm uppercase mb-3 flex items-center gap-2 border-b border-slate-200 pb-2">
              <Building2 className="w-4 h-4 text-emerald-700" /> I. THÔNG TIN CÁC BÊN THAM GIA HỢP TÁC
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="font-bold text-blue-900 uppercase block">1. BÊN CHỦ ĐẦU TƯ & THẦU XÂY DỰNG:</span>
                <p className="font-bold text-slate-900">TỔNG CÔNG TY VIGLACERA - CTCP</p>
                <p className="text-slate-600"><strong>Vai trò chính:</strong> Đứng tên pháp lý Chủ đầu tư, lập Quy hoạch 1/500, đầu tư 100% tài chính xây dựng hạ tầng KCN & thương mại hóa cho thuê đất.</p>
              </div>
              <div className="space-y-1">
                <span className="font-bold text-teal-900 uppercase block">2. BÊN QUẢN LÝ QUỸ ĐẤT CHÈ:</span>
                <p className="font-bold text-slate-900">TỔNG CÔNG TY CHÈ VIỆT NAM (VINATEA - CTCP)</p>
                <p className="text-slate-600"><strong>Vai trò chính:</strong> Rà soát nguồn gốc đất đai, bồi thường đòn bẩy cây chè cho các hộ nông dân khoán & phối hợp trình UBND Tỉnh Phú Thọ.</p>
              </div>
            </div>
          </div>

          {/* Section 2: Executive Summary */}
          <div>
            <h2 className="font-bold text-slate-900 text-sm uppercase mb-2 flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-700" /> II. TÓM TẮT NỘI DUNG CUỘC HỌP & NGUYÊN TẮC THỐNG NHẤT
            </h2>
            <p className="text-xs text-slate-800 leading-relaxed bg-emerald-50/50 p-4 rounded-lg border border-emerald-200 text-justify">
              {data.executiveSummary}
            </p>
          </div>

          {/* Section 3: 2 Project Sites */}
          <div>
            <h2 className="font-bold text-slate-900 text-sm uppercase mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-700" /> III. CHI TIẾT 02 KHU ĐẤT NÔNG NGHIỆP CHÈ ĐƯỢC LỰA CHỌN CHUYỂN ĐỔI
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {data.sites.map((site) => (
                <div key={site.id} className="border border-slate-300 rounded-lg p-4 bg-white space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h3 className="font-extrabold text-slate-900 text-sm">{site.name}</h3>
                    <span className="px-2 py-0.5 rounded bg-slate-900 text-white font-mono text-[10px]">{site.code}</span>
                  </div>

                  <div className="space-y-1">
                    <p><strong>Vị trí:</strong> {site.location}</p>
                    <p><strong>Kết nối:</strong> {site.route}</p>
                    <p><strong>Quy mô dự kiến:</strong> <span className="font-bold text-emerald-700">{site.estimatedArea}</span></p>
                    <p><strong>Hiện trạng:</strong> {site.currentType}</p>
                    <p><strong>Mục tiêu:</strong> {site.targetType}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <span className="font-bold text-slate-800 block mb-1">Đặc điểm nổi bật:</span>
                    <ul className="list-disc list-inside space-y-0.5 text-slate-700">
                      {site.keyFeatures.map((feat, idx) => (
                        <li key={idx}>{feat}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Responsibility Matrix */}
          <div>
            <h2 className="font-bold text-slate-900 text-sm uppercase mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-700" /> IV. PHÂN CÔNG TRÁCH NHIỆM GIỮA VIGLACERA VÀ VINATEA
            </h2>
            <table className="w-full text-left text-[11px] border-collapse border border-slate-300">
              <thead>
                <tr className="bg-slate-900 text-white font-bold uppercase">
                  <th className="p-2.5 border border-slate-300 w-1/4">Hạng Mục Công Việc</th>
                  <th className="p-2.5 border border-slate-300 w-3/8 bg-teal-950">Trách Nhiệm Vinatea</th>
                  <th className="p-2.5 border border-slate-300 w-3/8 bg-blue-950">Trách Nhiệm Viglacera</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-300 text-slate-800">
                {data.responsibilities.map((r, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                    <td className="p-2.5 border border-slate-300 font-bold">{r.category}</td>
                    <td className="p-2.5 border border-slate-300">{r.vinateaRole}</td>
                    <td className="p-2.5 border border-slate-300">{r.viglaceraRole}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Section 5: Roadmap Timeline */}
          <div>
            <h2 className="font-bold text-slate-900 text-sm uppercase mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-700" /> V. LỘ TRÌNH 5 GIAI ĐOẠN TRIỂN KHAI DỰ ÁN (2026 - 2027+)
            </h2>
            <div className="space-y-2 text-xs">
              {data.roadmap.map((m) => (
                <div key={m.phase} className="p-3 border border-slate-200 rounded-lg bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-bold text-emerald-800 mr-2">Giai đoạn {m.phase}: {m.title}</span>
                    <span className="text-slate-600 block sm:inline">({m.timeframe}) • <strong>Đầu mối:</strong> {m.leadUnit}</span>
                  </div>
                  <div className="text-slate-500 font-medium text-[11px]">
                    Sản phẩm: {m.deliverables.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 6: Action Items Checklist */}
          <div>
            <h2 className="font-bold text-slate-900 text-sm uppercase mb-3 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-emerald-700" /> VI. DANH MỤC CÔNG VIỆC CẦN THỰC HIỆN NGAY
            </h2>
            <table className="w-full text-left text-[11px] border-collapse border border-slate-300">
              <thead>
                <tr className="bg-slate-100 text-slate-900 font-bold uppercase">
                  <th className="p-2 border border-slate-300 w-12 text-center">STT</th>
                  <th className="p-2 border border-slate-300">Tên Nhiệm Vụ</th>
                  <th className="p-2 border border-slate-300 w-28">Đơn Vị Phụ Trách</th>
                  <th className="p-2 border border-slate-300 w-24">Thời Hạn</th>
                  <th className="p-2 border border-slate-300 w-20">Mức Độ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-300 text-slate-800">
                {data.actionItems.map((act, idx) => (
                  <tr key={act.id}>
                    <td className="p-2 border border-slate-300 text-center font-bold">{idx + 1}</td>
                    <td className="p-2 border border-slate-300">{act.task}</td>
                    <td className="p-2 border border-slate-300 font-semibold">{act.assignedTo}</td>
                    <td className="p-2 border border-slate-300">{act.deadline}</td>
                    <td className="p-2 border border-slate-300 font-bold text-rose-700">{act.priority}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Signatures & Seal Block */}
          <div className="pt-8 mt-8 border-t-2 border-slate-900">
            <div className="text-center font-bold text-xs uppercase mb-6 text-slate-600 tracking-wider">
              BIÊN BẢN ĐƯỢC LẬP THÀNH 04 BẢN CÓ GIÁ TRỊ PHÁP LÝ NHƯ NHAU - MỖI BÊN GIỮ 02 BẢN
            </div>
            
            <div className="grid grid-cols-2 gap-8 text-center text-xs">
              <div className="space-y-16">
                <div>
                  <span className="font-bold uppercase text-slate-900 block text-sm">ĐẠI DIỆN TỔNG CÔNG TY CHÈ VIỆT NAM</span>
                  <span className="text-slate-500 block text-[11px]">(Ký, ghi rõ họ tên & đóng dấu Vinatea)</span>
                </div>
                <div className="pt-8">
                  <div className="inline-block border-2 border-dashed border-teal-600/40 rounded-full px-4 py-1 text-teal-800 text-[10px] font-bold">
                    [ĐÃ DUYỆT PHƯƠNG ÁN QUỸ ĐẤT CHÈ]
                  </div>
                  <p className="font-bold text-slate-900 mt-2 text-sm">BAN LÃNH ĐẠO VINATEA</p>
                </div>
              </div>

              <div className="space-y-16">
                <div>
                  <span className="font-bold uppercase text-slate-900 block text-sm">ĐẠI DIỆN TỔNG CÔNG TY VIGLACERA - CTCP</span>
                  <span className="text-slate-500 block text-[11px]">(Ký, ghi rõ họ tên & đóng dấu Viglacera)</span>
                </div>
                <div className="pt-8">
                  <div className="inline-block border-2 border-dashed border-blue-600/40 rounded-full px-4 py-1 text-blue-800 text-[10px] font-bold">
                    [ĐÃ DUYỆT CHỦ ĐẦU TƯ & HẠ TẦNG KCN]
                  </div>
                  <p className="font-bold text-slate-900 mt-2 text-sm">BAN LÃNH ĐẠO VIGLACERA</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
