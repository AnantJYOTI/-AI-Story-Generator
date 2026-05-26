import { regenerateSection } from "../api/client";
import { useStoryStore } from "../store/storyStore";
import type { Story } from "../types";
import RegenerateButton from "./RegenerateButton";

interface StoryHeaderProps {
  story: Story;
}

export default function StoryHeader({ story }: StoryHeaderProps) {
  const { generatingSection, setGeneratingSection, updateStorySection } = useStoryStore();
  const isRegeneratingTitle = generatingSection === "title";

  const handleRegenerateTitle = async () => {
    setGeneratingSection("title");
    try {
      const updated = await regenerateSection({
        story_id: story.id,
        section: "title",
        model: story.model_used,
      });
      updateStorySection(updated);
    } catch (err) {
      console.error(err);
      alert("Failed to regenerate title. Please try again.");
    } finally {
      setGeneratingSection(null);
    }
  };

  return (
    <header className="space-y-4 border-b border-border pb-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h1 className="font-display text-4xl font-bold title-glow text-primary md:text-5xl">
          {story.title}
        </h1>
        <RegenerateButton
          label="Regenerate Title"
          section="title"
          isLoading={isRegeneratingTitle}
          onClick={handleRegenerateTitle}
        />
      </div>
      <div className="flex flex-wrap items-center gap-3 text-sm text-secondary">
        <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-accent">
          {story.genre}
        </span>
        <span>
          <strong className="text-primary">{story.character_name}</strong>
          {" · "}
          {story.setting}
        </span>
      </div>
    </header>
  );
}
