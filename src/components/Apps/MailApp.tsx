'use client';

import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Inbox,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { useOS } from '@/context/OSContext';
import shared from './AppsShared.module.css';
import styles from './MailApp.module.css';

export function MailApp() {
  const { showToast } = useOS();
  const { identity, socials } = PORTFOLIO_DATA;

  const [tab, setTab] = useState<'compose' | 'inbox'>('compose');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('Opportunity / Project Collaboration');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      showToast(`Copied ${identity.email}`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      showToast(identity.email);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      showToast('Please fill in your name, email, and message.');
      return;
    }
    setSent(true);
    showToast('Message queued! Opening mail client fallback as well.');
  };

  return (
    <div className={shared.splitApp}>
      <aside className={shared.sidebar}>
        <div>
          <div className={shared.sidebarSectionTitle}>Mailboxes</div>
          <div className={shared.sidebarGroup}>
            <button
              type="button"
              className={`${shared.sidebarItem} ${
                tab === 'compose' ? shared.sidebarItemActive : ''
              }`}
              onClick={() => setTab('compose')}
            >
              <Send size={15} />
              <span>Compose Inquiry</span>
            </button>
            <button
              type="button"
              className={`${shared.sidebarItem} ${
                tab === 'inbox' ? shared.sidebarItemActive : ''
              }`}
              onClick={() => setTab('inbox')}
            >
              <Inbox size={15} />
              <span>Welcome Note (1)</span>
            </button>
          </div>
        </div>

        <div>
          <div className={shared.sidebarSectionTitle}>Direct Channels</div>
          <div className={styles.channelList}>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className={styles.channelLink}
              >
                <span>{s.label}</span>
                <ExternalLink size={12} />
              </a>
            ))}
          </div>
        </div>
      </aside>

      <div className={shared.mainPane}>
        <div className={shared.toolbar}>
          <div className={shared.toolbarGroup}>
            <Mail size={15} />
            <strong>
              {tab === 'compose'
                ? `New Message to ${identity.fullName}`
                : 'Inbox — Welcome Note'}
            </strong>
          </div>

          <button
            type="button"
            className="liquid-btn"
            onClick={handleCopyEmail}
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{copied ? 'Copied' : identity.email}</span>
          </button>
        </div>

        <div className={`${shared.scrollBody} mac-scroll`}>
          {tab === 'compose' ? (
            sent ? (
              <div className={`${styles.sentCard} liquid-card`}>
                <div className={styles.sentIcon}>
                  <Sparkles size={24} />
                </div>
                <h3>Message Sent</h3>
                <p>
                  Thanks, <strong>{senderName}</strong>! Your message regarding{' '}
                  <em>{subject}</em> has been prepared. You can also launch your
                  system mail app directly below.
                </p>
                <div className={styles.sentActions}>
                  <a
                    href={`mailto:${identity.email}?subject=${encodeURIComponent(
                      subject
                    )}&body=${encodeURIComponent(
                      `From: ${senderName} (${senderEmail})\n\n${message}`
                    )}`}
                    className="liquid-btn liquid-btn-primary"
                  >
                    <Mail size={14} />
                    <span>Open Default Mail App</span>
                  </a>
                  <button
                    type="button"
                    className="liquid-btn"
                    onClick={() => {
                      setSent(false);
                      setMessage('');
                    }}
                  >
                    Write Another
                  </button>
                </div>
              </div>
            ) : (
              <form className={styles.composeForm} onSubmit={handleSubmit}>
                <div className={styles.fieldRow}>
                  <label htmlFor="mail-to">To:</label>
                  <span className={styles.toChip}>
                    {identity.fullName} &lt;{identity.email}&gt;
                  </span>
                </div>

                <div className={styles.fieldRow}>
                  <label htmlFor="mail-name">From:</label>
                  <input
                    id="mail-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your name"
                    required
                  />
                </div>

                <div className={styles.fieldRow}>
                  <label htmlFor="mail-email">Email:</label>
                  <input
                    id="mail-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    required
                  />
                </div>

                <div className={styles.fieldRow}>
                  <label htmlFor="mail-subject">Subject:</label>
                  <input
                    id="mail-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />
                </div>

                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your team, product, or project timeline..."
                  className={styles.messageBox}
                  rows={7}
                  required
                />

                <div className={styles.formFooter}>
                  <span className={styles.replyNote}>
                    Usually responds within 24 hours · {identity.timezone}
                  </span>
                  <button type="submit" className="liquid-btn liquid-btn-primary">
                    <Send size={14} />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )
          ) : (
            <div className={`${styles.inboxMessage} liquid-card`}>
              <div className={styles.inboxHead}>
                <div>
                  <h3>Welcome to {identity.fullName}&apos;s Portfolio</h3>
                  <span>From: {identity.email}</span>
                </div>
                <span className={shared.tagChip}>{identity.availability}</span>
              </div>
              <p>
                Thanks for exploring this interactive macOS Liquid Glass portfolio!
                I specialize in Flutter, React, Next.js, Native Android (Kotlin/Java),
                and scalable backend APIs with Node.js, Express, MongoDB, and Firebase.
              </p>
              <p>
                Switch back to <strong>Compose Inquiry</strong> to send a quick note
                or reach out directly at <strong>{identity.email}</strong>.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
