export type GalleryFolderId = 'photos' | 'screenshots' | 'videos' | 'youtube';

export type GalleryMediaType = 'image' | 'video' | 'youtube';

export interface GalleryItem {
  id: string;
  folder: GalleryFolderId;
  type: GalleryMediaType;
  src: string;
  /** YouTube video ID when type === 'youtube'. */
  youtubeId?: string;
  /** Natural aspect ratio for embedded videos ('16/9' or '9/16'). */
  aspectRatio?: '16/9' | '9/16';
  /** Optional caption shown below the item. Omit when filename is non-meaningful. */
  caption?: string;
  /** Shared group key for linked items (e.g. 'her-bsf-pair') so they appear linked together. */
  linkedGroupId?: string;
  /** Optional part badge for linked items (e.g. 'Part 1 of 2'). */
  linkedLabel?: string;
}

export interface GalleryFolder {
  id: GalleryFolderId;
  name: string;
  subtitle: string;
}

export interface GalleryAppConfig {
  appName: string;
  subtitle: string;
  folders: GalleryFolder[];
  items: GalleryItem[];
}
