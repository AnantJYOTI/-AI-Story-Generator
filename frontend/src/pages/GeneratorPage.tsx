import { useCallback, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { generateStory, getStory } from "../api/client";
import LoadingStory from "../components/LoadingStory";
import StoryDisplay from "../components/StoryDisplay";
import StoryForm from "../components/StoryForm";
import { useStoryStore } from "../store/storyStore";

export default function GeneratorPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const {
    currentStory,
    isGenerating,
    setCurrentStory,
    setIsGenerating,
    clearStory,
    formValues,
  } = useStoryStore();

  const loadStory = useCallback(async (storyId: number) => {
    try {
      const story = await getStory(storyId);
      setCurrentStory(story);
    } catch {
      alert("Story not found.");
      clearStory();
    }
  }, [setCurrentStory, clearStory]);

  useEffect(() => {
    if (id) {
      loadStory(Number(id));
    }
  }, [id, loadStory]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const story = await generateStory(formValues);
      setCurrentStory(story);
    } catch (err) {
      console.error(err);
      alert("Failed to generate story. Check your API keys and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleStartNew = () => {
    clearStory();
    navigate("/");
  };

  if (isGenerating) {
    return <LoadingStory />;
  }

  if (currentStory) {
    return <StoryDisplay story={currentStory} onStartNew={handleStartNew} />;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="mb-10 text-center">
        <h1 className="font-display text-5xl font-bold title-glow text-primary">StoryForge</h1>
        <p className="mt-3 text-secondary">Craft unique stories powered by AI</p>
      </div>
      <StoryForm onSubmit={handleGenerate} />
    </div>
  );
}
