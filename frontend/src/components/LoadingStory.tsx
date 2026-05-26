import { useEffect, useState } from "react";

const MESSAGES = [
  "Setting the scene...",
  "Introducing your character...",
  "Writing chapter 1...",
  "Building tension...",
  "Crafting the ending...",
  "Polishing the final draft...",
];

export default function LoadingStory() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-8">
      <div
        className="flex h-24 w-24 items-center justify-center rounded-full bg-card text-5xl pulse-glow"
        aria-hidden
      >
        📖
      </div>
      <p
        key={index}
        className="fade-in font-display text-xl text-secondary"
      >
        {MESSAGES[index]}
      </p>
    </div>
  );
}
