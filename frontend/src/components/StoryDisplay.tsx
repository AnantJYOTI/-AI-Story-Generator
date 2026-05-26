import { useStoryStore } from "../store/storyStore";
import type { Story } from "../types";
import ChapterCard from "./ChapterCard";
import StoryHeader from "./StoryHeader";

interface StoryDisplayProps {
  story: Story;
  onStartNew: () => void;
}

export default function StoryDisplay({ story, onStartNew }: StoryDisplayProps) {
  const { updateStorySection } = useStoryStore();

  const regularChapters = story.chapters
    .filter((c) => !c.is_ending)
    .sort((a, b) => a.chapter_number - b.chapter_number);
  const endingChapter = story.chapters.find((c) => c.is_ending);

  const fullText = [
    story.title,
    "",
    ...regularChapters.flatMap((ch) => [
      `Chapter ${ch.chapter_number}: ${ch.chapter_title}`,
      ch.content,
      "",
    ]),
    endingChapter
      ? [`${endingChapter.chapter_title}`, endingChapter.content]
      : [],
  ]
    .flat()
    .join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullText);
      alert("Story copied to clipboard!");
    } catch {
      alert("Could not copy to clipboard.");
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl space-y-8 pb-24">
      <StoryHeader story={story} />

      <div className="space-y-6">
        {regularChapters.map((chapter) => (
          <ChapterCard
            key={chapter.id}
            chapter={chapter}
            storyId={story.id}
            modelUsed={story.model_used}
            onRegenerated={updateStorySection}
          />
        ))}
        {endingChapter && (
          <ChapterCard
            chapter={endingChapter}
            storyId={story.id}
            modelUsed={story.model_used}
            onRegenerated={updateStorySection}
          />
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 border-t border-border bg-surface/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-3 px-4 py-4">
          <button
            type="button"
            onClick={() => alert("Story is already saved in your library!")}
            className="rounded-xl border border-success/50 bg-success/10 px-5 py-2.5 text-sm font-medium text-success"
          >
            Save Story
          </button>
          <button
            type="button"
            onClick={onStartNew}
            className="rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-medium text-primary hover:border-accent"
          >
            Start New Story
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-medium text-primary hover:border-accent"
          >
            Copy to Clipboard
          </button>
        </div>
      </div>
    </div>
  );
}
