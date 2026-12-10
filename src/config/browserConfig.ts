import type { BrowserAppConfig } from '../types/browser';

/**
 * Edit pre-searches, results, and the custom-query roast message here!
 */
export const BROWSER_CONFIG: BrowserAppConfig = {
  browserName: 'UtsavBrowse',
  searchPlaceholder: 'Search Google or type a question...',
  historySectionTitle: 'Recent Searches',
  customQueryRoastTitle: 'Open google itself dumbo, this is not real :(',
  customQueryRoastSubtitle:
    'Try tapping one of the actual late-night searches below instead.',
  customQueryRoastCta: 'Back to Recent Searches',

  preSearches: [
    {
      id: 'ragebait',
      query: 'How to ragebait your best friend',
      timestampLabel: '1:18 AM',
      keywords: ['ragebait', 'annoy', 'roast', 'gawaar'],
      featuredAnswerTitle: 'Top Verified Ragebait Tactics',
      featuredAnswerSubtitle: '100% success rate • tested personally',
      results: [
        {
          id: 'rb-1',
          sourceLabel: 'bestie-playbook.in • Guide',
          title: '3 foolproof ways to ragebait her instantly',
          badge: 'Top Answer',
          points: [
            'Reply on a completely different app than the one she messaged you on.',
            'Roast her at every possible point without breaking character.',
            'Casually call her "gawaar" mid-conversation.',
          ],
        },
      ],
    },
    {
      id: 'make-happy',
      query: 'How to make her happy',
      timestampLabel: '12:45 AM',
      keywords: ['happy', 'mood', 'cheer'],
      featuredAnswerTitle: 'Guaranteed Mood Lifters',
      featuredAnswerSubtitle: 'Zero overthinking required',
      results: [
        {
          id: 'mh-1',
          sourceLabel: 'comfort-guide.org',
          title: 'Emergency checklist when she needs a smile',
          badge: 'Works Every Time',
          points: [
            'Take her to the dosa place (specifically the ₹100 clg dosa).',
            'Buy her iced candy immediately.',
          ],
        },
      ],
    },
    {
      id: 'makhana',
      query: 'Who tf likes Makhana?',
      timestampLabel: '11:52 PM',
      keywords: ['makhana', 'tasteless'],
      featuredAnswerTitle: 'Unpopular Opinion Confirmed',
      results: [
        {
          id: 'mk-1',
          sourceLabel: 'food-facts.in',
          title: 'Scientific consensus on Makhana',
          badge: 'Fact Check',
          points: ['Agree on this, they are so tasteless.'],
        },
      ],
    },
    {
      id: 'appreciation',
      query: 'How to react when your best friend appreciates you?',
      timestampLabel: '2:04 AM',
      keywords: ['react', 'appreciate', 'appreciates', 'compliment'],
      featuredAnswerTitle: 'No Clear Manual Found',
      results: [
        {
          id: 'ap-1',
          sourceLabel: 'awkward-humans.com',
          title: 'Handling unexpected appreciation',
          points: ['Even I don’t know, just smile maybe?'],
        },
      ],
    },
    {
      id: 'emoji',
      query: 'Which is the best emoji to express happiness?',
      timestampLabel: '1:40 AM',
      keywords: ['emoji', 'happiness', 'express'],
      featuredAnswerTitle: '🙂',
      featuredAnswerSubtitle: 'Undisputed champion',
      results: [
        {
          id: 'em-1',
          sourceLabel: 'emoji-council.org',
          title: 'Official verdict on peak happiness emoji',
          badge: 'Legit',
          points: ['🙂 this one legit.'],
        },
      ],
    },
    {
      id: 'slap-phone',
      query: 'How to slap your best friend through their phone?',
      timestampLabel: '2:19 AM',
      keywords: ['slap', 'hit', 'punch', 'through phone'],
      featuredAnswerTitle: 'Hardware Limitation Detected',
      featuredAnswerSubtitle: 'Scientists are still working on Wi-Fi chappal delivery',
      results: [
        {
          id: 'sp-1',
          sourceLabel: 'wireless-violence.in • Tech Support',
          title: '3 temporary workarounds until remote slapping is invented',
          badge: 'Verified',
          points: [
            'Reply with a single dry "ok." and watch them overthink for 45 minutes.',
            'Leave their 6-paragraph rant on seen, then send a completely unrelated reel.',
            'Keep a track of slaps and deliver with interest next time you meet.',
          ],
        },
      ],
    },
  ],
};

