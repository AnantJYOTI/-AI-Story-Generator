import { create } from "zustand";
import type { GenerateFormValues, Story } from "../types";

interface StoryState {
  currentStory: Story | null;
  isGenerating: boolean;
  generatingSection: string | null;
  savedStories: Story[];
  formValues: GenerateFormValues;
  setCurrentStory: (story: Story | null) => void;
  setIsGenerating: (value: boolean) => void;
  setGeneratingSection: (section: string | null) => void;
  setSavedStories: (stories: Story[]) => void;
  setFormValues: (values: Partial<GenerateFormValues>) => void;
  updateStorySection: (story: Story) => void;
  clearStory: () => void;
}

const defaultFormValues: GenerateFormValues = {
  genre: "Fantasy",
  character_name: "",
  character_description: "",
  setting: "",
  num_chapters: 3,
  model: "claude-3-5-sonnet-20241022",
};

export const useStoryStore = create<StoryState>((set) => ({
  currentStory: null,
  isGenerating: false,
  generatingSection: null,
  savedStories: [],
  formValues: defaultFormValues,
  setCurrentStory: (story) => set({ currentStory: story }),
  setIsGenerating: (value) => set({ isGenerating: value }),
  setGeneratingSection: (section) => set({ generatingSection: section }),
  setSavedStories: (stories) => set({ savedStories: stories }),
  setFormValues: (values) =>
    set((state) => ({ formValues: { ...state.formValues, ...values } })),
  updateStorySection: (story) => set({ currentStory: story }),
  clearStory: () => set({ currentStory: null, generatingSection: null }),
}));
