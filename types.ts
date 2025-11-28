export interface Emotion {
  id: string;
  label: string;
  emoji: string;
  color: string;
}

export interface GenerationResult {
  imageUrl: string | null;
  quote: string | null;
}

export interface HistoryItem extends GenerationResult {
  id: string;
  timestamp: number;
  emotions: Emotion[];
}