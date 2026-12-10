export type AudioKind = 'song' | 'voice_note';

export interface AudioTrack {
  id: string;
  kind: AudioKind;
  title: string;
  subtitle: string;
  audioSrc: string;
  /** Optional custom thumbnail path (e.g. '/music/thumbnails/my_art.jpg'). Falls back to a sound-icon artwork when omitted. */
  thumbnailSrc?: string;
  /** Accent gradient for dummy artwork when thumbnailSrc is not set. */
  accentGradient?: string;
}

export interface MusicAppConfig {
  appName: string;
  headerSubtitle: string;
  songsSectionTitle: string;
  notesSectionTitle: string;
  tracks: AudioTrack[];
}

