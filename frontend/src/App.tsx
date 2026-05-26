import { Link, Route, Routes } from "react-router-dom";
import GeneratorPage from "./pages/GeneratorPage";
import LibraryPage from "./pages/LibraryPage";

function Nav() {
  return (
    <nav className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="font-display text-xl font-bold text-accent">
          StoryForge
        </Link>
        <div className="flex gap-6 text-sm">
          <Link to="/" className="text-secondary hover:text-primary">
            Generator
          </Link>
          <Link to="/library" className="text-secondary hover:text-primary">
            Library
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-base">
      <Nav />
      <Routes>
        <Route path="/" element={<GeneratorPage />} />
        <Route path="/library" element={<LibraryPage />} />
        <Route path="/story/:id" element={<GeneratorPage />} />
      </Routes>
    </div>
  );
}
