import React, { useState } from 'react';
import { Sparkles, X, Send, FileText, CheckCircle2, RefreshCw, Bot, User, Copy, Check } from 'lucide-react';

interface GeminiAiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  meetingSummaryContext: string;
}

export const GeminiAiAssistantModal: React.FC<GeminiAiAssistantModalProps> = ({
  isOpen,
  onClose,
  meetingSummaryContext,
}) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    {
      sender: 'ai',
      text: 'Xin chào Ban Lãnh đạo! Tôi là Trợ lý AI Cố vấn Chuyên sâu về Hợp tác Viglacera & Vinatea. Tôi có thể hỗ trợ bạn soạn thảo Tờ trình UBND Tỉnh Phú Thọ, lập dự thảo Biên bản ghi nhớ (MOU), phân tích bồi thường đất chè hoặc trả lời mọi câu hỏi về 2 KCN Đoan Hùng II (847A) & Thanh Ba II.'
    }
  ]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const quickPrompts = [
    "Dự thảo Biên bản Ghi nhớ Hợp tác (MOU) Khung giữa Viglacera và Vinatea",
    "Lập Tờ trình đề xuất UBND Tỉnh Phú Thọ bổ sung 2 KCN vào Quy hoạch Tỉnh",
    "Phân tích phương án bồi thường đòn bẩy cây chè cho hộ nông dân khoán",
    "Lập danh mục hồ sơ xin Chấp thuận Chủ trương Đầu tư KCN Đoan Hùng II (847A)",
  ];

  const handleSend = async (customText?: string) => {
    const textToSend = customText || prompt;
    if (!textToSend.trim() || loading) return;

    const newMessages = [...messages, { sender: 'user' as const, text: textToSend }];
    setMessages(newMessages);
    if (!customText) setPrompt('');
    setLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textToSend,
          context: meetingSummaryContext,
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Lỗi kết nối Gemini API');
      }

      setMessages([...newMessages, { sender: 'ai', text: data.text }]);
    } catch (err: any) {
      setMessages([
        ...newMessages,
        {
          sender: 'ai',
          text: `⚠️ Lỗi: ${err?.message || 'Không thể kết nối với dịch vụ AI.'}. Vui lòng kiểm tra GEMINI_API_KEY trong panel Secrets.`
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-3xl h-[85vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg text-slate-950">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
                Trợ Lý Gemini AI • Cố Vấn Dự Án Viglacera - Vinatea
              </h3>
              <p className="text-xs text-slate-300">
                Mô hình gemini-3.6-flash • Phân tích &amp; Soạn thảo văn bản chuyên sâu
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Prompts Bar */}
        <div className="p-3 bg-slate-50 border-b border-slate-200 overflow-x-auto flex items-center gap-2 scrollbar-none shrink-0">
          <span className="text-[11px] font-bold text-slate-500 uppercase shrink-0 pl-1">Gợi ý nhanh:</span>
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              disabled={loading}
              onClick={() => handleSend(qp)}
              className="px-2.5 py-1 bg-white hover:bg-emerald-50 hover:border-emerald-300 border border-slate-200 rounded-full text-xs text-slate-700 font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/30">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                msg.sender === 'user' ? 'bg-slate-900 text-white' : 'bg-emerald-600 text-white shadow-sm'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className={`group relative max-w-[82%] rounded-xl p-4 text-xs sm:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-slate-900 text-white rounded-tr-none'
                  : 'bg-white border border-slate-200 text-slate-800 shadow-sm rounded-tl-none'
              }`}>
                <div className="whitespace-pre-wrap font-sans">{msg.text}</div>

                {msg.sender === 'ai' && (
                  <button
                    onClick={() => copyToClipboard(msg.text, idx)}
                    className="mt-2 text-[11px] text-slate-400 hover:text-emerald-700 flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    {copiedIndex === idx ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600">Đã sao chép!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Sao chép văn bản</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm flex items-center gap-2 text-xs text-slate-500">
                <RefreshCw className="w-4 h-4 animate-spin text-emerald-600" />
                <span>Trợ lý Gemini đang phân tích và soạn thảo phản hồi...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-white border-t border-slate-200 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Nhập câu hỏi hoặc yêu cầu soạn văn bản (VD: Lập kế hoạch họp với Phú Thọ)..."
              disabled={loading}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50"
            />
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-semibold rounded-xl text-xs sm:text-sm shadow-sm transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Gửi</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
