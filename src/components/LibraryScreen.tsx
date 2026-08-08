import React, { useState } from 'react';
import { HARDWARE_LIST } from '../data/hardware';
import { HardwareItem, HardwareCategory } from '../types';
import { HardwareIllustration } from './HardwareIllustration';
import { speakVietnameseText, soundFx } from '../utils/audio';
import { Volume2, Sparkles, ShieldCheck, HelpCircle, ArrowLeft, Lightbulb } from 'lucide-react';

interface Props {
  onBack: () => void;
  voiceEnabled: boolean;
}

export const LibraryScreen: React.FC<Props> = ({ onBack, voiceEnabled }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeItem, setActiveItem] = useState<HardwareItem | null>(HARDWARE_LIST[0]);

  const filteredList = HARDWARE_LIST.filter((hw) => {
    if (selectedCategory === 'all') return true;
    return hw.category === selectedCategory;
  });

  const handleSelectHW = (item: HardwareItem) => {
    soundFx.playClick();
    setActiveItem(item);
    if (voiceEnabled) {
      speakVietnameseText(`${item.name}. Chức năng: ${item.shortDesc}`);
    }
  };

  const handleReadFull = (item: HardwareItem) => {
    soundFx.playClick();
    speakVietnameseText(`${item.name}. ${item.fullDesc} Mẹo sử dụng an toàn: ${item.safetyTip}`);
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header Bar */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={() => {
            soundFx.playClick();
            onBack();
          }}
          className="flex items-center gap-2 bg-white border-3 border-blue-300 hover:bg-blue-50 text-blue-600 font-black px-4 py-2 rounded-2xl transition shadow-sm uppercase tracking-wider text-xs sm:text-sm active:scale-95"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Quay Lại</span>
        </button>

        <h1 className="text-2xl sm:text-4xl font-black text-blue-600 uppercase tracking-tight flex items-center gap-2">
          📚 Thư Viện Phần Cứng
        </h1>

        <div className="w-20 hidden sm:block" />
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {[
          { id: 'all', label: '🌟 Tất Cả (10)' },
          { id: 'input', label: '📥 Thiết Bị Nhập (4)' },
          { id: 'output', label: '📤 Thiết Bị Xuất (4)' },
          { id: 'storage', label: '💾 Lưu Trữ (1)' },
          { id: 'system', label: '🖥️ Bộ Xử Lý (1)' }
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              soundFx.playClick();
              setSelectedCategory(cat.id);
            }}
            className={`px-4 py-2 rounded-full font-black text-xs uppercase transition shadow-sm ${
              selectedCategory === cat.id
                ? 'bg-blue-600 text-white border-3 border-blue-800 scale-105'
                : 'bg-white hover:bg-slate-50 text-slate-600 border-3 border-slate-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Main Content Layout: Grid list on Left, Active Item Details on Right */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left Thumbnails List (5 cols) */}
        <div className="md:col-span-5 space-y-3 max-h-[600px] overflow-y-auto pr-1">
          {filteredList.map((item) => {
            const isSelected = activeItem?.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => handleSelectHW(item)}
                className={`p-3 sm:p-4 rounded-[28px] border-4 cursor-pointer transition-all flex items-center gap-3 shadow-sm ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50/80 ring-4 ring-blue-100'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 p-1 border-2 border-slate-200 shadow-inner">
                  <HardwareIllustration id={item.id} size={54} />
                </div>

                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-black uppercase tracking-wider text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">
                    {item.categoryName}
                  </span>
                  <h3 className="font-black text-base sm:text-lg text-[#1E293B] truncate mt-0.5">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-1 font-bold">
                    {item.shortDesc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Detail Card Showcase (7 cols) */}
        {activeItem && (
          <div className="md:col-span-7 bg-white rounded-[36px] border-4 border-blue-100 p-6 shadow-xl relative flex flex-col justify-between">
            <div>
              {/* Header Badge & Name */}
              <div className="flex items-start justify-between gap-2 border-b-2 border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-black text-white bg-blue-500 px-3 py-1 rounded-full uppercase tracking-wider">
                    {activeItem.categoryName}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#1E293B] mt-2">
                    {activeItem.name}
                  </h2>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
                    ({activeItem.englishName})
                  </p>
                </div>

                <button
                  onClick={() => handleReadFull(activeItem)}
                  className="flex items-center gap-1.5 bg-orange-500 border-b-4 border-orange-700 hover:bg-orange-600 text-white font-black px-4 py-2.5 rounded-2xl shadow transition active:scale-95 text-xs uppercase tracking-wider"
                  title="Đọc toàn bộ thông tin"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Đọc Cho Em</span>
                </button>
              </div>

              {/* Big Illustration Stage */}
              <div className="my-4 p-6 bg-blue-50/70 rounded-[28px] border-2 border-blue-100 flex items-center justify-center relative">
                <HardwareIllustration id={activeItem.id} size={150} />
              </div>

              {/* Descriptions */}
              <div className="space-y-3">
                <div className="bg-amber-50 p-4 rounded-2xl border-2 border-amber-200">
                  <h4 className="font-black text-amber-900 text-xs sm:text-sm uppercase flex items-center gap-1.5 mb-1">
                    <Sparkles className="w-4 h-4 text-amber-600" /> Chức năng chính:
                  </h4>
                  <p className="text-sm font-bold text-amber-950 leading-relaxed">
                    {activeItem.fullDesc}
                  </p>
                </div>

                <div className="bg-purple-50 p-4 rounded-2xl border-2 border-purple-200">
                  <h4 className="font-black text-purple-900 text-xs sm:text-sm uppercase flex items-center gap-1.5 mb-1">
                    <Lightbulb className="w-4 h-4 text-purple-600" /> Sự thật thú vị:
                  </h4>
                  <p className="text-xs sm:text-sm font-bold text-purple-950">
                    {activeItem.funFact}
                  </p>
                </div>

                <div className="bg-emerald-50 p-4 rounded-2xl border-2 border-emerald-200">
                  <h4 className="font-black text-emerald-900 text-xs sm:text-sm uppercase flex items-center gap-1.5 mb-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" /> Mẹo sử dụng an toàn:
                  </h4>
                  <p className="text-xs sm:text-sm font-bold text-emerald-950">
                    {activeItem.safetyTip}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
