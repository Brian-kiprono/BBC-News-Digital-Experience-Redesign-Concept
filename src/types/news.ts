export type CategoryId =
  | 'home'
  | 'news'
  | 'world'
  | 'uk'
  | 'africa'
  | 'asia'
  | 'europe'
  | 'middle-east'
  | 'us-canada'
  | 'latin-america'
  | 'australia'
  | 'business'
  | 'innovation'
  | 'culture'
  | 'sport'
  | 'earth'
  | 'video'
  | 'live'
  | 'verify'
  | 'indepth'
  | 'pictures';

export type RegionId =
  | 'uk'
  | 'africa'
  | 'asia'
  | 'europe'
  | 'middle-east'
  | 'us-canada'
  | 'latin-america'
  | 'australia'
  | 'global';

export type VisualPlateType =
  | 'photo-north-sea'
  | 'photo-nairobi'
  | 'photo-westminster'
  | 'plate-semiconductor'
  | 'plate-observatory'
  | 'plate-symphony'
  | 'plate-stadium'
  | 'plate-maritime'
  | 'plate-markets'
  | 'plate-lagos-market'
  | 'plate-kelp-coast'
  | 'plate-desalination'
  | 'plate-lunar-laser'
  | 'plate-coral-reef';

export interface Author {
  id: string;
  name: string;
  role: string;
  location: string;
  bio: string;
  initials: string;
}

export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
}

export interface TimelineStep {
  year: string;
  title: string;
  detail: string;
}

export interface DataPoint {
  label: string;
  value: number;
  secondary?: number;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  summary: string;
  kicker: string;
  category: CategoryId;
  secondaryCategories?: CategoryId[];
  region: RegionId;
  locationLabel: string;
  authorId: string;
  publishedAt: string; // ISO string or display timestamp
  relativeTime: string;
  updatedAt?: string;
  readingTimeMin: number;
  imageUrl?: string;
  visualPlate: VisualPlateType;
  imageCaption: string;
  imageCredit: string;
  format: 'lead' | 'feature' | 'analysis' | 'indepth' | 'explainer' | 'dispatch' | 'video-report';
  isBreaking?: boolean;
  isEditorPick?: boolean;
  pullQuote?: {
    quote: string;
    attribution: string;
  };
  keyPoints: string[];
  sections: ArticleSection[];
  timeline?: TimelineStep[];
  chartData?: {
    title: string;
    unit: string;
    source: string;
    points: DataPoint[];
  };
  relatedIds: string[];
}

export type LiveUpdateStatus = 'Confirmed' | 'Developing' | 'Analysis';

export interface LiveUpdate {
  id: string;
  timestamp: string;
  title: string;
  body: string;
  status: LiveUpdateStatus;
  reporter?: string;
  location?: string;
  isKeyEvent?: boolean;
  visualPlate?: VisualPlateType;
  imageUrl?: string;
  imageCaption?: string;
}

export interface LiveStream {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  location: string;
  category: CategoryId;
  visualPlate: VisualPlateType;
  imageUrl?: string;
  keyDevelopments: string[];
  updates: LiveUpdate[];
}

export interface VideoItem {
  id: string;
  title: string;
  summary: string;
  category: 'News Report' | 'Documentary' | 'Explainer' | 'Visual Journalism';
  topic: CategoryId;
  durationSec: number;
  durationLabel: string;
  publishedLabel: string;
  location: string;
  visualPlate: VisualPlateType;
  imageUrl?: string;
  captions: { time: number; text: string }[];
}

export interface AudioEpisode {
  id: string;
  series: string;
  title: string;
  summary: string;
  durationSec: number;
  durationLabel: string;
  publishedLabel: string;
  host: string;
  transcriptSnippet: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  location: string;
  caption: string;
  photographer: string;
  visualPlate: VisualPlateType;
  imageUrl?: string;
}

export interface VerifyCase {
  id: string;
  title: string;
  verdict: 'Verified' | 'Needs Context' | 'Unverified';
  method: 'Geolocation' | 'Satellite Imagery' | 'Open-Source Data' | 'Audio Forensics';
  summary: string;
  publishedLabel: string;
  coordinates?: string;
  sunAzimuth?: string;
  visualPlate: VisualPlateType;
  evidenceSteps: {
    step: string;
    finding: string;
    sourceType: string;
  }[];
  beforeLabel: string;
  afterLabel: string;
}

export interface MarketMetric {
  symbol: string;
  name: string;
  value: string;
  change: string;
  isPositive: boolean;
}

export interface SportFixture {
  id: string;
  competition: string;
  homeOrEvent: string;
  awayOrDetail: string;
  scoreOrResult: string;
  status: string;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  fontSize: 'sm' | 'md' | 'lg';
  preferredRegion: RegionId;
  preferredCategories: CategoryId[];
  notificationsEnabled: boolean;
  breakingAlertsOnly: boolean;
  demoAccountName: string;
}

export type AppView =
  | { type: 'home' }
  | { type: 'category'; category: CategoryId }
  | { type: 'article'; articleId: string }
  | { type: 'live'; streamId?: string }
  | { type: 'video'; videoId?: string }
  | { type: 'verify'; caseId?: string }
  | { type: 'search'; query: string }
  | { type: 'account'; tab: 'saved' | 'history' | 'preferences' };
