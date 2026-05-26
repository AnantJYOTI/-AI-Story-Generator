import { regenerateSection } from "../api/client";
import { useStoryStore } from "../store/storyStore";
import type { Chapter } from "../types";

interface ChapterCardProps {
  chapter: Chapter;
  storyId: number;
  modelUsed: string;
  onRegenerated: (story: import("../types").Story) => void;
}

export default function ChapterCard({
  chapter,
  storyId,
  modelUsed,
  onRegenerated,
}: ChapterCardProps) {
  const { generatingSection, setGeneratingSection } = useStoryStore();
  const section = chapter.is_ending ? "ending" : `chapter_${chapter.chapter_number}`;
  const isLoading = generatingSection === section;

  const handleRegenerate = async () => {
    setGeneratingSection(section);
    try {
      const updated = await regenerateSection({
        story_id: storyId,
        section,
        model: modelUsed,
      });
      onRegenerated(updated);
    } catch (err) {
      console.error(err);
      alert("Failed to regenerate section. Please try again.");
    } finally {
      setGeneratingSection(null);
    }
  };

  return (
    <article
      className={`relative overflow-hidden rounded-2xl border bg-card p-6 ${
        chapter.is_ending
          ? "border-l-4 border-l-accent-warm border-border shadow-glow-warm"
          : "border-l-4 border-l-accent border-border"
      }`}
    >
      {isLoading && (
        <div className="absolute inset-0 z-10 shimmer-overlay bg-black/40" aria-busy />
      )}

      <div className="mb-3 flex items-center justify-between">
        {chapter.is_ending ? (
          <span className="rounded-full bg-accent-warm/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-warm">
            The End
          </span>
        ) : (
          <span className="text-xs font-medium uppercase tracking-wider text-muted">
            Chapter {chapter.chapter_number}
          </span>
        )}
        <button
          type="button"
          onClick={handleRegenerate}
          disabled={isLoading}
          title="Regenerate"
          className="rounded-lg p-2 text-secondary transition hover:bg-surface hover:text-accent disabled:opacity-50"
          aria-label="Regenerate chapter"
        >
          <span className={`inline-block text-lg ${isLoading ? "animate-spin" : ""}`}>
            ↻
          </span>
        </button>
      </div>

      <h2 className="mb-4 font-display text-2xl font-semibold text-primary">
        {chapter.chapter_title}
      </h2>
      <p className="leading-relaxed text-secondary whitespace-pre-wrap">{chapter.content}</p>
    </article>
  );
}
