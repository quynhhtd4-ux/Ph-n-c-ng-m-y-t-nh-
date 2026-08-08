import React, { useState } from 'react';
import { UserProgress } from '../types';
import { HARDWARE_LIST } from '../data/hardware';
import { soundFx } from '../utils/audio';
import { DEFAULT_PROGRESS, saveUserProgress } from '../utils/storage';
import { UserCheck, ArrowLeft, RefreshCw, Download, BarChart2, AlertCircle, CheckCircle, Clock } from 'lucide-react';

interface Props {
  progress: UserProgress;
  onUpdateProgress: (newProgress: UserProgress) => void;
  onBack: () => void;
}

export const TeacherDashboard: React.FC<Props> = ({ progress, onUpdateProgress, onBack }) => {
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  const totalAnswered = progress.totalQuestionsAnswered;
  const accuracyPercent = totalAnswered > 0 ? Math.round((progress.correctAnswersCount / totalAnswered) * 100) : 0;

  // Mistakes analysis sorted by count
  const sortedMistakes = (Object.entries(progress.hardwareMistakes) as [string, number][])
    .map(([hwId, count]) => {
      const hw = HARDWARE_LIST.find((h) => h.id === hwId);
      return { hw, count };
    })
    .filter((item) => item.hw && item.count > 0)
    .sort((a, b) => b.count - a.count);

  const handleReset = () => {
    soundFx.playClick();
    onUpdateProgress(DEFAULT_PROGRESS);
    saveUserProgress(DEFAULT_PROGRESS);
    setShowConfirmReset(false);
  };

  const handleExportJSON = () => {
    soundFx.playClick();
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(progress, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `KetQua_TinHocLop3_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => {
            soundFx.playClick();
            onBack();
          }}
          className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold px-4 py-2 rounded-2xl transition"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Quay Lại</span>
        </button>

        <h1 className="text-2xl sm:text-4xl font-black text-rose-900 flex items-center gap-2">
          👩‍🏫 DÀNH CHO GIÁO VIÊN
        </h1>

        <div className="w-20" />
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 border-2 border-blue-200 p-4 rounded-3xl text-center shadow-sm">
          <p className="text-xs font-black uppercase text-blue-700">Tổng Điểm Tích Lũy</p>
          <p className="text-3xl font-black text-blue-900 mt-1">{progress.score} ⭐</p>
        </div>

        <div className="bg-emerald-50 border-2 border-emerald-200 p-4 rounded-3xl text-center shadow-sm">
          <p className="text-xs font-black uppercase text-emerald-700">Tỷ Lệ Chính Xác</p>
          <p className="text-3xl font-black text-emerald-900 mt-1">{accuracyPercent}%</p>
        </div>

        <div className="bg-purple-50 border-2 border-purple-200 p-4 rounded-3xl text-center shadow-sm">
          <p className="text-xs font-black uppercase text-purple-700">Số Câu Đã Trả Lời</p>
          <p className="text-3xl font-black text-purple-900 mt-1">{totalAnswered}</p>
        </div>

        <div className="bg-amber-50 border-2 border-amber-200 p-4 rounded-3xl text-center shadow-sm">
          <p className="text-xs font-black uppercase text-amber-700">Trò Chơi Đã Xong</p>
          <p className="text-3xl font-black text-amber-900 mt-1">{progress.completedGames.length} / 5</p>
        </div>
      </div>

      {/* Hardware Common Mistakes Analysis */}
      <div className="bg-white rounded-3xl border-3 border-rose-200 p-6 shadow-md mb-6">
        <h3 className="font-black text-lg text-rose-950 flex items-center gap-2 mb-4">
          <AlertCircle className="w-5 h-5 text-rose-600" />
          <span>PHÂN TÍCH THIẾT BỊ HỌC SINH THƯỜNG NHẦM LẪN</span>
        </h3>

        {sortedMistakes.length > 0 ? (
          <div className="space-y-3">
            {sortedMistakes.map(({ hw, count }) => (
              <div key={hw?.id} className="flex items-center justify-between bg-rose-50 p-3 rounded-2xl border border-rose-200">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-extrabold text-rose-900">{hw?.name}</span>
                  <span className="text-xs bg-rose-200 text-rose-800 px-2 py-0.5 rounded-md font-bold">
                    {hw?.categoryName}
                  </span>
                </div>

                <div className="text-xs font-black text-rose-700 bg-white px-3 py-1 rounded-full border border-rose-300">
                  Trả lời sai {count} lần
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 text-emerald-700 font-extrabold flex items-center justify-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
            <span>Học sinh chưa làm sai thiết bị nào! Rất xuất sắc!</span>
          </div>
        )}
      </div>

      {/* Recent Attempts History Table */}
      <div className="bg-white rounded-3xl border-3 border-slate-200 p-6 shadow-md mb-6">
        <h3 className="font-black text-lg text-slate-800 flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-indigo-600" />
          <span>LỊCH SỬ THAM GIA THỬ THÁCH GẦN ĐÂY</span>
        </h3>

        {progress.history.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-black uppercase text-slate-500">
                  <th className="p-2">Thời gian</th>
                  <th className="p-2">Trò chơi</th>
                  <th className="p-2">Điểm thưởng</th>
                  <th className="p-2">Chính xác</th>
                  <th className="p-2">Thời gian làm</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-bold text-slate-800">
                {progress.history.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="p-2 text-xs text-slate-500">{item.date}</td>
                    <td className="p-2 text-indigo-900">{item.gameName}</td>
                    <td className="p-2 text-amber-600">+{item.scoreGained} ⭐</td>
                    <td className="p-2 text-emerald-600">{item.accuracyPercent}%</td>
                    <td className="p-2 text-slate-600">{item.timeSpentSeconds} giây</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm font-bold text-slate-500 text-center py-4">Chưa có dữ liệu lịch sử chơi.</p>
        )}
      </div>

      {/* Actions & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 p-4 rounded-3xl border border-slate-200">
        <button
          onClick={handleExportJSON}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold px-4 py-2.5 rounded-2xl shadow transition text-sm"
        >
          <Download className="w-4 h-4" />
          <span>Xuất Báo Cáo JSON</span>
        </button>

        {!showConfirmReset ? (
          <button
            onClick={() => setShowConfirmReset(true)}
            className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white font-extrabold px-4 py-2.5 rounded-2xl shadow transition text-sm"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Đặt Lại Kết Quả Học</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold text-rose-800">Xác nhận xóa hết dữ liệu?</span>
            <button
              onClick={handleReset}
              className="bg-rose-600 text-white font-black px-3 py-1.5 rounded-xl text-xs"
            >
              Đồng Ý
            </button>
            <button
              onClick={() => setShowConfirmReset(false)}
              className="bg-slate-300 text-slate-700 font-black px-3 py-1.5 rounded-xl text-xs"
            >
              Hủy
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
