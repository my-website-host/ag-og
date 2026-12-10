import type { StoryConfig } from '../types/app';

/**
 * Edit everything in this file to customize the opening story!
 * Media paths are relative to the `assets/` folder (served at `/`).
 */
export const STORY_CONFIG: StoryConfig = {
  intro: {
    headline: 'On a completely random Tuesday...',
    subtext: 'your phone suddenly started buzzing on its own.',
    tapPrompt: 'Tap the phone to pick it up',
  },

  lockScreen: {
    time: '14:23',
    date: '24 October',
    appLabel: 'MESSAGES',
    notificationTitle: 'utsav sent you a reel',
    notificationBody: 'Tap to open chat and see what this is about',
    notificationTime: 'now',
    tapHint: 'Tap notification to open',
  },

  chatHeader: {
    displayName: 'utsav',
    handle: 'utsavmshah',
    avatarInitials: 'U',
    avatarGradient: 'linear-gradient(135deg, #ff6b8b 0%, #ff9f43 100%)',
    statusText: 'Active now',
  },

  preReelMessages: [
    {
      id: 'bday-wish',
      sender: 'utsav',
      dateDivider: '18 Sept • 2:04 AM',
      text: 'Belated happy birthday!! 🎉',
    },
    {
      id: 'bday-reply',
      sender: 'her',
      text: 'Thank you!!',
    },
  ],

  reelDateDivider: '24 Oct',

  reel: {
    videoSrc: '/initial_screen/first_reel.mp4',
    senderLabel: 'Reel from utsav',
    caption: 'Literally saw this and sent it without overthinking ✨',
    audioLabel: 'Original Audio • Tap to play with sound',
    tapToWatchLabel: 'Tap to watch reel',
    watchedBadgeLabel: 'Watched ✓',
  },

  replyPromptLabel: 'What do you do?',

  alternateTimeline: {
    buttonLabel: '❤️ Just react to the reel',
    eyebrow: 'ALTERNATE TIMELINE',
    title: 'Wait… what if you had only reacted?',
    body: 'Honestly, if you had just dropped a reaction and left it there, I probably wouldn’t be sending you this gift right now—we might’ve just stayed "happy birthday" mutuals forever 😭',
    retryCta: 'Go back & reply instead',
  },

  replyChoices: [
    {
      id: 'reply-iconic',
      label:
        '💬 Ye to bahot real ho gaya 🫠 (I wanted to put your exact message here but I lost it in our chat history 😭)',
      emoji: '💬',
      followUpFlow: [
        {
          id: 'end-1',
          sender: 'utsav',
          text: 'And that one random reply turned into everything inside this phone. Ready to look around?',
          delayMs: 1100,
        },
      ],
    },
  ],

  endingCard: {
    eyebrow: 'CHAPTER ONE COMPLETE',
    title: 'One random reel, one reply.',
    subtitle: 'And somehow it turned into a whole little universe inside this phone.',
    ctaLabel: 'Step into the phone ✨',
  },
};
