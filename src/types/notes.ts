export interface NoteEntry {
  id: string;
  title: string;
  /** ISO date string (YYYY-MM-DD) used for chronological sorting. */
  isoDate: string;
  /** Human-readable date label displayed on the note & paper sheet. */
  displayDate: string;
  body: string;
  /** Optional small tag/mood pill. */
  tag?: string;
  /** True for notes added by the user during the current session (not persisted). */
  isUserCreated?: boolean;
}

export interface NotesAppConfig {
  appName: string;
  subtitle: string;
  notes: NoteEntry[];
}

