import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listStories, type StoryListItem } from "../api/client";
import SavedStoriesList from "../components/SavedStoriesList";

export default function LibraryPage() {
  const [stories, setStories] = useState<StoryListItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchStories = async () => {
    setLoading(true);
    try {
      const data = await listStories();
      setStories(data);
    } catch {
      console.error("Failed to load stories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStories();
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="font-display text-4xl font-bold title-glow text-primary">Library</h1>
          <p className="mt-2 text-secondary">Your saved stories</p>
        </div>
        <Link
          to="/"
          className="rounded-xl border border-accent bg-accent/10 px-4 py-2 text-sm font-medium text-accent hover:bg-accent/20"
        >
          New Story
        </Link>
      </div>

      {loading ? (
        <p className="text-center text-muted">Loading...</p>
      ) : stories.length === 0 ? (
        <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
          <span className="text-7xl" aria-hidden>
            📚
          </span>
          <p className="mt-6 text-xl text-secondary">No stories yet. Start writing!</p>
          <Link
            to="/"
            className="mt-4 text-accent underline-offset-4 hover:underline"
          >
            Create your first story →
          </Link>
        </div>
      ) : (
        <SavedStoriesList stories={stories} onDeleted={fetchStories} />
      )}
    </div>
  );
}
