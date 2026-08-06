import { MeetingData } from '../types';

export function generateMarkdownSummary(data: MeetingData): string {
  let md = `# ${data.title}\n`;
  md += `## ${data.subtitle}\n\n`;
  md += `**Thời gian:** ${data.date}\n`;
  md += `**Địa điểm:** ${data.location}\n\n`;

  md += `### 1. CHỦ TRÌ & THÀNH PHẦN THAM DỰ\n`;
  md += `**Chủ trì cuộc họp:**\n`;
  data.chairpersons.forEach(c => {
    md += `- ${c}\n`;
  });
  md += `\n**Thành viên tham gia:**\n`;
  data.participants.forEach(p => {
    md += `- **${p.name}** (${p.role}) - ${p.organization}\n`;
  });

  md += `\n---\n\n### 2. TÓM TẮT NỘI DUNG CUỘC HỌP (EXECUTIVE SUMMARY)\n`;
  md += `${data.executiveSummary}\n\n`;

  md += `### 3. CHI TIẾT 02 KHU ĐẤT NÔNG NGHIỆP CHÈ LỰA CHỌN CHUYỂN ĐỔI SANG KCN\n`;
  data.sites.forEach(site => {
    md += `#### 📌 ${site.name} (Mã: ${site.code})\n`;
    md += `- **Vị trí:** ${site.location}\n`;
    md += `- **Tuyến đường kết nối:** ${site.route}\n`;
    md += `- **Hiện trạng đất:** ${site.currentType}\n`;
    md += `- **Mục tiêu chuyển đổi:** ${site.targetType}\n`;
    md += `- **Quy mô dự kiến:** ${site.estimatedArea}\n`;
    md += `- **Đặc điểm & Ưu thế:**\n`;
    site.keyFeatures.forEach(f => {
      md += `  * ${f}\n`;
    });
    md += `- **Thách thức:** ${site.challenges.join('; ')}\n\n`;
  });

  md += `### 4. CÁC QUYẾT ĐỊNH QUAN TRỌNG ĐÃ CHỐT HÔM NAY\n`;
  data.keyDecisions.forEach(dec => {
    md += `- **${dec.title}** (${dec.status}): ${dec.summary} (Tác động: ${dec.impact})\n`;
  });

  md += `\n### 5. PHÂN CÔNG TRÁCH NHIỆM GIỮA VIGLACERA VÀ VINATEA\n`;
  data.responsibilities.forEach(r => {
    md += `#### ${r.category}\n`;
    md += `- **Trách nhiệm Vinatea:** ${r.vinateaRole}\n`;
    md += `- **Trách nhiệm Viglacera:** ${r.viglaceraRole}\n`;
    md += `- *Ghi chú:* ${r.note}\n\n`;
  });

  md += `### 6. LỘ TRÌNH 5 GIAI ĐOẠN TRIỂN KHAI DỰ ÁN\n`;
  data.roadmap.forEach(m => {
    md += `**Giai đoạn ${m.phase}: ${m.title}** (${m.timeframe}) - *Chủ trì: ${m.leadUnit}*\n`;
    md += `- Mô tả: ${m.description}\n`;
    md += `- Sản phẩm đầu ra: ${m.deliverables.join(', ')}\n\n`;
  });

  md += `### 7. DANH MỤC CÔNG VIỆC CẦN THỰC HIỆN NGAY (ACTION ITEMS)\n`;
  data.actionItems.forEach(a => {
    md += `- [${a.completed ? 'X' : ' '}] **${a.task}** | Đơn vị: ${a.assignedTo} | Hạn: ${a.deadline} | Ưu tiên: ${a.priority}\n`;
  });

  md += `\n---\n*Biên bản được tổng hợp và ghi nhận vào hệ thống Quản lý Dự án Viglacera - Vinatea.*`;
  return md;
}

export function downloadFile(filename: string, content: string, contentType: string = 'text/markdown;charset=utf-8') {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
