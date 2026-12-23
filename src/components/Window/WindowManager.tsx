'use client';

import React from 'react';
import { AboutApp } from '@/components/Apps/AboutApp';
import { FinderApp } from '@/components/Apps/FinderApp';
import { MailApp } from '@/components/Apps/MailApp';
import { PreviewApp } from '@/components/Apps/PreviewApp';
import { SafariApp } from '@/components/Apps/SafariApp';
import { SettingsApp } from '@/components/Apps/SettingsApp';
import { SkillsApp } from '@/components/Apps/SkillsApp';
import { TerminalApp } from '@/components/Apps/TerminalApp';
import { TrashApp } from '@/components/Apps/TrashApp';
import { Window } from '@/components/Window/Window';
import { useOS } from '@/context/OSContext';
import type { AppWindowState } from '@/types/os';

export function renderAppContent(win: AppWindowState) {
  switch (win.appId) {
    case 'finder':
      return <FinderApp />;
    case 'about':
      return <AboutApp />;
    case 'safari':
      return <SafariApp />;
    case 'skills':
      return <SkillsApp />;
    case 'terminal':
      return <TerminalApp />;
    case 'mail':
      return <MailApp />;
    case 'preview':
      return <PreviewApp />;
    case 'settings':
      return <SettingsApp />;
    case 'trash':
      return <TrashApp />;
  }
}

export function WindowManager() {
  const { windows } = useOS();

  return (
    <>
      {windows.map((win) => (
        <Window key={win.id} win={win}>
          {renderAppContent(win)}
        </Window>
      ))}
    </>
  );
}
