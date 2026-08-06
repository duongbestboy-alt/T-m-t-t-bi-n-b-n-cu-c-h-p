import React, { useState } from 'react';
import { ActionItem } from '../types';
import { CheckSquare, Square, Plus, Filter, Search, Calendar, UserCheck, AlertTriangle, Sparkles, Trash2 } from 'lucide-react';

interface ActionTrackerTabProps {
  actionItems: ActionItem[];
  onToggleComplete: (id: string) => void;
  onAddTask: (task: Omit<ActionItem, 'id' | 'completed'>) => void;
  onDeleteTask: (id: string) => void;
  onOpenAi: () => void;
}

export const ActionTrackerTab: React.FC<ActionTrackerTabProps> = ({
  actionItems,
  onToggleComplete,
  onAddTask,
  onDeleteTask,
  onOpenAi,
}) => {
  const [filterUnit, setFilterUnit] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isAdding, setIsAdding] = useState<boolean>(false);

  // Form state
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskAssigned, setNewTaskAssigned] = useState<'Viglacera' | 'Vinatea' | 'Tổ công tác chung (Joint Team)'>('Viglacera');
  const [newTaskDeadline, setNewTaskDeadline] = useState('15/08/2026');
  const [newTaskPriority, setNewTaskPriority] = useState<'Cao' | 'Trung bình' | 'Khẩn cấp'>('Cao');
  const [newTaskNotes, setNewTaskNotes] = useState('');

  const filteredItems = actionItems.filter(item => {
    const matchesUnit = filterUnit === 'all' || item.assignedTo.includes(filterUnit);
    const matchesSearch = item.task.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (item.notes && item.notes.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesUnit && matchesSearch;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onAddTask({
      task: newTaskTitle.trim(),
      assignedTo: newTaskAssigned,
      deadline: newTaskDeadline,
      priority: newTaskPriority,
      notes: newTaskNotes.trim(),
    });
    setNewTaskTitle('');
    setNewTaskNotes('');
    setIsAdding(false);
  };

  const completedCount = actionItems.filter(a => a.completed).length;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 mb-2">
              <CheckSquare className="w-3.5 h-3.5" /> Danh Mục Công Việc Cần Thực Hiện Ngay (Action Items)
            </div>
            <h2 className="text-xl font-bold text-slate-900">Nhiệm Vụ Giao Ban Hậu Cuộc Họp</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Theo dõi tiến độ hoàn thành các đầu việc đã chốt giữa Viglacera và Vinatea.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsAdding(!isAdding)}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm Nhiệm Vụ Mới</span>
            </button>
            <button
              onClick={onOpenAi}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold rounded-lg text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Gợi Ý Thêm Công Việc</span>
            </button>
          </div>
        </div>

        {/* Completion Progress Bar */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
          <span>Tiến độ tổng thể: <strong className="text-slate-900">{completedCount} / {actionItems.length}</strong> nhiệm vụ đã hoàn thành</span>
          <div className="w-48 bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full transition-all duration-300"
              style={{ width: `${actionItems.length > 0 ? (completedCount / actionItems.length) * 100 : 0}%` }}
            />
          </div>
        </div>
      </div>

      {/* Add Task Form Collapsible */}
      {isAdding && (
        <form onSubmit={handleCreate} className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-emerald-950 flex items-center gap-2">
            <Plus className="w-4 h-4 text-emerald-600" /> Thêm Công Việc Giao Cho Đơn Vị
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="lg:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Tên nhiệm vụ / Công việc *</label>
              <input
                type="text"
                required
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Ví dụ: Rà soát hợp đồng khoán chè Nông trường Đoan Hùng..."
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Đơn vị phụ trách</label>
              <select
                value={newTaskAssigned}
                onChange={(e: any) => setNewTaskAssigned(e.target.value)}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Viglacera">Viglacera</option>
                <option value="Vinatea">Vinatea</option>
                <option value="Tổ công tác chung (Joint Team)">Tổ công tác chung (Joint Team)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Mức độ ưu tiên</label>
              <select
                value={newTaskPriority}
                onChange={(e: any) => setNewTaskPriority(e.target.value)}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Cao">Cao</option>
                <option value="Khẩn cấp">Khẩn cấp</option>
                <option value="Trung bình">Trung bình</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Hạn hoàn thành</label>
              <input
                type="text"
                value={newTaskDeadline}
                onChange={(e) => setNewTaskDeadline(e.target.value)}
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Ghi chú bổ sung</label>
              <input
                type="text"
                value={newTaskNotes}
                onChange={(e) => setNewTaskNotes(e.target.value)}
                placeholder="Ghi chú thêm thông tin..."
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-3.5 py-1.5 rounded-lg text-xs text-slate-600 hover:bg-slate-200 cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
            >
              Lưu Công Việc
            </button>
          </div>
        </form>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kiếm công việc, ghi chú..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          <span className="text-xs text-slate-500 flex items-center gap-1 shrink-0">
            <Filter className="w-3.5 h-3.5" /> Lọc đơn vị:
          </span>
          <button
            onClick={() => setFilterUnit('all')}
            className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer shrink-0 ${
              filterUnit === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Tất cả
          </button>
          <button
            onClick={() => setFilterUnit('Viglacera')}
            className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer shrink-0 ${
              filterUnit === 'Viglacera' ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
            }`}
          >
            Viglacera
          </button>
          <button
            onClick={() => setFilterUnit('Vinatea')}
            className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer shrink-0 ${
              filterUnit === 'Vinatea' ? 'bg-teal-600 text-white' : 'bg-teal-50 text-teal-700 hover:bg-teal-100'
            }`}
          >
            Vinatea
          </button>
        </div>
      </div>

      {/* Action Items List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
        {filteredItems.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">
            Không tìm thấy nhiệm vụ nào phù hợp với bộ lọc.
          </div>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item.id}
              className={`p-4 sm:p-5 flex items-start gap-4 transition-colors ${
                item.completed ? 'bg-slate-50/60 text-slate-400' : 'hover:bg-slate-50'
              }`}
            >
              {/* Checkbox button */}
              <button
                onClick={() => onToggleComplete(item.id)}
                className="mt-0.5 text-slate-400 hover:text-emerald-600 transition-colors cursor-pointer shrink-0"
              >
                {item.completed ? (
                  <CheckSquare className="w-5 h-5 text-emerald-600" />
                ) : (
                  <Square className="w-5 h-5" />
                )}
              </button>

              {/* Task Details */}
              <div className="flex-1 space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h4 className={`text-sm font-bold ${item.completed ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                    {item.task}
                  </h4>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                      item.assignedTo.includes('Viglacera')
                        ? 'bg-blue-100 text-blue-800'
                        : item.assignedTo.includes('Vinatea')
                        ? 'bg-teal-100 text-teal-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}>
                      {item.assignedTo}
                    </span>

                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      item.priority === 'Khẩn cấp'
                        ? 'bg-rose-100 text-rose-800 border border-rose-200'
                        : item.priority === 'Cao'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      {item.priority}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 pt-1">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" /> Hạn: {item.deadline}
                  </span>
                  {item.notes && (
                    <span className="text-slate-600 bg-slate-100 px-2 py-0.5 rounded text-[11px]">
                      Ghi chú: {item.notes}
                    </span>
                  )}
                </div>
              </div>

              {/* Delete button */}
              <button
                onClick={() => onDeleteTask(item.id)}
                className="text-slate-400 hover:text-rose-600 p-1.5 rounded transition-colors cursor-pointer shrink-0"
                title="Xóa công việc"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
