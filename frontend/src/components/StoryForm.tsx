import { FormEvent } from "react";
import { useStoryStore } from "../store/storyStore";
import { AVAILABLE_MODELS, GENRES, GENRE_EMOJI } from "../types";

interface StoryFormProps {
  onSubmit: () => void;
}

export default function StoryForm({ onSubmit }: StoryFormProps) {
  const { formValues, setFormValues, isGenerating } = useStoryStore();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  const canSubmit =
    formValues.character_name.trim() &&
    formValues.character_description.trim() &&
    formValues.setting.trim();

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-2xl space-y-8">
      <div>
        <label className="mb-3 block text-sm font-medium text-secondary">Genre</label>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {GENRES.map((genre) => (
            <button
              key={genre}
              type="button"
              onClick={() => setFormValues({ genre })}
              className={`flex h-20 flex-col items-center justify-center rounded-xl border transition hover:scale-105 ${
                formValues.genre === genre
                  ? "border-accent bg-accent/10 shadow-glow"
                  : "border-border bg-card hover:border-accent/50"
              }`}
            >
              <span className="text-2xl">{GENRE_EMOJI[genre]}</span>
              <span className="mt-1 text-xs text-secondary">{genre}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="character_name" className="mb-2 block text-sm font-medium text-secondary">
          Character Name
        </label>
        <input
          id="character_name"
          type="text"
          value={formValues.character_name}
          onChange={(e) => setFormValues({ character_name: e.target.value })}
          placeholder="e.g. Elena Blackwood"
          className="w-full rounded-xl border border-border bg-card px-4 py-3 text-primary placeholder:text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        />
      </div>

      <div>
        <label
          htmlFor="character_description"
          className="mb-2 block text-sm font-medium text-secondary"
        >
          Character Description
        </label>
        <textarea
          id="character_description"
          rows={4}
          value={formValues.character_description}
          onChange={(e) => setFormValues({ character_description: e.target.value })}
          placeholder="What they look like, personality, quirks..."
          className="w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-primary placeholder:text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        />
      </div>

      <div>
        <label htmlFor="setting" className="mb-2 block text-sm font-medium text-secondary">
          Setting
        </label>
        <input
          id="setting"
          type="text"
          value={formValues.setting}
          onChange={(e) => setFormValues({ setting: e.target.value })}
          placeholder="e.g. a haunted Victorian mansion in 1890s London"
          className="w-full rounded-xl border border-border bg-card px-4 py-3 text-primary placeholder:text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        />
      </div>

      <div>
        <label className="mb-3 block text-sm font-medium text-secondary">
          Number of Chapters
        </label>
        <div className="flex gap-3">
          {[2, 3, 4].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setFormValues({ num_chapters: n })}
              className={`flex-1 rounded-xl border py-3 text-sm font-medium transition ${
                formValues.num_chapters === n
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border bg-card text-secondary hover:border-accent/50"
              }`}
            >
              {n} chapters
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="model" className="mb-2 block text-sm font-medium text-secondary">
          Model
        </label>
        <select
          id="model"
          value={formValues.model}
          onChange={(e) => setFormValues({ model: e.target.value })}
          className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        >
          {AVAILABLE_MODELS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={!canSubmit || isGenerating}
        className="w-full rounded-xl bg-accent py-4 font-semibold text-base text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isGenerating ? "Generating..." : "Generate Story"}
      </button>
    </form>
  );
}
