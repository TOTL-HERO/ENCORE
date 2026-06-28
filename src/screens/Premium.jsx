import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StatusBar from '../components/StatusBar';
import HomeIndicator from '../components/HomeIndicator';

const plans = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    period: 'forever',
    color: '#8A8A8A',
    accentBg: 'rgba(138,138,138,.08)',
    border: '#262626',
    features: [
      'Up to 2 sync partners',
      'Basic taste profile',
      'Core recommendations',
      'Native ad cards (free tier)',
    ],
    cta: 'Current plan',
    ctaStyle: 'ghost',
  },
  {
    id: 'pro',
    name: 'ENCORE Pro',
    badge: 'Most Popular',
    badgeColor: '#FF6B4A',
    price: '$2.99',
    priceAlt: '$19.99/yr',
    period: '/mo',
    color: '#FF6B4A',
    accentBg: 'rgba(255,107,74,.07)',
    border: 'rgba(255,107,74,.35)',
    features: [
      'Ad-free discovery',
      'Advanced Taste DNA',
      'Unlimited mood filters',
      'Up to 5 sync partners',
      'Priority picks + reasoning',
    ],
    cta: 'Start 7-day free trial',
    ctaStyle: 'coral',
  },
  {
    id: 'patron',
    name: 'ENCORE Patron',
    badge: 'Support Indie Film',
    badgeColor: '#9B8FFF',
    price: '$4.99',
    priceAlt: '$39.99/yr',
    period: '/mo',
    color: '#9B8FFF',
    accentBg: 'rgba(155,143,255,.07)',
    border: 'rgba(155,143,255,.35)',
    features: [
      'Everything in Pro',
      'Unlimited groups',
      'Early access features',
      'Taste Wrapped annual card',
      'Patron badge on profile',
    ],
    cta: 'Become a Patron',
    ctaStyle: 'violet',
  },
];

export default function Premium() {
  const navigate = useNavigate();
  const [billing, setBilling] = useState('monthly');

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#0F0F0F' }}>
      <StatusBar />

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 22px' }}>
        {/* Back + header */}
        <div style={{ padding: '8px 0 0' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8A8A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ cursor: 'pointer' }} onClick={() => navigate(-1)}>
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </div>

        <div style={{ textAlign: 'center', padding: '16px 0 20px' }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: 28, color: '#F2F0ED', marginBottom: 6 }}>
            ENCORE<span style={{ color: '#FF6B4A' }}>+</span>
          </div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#8A8A8A', lineHeight: 1.5, marginBottom: 18 }}>
            Better picks. No ads. Support indie film.
          </div>
          {/* Billing toggle */}
          <div style={{ display: 'inline-flex', background: '#1A1A1A', borderRadius: 12, padding: 3, border: '1px solid #262626' }}>
            {['monthly', 'yearly'].map(b => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                style={{
                  padding: '7px 20px', borderRadius: 9, border: 'none', cursor: 'pointer',
                  background: billing === b ? '#242424' : 'none',
                  fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600,
                  color: billing === b ? '#F2F0ED' : '#6b6b6b',
                }}
              >
                {b === 'yearly' ? 'Yearly (save 40%)' : 'Monthly'}
              </button>
            ))}
          </div>
        </div>

        {/* Plan cards */}
        {plans.map(plan => (
          <div
            key={plan.id}
            style={{
              background: plan.accentBg, borderRadius: 20, border: `1.5px solid ${plan.border}`,
              padding: '20px', marginBottom: 14,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
              <div>
                {plan.badge && (
                  <div style={{ display: 'inline-block', background: `rgba(${plan.badgeColor === '#FF6B4A' ? '255,107,74' : '155,143,255'},.15)`, border: `1px solid ${plan.badgeColor}44`, borderRadius: 999, padding: '3px 10px', marginBottom: 6 }}>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 700, color: plan.badgeColor, letterSpacing: '0.04em' }}>{plan.badge}</span>
                  </div>
                )}
                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 18, color: '#F2F0ED' }}>{plan.name}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 22, fontWeight: 700, color: plan.color === '#8A8A8A' ? '#F2F0ED' : plan.color }}>
                    {billing === 'yearly' && plan.priceAlt ? plan.priceAlt.split('/')[0] : plan.price}
                  </span>
                  {plan.period && <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#6b6b6b' }}>{billing === 'yearly' && plan.priceAlt ? '/yr' : plan.period}</span>}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
              {plan.features.map(feat => (
                <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <div style={{ width: 16, height: 16, borderRadius: '50%', background: `rgba(${plan.color === '#FF6B4A' ? '255,107,74' : plan.color === '#9B8FFF' ? '155,143,255' : '138,138,138'},.15)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="9" height="9" viewBox="0 0 12 12" fill="none" stroke={plan.color === '#8A8A8A' ? '#6b6b6b' : plan.color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 6l3 3 5-5"/>
                    </svg>
                  </div>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#cfcfcf' }}>{feat}</span>
                </div>
              ))}
            </div>

            <button
              style={{
                width: '100%', padding: '13px', borderRadius: 13, border: plan.ctaStyle === 'ghost' ? '1px solid #262626' : 'none', cursor: 'pointer',
                background: plan.ctaStyle === 'coral' ? 'linear-gradient(135deg,#FF6B4A,#ff8a5a)'
                  : plan.ctaStyle === 'violet' ? 'linear-gradient(135deg,#9B8FFF,#7B6FEF)'
                  : 'none',
                fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 14,
                color: plan.ctaStyle === 'ghost' ? '#6b6b6b' : '#fff',
                boxShadow: plan.ctaStyle === 'coral' ? '0 6px 18px rgba(255,107,74,.3)'
                  : plan.ctaStyle === 'violet' ? '0 6px 18px rgba(155,143,255,.3)'
                  : 'none',
              }}
            >{plan.cta}</button>
          </div>
        ))}

        <div style={{ textAlign: 'center', padding: '8px 0 24px', fontFamily: "'Inter', sans-serif", fontSize: 11, color: '#6b6b6b', lineHeight: 1.5 }}>
          Cancel anytime. Billed via App Store or Google Play.
        </div>
      </div>
    </div>
  );
}
