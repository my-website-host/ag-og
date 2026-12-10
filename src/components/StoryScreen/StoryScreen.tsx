import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import type {
  ReplyChoice,
  ScriptedMessage,
  StoryConfig,
  StoryStage,
} from '../../types/app';
import { soundFx } from '../../utils/soundEffects';
import { LockScreenView } from './LockScreenView';
import { ChatThreadView } from './ChatThreadView';
import { ReelPlayerModal } from './ReelPlayerModal';
import { TransitionCard } from './TransitionCard';

interface StoryScreenProps {
  config: StoryConfig;
  stage: StoryStage;
  onStageChange: (next: StoryStage) => void;
  onCompleteStory: () => void;
}

export function StoryScreen({
  config,
  stage,
  onStageChange,
  onCompleteStory,
}: StoryScreenProps) {
  const [hasWatchedReel, setHasWatchedReel] = useState(false);
  const [messages, setMessages] = useState<ScriptedMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const timeoutsRef = useRef<number[]>([]);

  const clearScheduledTimeouts = () => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  };

  useEffect(() => {
    return () => clearScheduledTimeouts();
  }, []);

  const handleOpenNotification = () => {
    soundFx.playNotificationPop();
    onStageChange('chat_pre_reel');
  };

  const handleWatchReel = () => {
    onStageChange('reel_playing');
  };

  const handleReelFinished = () => {
    setHasWatchedReel(true);
    if (messages.length === 0) {
      onStageChange('chat_reply_prompt');
    } else {
      onStageChange('chat_done');
    }
  };

  const handleSelectReact = () => {
    soundFx.playNotificationPop();
    onStageChange('chat_alternate_timeline');
  };

  const handleSelectReply = (choice: ReplyChoice) => {
    clearScheduledTimeouts();
    soundFx.playMessageSent();

    const herReply: ScriptedMessage = {
      id: `selected-${choice.id}`,
      sender: 'her',
      text: choice.label,
    };

    setMessages([herReply]);
    onStageChange('chat_playing_flow');

    let cumulativeDelay = 350;

    choice.followUpFlow.forEach((step, idx) => {
      const stepDelay = step.delayMs ?? 1000;

      if (step.sender === 'utsav') {
        const typingTimer = window.setTimeout(() => {
          setIsTyping(true);
        }, cumulativeDelay);
        timeoutsRef.current.push(typingTimer);
      }

      cumulativeDelay += stepDelay;

      const msgTimer = window.setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [...prev, step]);

        if (step.sender === 'utsav') {
          soundFx.playMessageReceived();
        } else {
          soundFx.playMessageSent();
        }

        if (idx === choice.followUpFlow.length - 1) {
          const doneTimer = window.setTimeout(() => {
            onStageChange('chat_done');
          }, 450);
          timeoutsRef.current.push(doneTimer);
        }
      }, cumulativeDelay);

      timeoutsRef.current.push(msgTimer);
      cumulativeDelay += 220;
    });
  };

  const handleOpenTransition = () => {
    soundFx.playUnlockSparkle();
    onStageChange('transition');
  };

  const isLockScreenVisible = stage === 'table' || stage === 'lockscreen';

  return (
    <div
      style={{
        flex: 1,
        width: '100%',
        height: '100%',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {isLockScreenVisible ? (
        <LockScreenView
          config={config}
          isOnTable={stage === 'table'}
          onOpenNotification={handleOpenNotification}
        />
      ) : (
        <ChatThreadView
          config={config}
          stage={stage}
          hasWatchedReel={hasWatchedReel}
          messages={messages}
          isTyping={isTyping}
          onWatchReel={handleWatchReel}
          onSelectReact={handleSelectReact}
          onSelectReply={handleSelectReply}
          onOpenTransition={handleOpenTransition}
        />
      )}

      <AnimatePresence>
        {stage === 'reel_playing' && (
          <ReelPlayerModal
            config={config}
            onFinish={handleReelFinished}
            onCloseEarly={handleReelFinished}
          />
        )}
      </AnimatePresence>

      {/* Alternate Timeline Overlay if she chooses "React" instead of "Reply" */}
      <AnimatePresence>
        {stage === 'chat_alternate_timeline' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 28,
              padding: '28px 22px',
              background:
                'radial-gradient(circle at 25% 25%, rgba(255, 92, 138, 0.24) 0%, transparent 45%), linear-gradient(170deg, #0d0a16 0%, #191128 100%)',
              color: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: '14px',
            }}
          >
            <span
              style={{
                fontSize: '10.5px',
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: '#ff9ebb',
                padding: '4px 11px',
                borderRadius: '999px',
                background: 'rgba(255, 92, 138, 0.14)',
                border: '1px solid rgba(255, 133, 169, 0.3)',
              }}
            >
              {config.alternateTimeline.eyebrow}
            </span>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '25px',
                lineHeight: 1.2,
                margin: 0,
              }}
            >
              {config.alternateTimeline.title}
            </h2>

            <p
              style={{
                margin: 0,
                fontSize: '13.5px',
                lineHeight: 1.55,
                color: '#d1c8eb',
                maxWidth: '275px',
              }}
            >
              {config.alternateTimeline.body}
            </p>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onStageChange('chat_reply_prompt')}
              style={{
                marginTop: '8px',
                padding: '12px 20px',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, #ff5c8a 0%, #7c5cff 100%)',
                color: '#ffffff',
                fontFamily: 'var(--font-display)',
                fontSize: '14px',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 10px 24px rgba(124, 92, 255, 0.35)',
              }}
            >
              <RotateCcw size={15} />
              <span>{config.alternateTimeline.retryCta}</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {stage === 'transition' && (
        <TransitionCard config={config} onEnterPhone={onCompleteStory} />
      )}
    </div>
  );
}
