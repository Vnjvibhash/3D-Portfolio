import { ImageResponse } from 'next/og';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

export const OG_IMAGE_ALT = `${PORTFOLIO_DATA.identity.fullName} (VivekaJee / Vnjvibhash) — Freelance Software, Mobile & Web Developer`;

const CORE_STACK = ['Flutter', 'Next.js', 'React', 'Node.js', 'Kotlin', 'Firebase'];

/**
 * Generates the macOS Liquid Glass preview card for Open Graph and Twitter metadata.
 * Uses explicit flexbox layout on all multi-child containers to satisfy Satori rules.
 */
export function createPortfolioOgImageResponse() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '44px 52px',
          background:
            'radial-gradient(circle at 18% 20%, rgba(225, 29, 72, 0.36) 0%, transparent 45%), radial-gradient(circle at 86% 80%, rgba(56, 189, 248, 0.22) 0%, transparent 48%), linear-gradient(135deg, #09090d 0%, #14121b 52%, #0a0c14 100%)',
          color: '#f8fafc',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
        }}
      >
        {/* Top macOS Menu Bar strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            padding: '12px 20px',
            borderRadius: '16px',
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '999px',
                  backgroundColor: '#ff5f57',
                }}
              />
              <div
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '999px',
                  backgroundColor: '#febc2e',
                }}
              />
              <div
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '999px',
                  backgroundColor: '#28c840',
                }}
              />
            </div>
            <div
              style={{
                fontSize: '18px',
                fontWeight: 600,
                color: '#e2e8f0',
                marginLeft: '8px',
              }}
            >
              {`PortfolioOS 26.2 · ${PORTFOLIO_DATA.identity.handle} · Vnjvibhash`}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '999px',
              backgroundColor: 'rgba(16, 185, 129, 0.18)',
              border: '1px solid rgba(52, 211, 153, 0.4)',
              color: '#6ee7b7',
              fontSize: '15px',
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '999px',
                backgroundColor: '#34d399',
              }}
            />
            <span>{PORTFOLIO_DATA.identity.availability}</span>
          </div>
        </div>

        {/* Center Liquid Glass Hero Card */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            padding: '34px 38px',
            borderRadius: '28px',
            backgroundColor: 'rgba(20, 22, 32, 0.78)',
            border: '1px solid rgba(255, 255, 255, 0.18)',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div
              style={{
                width: '84px',
                height: '84px',
                borderRadius: '22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #e11d48 0%, #fb7185 100%)',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                fontSize: '34px',
                fontWeight: 800,
                color: '#ffffff',
                letterSpacing: '-0.03em',
              }}
            >
              VK
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div
                style={{
                  fontSize: '48px',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: '#ffffff',
                  lineHeight: 1.05,
                }}
              >
                {PORTFOLIO_DATA.identity.fullName}
              </div>
              <div
                style={{
                  fontSize: '24px',
                  fontWeight: 600,
                  color: '#fda4af',
                }}
              >
                {PORTFOLIO_DATA.identity.role}
              </div>
            </div>
          </div>

          <div
            style={{
              fontSize: '20px',
              lineHeight: 1.45,
              color: '#cbd5e1',
            }}
          >
            {PORTFOLIO_DATA.identity.tagline}
          </div>

          {/* Tech Stack Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '4px' }}>
            {CORE_STACK.map((tech) => (
              <div
                key={tech}
                style={{
                  display: 'flex',
                  padding: '8px 16px',
                  borderRadius: '999px',
                  backgroundColor: 'rgba(255, 255, 255, 0.09)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#f1f5f9',
                }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            padding: '0 6px',
          }}
        >
          <div style={{ display: 'flex', gap: '28px' }}>
            {PORTFOLIO_DATA.stats.slice(0, 3).map((stat) => (
              <div key={stat.label} style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontSize: '26px', fontWeight: 800, color: '#ffffff' }}>
                  {stat.value}
                </span>
                <span style={{ fontSize: '16px', color: '#94a3b8', fontWeight: 500 }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div style={{ fontSize: '18px', fontWeight: 600, color: '#cbd5e1' }}>
            {`vivekajee.com · ${PORTFOLIO_DATA.identity.location}`}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
    }
  );
}
