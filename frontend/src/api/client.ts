import axios from "axios";
import type { GenerateFormValues, Story } from "../types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "",
});

export interface GenerateStoryPayload extends GenerateFormValues {}

export interface RegeneratePayload {
  story_id: number;
  section: string;
  model?: string;
}

export interface StoryListItem {
  id: number;
  title: string;
  genre: string;
  character_name: string;
  setting: string;
  total_chapters: number;
  created_at: string;
}

export async function generateStory(payload: GenerateStoryPayload): Promise<Story> {
  const { data } = await api.post<Story>("/api/generate/story", payload);
  return data;
}

export async function regenerateSection(payload: RegeneratePayload): Promise<Story> {
  const { data } = await api.post<Story>("/api/generate/regenerate", payload);
  return data;
}

export async function listStories(): Promise<StoryListItem[]> {
  const { data } = await api.get<StoryListItem[]>("/api/stories/");
  return data;
}

export async function getStory(id: number): Promise<Story> {
  const { data } = await api.get<Story>(`/api/stories/${id}`);
  return data;
}

export async function deleteStory(id: number): Promise<void> {
  await api.delete(`/api/stories/${id}`);
}
