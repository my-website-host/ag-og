import type { GalleryAppConfig, GalleryFolderId } from '../types/gallery';

function mediaUrl(folder: GalleryFolderId, filename: string): string {
  return `/gallery/${folder}/${encodeURIComponent(filename)}`;
}

function ytEmbedUrl(youtubeId: string): string {
  return `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`;
}

/**
 * Edit gallery folders, captions, YouTube embeds, and linked items here!
 * Local files live in `assets/gallery/{photos,screenshots,videos}`.
 */
export const GALLERY_CONFIG: GalleryAppConfig = {
  appName: 'Gallery',
  subtitle: 'Photos, chat screenshots & random clips',

  folders: [
    {
      id: 'photos',
      name: 'Photos',
      subtitle: 'Snaps & random moments',
    },
    {
      id: 'screenshots',
      name: 'Screenshots',
      subtitle: 'Chats & little receipts',
    },
    {
      id: 'videos',
      name: 'Videos',
      subtitle: 'Personal clips',
    },
    {
      id: 'youtube',
      name: 'YouTube',
      subtitle: 'Show clips & shorts',
    },
  ],

  items: [
    // --- Photos ---
    {
      id: 'photo-her-story',
      folder: 'photos',
      type: 'image',
      src: mediaUrl('photos', 'her_story.jpeg'),
      caption: 'Insta Story Pic',
    },
    {
      id: 'photo-snap',
      folder: 'photos',
      type: 'image',
      src: mediaUrl('photos', 'snap.jpeg'),
      caption: 'Bhav Bhav 🐶',
    },
    {
      id: 'photo-wa-1',
      folder: 'photos',
      type: 'image',
      src: mediaUrl('photos', 'WhatsApp Image 2026-12-10 at 1.40.51 AM.jpeg'),
    },
    {
      id: 'photo-wa-2',
      folder: 'photos',
      type: 'image',
      src: mediaUrl('photos', 'WhatsApp Image 2026-12-10 at 1.40.51 AM (1).jpeg'),
    },
    {
      id: 'photo-wa-3',
      folder: 'photos',
      type: 'image',
      src: mediaUrl('photos', 'WhatsApp Image 2026-12-10 at 1.40.51 AM (2).jpeg'),
    },

    // --- Screenshots (her_bsf_1 + her_bsf_2 are linked together) ---
    {
      id: 'ss-bsf-1',
      folder: 'screenshots',
      type: 'image',
      src: mediaUrl('screenshots', 'her_bsf_1.jpeg'),
      caption: 'Her bsf (Part 1)',
      linkedGroupId: 'her-bsf-pair',
      linkedLabel: 'Part 1 of 2',
    },
    {
      id: 'ss-bsf-2',
      folder: 'screenshots',
      type: 'image',
      src: mediaUrl('screenshots', 'her_bsf_2.jpeg'),
      caption: 'Her bsf (Part 2)',
      linkedGroupId: 'her-bsf-pair',
      linkedLabel: 'Part 2 of 2',
    },
    {
      id: 'ss-gudda',
      folder: 'screenshots',
      type: 'image',
      src: mediaUrl('screenshots', 'Gudda_chala_gaya.jpeg'),
      caption: 'Gudda firse chala gaya',
    },
    {
      id: 'ss-efforts',
      folder: 'screenshots',
      type: 'image',
      src: mediaUrl('screenshots', 'her_will_to_show_efforts.jpeg'),
      caption: 'Her will to show efforts',
    },
    {
      id: 'ss-described-me',
      folder: 'screenshots',
      type: 'image',
      src: mediaUrl('screenshots', 'she_described_me.jpeg'),
      caption: 'She described me',
    },
    {
      id: 'ss-zepto',
      folder: 'screenshots',
      type: 'image',
      src: mediaUrl('screenshots', 'zepto_order.jpeg'),
      caption: 'Zepto order',
    },
    {
      id: 'ss-gift',
      folder: 'screenshots',
      type: 'image',
      src: mediaUrl('screenshots', 'mere_liye_efforts.jpeg'),
      caption: 'MERE liye Efforts!!',
    },

    // --- Local Videos ---
    {
      id: 'vid-flowers',
      folder: 'videos',
      type: 'video',
      src: mediaUrl('videos', 'explaining_flowers.mp4'),
      caption: 'Explaining flowers',
    },
    {
      id: 'vid-oily-hair',
      folder: 'videos',
      type: 'video',
      src: mediaUrl('videos', 'oily_hair_ka_gussa.mp4'),
      caption: 'Oily hair ka gussa',
    },
    {
      id: 'vid-shaadi',
      folder: 'videos',
      type: 'video',
      src: mediaUrl('videos', 'random_shaadi_clip.mp4'),
      caption: 'Random shaadi clip',
    },

    // --- YouTube Clips & Shorts ---
    {
      id: 'yt-friends',
      folder: 'youtube',
      type: 'youtube',
      youtubeId: 'AzmtGPO2obY',
      src: ytEmbedUrl('AzmtGPO2obY'),
      aspectRatio: '16/9',
      caption: 'Friends — Chandler in New York',
    },
    {
      id: 'yt-barney',
      folder: 'youtube',
      type: 'youtube',
      youtubeId: 'kF3p2niZcDU',
      src: ytEmbedUrl('kF3p2niZcDU'),
      aspectRatio: '9/16',
      caption: 'HIMYM — Life is better with true friends',
    },
    {
      id: 'yt-bbt',
      folder: 'youtube',
      type: 'youtube',
      youtubeId: 'DcAtWn9uBlc',
      src: ytEmbedUrl('DcAtWn9uBlc'),
      aspectRatio: '9/16',
      caption: 'TBBT — Sheldon & Leonard Best Friends',
    },
  ],
};
