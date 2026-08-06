import React, { useState } from 'react';
import { INITIAL_MEETING_DATA } from './data/meetingData';
import { ActionItem, MeetingData } from './types';
import { Header } from './components/Header';
import { ExecutiveSummaryTab } from './components/ExecutiveSummaryTab';
import { SitesDetailTab } from './components/SitesDetailTab';
import { ResponsibilityMatrixTab } from './components/ResponsibilityMatrixTab';
import { RoadmapTab } from './components/RoadmapTab';
import { ActionTrackerTab } from './components/ActionTrackerTab';
import { RiskAnalysisTab } from './components/RiskAnalysisTab';
import { OfficialPdfReport } from './components/OfficialPdfReport';
import { GeminiAiAssistantModal } from './components/GeminiAiAssistantModal';
import { generateMarkdownSummary, downloadFile } from './utils/exportUtils';
import { Sparkles, Trees, Building2, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [meetingData, setMeetingData] = useState<MeetingData>(INITIAL_MEETING_DATA);
  const [activeTab, setActiveTab] = useState<string>('summary');
  const [isAiOpen, setIsAiOpen] = useState<boolean>(false);

  // Toggle Action Item completion
  const handleToggleComplete = (id: string) => {
    setMeetingData(prev => ({
      ...prev,
      actionItems: prev.actionItems.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    }));
  };

  // Add Action Item
  const handleAddTask = (task: Omit<ActionItem, 'id' | 'completed'>) => {
    const newItem: ActionItem = {
      ...task,
      id: `act-${Date.now()}`,
      completed: false
    };
    setMeetingData(prev => ({
      ...prev,
      actionItems: [newItem, ...prev.actionItems]
    }));
  };

  // Delete Action Item
  const handleDeleteTask = (id: string) => {
    setMeetingData(prev => ({
      ...prev,
      actionItems: prev.actionItems.filter(item => item.id !== id)
    }));
  };

  // Export File
  const handleExportTxt = () => {
    const md = generateMarkdownSummary(meetingData);
    downloadFile('Bien_Ban_Hop_Tac_Viglacera_Vinatea.md', md);
  };

  const meetingContextString = `
Tên cuộc họp: ${meetingData.title}
Mục tiêu: Chuyển đổi đất nông nghiệp chè Vinatea sang đất KCN (Viglacera làm Chủ đầu tư / Chủ thầu).
2 Khu đất: 
1. KCN Đoan Hùng II (Tuyến ĐT 847A) - Huyện Đoan Hùng
2. KCN Thanh Ba II - Huyện Thanh Ba
Tóm tắt nội dung: ${meetingData.executiveSummary}
Vấn đề chốt: ${meetingData.keyDecisions.map(d => d.title).join('; ')}
`;

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* Header & Nav */}
      <div className="no-print">
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenAi={() => setIsAiOpen(true)}
          onExportTxt={handleExportTxt}
        />
      </div>

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 print:p-0 print:m-0 print:max-w-none">
        {activeTab === 'summary' && (
          <ExecutiveSummaryTab
            data={meetingData}
            onNavigateToSites={() => setActiveTab('sites')}
            onNavigateToRoadmap={() => setActiveTab('roadmap')}
          />
        )}

        {activeTab === 'sites' && (
          <SitesDetailTab
            sites={meetingData.sites}
            onOpenAi={() => setIsAiOpen(true)}
          />
        )}

        {activeTab === 'matrix' && (
          <ResponsibilityMatrixTab
            responsibilities={meetingData.responsibilities}
          />
        )}

        {activeTab === 'roadmap' && (
          <RoadmapTab
            roadmap={meetingData.roadmap}
          />
        )}

        {activeTab === 'actions' && (
          <ActionTrackerTab
            actionItems={meetingData.actionItems}
            onToggleComplete={handleToggleComplete}
            onAddTask={handleAddTask}
            onDeleteTask={handleDeleteTask}
            onOpenAi={() => setIsAiOpen(true)}
          />
        )}

        {activeTab === 'risks' && (
          <RiskAnalysisTab
            risks={meetingData.riskAnalysis}
            onOpenAi={() => setIsAiOpen(true)}
          />
        )}

        {activeTab === 'pdf' && (
          <OfficialPdfReport
            data={meetingData}
            onPrint={() => window.print()}
          />
        )}
      </main>

      {/* Floating AI Button for quick access */}
      <div className="fixed bottom-6 right-6 z-40 no-print">
        <button
          onClick={() => setIsAiOpen(true)}
          className="group flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-slate-950 font-bold rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer"
        >
          <Sparkles className="w-5 h-5 text-slate-950 group-hover:rotate-12 transition-transform" />
          <span className="text-xs sm:text-sm">Trợ Lý AI Gemini</span>
        </button>
      </div>

      {/* Gemini AI Assistant Modal */}
      <GeminiAiAssistantModal
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
        meetingSummaryContext={meetingContextString}
      />

      {/* Corporate Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-6 mt-12 text-xs no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-emerald-400" />
            <span className="font-semibold text-slate-200">Hợp tác Chiến lược Viglacera ✕ Vinatea</span>
            <span className="text-slate-600">•</span>
            <span>Phát triển Khu Công Nghiệp Phú Thọ</span>
          </div>

          <div className="text-slate-400 text-[11px]">
            Hệ thống Quản lý Biên bản &amp; Theo dõi Dự án Chuyển đổi Mục đích Sử dụng Đất KCN
          </div>
        </div>
      </footer>
    </div>
  );
}
