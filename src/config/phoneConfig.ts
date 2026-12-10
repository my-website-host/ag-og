import type { PhoneConfig } from '../types/app';

/**
 * General phone shell & home screen configuration.
 * Customize names, greetings, and app labels here.
 */
export const PHONE_CONFIG: PhoneConfig = {
  deviceOwnerLabel: "utsav's phone",
  statusBarTime: '11:44',
  homeGreetingTitle: 'Welcome inside ☀️',
  homeGreetingSubtitle: 'Battery down ho jayegi, jaldi se dekhle sab 😂🥱',
  apps: [
    {
      id: 'gallery',
      name: 'Gallery',
      subtitle: 'Photos, chat SS & random clips',
      emoji: '📸',
      gradient: 'linear-gradient(135deg, #ff7eb3 0%, #ff758c 100%)',
      status: 'ready',
    },
    {
      id: 'music',
      name: 'Music & Notes',
      subtitle: 'Fav songs & 11 voice notes',
      emoji: '🎧',
      gradient: 'linear-gradient(135deg, #845ec2 0%, #d65db1 100%)',
      status: 'ready',
    },
    {
      id: 'notes',
      name: 'Notes',
      subtitle: 'Things noticed & little memories',
      emoji: '📝',
      gradient: 'linear-gradient(135deg, #ffc75f 0%, #ff9671 100%)',
      status: 'ready',
    },
    {
      id: 'browser',
      name: 'Browser',
      subtitle: 'Specific late-night searches',
      emoji: '🔍',
      gradient: 'linear-gradient(135deg, #4d96ff 0%, #6bc5d2 100%)',
      status: 'ready',
    },
    {
      id: 'food',
      name: 'Cravings',
      subtitle: 'Momos, dosa, kitkat & more',
      emoji: '🥟',
      gradient: 'linear-gradient(135deg, #ff6b6b 0%, #f9a826 100%)',
      status: 'ready',
    },
    {
      id: 'story',
      name: 'First Reel',
      subtitle: 'Replay how it all started',
      emoji: '🎬',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      status: 'ready',
    },
  ],
};

