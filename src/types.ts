export interface Participant {
  name: string;
  role: string;
  organization: 'Viglacera' | 'Vinatea' | 'Chính quyền/Đối tác';
  avatar?: string;
}

export interface ProjectSite {
  id: string;
  name: string;
  code: string;
  location: string;
  route: string;
  currentType: string;
  targetType: string;
  estimatedArea: string;
  keyFeatures: string[];
  strategicValue: string;
  challenges: string[];
  plannedStatus: string;
}

export interface ResponsibilityItem {
  category: string;
  viglaceraRole: string;
  vinateaRole: string;
  note: string;
}

export interface RoadmapMilestone {
  phase: number;
  title: string;
  timeframe: string;
  leadUnit: string;
  description: string;
  deliverables: string[];
  status: 'completed' | 'in_progress' | 'upcoming';
}

export interface ActionItem {
  id: string;
  task: string;
  assignedTo: 'Viglacera' | 'Vinatea' | 'Tổ công tác chung (Joint Team)';
  deadline: string;
  priority: 'Cao' | 'Trung bình' | 'Khẩn cấp';
  completed: boolean;
  notes?: string;
}

export interface KeyDecision {
  id: string;
  title: string;
  summary: string;
  impact: string;
  status: 'Đã chốt' | 'Đang thảo luận' | 'Chờ phê duyệt';
}

export interface MeetingData {
  title: string;
  subtitle: string;
  date: string;
  location: string;
  chairpersons: string[];
  participants: Participant[];
  executiveSummary: string;
  sites: ProjectSite[];
  keyDecisions: KeyDecision[];
  responsibilities: ResponsibilityItem[];
  roadmap: RoadmapMilestone[];
  actionItems: ActionItem[];
  riskAnalysis: {
    risk: string;
    level: 'Cao' | 'Trung bình' | 'Thấp';
    mitigation: string;
  }[];
}
