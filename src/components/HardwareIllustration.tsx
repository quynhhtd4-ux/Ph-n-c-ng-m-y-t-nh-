import React from 'react';

interface Props {
  id: string;
  className?: string;
  size?: number;
}

export const HardwareIllustration: React.FC<Props> = ({ id, className = '', size = 120 }) => {
  switch (id) {
    case 'mouse':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          <defs>
            <linearGradient id="mouseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
            <filter id="shadow" x="-10%" y="-10%" width="130%" height="130%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#1e3a8a" floodOpacity="0.25" />
            </filter>
          </defs>
          {/* Wire */}
          <path d="M60 25 C60 10, 75 10, 75 5" fill="none" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          {/* Mouse Body */}
          <rect x="35" y="25" width="50" height="75" rx="25" fill="url(#mouseGrad)" filter="url(#shadow)" />
          {/* Divider Line */}
          <line x1="60" y1="25" x2="60" y2="52" stroke="#1D4ED8" strokeWidth="2.5" />
          {/* Wheel */}
          <rect x="56" y="32" width="8" height="15" rx="4" fill="#F8FAFC" stroke="#1E40AF" strokeWidth="1.5" />
          {/* Cute face */}
          <circle cx="48" cy="65" r="3" fill="#FFFFFF" />
          <circle cx="72" cy="65" r="3" fill="#FFFFFF" />
          <path d="M 54 73 Q 60 78 66 73" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          {/* Cheeks */}
          <circle cx="43" cy="70" r="4" fill="#F472B6" opacity="0.6" />
          <circle cx="77" cy="70" r="4" fill="#F472B6" opacity="0.6" />
        </svg>
      );

    case 'keyboard':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          <defs>
            <linearGradient id="kbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>
          </defs>
          {/* Board */}
          <rect x="10" y="35" width="100" height="55" rx="10" fill="url(#kbGrad)" stroke="#4C1D95" strokeWidth="3" />
          {/* Row 1 Keys */}
          {[20, 32, 44, 56, 68, 80, 92].map((x, idx) => (
            <rect key={`r1-${idx}`} x={x} y="43" width="8" height="7" rx="2" fill="#EDE9FE" />
          ))}
          {/* Row 2 Keys */}
          {[20, 32, 44, 56, 68, 80, 92].map((x, idx) => (
            <rect key={`r2-${idx}`} x={x} y="53" width="8" height="7" rx="2" fill="#EDE9FE" />
          ))}
          {/* Space bar */}
          <rect x="36" y="66" width="48" height="8" rx="3" fill="#F5F3FF" stroke="#8B5CF6" strokeWidth="1" />
          <circle cx="24" cy="70" r="4" fill="#F472B6" />
          <circle cx="96" cy="70" r="4" fill="#F472B6" />
        </svg>
      );

    case 'monitor':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          <defs>
            <linearGradient id="screenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          {/* Stand */}
          <rect x="52" y="80" width="16" height="20" fill="#64748B" />
          <ellipse cx="60" cy="100" rx="28" ry="6" fill="#475569" />
          {/* Bezel */}
          <rect x="15" y="20" width="90" height="64" rx="8" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
          {/* Display */}
          <rect x="20" y="25" width="80" height="50" rx="4" fill="url(#screenGrad)" />
          {/* Sun/Mountain Graphic on Display */}
          <circle cx="40" cy="40" r="8" fill="#FDE047" />
          <path d="M 20 65 L 45 45 L 60 58 L 75 42 L 100 65 Z" fill="#4ADE80" />
          <path d="M 45 65 L 65 52 L 85 65 Z" fill="#22C55E" opacity="0.8" />
          {/* Power LED */}
          <circle cx="60" cy="80" r="2" fill="#22C55E" />
        </svg>
      );

    case 'speaker':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          <defs>
            <linearGradient id="spkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F472B6" />
              <stop offset="100%" stopColor="#BE185D" />
            </linearGradient>
          </defs>
          {/* Cabinet */}
          <rect x="30" y="20" width="60" height="80" rx="12" fill="url(#spkGrad)" stroke="#831843" strokeWidth="3" />
          {/* Tweeter */}
          <circle cx="60" cy="42" r="12" fill="#334155" />
          <circle cx="60" cy="42" r="6" fill="#94A3B8" />
          {/* Woofer */}
          <circle cx="60" cy="72" r="20" fill="#1E293B" />
          <circle cx="60" cy="72" r="12" fill="#475569" />
          <circle cx="60" cy="72" r="5" fill="#CBD5E1" />
          {/* Sound waves */}
          <path d="M 98 45 Q 106 60 98 75" fill="none" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" />
          <path d="M 105 38 Q 116 60 105 82" fill="none" stroke="#F472B6" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'printer':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          <defs>
            <linearGradient id="prtGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          {/* Input paper */}
          <rect x="35" y="15" width="50" height="30" rx="3" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="42" y1="23" x2="78" y2="23" stroke="#94A3B8" strokeWidth="2" />
          <line x1="42" y1="28" x2="70" y2="28" stroke="#94A3B8" strokeWidth="2" />
          {/* Main Body */}
          <rect x="20" y="40" width="80" height="45" rx="8" fill="url(#prtGrad)" stroke="#047857" strokeWidth="3" />
          {/* Output paper slot */}
          <rect x="30" y="60" width="60" height="6" fill="#064E3B" rx="3" />
          {/* Output Paper */}
          <rect x="35" y="62" width="50" height="38" rx="2" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          {/* Printed Content */}
          <line x1="42" y1="72" x2="78" y2="72" stroke="#3B82F6" strokeWidth="2" />
          <line x1="42" y1="78" x2="70" y2="78" stroke="#EC4899" strokeWidth="2" />
          <circle cx="72" cy="88" r="4" fill="#F59E0B" />
          {/* Status Light */}
          <circle cx="88" cy="50" r="3" fill="#22C55E" />
        </svg>
      );

    case 'webcam':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          <defs>
            <linearGradient id="camGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          {/* Clip Base */}
          <path d="M 45 80 L 75 80 L 70 100 L 50 100 Z" fill="#475569" />
          <rect x="40" y="75" width="40" height="8" rx="4" fill="#334155" />
          {/* Spherical Camera Body */}
          <circle cx="60" cy="45" r="32" fill="url(#camGrad)" stroke="#B45309" strokeWidth="3" />
          {/* Lens Housing */}
          <circle cx="60" cy="45" r="20" fill="#1E293B" />
          <circle cx="60" cy="45" r="14" fill="#0284C7" />
          <circle cx="60" cy="45" r="8" fill="#0F172A" />
          {/* Reflection */}
          <circle cx="56" cy="41" r="3" fill="#FFFFFF" />
          {/* Activity Light */}
          <circle cx="82" cy="30" r="3" fill="#EF4444" />
        </svg>
      );

    case 'microphone':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          <defs>
            <linearGradient id="micGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F87171" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
          </defs>
          {/* Base */}
          <ellipse cx="60" cy="100" rx="25" ry="8" fill="#475569" />
          <rect x="56" y="75" width="8" height="25" fill="#64748B" />
          {/* U-shaped mount */}
          <path d="M 42 50 C 42 75, 78 75, 78 50" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          {/* Mic Capsule */}
          <rect x="46" y="20" width="28" height="42" rx="14" fill="url(#micGrad)" stroke="#991B1B" strokeWidth="3" />
          {/* Mesh Grill Lines */}
          <line x1="46" y1="32" x2="74" y2="32" stroke="#FEF2F2" strokeWidth="2" opacity="0.8" />
          <line x1="46" y1="38" x2="74" y2="38" stroke="#FEF2F2" strokeWidth="2" opacity="0.8" />
          <line x1="60" y1="20" x2="60" y2="48" stroke="#FEF2F2" strokeWidth="2" opacity="0.6" />
        </svg>
      );

    case 'headphones':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          <defs>
            <linearGradient id="hpGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#4338CA" />
            </linearGradient>
          </defs>
          {/* Headband */}
          <path d="M 25 65 A 40 40 0 0 1 95 65" fill="none" stroke="url(#hpGrad)" strokeWidth="10" strokeLinecap="round" />
          {/* Cushion band */}
          <path d="M 38 45 A 30 30 0 0 1 82 45" fill="none" stroke="#312E81" strokeWidth="5" />
          {/* Left Ear Cup */}
          <rect x="15" y="55" width="18" height="35" rx="8" fill="#1E1B4B" stroke="#4338CA" strokeWidth="2" />
          <rect x="23" y="60" width="8" height="25" rx="4" fill="#818CF8" />
          {/* Right Ear Cup */}
          <rect x="87" y="55" width="18" height="35" rx="8" fill="#1E1B4B" stroke="#4338CA" strokeWidth="2" />
          <rect x="89" y="60" width="8" height="25" rx="4" fill="#818CF8" />
          {/* Cute smile in between */}
          <path d="M 50 75 Q 60 85 70 75" fill="none" stroke="#818CF8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'usb':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          <defs>
            <linearGradient id="usbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2DD4BF" />
              <stop offset="100%" stopColor="#0D9488" />
            </linearGradient>
          </defs>
          {/* Metal Connector */}
          <rect x="46" y="15" width="28" height="25" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" rx="2" />
          <rect x="52" y="22" width="6" height="7" fill="#475569" />
          <rect x="62" y="22" width="6" height="7" fill="#475569" />
          {/* Main Body */}
          <rect x="38" y="38" width="44" height="65" rx="10" fill="url(#usbGrad)" stroke="#115E59" strokeWidth="3" />
          {/* Lanyard Hole */}
          <ellipse cx="60" cy="92" rx="8" ry="4" fill="#0F766E" />
          {/* USB Symbol */}
          <circle cx="60" cy="55" r="4" fill="#CCFBF1" />
          <line x1="60" y1="59" x2="60" y2="78" stroke="#CCFBF1" strokeWidth="3" />
          <path d="M 60 66 L 50 60 L 50 56" fill="none" stroke="#CCFBF1" strokeWidth="2.5" />
          <rect x="47" y="52" width="6" height="6" fill="#CCFBF1" />
          <path d="M 60 72 L 70 66" fill="none" stroke="#CCFBF1" strokeWidth="2.5" />
          <polygon points="70,62 75,66 70,70" fill="#CCFBF1" />
        </svg>
      );

    case 'case':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          <defs>
            <linearGradient id="caseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          {/* Main Tower Box */}
          <rect x="32" y="15" width="56" height="90" rx="8" fill="url(#caseGrad)" stroke="#1E293B" strokeWidth="3" />
          {/* DVD Drive Slot */}
          <rect x="40" y="25" width="40" height="8" rx="2" fill="#1E293B" />
          <circle cx="74" cy="29" r="1.5" fill="#94A3B8" />
          {/* Power Button */}
          <circle cx="60" cy="45" r="6" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <circle cx="60" cy="45" r="2" fill="#FFFFFF" />
          {/* Front Ports */}
          <rect x="46" y="58" width="10" height="4" fill="#0F172A" />
          <rect x="64" y="58" width="10" height="4" fill="#0F172A" />
          {/* Ventilation Grille */}
          <rect x="40" y="70" width="40" height="25" rx="4" fill="#0F172A" />
          {[74, 78, 82, 86, 90].map((y) => (
            <line key={`grill-${y}`} x1="44" y1={y} x2="76" y2={y} stroke="#38BDF8" strokeWidth="1.5" opacity="0.8" />
          ))}
        </svg>
      );

    // --- DISTRACTORS (NON-HARDWARE) ---
    case 'apple':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          <circle cx="50" cy="65" r="30" fill="#EF4444" />
          <circle cx="70" cy="65" r="30" fill="#DC2626" />
          <path d="M 60 40 Q 65 25 75 25 Q 70 35 60 40" fill="#22C55E" />
          <path d="M 60 40 C 60 30, 58 20, 58 15" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'ball':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="40" fill="#F8FAFC" stroke="#0F172A" strokeWidth="3" />
          <polygon points="60,40 75,50 70,68 50,68 45,50" fill="#0F172A" />
        </svg>
      );

    case 'teddy':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          <circle cx="35" cy="35" r="16" fill="#D97706" />
          <circle cx="85" cy="35" r="16" fill="#D97706" />
          <circle cx="35" cy="35" r="8" fill="#FDE68A" />
          <circle cx="85" cy="35" r="8" fill="#FDE68A" />
          <circle cx="60" cy="60" r="35" fill="#F59E0B" />
          <ellipse cx="60" cy="68" rx="16" ry="12" fill="#FEF3C7" />
          <circle cx="60" cy="62" r="5" fill="#78350F" />
          <circle cx="48" cy="52" r="4" fill="#1E293B" />
          <circle cx="72" cy="52" r="4" fill="#1E293B" />
        </svg>
      );

    case 'book':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          <rect x="25" y="25" width="70" height="75" rx="6" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3" />
          <rect x="20" y="25" width="12" height="75" rx="3" fill="#1E40AF" />
          <line x1="45" y1="40" x2="80" y2="40" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <line x1="45" y1="52" x2="75" y2="52" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />
          <line x1="45" y1="62" x2="80" y2="62" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'cup':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          <rect x="30" y="35" width="50" height="60" rx="8" fill="#F97316" stroke="#C2410C" strokeWidth="3" />
          <path d="M 80 45 C 100 45, 100 80, 80 80" fill="none" stroke="#C2410C" strokeWidth="6" strokeLinecap="round" />
          <path d="M 45 25 Q 50 15 45 5" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 60 25 Q 65 15 60 5" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'car':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          <path d="M 20 65 L 35 45 L 75 45 L 95 65 L 105 65 L 105 85 L 15 85 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" />
          <polygon points="40,48 70,48 65,60 35,60" fill="#38BDF8" />
          <circle cx="35" cy="85" r="12" fill="#1E293B" stroke="#94A3B8" strokeWidth="3" />
          <circle cx="85" cy="85" r="12" fill="#1E293B" stroke="#94A3B8" strokeWidth="3" />
        </svg>
      );

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          <circle cx="60" cy="60" r="45" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="3" />
          <text x="60" y="70" textAnchor="middle" fontSize="36" fill="#64748B">🖥️</text>
        </svg>
      );
  }
};
