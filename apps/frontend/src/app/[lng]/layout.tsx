// ZeaZDev [Frontend Language Layout] //
// Project: Auto Bot Trader i18n //
// Version: 1.0.0 (Phase 3) //
// Author: ZeaZDev Meta-Intelligence (Generated) //
// --- DO NOT EDIT HEADER --- //
"use client";

import { useParams } from 'next/navigation';
import { ThemeProvider } from '../../contexts/ThemeContext';
import { LanguageSelector } from '../../components/LanguageSelector';
import { Navigation } from '../../components/Navigation';

export default function LangLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { lng } = useParams<{ lng: string }>();
  return (
    <ThemeProvider>
      <div lang={lng}>
        <Navigation lng={lng} />
        <div style={{ 
          position: 'fixed', 
          top: '20px', 
          right: '20px', 
          zIndex: 1000,
          display: 'flex',
          gap: '12px',
          alignItems: 'center'
        }}>
          <LanguageSelector />
        </div>
        <div style={{ paddingTop: '64px' }}>
          {children}
        </div>
      </div>
    </ThemeProvider>
  )
}
