import { MeetingData } from '../types';

export const INITIAL_MEETING_DATA: MeetingData = {
  title: "BIÊN BẢN & TÓM TẮT CUỘC HỌP HỢP TÁC CHIẾN LƯỢC",
  subtitle: "Hợp tác Chuyển đổi Mục đích Sử dụng Đất Nông nghiệp Chè sang Đất Khu Công Nghiệp giữa Vinatea & Viglacera",
  date: new Date().toLocaleDateString('vi-VN', { year: 'numeric', month: 'long', day: 'numeric' }),
  location: "Trụ sở Tổng Công ty Viglacera - CTCP / Phòng Họp Hội Đồng Quản Trị",
  chairpersons: [
    "Đại diện Ban Lãnh đạo Tổng Công ty Viglacera - CTCP (Chủ đầu tư / Chủ thầu xây dựng)",
    "Đại diện Ban Lãnh đạo Tổng Công ty Chè Việt Nam - Vinatea (Đơn vị quản lý quỹ đất)"
  ],
  participants: [
    { name: "Ban Dự án KCN Viglacera", role: "Chủ trì Khảo sát & Xây dựng KCN", organization: "Viglacera" },
    { name: "Ban Pháp lý & Đầu tư Viglacera", role: "Tư vấn Quy hoạch & Thủ tục Đầu tư", organization: "Viglacera" },
    { name: "Ban Quản lý Quỹ đất Vinatea", role: "Phụ trách Hiện trạng & Nguồn gốc Đất chè", organization: "Vinatea" },
    { name: "Đội Tài chính & Đền bù Vinatea", role: "Đánh giá Bồi thường Đòn bẩy Cây chè", organization: "Vinatea" }
  ],
  executiveSummary: "Buổi họp tập trung chốt phương án hợp tác toàn diện giữa Tổng công ty Chè Việt Nam (Vinatea) và Tổng công ty Viglacera (CTCP) nhằm chuyển đổi mục đích sử dụng đất nông nghiệp trồng chè thuộc Vinatea quản lý sang đất phát triển Khu công nghiệp (KCN). Trong mô hình hợp tác này, Viglacera đóng vai trò là Chủ đầu tư dự án và Chủ thầu xây dựng hạ tầng kỹ thuật, còn Vinatea thực hiện công tác quy hoạch nguồn gốc đất, giải phóng mặt bằng đền bù chè cho các hộ nhận khoán và phối hợp xin chỉ tiêu chuyển đổi với UBND Tỉnh Phú Thọ. Hai bên đã thống nhất lựa chọn 02 khu đất trọng điểm ưu tiên đợt 1 bao gồm: KCN Đoan Hùng II (Tuyến ĐT 847A) và KCN Thanh Ba II.",
  
  sites: [
    {
      id: "site-doan-hung",
      name: "KCN ĐOAN HÙNG II",
      code: "ĐT 847A",
      location: "Huyện Đoan Hùng, Tỉnh Phú Thọ",
      route: "Tuyến Đường tỉnh ĐT 847A kết nối Quốc lộ 2",
      currentType: "Đất nông nghiệp trồng chè (Do Vinatea quản lý & giao khoán)",
      targetType: "Đất Khu Công Nghiệp tập trung đa ngành & Logistics kho vận",
      estimatedArea: "Dự kiến 150 - 250 Hécta",
      keyFeatures: [
        "Nằm ngay trên trục giao thông huyết mạch ĐT 847A, thuận tiện đấu nối Quốc lộ 2",
        "Địa hình đất chè trung du bằng phẳng, chi phí san lấp và gia cố nền móng hợp lý",
        "Có sẵn hạ tầng đường lưới điện trung thế và nguồn nước phục vụ sản xuất",
        "Quy hoạch phát triển công nghiệp đa ngành, thu hút dòng vốn FDI sản xuất linh kiện"
      ],
      strategicValue: "Tạo cực tăng trưởng công nghiệp phía Bắc Tỉnh Phú Thọ, tận dụng lợi thế quỹ đất chè liền khoảnh quy mô lớn do Vinatea nắm giữ.",
      challenges: [
        "Xử lý hợp đồng giao khoán chè dài hạn với hàng trăm hộ công nhân/nông dân chè local",
        "Cần cập nhật bổ sung vào Quy hoạch chung xây dựng Huyện Đoan Hùng và Quy hoạch Tỉnh Phú Thọ"
      ],
      plannedStatus: "Khu đất ưu tiên số 1 - Lập hồ sơ quy hoạch chi tiết 1/500 ngay sau khi ký MOU"
    },
    {
      id: "site-thanh-ba",
      name: "KCN THANH BA II",
      code: "Thanh Ba II",
      location: "Huyện Thanh Ba, Tỉnh Phú Thọ",
      route: "Kết nối Nút giao Cao tốc Nội Bài - Lào Cai & ĐT 314",
      currentType: "Đất nông nghiệp vùng nguyên liệu chè thuộc Nông trường Vinatea",
      targetType: "Đất KCN Công nghệ sạch, Công nghiệp phụ trợ & Đô thị Dịch vụ",
      estimatedArea: "Dự kiến 120 - 200 Hécta",
      keyFeatures: [
        "Vị trí chiến lược gần nút giao lên xuống Cao tốc Nội Bài - Lào Cai, giảm thời gian vận chuyển hàng hóa về Hà Nội & Hải Phòng",
        "Nằm trong khu vực có nguồn lao động phổ thông dồi dào của huyện Thanh Ba",
        "Đất chè tập trung, ít công trình kiến trúc kiên cố dân sinh trên đất",
        "Định hướng phát triển KCN sinh thái, công nghiệp phụ trợ chế biến sâu"
      ],
      strategicValue: "Biến vùng đất nông nghiệp hiệu quả kinh tế thấp thành tâm điểm công nghiệp phụ trợ hiện đại của tỉnh.",
      challenges: [
        "Phương án hỗ trợ đào tạo nghề & chuyển đổi việc làm cho lao động ngành chè Thanh Ba",
        "Thủ tục thu hồi và bồi thường cây chè theo đơn giá quy định của tỉnh"
      ],
      plannedStatus: "Khu đất ưu tiên số 1 (song song) - Tiến hành khảo sát địa chất & trắc địa"
    }
  ],

  keyDecisions: [
    {
      id: "dec-1",
      title: "Thống nhất lựa chọn 02 khu đất trọng điểm",
      summary: "Chốt KCN Đoan Hùng II (Tuyến 847A) và KCN Thanh Ba II làm 2 dự án tiên phong cho mô hình chuyển đổi đất chè sang KCN.",
      impact: "Tập trung tối đa nguồn lực pháp lý và khảo sát cho 2 vị trí có tính khả thi nhất.",
      status: "Đã chốt"
    },
    {
      id: "dec-2",
      title: "Xác định vai trò Chủ đầu tư & Chủ thầu của Viglacera",
      summary: "Viglacera đảm nhận vai trò Chủ đầu tư duy nhất, chịu trách nhiệm tài chính, quy hoạch 1/500, đầu tư xây dựng hạ tầng kỹ thuật và thu hút doanh nghiệp thứ cấp.",
      impact: "Đảm bảo chất lượng xây dựng KCN tiêu chuẩn quốc tế và khả năng lấp đầy nhanh chóng.",
      status: "Đã chốt"
    },
    {
      id: "dec-3",
      title: "Xác định trách nhiệm pháp lý đất đai của Vinatea",
      summary: "Vinatea chịu trách nhiệm làm sạch nguồn gốc đất chè, thương lượng bồi thường đòn bẩy chè với hộ khoán, và cùng trình hồ sơ lên UBND Tỉnh Phú Thọ.",
      impact: "Rút ngắn thời gian giải phóng mặt bằng và loại bỏ rủi ro tranh chấp hợp đồng giao khoán.",
      status: "Đã chốt"
    },
    {
      id: "dec-4",
      title: "Thành lập Ban Công tác Liên ngành (Joint Taskforce)",
      summary: "Thành lập nhóm làm việc chung gồm đại diện Ban Pháp lý, Ban Đầu tư Viglacera và Ban Quản lý Đất đai Vinatea họp giao ban định kỳ hàng tuần.",
      impact: "Đảm bảo thông tin liên lạc thông suốt và giải quyết vướng mắc ngay tại chỗ.",
      status: "Đã chốt"
    }
  ],

  responsibilities: [
    {
      category: "1. Pháp lý Đất đai & GPMB",
      vinateaRole: "Rà soát trích đo, phân loại hợp đồng khoán chè, trực tiếp đền bù bồi thường cây chè và giao mặt bằng sạch.",
      viglaceraRole: "Hỗ trợ tài chính bồi thường theo tiến độ, cung cấp hồ sơ ranh giới KCN chuẩn kỹ thuật.",
      note: "Vinatea giữ vai trò nòng cốt trong làm việc với chính quyền địa phương & người dân."
    },
    {
      category: "2. Quy hoạch & Chấp thuận Đầu tư",
      vinateaRole: "Trình Bộ NN&PTNT / Tổng công ty chấp thuận phương án chuyển đổi đất nông nghiệp.",
      viglaceraRole: "Tự chi trả và thực hiện Lập Quy hoạch 1/500, ĐTM, Báo cáo Nghiên cứu Tiền khả thi (Pre-FS), trình Bộ KH&ĐT chấp thuận chủ trương đầu tư.",
      note: "Viglacera là pháp nhân đứng tên Chủ đầu tư dự án KCN."
    },
    {
      category: "3. Đầu tư Xây dựng Hạ tầng",
      vinateaRole: "Bàn giao các công trình phụ trợ cũ của nông trường chè (nếu có) để giải tỏa.",
      viglaceraRole: "Làm Chủ thầu xây dựng toàn bộ hệ thống giao thông internal, Trạm xử lý nước thải, Trạm điện, Cấp thoát nước, Cây xanh.",
      note: "Viglacera thu xếp 100% nguồn vốn đầu tư hạ tầng KCN."
    },
    {
      category: "4. Thương mại & Vận hành KCN",
      vinateaRole: "Hưởng giá trị đền bù/góp quyền phát triển dự án theo thỏa thuận khung hợp tác.",
      viglaceraRole: "Xúc tiến đầu tư, tiếp thị cho thuê đất KCN, quản lý dịch vụ vận hành KCN chuyên nghiệp.",
      note: "Chia sẻ lợi ích theo Hợp đồng Hợp tác Kinh doanh (BCC) hoặc cổ phần Công ty Dự án."
    }
  ],

  roadmap: [
    {
      phase: 1,
      title: "Ký Thỏa thuận Khung Hợp tác (MOU) & Khảo sát Chi tiết",
      timeframe: "Tháng 08/2026 - Tháng 09/2026",
      leadUnit: "Cả 2 Bên (Joint Team)",
      description: "Chính thức ký kết hợp tác nguyên tắc, trắc địa trích đo hiện trạng đất chè tại Đoan Hùng II và Thanh Ba II.",
      deliverables: ["Hợp đồng MOU Khung", "Báo cáo Trắc địa Hiện trạng 2 Khu đất", "Quyết định thành lập Tổ Công tác"],
      status: "in_progress"
    },
    {
      phase: 2,
      title: "Cập nhật Quy hoạch Tỉnh Phú Thọ & Quy hoạch Sử dụng Đất",
      timeframe: "Tháng 10/2026 - Tháng 12/2026",
      leadUnit: "Vinatea chủ trì, Viglacera phối hợp",
      description: "Làm việc với UBND Tỉnh Phú Thọ, Sở TN&MT, Sở KH&ĐT để điều chỉnh chỉ tiêu đất nông nghiệp chè sang đất công nghiệp.",
      deliverables: ["Văn bản chấp thuận chỉ tiêu đất KCN của UBND Tỉnh Phú Thọ", "Tờ trình chuyển đổi mục đích sử dụng đất"],
      status: "upcoming"
    },
    {
      phase: 3,
      title: "Thủ tục Chấp thuận Chủ trương Đầu tư & Quy hoạch 1/500",
      timeframe: "Tháng 01/2027 - Tháng 04/2027",
      leadUnit: "Viglacera chủ trì",
      description: "Lập hồ sơ xin Chấp thuận Chủ trương đầu tư KCN trình Bộ KH&ĐT & Thủ tướng Chính phủ. Phê duyệt Quy hoạch 1/500.",
      deliverables: ["Quyết định Chấp thuận Chủ trương Đầu tư KCN", "Quyết định phê duyệt Quy hoạch Chi tiết 1/500"],
      status: "upcoming"
    },
    {
      phase: 4,
      title: "Bồi thường Giải phóng Mặt bằng & Bàn giao Đất Sạch",
      timeframe: "Tháng 05/2027 - Tháng 09/2027",
      leadUnit: "Vinatea chủ trì, Viglacera chuyển tiền đền bù",
      description: "Chi trả tiền bồi thường đòn bẩy cây chè cho các hộ nông dân khoán, thu hồi đất, nhận bàn giao mặt bằng sạch.",
      deliverables: ["Trích sao Quyết định thu hồi đất", "Biên bản bàn giao đất sạch cho Viglacera"],
      status: "upcoming"
    },
    {
      phase: 5,
      title: "Khởi công Xây dựng Hạ tầng & Tiếp thị Thu hút FDI",
      timeframe: "Tháng 10/2027 trở đi",
      leadUnit: "Viglacera",
      description: "Viglacera làm chủ thầu san lấp mặt bằng, xây dựng đường nội bộ, trạm điện nước, mở bán cho thuê đất KCN.",
      deliverables: ["Giấy phép Xây dựng Hạ tầng KCN", "Lễ Khởi công Dự án", "Hợp đồng cho thuê đất thứ cấp đợt 1"],
      status: "upcoming"
    }
  ],

  actionItems: [
    {
      id: "act-1",
      task: "Dự thảo Biên bản Thỏa thuận Nguyên tắc (MOU) giữa Viglacera và Vinatea",
      assignedTo: "Viglacera",
      deadline: "12/08/2026",
      priority: "Khẩn cấp",
      completed: false,
      notes: "Cần làm rõ điều khoản phân chia chi phí khảo sát và cơ chế bồi thường đòn bẩy chè."
    },
    {
      id: "act-2",
      task: "Báo cáo tổng hợp số liệu diện tích và danh sách hộ khoán chè tại KCN Đoan Hùng II (847A)",
      assignedTo: "Vinatea",
      deadline: "15/08/2026",
      priority: "Cao",
      completed: false,
      notes: "Xác định rõ cây chè lâu năm, công trình nhà tạm trên đất chè."
    },
    {
      id: "act-3",
      task: "Báo cáo trích đo và danh sách hộ khoán chè tại KCN Thanh Ba II",
      assignedTo: "Vinatea",
      deadline: "18/08/2026",
      priority: "Cao",
      completed: false,
      notes: "Làm rõ mốc giới ranh giới với các khu dân cư lân cận."
    },
    {
      id: "act-4",
      task: "Gửi công văn đăng ký làm việc với UBND Tỉnh Phú Thọ & Sở KH&ĐT Tỉnh Phú Thọ",
      assignedTo: "Tổ công tác chung (Joint Team)",
      deadline: "22/08/2026",
      priority: "Cao",
      completed: false,
      notes: "Đề xuất cuộc họp báo cáo Thường trực Tỉnh ủy và UBND Tỉnh về đề xuất 2 KCN."
    },
    {
      id: "act-5",
      task: "Khảo sát địa chất sơ bộ & phương án đấu nối giao thông ĐT 847A",
      assignedTo: "Viglacera",
      deadline: "30/08/2026",
      priority: "Trung bình",
      completed: false,
      notes: "Do Ban Kỹ thuật - Hạ tầng Viglacera đảm nhận."
    }
  ],

  riskAnalysis: [
    {
      risk: "Đồng thuận của hộ dân nhận giao khoán chè kéo dài",
      level: "Cao",
      mitigation: "Vinatea chủ động xây dựng bảng giá đền bù tài sản cây chè thỏa đáng, phối hợp địa phương hỗ trợ đào tạo nghề hoặc ưu tiên tuyển dụng vào KCN Viglacera."
    },
    {
      risk: "Chỉ tiêu quy hoạch sử dụng đất công nghiệp Tỉnh Phú Thọ bị hạn chế",
      level: "Trung bình",
      mitigation: "Tổ công tác chung chủ động kiến nghị UBND Tỉnh Phú Thọ điều chỉnh chỉ tiêu từ quy hoạch nông nghiệp sang công nghiệp đợt điều chỉnh 2026-2030."
    },
    {
      risk: "Thủ tục xin chấp thuận chủ trương đầu tư KCN tại Bộ KH&ĐT vướng mắc",
      level: "Trung bình",
      mitigation: "Viglacera dùng kinh nghiệm triển khai hàng chục KCN thành công (Yên Phong, Tiên Sơn, Đồng Văn...) để chuẩn bị Báo cáo Pre-FS chuẩn chỉnh nhất."
    }
  ]
};
