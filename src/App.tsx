import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STORY_CONFIG } from './config/storyConfig';
import { PHONE_CONFIG } from './config/phoneConfig';
import { FOOD_CONFIG } from './config/foodConfig';
import { MUSIC_CONFIG } from './config/musicConfig';
import { BROWSER_CONFIG } from './config/browserConfig';
import { NOTES_CONFIG } from './config/notesConfig';
import { GALLERY_CONFIG } from './config/galleryConfig';
import type { AppId, StoryStage } from './types/app';
import { soundFx } from './utils/soundEffects';
import { DeskScene } from './components/DeskScene/DeskScene';
import { PhoneShell } from './components/PhoneShell/PhoneShell';
import { StoryScreen } from './components/StoryScreen/StoryScreen';
import { HomeScreen } from './components/HomeScreen/HomeScreen';
import { FoodAppScreen } from './components/FoodApp/FoodAppScreen';
import { MusicAppScreen } from './components/MusicApp/MusicAppScreen';
import { BrowserAppScreen } from './components/BrowserApp/BrowserAppScreen';
import { NotesAppScreen } from './components/NotesApp/NotesAppScreen';
import { GalleryAppScreen } from './components/GalleryApp/GalleryAppScreen';

type ActiveScreen =
  | 'story'
  | 'home'
  | 'food'
  | 'music'
  | 'browser'
  | 'notes'
  | 'gallery';

export function App() {
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('story');
  const [storyStage, setStoryStage] = useState<StoryStage>('table');
  const [storyRunKey, setStoryRunKey] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    soundFx.setMuted(next);
  };

  const handlePickUpPhone = () => {
    if (storyStage !== 'table') return;
    soundFx.playPickupChime();
    setStoryStage('lockscreen');
  };

  const handleReplayStory = () => {
    setStoryRunKey((k) => k + 1);
    setStoryStage('table');
    setActiveScreen('story');
  };

  const handleOpenApp = (appId: AppId) => {
    if (appId === 'food') {
      setActiveScreen('food');
    } else if (appId === 'music') {
      setActiveScreen('music');
    } else if (appId === 'browser') {
      setActiveScreen('browser');
    } else if (appId === 'notes') {
      setActiveScreen('notes');
    } else if (appId === 'gallery') {
      setActiveScreen('gallery');
    }
  };

  const isOnTable = activeScreen === 'story' && storyStage === 'table';
  const isDarkStatusBar = true;

  const statusBarTime =
    activeScreen === 'story' &&
    (storyStage === 'table' || storyStage === 'lockscreen')
      ? STORY_CONFIG.lockScreen.time
      : PHONE_CONFIG.statusBarTime;

  return (
    <DeskScene
      isOnTable={isOnTable}
      isMuted={isMuted}
      onToggleMute={handleToggleMute}
      showReplayButton={
        activeScreen === 'home' ||
        (activeScreen === 'story' && storyStage !== 'table')
      }
      onReplayStory={handleReplayStory}
    >
      {/* Opening narrative text above the vibrating phone */}
      <AnimatePresence>
        {isOnTable && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14, scale: 0.96 }}
            transition={{ duration: 0.45 }}
            style={{
              textAlign: 'center',
              maxWidth: '340px',
              padding: '0 12px',
              marginBottom: '8px',
              zIndex: 25,
            }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(24px, 6.2vw, 31px)',
                lineHeight: 1.15,
                margin: '0 0 8px',
                color: '#ffffff',
                textShadow: '0 6px 24px rgba(0, 0, 0, 0.45)',
              }}
            >
              {STORY_CONFIG.intro.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              style={{
                margin: '0 0 12px',
                fontSize: '14px',
                lineHeight: 1.45,
                color: '#cdc4e8',
              }}
            >
              {STORY_CONFIG.intro.subtext}
            </motion.p>

            <motion.button
              type="button"
              onClick={handlePickUpPhone}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '8px 16px',
                borderRadius: '999px',
                background: 'rgba(20, 15, 34, 0.88)',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 10px 24px rgba(255, 92, 138, 0.28)',
                border: '1.5px solid rgba(255, 133, 169, 0.6)',
                fontFamily: 'var(--font-display)',
                fontSize: '13px',
                fontWeight: 600,
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
              }}
            >
              <span>📳</span>
              <span>{STORY_CONFIG.intro.tapPrompt}</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <PhoneShell
        statusBarTime={statusBarTime}
        isOnTable={isOnTable}
        isDarkStatusBar={isDarkStatusBar}
        onTapTablePhone={handlePickUpPhone}
      >
        {activeScreen === 'story' && (
          <StoryScreen
            key={storyRunKey}
            config={STORY_CONFIG}
            stage={storyStage}
            onStageChange={setStoryStage}
            onCompleteStory={() => setActiveScreen('home')}
          />
        )}

        {activeScreen === 'home' && (
          <HomeScreen
            config={PHONE_CONFIG}
            onReplayStory={handleReplayStory}
            onOpenApp={handleOpenApp}
          />
        )}

        {activeScreen === 'food' && (
          <FoodAppScreen
            config={FOOD_CONFIG}
            onBackHome={() => setActiveScreen('home')}
          />
        )}

        {activeScreen === 'music' && (
          <MusicAppScreen
            config={MUSIC_CONFIG}
            onBackHome={() => setActiveScreen('home')}
          />
        )}

        {activeScreen === 'browser' && (
          <BrowserAppScreen
            config={BROWSER_CONFIG}
            onBackHome={() => setActiveScreen('home')}
          />
        )}

        {activeScreen === 'notes' && (
          <NotesAppScreen
            config={NOTES_CONFIG}
            onBackHome={() => setActiveScreen('home')}
          />
        )}

        {activeScreen === 'gallery' && (
          <GalleryAppScreen
            config={GALLERY_CONFIG}
            onBackHome={() => setActiveScreen('home')}
          />
        )}
      </PhoneShell>
    </DeskScene>
  );
}

export default App;
