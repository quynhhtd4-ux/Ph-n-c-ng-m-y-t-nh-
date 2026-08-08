import React, { useState, useEffect } from 'react';
import { ScreenType, UserProgress } from './types';
import { loadUserProgress, saveUserProgress } from './utils/storage';
import { soundFx } from './utils/audio';

import { Navbar } from './components/Navbar';
import { HomeScreen } from './components/HomeScreen';
import { AdventureMap } from './components/AdventureMap';
import { LibraryScreen } from './components/LibraryScreen';
import { Game1WhoAmI } from './components/Game1WhoAmI';
import { Game2Matching } from './components/Game2Matching';
import { Game3FindHardware } from './components/Game3FindHardware';
import { Game4Classifier } from './components/Game4Classifier';
import { Game5SuperheroArena } from './components/Game5SuperheroArena';
import { AchievementsScreen } from './components/AchievementsScreen';
import { TeacherDashboard } from './components/TeacherDashboard';
import { SettingsModal } from './components/SettingsModal';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');
  const [progress, setProgress] = useState<UserProgress>(() => loadUserProgress());

  // Keep soundFx mute state synced with settings
  useEffect(() => {
    soundFx.setMuted(!progress.settings.soundEnabled);
  }, [progress.settings.soundEnabled]);

  const handleUpdateProgress = (newProgress: UserProgress) => {
    setProgress(newProgress);
    saveUserProgress(newProgress);
  };

  const toggleSound = () => {
    const updated = {
      ...progress,
      settings: {
        ...progress.settings,
        soundEnabled: !progress.settings.soundEnabled
      }
    };
    handleUpdateProgress(updated);
  };

  const toggleVoice = () => {
    const updated = {
      ...progress,
      settings: {
        ...progress.settings,
        voiceNarrationEnabled: !progress.settings.voiceNarrationEnabled
      }
    };
    handleUpdateProgress(updated);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onNavigate={setCurrentScreen} progress={progress} />;

      case 'map':
        return <AdventureMap onNavigate={setCurrentScreen} progress={progress} />;

      case 'library':
        return (
          <LibraryScreen
            onBack={() => setCurrentScreen('home')}
            voiceEnabled={progress.settings.voiceNarrationEnabled}
          />
        );

      case 'game1':
        return (
          <Game1WhoAmI
            onBack={() => setCurrentScreen('map')}
            progress={progress}
            onUpdateProgress={handleUpdateProgress}
          />
        );

      case 'game2':
        return (
          <Game2Matching
            onBack={() => setCurrentScreen('map')}
            progress={progress}
            onUpdateProgress={handleUpdateProgress}
          />
        );

      case 'game3':
        return (
          <Game3FindHardware
            onBack={() => setCurrentScreen('map')}
            progress={progress}
            onUpdateProgress={handleUpdateProgress}
          />
        );

      case 'game4':
        return (
          <Game4Classifier
            onBack={() => setCurrentScreen('map')}
            progress={progress}
            onUpdateProgress={handleUpdateProgress}
          />
        );

      case 'game5':
        return (
          <Game5SuperheroArena
            onBack={() => setCurrentScreen('map')}
            progress={progress}
            onUpdateProgress={handleUpdateProgress}
          />
        );

      case 'achievements':
        return (
          <AchievementsScreen
            progress={progress}
            onBack={() => setCurrentScreen('home')}
          />
        );

      case 'teacher':
        return (
          <TeacherDashboard
            progress={progress}
            onUpdateProgress={handleUpdateProgress}
            onBack={() => setCurrentScreen('home')}
          />
        );

      case 'settings':
        return (
          <SettingsModal
            settings={progress.settings}
            onUpdateSettings={(newSettings) =>
              handleUpdateProgress({ ...progress, settings: newSettings })
            }
            onBack={() => setCurrentScreen('home')}
          />
        );

      default:
        return <HomeScreen onNavigate={setCurrentScreen} progress={progress} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#EEF2FF] text-[#1E293B] flex flex-col font-sans relative overflow-x-hidden selection:bg-yellow-300 selection:text-slate-900">
      {/* Ambient background blur spheres */}
      <div className="fixed top-[-100px] left-[-100px] w-[400px] h-[400px] bg-yellow-200 rounded-full opacity-30 blur-3xl pointer-events-none z-0" />
      <div className="fixed bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-blue-300 rounded-full opacity-20 blur-3xl pointer-events-none z-0" />

      <Navbar
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
        progress={progress}
        onToggleSound={toggleSound}
        onToggleVoice={toggleVoice}
      />

      <main className="flex-1 pb-10 z-10 relative">{renderScreen()}</main>
    </div>
  );
}
