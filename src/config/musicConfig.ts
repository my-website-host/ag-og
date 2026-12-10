import type { MusicAppConfig } from '../types/music';

/**
 * Edit track titles, subtitles, and optional thumbnailSrc paths here!
 * Audio files are served from `assets/music/*` (as `/music/*`).
 */
export const MUSIC_CONFIG: MusicAppConfig = {
  appName: 'Soundbox',
  headerSubtitle: 'Her favorite songs & unhinged voice notes',
  songsSectionTitle: 'Favorite Songs',
  notesSectionTitle: 'Voice Notes',

  tracks: [
    // --- Favorite Songs ---
    {
      id: 'song-kaahe-mose',
      kind: 'song',
      title: 'Kaahe Mose',
      subtitle: 'One of her all-time favorites',
      audioSrc: '/music/kaha_moose.mp3',
      accentGradient: 'linear-gradient(135deg, #ff5c8a 0%, #ff856d 100%)',
    },
    {
      id: 'song-mera-piya',
      kind: 'song',
      title: 'Mera Piya Ghar Aya',
      subtitle: 'Coke Studio • Pure soul',
      audioSrc: '/music/piya_ghar.mp3',
      accentGradient: 'linear-gradient(135deg, #845ec2 0%, #d65db1 100%)',
    },

    // --- Voice Notes (11 notes — customize titles & thumbnailSrc anytime) ---
    {
      id: 'vn-just-uthi',
      kind: 'voice_note',
      title: 'Neend vali Agrima 😴',
      subtitle: 'Sleepy morning voice note',
      audioSrc: '/music/audio-notes/Just_uthi_he.opus',
      accentGradient: 'linear-gradient(135deg, #4d96ff 0%, #6bc5d2 100%)',
    },
    {
      id: 'vn-abhi-niklenge',
      kind: 'voice_note',
      title: 'Abhi Niklengeeeee ⏰',
      subtitle: 'Classic "on the way" energy',
      audioSrc: '/music/audio-notes/abhi_niklengeee.opus',
      accentGradient: 'linear-gradient(135deg, #ff7eb3 0%, #ff758c 100%)',
    },
    {
      id: 'vn-bhukkad-spaghetti',
      kind: 'voice_note',
      title: 'Shaadi me thoosne gayi he 🍝',
      subtitle: 'Food priorities first',
      audioSrc: '/music/audio-notes/bhukkad_spaghetti.opus',
      accentGradient: 'linear-gradient(135deg, #ff6b6b 0%, #f9a826 100%)',
    },
    {
      id: 'vn-chotu-on-duty',
      kind: 'voice_note',
      title: 'Chotu On Duty',
      subtitle: 'Reporting live',
      audioSrc: '/music/audio-notes/chotu_on_duty.opus',
      accentGradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    },
    {
      id: 'vn-clumsy-gate',
      kind: 'voice_note',
      title: 'Gate tak nai khola jaa rhaa',
      subtitle: 'Gate lore moment',
      audioSrc: '/music/audio-notes/clumsy_af_gate.opus',
      accentGradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    },
    {
      id: 'vn-formality-mimic',
      kind: 'voice_note',
      title: 'Aaiye Aaiye, Bethiye',
      subtitle: 'Full acting mode',
      audioSrc: '/music/audio-notes/fomality_mimic.opus',
      accentGradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    {
      id: 'vn-forty-five',
      kind: 'voice_note',
      title: 'Baccha explaining travel time 👶',
      subtitle: 'This is peak comedy',
      audioSrc: '/music/audio-notes/forty_five_minates.opus',
      accentGradient: 'linear-gradient(135deg, #5ee7df 0%, #b490ca 100%)',
    },
    {
      id: 'vn-kt',
      kind: 'voice_note',
      title: 'Knowledge Transfer',
      subtitle: 'Very serious KT session',
      audioSrc: '/music/audio-notes/knowledge_transfer.opus',
      accentGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      id: 'vn-note-bakwas',
      kind: 'voice_note',
      title: 'Note Pr Bakwas',
      subtitle: 'Pure unfiltered bakwas',
      audioSrc: '/music/audio-notes/note_pr_bakwas.opus',
      accentGradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    },
    {
      id: 'vn-offer-letter',
      kind: 'voice_note',
      title: 'Pehli Internship ki Khushiii 🎉',
      subtitle: 'Big milestone energy',
      audioSrc: '/music/audio-notes/offer_letter.opus',
      accentGradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    },
    {
      id: 'vn-rotlo-odo',
      kind: 'voice_note',
      title: 'Gujarati Food Discussion',
      subtitle: 'Well tried :)',
      audioSrc: '/music/audio-notes/rotlo_odo.opus',
      accentGradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    },
  ],
};

