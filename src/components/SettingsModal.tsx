import React from 'react';
import { UserSettings } from '../types';
import { soundFx } from '../utils/audio';
import { Settings, Volume2, VolumeX, Mic, MicOff, ArrowLeft, Type } from 'lucide-react';

interface Props {
  settings: UserSettings;
  onUpdateSettings: (newSettings: UserSettings) => void;
  onBack: () => void;
}

export const SettingsModal: React.FC<Props> = ({ settings, onUpdateSettings, onBack }) => {
  const toggleSound = () => {
    soundFx.playClick();
    const updated = { ...settings, soundEnabled: !settings.soundEnabled };
    soundFx.setMuted(!updated.soundEnabled);
    onUpdateSettings(updated);
  };

  const toggleVoice = () => {
    soundFx.playClick();
    onUpdateSettings({ ...settings, voiceNarrationEnabled: !settings.voiceNarrationEnabled });
  };

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6">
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

        <h1 className="text-2xl sm:text-3xl font-black text-slate-800 flex items-center gap-2">
          ⚙️ CÀI ĐẶT
        </h1>

        <div className="w-20" />
      </div>

      <div className="bg-white rounded-3xl border-4 border-slate-200 p-6 shadow-xl space-y-6">
        {/* Sound FX Toggle */}
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-emerald-100 text-emerald-800 rounded-xl">
              <Volume2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-800">Hiệu Ứng Âm Thanh</h3>
              <p className="text-xs font-medium text-slate-500">Phát tiếng ting ting khi chọn đáp án đúng</p>
            </div>
          </div>

          <button
            onClick={toggleSound}
            className={`w-14 h-8 rounded-full p-1 transition-colors ${
              settings.soundEnabled ? 'bg-emerald-500' : 'bg-slate-300'
            }`}
          >
            <div
              className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${
                settings.soundEnabled ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Voice Speech Narration Toggle */}
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 text-purple-800 rounded-xl">
              <Mic className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-800">Giọng Đọc Bài Tiếng Việt</h3>
              <p className="text-xs font-medium text-slate-500">Robot Tin Tin đọc câu hỏi & hướng dẫn</p>
            </div>
          </div>

          <button
            onClick={toggleVoice}
            className={`w-14 h-8 rounded-full p-1 transition-colors ${
              settings.voiceNarrationEnabled ? 'bg-purple-500' : 'bg-slate-300'
            }`}
          >
            <div
              className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${
                settings.voiceNarrationEnabled ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
