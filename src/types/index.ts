// ============================================================
// Core Types for AI Content Brainstorming App
// ============================================================

/** AI-generated content from OpenAI */
export interface AIContent {
  titles: string[];
  hooks: string[];
  outlines: VideoOutline[];
}

export interface VideoOutline {
  title: string;
  sections: string[];
}

/** YouTube video data from Data API v3 */
export interface YouTubeVideo {
  id: string;
  title: string;
  thumbnail: string;
  channelName: string;
  channelId: string;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  publishedAt: string;
  description: string;
  duration?: string;
  tags?: string[];
}

/** Sort options for video list */
export type SortOption = 'views' | 'recency' | 'engagement' | 'likes';

/** Search state for the app */
export interface SearchState {
  topic: string;
  isLoading: boolean;
  error: string | null;
  aiContent: AIContent | null;
  videos: YouTubeVideo[];
  sortBy: SortOption;
  hasSearched: boolean;
}

/** Saved idea item */
export interface SavedIdea {
  id: string;
  type: 'title' | 'hook' | 'outline';
  content: string;
  topic: string;
  savedAt: string;
  notes?: string;
}

/** API response shapes */
export interface GenerateAPIResponse {
  success: boolean;
  data?: AIContent;
  error?: string;
}

export interface YouTubeAPIResponse {
  success: boolean;
  data?: YouTubeVideo[];
  error?: string;
  nextPageToken?: string;
}

/** For the OpenAI prompt result parsing */
export interface RawAIResponse {
  titles: string[];
  hooks: string[];
  outlines: VideoOutline[];
}
