import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Search,
  Clock,
  Globe,
  X,
  ArrowUpRight,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import type { BrowserAppConfig, PreSearchEntry } from '../../types/browser';
import { soundFx } from '../../utils/soundEffects';

interface BrowserAppScreenProps {
  config: BrowserAppConfig;
  onBackHome: () => void;
}

type BrowserView =
  | { mode: 'home' }
  | { mode: 'result'; entry: PreSearchEntry }
  | { mode: 'roast'; typedQuery: string };

export function BrowserAppScreen({ config, onBackHome }: BrowserAppScreenProps) {
  const [view, setView] = useState<BrowserView>({ mode: 'home' });
  const [inputValue, setInputValue] = useState('');

  const handleOpenPreSearch = (entry: PreSearchEntry) => {
    soundFx.playNotificationPop();
    setInputValue(entry.query);
    setView({ mode: 'result', entry });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    const matched = config.preSearches.find(
      (entry) =>
        entry.query.toLowerCase() === lower ||
        entry.keywords.some((kw) => lower.includes(kw.toLowerCase())),
    );

    if (matched) {
      handleOpenPreSearch(matched);
      return;
    }

    soundFx.playMessageReceived();
    setView({ mode: 'roast', typedQuery: trimmed });
  };

  const handleBack = () => {
    if (view.mode !== 'home') {
      setView({ mode: 'home' });
      setInputValue('');
      return;
    }
    onBackHome();
  };

  return (
    <div
      style={{
        flex: 1,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        background:
          'linear-gradient(180deg, #161028 0%, #100c1d 45%, #0d0a14 100%)',
        color: '#f6f3ff',
      }}
    >
      {/* Top Browser Address Bar */}
      <div
        style={{
          padding: '48px 14px 12px',
          background: 'rgba(18, 14, 32, 0.94)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              onClick={handleBack}
              aria-label={view.mode === 'home' ? 'Back to home' : 'Back to searches'}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ArrowLeft size={16} color="#ffffff" />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Globe size={15} color="#56b4ff" />
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#ffffff',
                }}
              >
                {config.browserName}
              </span>
            </div>
          </div>

          <span
            style={{
              fontSize: '10px',
              fontWeight: 700,
              padding: '3px 8px',
              borderRadius: '999px',
              background: 'rgba(86, 180, 255, 0.16)',
              border: '1px solid rgba(86, 180, 255, 0.3)',
              color: '#9ad4ff',
            }}
          >
            Incognito-ish
          </span>
        </div>

        {/* Search Input Form */}
        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 10px 8px 12px',
            borderRadius: '14px',
            background: '#0d0a14',
            border: '1px solid rgba(255, 255, 255, 0.14)',
          }}
        >
          <Search size={14} color="#56b4ff" />
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={config.searchPlaceholder}
            style={{
              flex: 1,
              minWidth: 0,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              color: '#ffffff',
              fontSize: '12.5px',
              fontFamily: 'inherit',
            }}
          />
          {inputValue && (
            <button
              type="button"
              onClick={() => {
                setInputValue('');
                if (view.mode !== 'home') setView({ mode: 'home' });
              }}
              aria-label="Clear search"
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#bdb3db',
              }}
            >
              <X size={12} />
            </button>
          )}
          <button
            type="submit"
            style={{
              padding: '5px 10px',
              borderRadius: '9px',
              background: 'linear-gradient(135deg, #4d96ff 0%, #7c5cff 100%)',
              color: '#ffffff',
              fontSize: '11px',
              fontWeight: 700,
            }}
          >
            Go
          </button>
        </form>
      </div>

      {/* Main Content Area */}
      <div
        className="phone-scroll"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '16px 14px 28px',
        }}
      >
        <AnimatePresence mode="wait">
          {view.mode === 'home' && (
            <motion.div
              key="browser-home"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
            >
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#9ad4ff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <Clock size={12} />
                <span>{config.historySectionTitle}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                {config.preSearches.map((entry, idx) => (
                  <motion.button
                    key={entry.id}
                    type="button"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    onClick={() => handleOpenPreSearch(entry)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '12px 13px',
                      borderRadius: '16px',
                      background: 'rgba(22, 18, 38, 0.88)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      boxShadow: '0 6px 16px rgba(0, 0, 0, 0.24)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '10px',
                          background: 'rgba(86, 180, 255, 0.14)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Search size={14} color="#56b4ff" />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: '13.5px',
                            fontWeight: 600,
                            color: '#ffffff',
                            lineHeight: 1.3,
                          }}
                        >
                          {entry.query}
                        </div>
                        <div style={{ fontSize: '10.5px', color: '#9d92bd', marginTop: '2px' }}>
                          Searched at {entry.timestampLabel}
                        </div>
                      </div>
                    </div>

                    <ArrowUpRight size={16} color="#9d92bd" style={{ flexShrink: 0 }} />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {view.mode === 'result' && (
            <motion.div
              key={`result-${view.entry.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              {/* Featured Snippet Card */}
              <div
                style={{
                  padding: '16px',
                  borderRadius: '20px',
                  background:
                    'linear-gradient(135deg, rgba(86, 180, 255, 0.18) 0%, rgba(124, 92, 255, 0.18) 100%)',
                  border: '1px solid rgba(154, 212, 255, 0.35)',
                }}
              >
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '10px',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#9ad4ff',
                    marginBottom: '6px',
                  }}
                >
                  <Sparkles size={11} />
                  <span>Featured Answer</span>
                </div>

                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: view.entry.featuredAnswerTitle === '🙂' ? '44px' : '20px',
                    margin: '0 0 4px',
                    color: '#ffffff',
                    lineHeight: 1.2,
                  }}
                >
                  {view.entry.featuredAnswerTitle}
                </h2>

                {view.entry.featuredAnswerSubtitle && (
                  <p style={{ margin: 0, fontSize: '12px', color: '#d1c8eb' }}>
                    {view.entry.featuredAnswerSubtitle}
                  </p>
                )}
              </div>

              {/* Detailed Search Result Cards */}
              {view.entry.results.map((card) => (
                <div
                  key={card.id}
                  style={{
                    padding: '15px',
                    borderRadius: '18px',
                    background: 'rgba(22, 18, 38, 0.9)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                    }}
                  >
                    <span style={{ fontSize: '11px', color: '#9ad4ff', fontWeight: 600 }}>
                      {card.sourceLabel}
                    </span>
                    {card.badge && (
                      <span
                        style={{
                          fontSize: '9.5px',
                          fontWeight: 700,
                          padding: '2px 7px',
                          borderRadius: '999px',
                          background: 'rgba(46, 196, 182, 0.2)',
                          color: '#7ef2e4',
                        }}
                      >
                        {card.badge}
                      </span>
                    )}
                  </div>

                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '16px',
                      color: '#ffffff',
                      lineHeight: 1.25,
                    }}
                  >
                    {card.title}
                  </div>

                  <ul
                    style={{
                      margin: '2px 0 0',
                      paddingLeft: '18px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                      fontSize: '13px',
                      lineHeight: 1.45,
                      color: '#e3dcf7',
                    }}
                  >
                    {card.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}

          {view.mode === 'roast' && (
            <motion.div
              key="browser-roast"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              style={{
                marginTop: '24px',
                padding: '24px 18px',
                borderRadius: '24px',
                background: 'rgba(22, 18, 38, 0.92)',
                border: '1.5px solid rgba(255, 92, 138, 0.42)',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <div
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '18px',
                  background: 'rgba(255, 92, 138, 0.16)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <AlertCircle size={28} color="#ff85a9" />
              </div>

              <div
                style={{
                  fontSize: '11.5px',
                  color: '#a89ec9',
                  background: 'rgba(255, 255, 255, 0.06)',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  maxWidth: '100%',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                Searched: "{view.typedQuery}"
              </div>

              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '21px',
                  margin: 0,
                  color: '#ffffff',
                  lineHeight: 1.25,
                }}
              >
                {config.customQueryRoastTitle}
              </h2>

              <p
                style={{
                  margin: 0,
                  fontSize: '13px',
                  color: '#bdb3db',
                  lineHeight: 1.45,
                }}
              >
                {config.customQueryRoastSubtitle}
              </p>

              <button
                type="button"
                onClick={() => {
                  setView({ mode: 'home' });
                  setInputValue('');
                }}
                style={{
                  marginTop: '6px',
                  padding: '10px 18px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #ff5c8a 0%, #7c5cff 100%)',
                  color: '#ffffff',
                  fontFamily: 'var(--font-display)',
                  fontSize: '13.5px',
                  fontWeight: 600,
                }}
              >
                {config.customQueryRoastCta}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

