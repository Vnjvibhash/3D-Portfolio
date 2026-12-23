'use client';

import React, { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_DATA, WALLPAPERS } from '@/data/portfolio';
import { useOS } from '@/context/OSContext';
import type { AppId } from '@/types/os';
import styles from './TerminalApp.module.css';

interface TerminalLine {
  id: number;
  kind: 'command' | 'output' | 'accent' | 'error';
  text: string;
}

const COMMAND_SUGGESTIONS = [
  'neofetch',
  'help',
  'ls',
  'whoami',
  'projects',
  'open safari',
  'theme dark',
  'theme light',
  'clear',
];

export function TerminalApp() {
  const { openApp, setTheme, setGlassStyle, cycleWallpaper, showToast } = useOS();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      kind: 'accent',
      text: `PortfolioOS zsh 5.9 — ${PORTFOLIO_DATA.identity.username}@${PORTFOLIO_DATA.identity.machineName}`,
    },
    {
      id: 2,
      kind: 'output',
      text: 'Type `help` for available commands or click any quick command above.',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(3);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const pushLines = (entries: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => ({ ...entry, id: nextId.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    const promptPrefix = `${PORTFOLIO_DATA.identity.username}@${PORTFOLIO_DATA.identity.machineName} ~ %`;

    if (!cmd) {
      pushLines([{ kind: 'command', text: promptPrefix }]);
      return;
    }

    setHistory((prev) => [cmd, ...prev]);
    setHistoryIdx(-1);

    const lower = cmd.toLowerCase();
    const [verb, ...rest] = lower.split(/\s+/);
    const arg = rest.join(' ');

    if (verb === 'clear') {
      setLines([]);
      return;
    }

    const out: Omit<TerminalLine, 'id'>[] = [
      { kind: 'command', text: `${promptPrefix} ${cmd}` },
    ];

    switch (verb) {
      case 'help':
        out.push({
          kind: 'output',
          text: [
            'Available PortfolioOS Commands:',
            '  whoami              Show developer profile summary',
            '  neofetch            Display system & developer specs',
            '  ls                  List desktop files & apps',
            '  cat about.txt       Print engineering bio',
            '  projects            List all portfolio projects',
            '  open <app>          Launch finder | about | safari | skills | mail | preview | settings',
            '  theme <dark|light>  Switch Liquid Glass theme',
            '  glass <clear|tinted> Change Liquid Glass translucency',
            '  wallpaper           Cycle desktop wallpaper',
            '  contact             Show direct contact details',
            '  clear               Clear terminal buffer',
          ].join('\n'),
        });
        break;

      case 'whoami':
        out.push({
          kind: 'accent',
          text: `${PORTFOLIO_DATA.identity.fullName} (${PORTFOLIO_DATA.identity.handle}) — ${PORTFOLIO_DATA.identity.role}`,
        });
        out.push({
          kind: 'output',
          text: `Location: ${PORTFOLIO_DATA.identity.location} | ${PORTFOLIO_DATA.identity.availability}`,
        });
        break;

      case 'ls':
        out.push({
          kind: 'output',
          text: 'about.txt    Projects/    Resume.pdf    skills.json    Mail.app    Safari.app',
        });
        break;

      case 'cat':
        if (arg === 'about.txt') {
          out.push({
            kind: 'output',
            text: PORTFOLIO_DATA.identity.bio.join('\n\n'),
          });
        } else if (arg === 'skills.json') {
          const summary = PORTFOLIO_DATA.skills.map((s) => ({
            category: s.category,
            skills: s.items.map((i) => i.name),
          }));
          out.push({
            kind: 'output',
            text: JSON.stringify(summary, null, 2),
          });
        } else {
          out.push({
            kind: 'error',
            text: `cat: ${arg || '<file>'}: Try \`cat about.txt\` or \`cat skills.json\``,
          });
        }
        break;

      case 'projects':
        out.push({
          kind: 'output',
          text: PORTFOLIO_DATA.projects
            .map(
              (p, i) =>
                `${i + 1}. ${p.title.padEnd(26)} [${p.category}] (${p.year})`
            )
            .join('\n'),
        });
        break;

      case 'neofetch':
        out.push({
          kind: 'accent',
          text: [
            `       .:'        ${PORTFOLIO_DATA.identity.username}@${PORTFOLIO_DATA.identity.machineName}`,
            `    _ :'_         -----------------------------`,
            ` .'\`_\`-'_\`\`.       OS: ${PORTFOLIO_DATA.identity.hardwareSpecs.os}`,
            `:________.-'      Engine: ${PORTFOLIO_DATA.identity.hardwareSpecs.chip}`,
            `:_______:         Styling: Native CSS Modules + Lightning CSS (No Tailwind)`,
            ` :_______\`-;      Experience: ${PORTFOLIO_DATA.identity.hardwareSpecs.memory}`,
            `  \`._.-._.'       Projects: ${PORTFOLIO_DATA.projects.length} Case Studies`,
            `                  Location: ${PORTFOLIO_DATA.identity.location}`,
          ].join('\n'),
        });
        break;

      case 'open': {
        const validApps: AppId[] = [
          'finder',
          'about',
          'safari',
          'skills',
          'terminal',
          'mail',
          'preview',
          'settings',
          'trash',
        ];
        const target = (arg === 'projects' ? 'finder' : arg) as AppId;
        if (validApps.includes(target)) {
          openApp(target);
          out.push({ kind: 'accent', text: `Launching ${target}.app...` });
        } else {
          out.push({
            kind: 'error',
            text: `open: app '${arg}' not found. Valid: ${validApps.join(', ')}`,
          });
        }
        break;
      }

      case 'theme':
        if (arg === 'dark' || arg === 'light') {
          setTheme(arg);
          showToast(`Appearance set to ${arg}`);
          out.push({ kind: 'accent', text: `Switched appearance to ${arg} mode.` });
        } else {
          out.push({ kind: 'error', text: 'Usage: theme dark | theme light' });
        }
        break;

      case 'glass':
        if (arg === 'clear' || arg === 'tinted') {
          setGlassStyle(arg);
          showToast(`Liquid Glass: ${arg}`);
          out.push({ kind: 'accent', text: `Liquid Glass mode set to ${arg}.` });
        } else {
          out.push({ kind: 'error', text: 'Usage: glass clear | glass tinted' });
        }
        break;

      case 'wallpaper':
        cycleWallpaper();
        out.push({
          kind: 'accent',
          text: `Cycled wallpaper (${WALLPAPERS.length} available).`,
        });
        break;

      case 'contact':
        out.push({
          kind: 'output',
          text: `Email: ${PORTFOLIO_DATA.identity.email}\nWebsite: ${PORTFOLIO_DATA.identity.website}\nTip: Run \`open mail\` to compose a direct inquiry.`,
        });
        break;

      case 'uname':
        out.push({
          kind: 'output',
          text: 'Darwin PortfolioOS 26.2.0 arm64 NextJS/LightningCSS',
        });
        break;

      case 'date':
        out.push({ kind: 'output', text: new Date().toString() });
        break;

      case 'echo':
        out.push({ kind: 'output', text: raw.slice(5) });
        break;

      default:
        out.push({
          kind: 'error',
          text: `zsh: command not found: ${verb}. Type \`help\` for commands.`,
        });
    }

    pushLines(out);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = input;
      setInput('');
      runCommand(val);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = COMMAND_SUGGESTIONS.find((c) =>
        c.startsWith(input.toLowerCase())
      );
      if (match) setInput(match);
    }
  };

  return (
    <div
      className={styles.termRoot}
      onClick={() => inputRef.current?.focus()}
    >
      <div className={styles.quickBar}>
        {['neofetch', 'projects', 'cat about.txt', 'open safari', 'help'].map(
          (cmd) => (
            <button
              key={cmd}
              type="button"
              className={styles.quickChip}
              onClick={(e) => {
                e.stopPropagation();
                runCommand(cmd);
              }}
            >
              {cmd}
            </button>
          )
        )}
      </div>

      <div ref={scrollRef} className={`${styles.buffer} mac-scroll`}>
        {lines.map((line) => (
          <pre
            key={line.id}
            className={`${styles.line} ${styles[line.kind]}`}
          >
            {line.text}
          </pre>
        ))}

        <div className={styles.promptLine}>
          <span className={styles.promptHost}>
            {PORTFOLIO_DATA.identity.username}@{PORTFOLIO_DATA.identity.machineName}
          </span>
          <span className={styles.promptPath}>~ %</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className={styles.cmdInput}
            placeholder="type command..."
            spellCheck={false}
            autoComplete="off"
            autoFocus
          />
        </div>
      </div>
    </div>
  );
}
