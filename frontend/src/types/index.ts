export type Genre =
  | "Fantasy"
  | "Sci-Fi"
  | "Mystery"
  | "Romance"
  | "Horror"
  | "Adventure"
  | "Thriller"
  | "Historical"
  | "Comedy"
  | "Drama";

export interface Chapter {
  id: number;
  story_id: number;
  chapter_number: number;
  chapter_title: string;
  content: string;
  is_ending: boolean;
  regeneration_count: number;
}

export interface Story {
  id: number;
  title: string;
  genre: Genre;
  character_name: string;
  character_description: string;
  setting: string;
  model_used: string;
  total_chapters: number;
  chapters: Chapter[];
  created_at: string;
}

export interface GenerateFormValues {
  genre: Genre;
  character_name: string;
  character_description: string;
  setting: string;
  num_chapters: number;
  model: string;
}

export interface RegenerateTarget {
  section: string;
  label: string;
}

export interface ModelOption {
  value: string;
  label: string;
}

export const AVAILABLE_MODELS: ModelOption[] = [
  { value: "claude-3-5-sonnet-20241022", label: "Claude 3.5 Sonnet" },
  { value: "claude-3-haiku-20240307", label: "Claude 3 Haiku" },
  { value: "gpt-4o", label: "GPT-4o" },
];

export const GENRES: Genre[] = [
  "Fantasy",
  "Sci-Fi",
  "Mystery",
  "Romance",
  "Horror",
  "Adventure",
  "Thriller",
  "Historical",
  "Comedy",
  "Drama",
];

export const GENRE_EMOJI: Record<Genre, string> = {
  Fantasy: "🧙",
  "Sci-Fi": "🚀",
  Mystery: "🔍",
  Romance: "💕",
  Horror: "👻",
  Adventure: "⚔️",
  Thriller: "🕵️",
  Historical: "🏛️",
  Comedy: "😂",
  Drama: "🎭",
};
