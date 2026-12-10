export type AppId =
  | 'story'
  | 'gallery'
  | 'music'
  | 'notes'
  | 'browser'
  | 'food';

export type StoryStage =
  | 'table'
  | 'lockscreen'
  | 'chat_pre_reel'
  | 'reel_playing'
  | 'chat_reply_prompt'
  | 'chat_alternate_timeline'
  | 'chat_playing_flow'
  | 'chat_done'
  | 'transition';

export interface ScriptedMessage {
  id: string;
  sender: 'utsav' | 'her';
  text: string;
  /** Optional date divider displayed above this message (e.g. '18 Sept • 2:04 AM'). */
  dateDivider?: string;
  /** Delay in ms before this message appears (typing indicator shows during delay for 'utsav'). */
  delayMs?: number;
  /** Optional small emoji reaction badge on the bubble. */
  reaction?: string;
}

export interface ReplyChoice {
  id: string;
  label: string;
  emoji?: string;
  /** Messages that play out in sequence after she taps this reply. */
  followUpFlow: ScriptedMessage[];
}

export interface AlternateTimelineCopy {
  buttonLabel: string;
  eyebrow: string;
  title: string;
  body: string;
  retryCta: string;
}

export interface StoryConfig {
  intro: {
    headline: string;
    subtext: string;
    tapPrompt: string;
  };
  lockScreen: {
    time: string;
    date: string;
    appLabel: string;
    notificationTitle: string;
    notificationBody: string;
    notificationTime: string;
    tapHint: string;
  };
  chatHeader: {
    displayName: string;
    handle: string;
    avatarInitials: string;
    avatarGradient: string;
    statusText: string;
  };
  /** Optional messages shown above the reel before she taps to watch it. */
  preReelMessages: ScriptedMessage[];
  /** Optional date divider displayed right above the reel. */
  reelDateDivider?: string;
  reel: {
    videoSrc: string;
    senderLabel: string;
    caption: string;
    audioLabel: string;
    tapToWatchLabel: string;
    watchedBadgeLabel: string;
  };
  replyPromptLabel: string;
  alternateTimeline: AlternateTimelineCopy;
  replyChoices: ReplyChoice[];
  endingCard: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
  };
}

export interface AppShortcut {
  id: AppId;
  name: string;
  subtitle: string;
  emoji: string;
  gradient: string;
  badge?: string;
  status: 'ready' | 'coming_soon';
}

export interface PhoneConfig {
  deviceOwnerLabel: string;
  statusBarTime: string;
  homeGreetingTitle: string;
  homeGreetingSubtitle: string;
  apps: AppShortcut[];
}

