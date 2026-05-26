import { useNavigate } from "react-router-dom";
import { deleteStory, type StoryListItem } from "../api/client";

interface SavedStoriesListProps {
  stories: StoryListItem[];
  onDeleted: () => void;
}

export default function SavedStoriesList({ stories, onDeleted }: SavedStoriesListProps) {
  const navigate = useNavigate();

  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (!confirm("Delete this story?")) return;
    try {
      await deleteStory(id);
      onDeleted();
    } catch {
      alert("Failed to delete story.");
    }
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stories.map((story) => (
        <article
          key={story.id}
          onClick={() => navigate(`/story/${story.id}`)}
          onKeyDown={(e) => e.key === "Enter" && navigate(`/story/${story.id}`)}
          role="button"
          tabIndex={0}
          className="group relative cursor-pointer rounded-2xl border border-border bg-card p-5 transition hover:border-accent/50 hover:shadow-glow"
        >
          <button
            type="button"
            onClick={(e) => handleDelete(e, story.id)}
            className="absolute right-3 top-3 rounded-lg p-1.5 text-danger opacity-0 transition group-hover:opacity-100 hover:bg-danger/10"
            aria-label="Delete story"
          >
            ✕
          </button>
          <h3 className="font-display text-xl font-semibold text-primary pr-8">{story.title}</h3>
          <span className="mt-2 inline-block rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-xs text-accent">
            {story.genre}
          </span>
          <p className="mt-3 text-sm text-secondary">
            <span className="text-primary">{story.character_name}</span>
          </p>
          <p className="mt-1 line-clamp-2 text-xs text-muted">{story.setting}</p>
          <div className="mt-4 flex items-center justify-between text-xs text-muted">
            <span>{story.total_chapters} chapters</span>
            <span>{new Date(story.created_at).toLocaleDateString()}</span>
          </div>
        </article>
      ))}
    </div>
  );
}
