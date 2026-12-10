export interface SearchResultCard {
  id: string;
  sourceLabel: string;
  title: string;
  points: string[];
  badge?: string;
}

export interface PreSearchEntry {
  id: string;
  query: string;
  timestampLabel: string;
  /** Keywords for matching if she types a similar query manually. */
  keywords: string[];
  featuredAnswerTitle: string;
  featuredAnswerSubtitle?: string;
  results: SearchResultCard[];
}

export interface BrowserAppConfig {
  browserName: string;
  searchPlaceholder: string;
  historySectionTitle: string;
  customQueryRoastTitle: string;
  customQueryRoastSubtitle: string;
  customQueryRoastCta: string;
  preSearches: PreSearchEntry[];
}

