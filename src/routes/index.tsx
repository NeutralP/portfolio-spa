// src/routes/index.tsx
import { createFileRoute, useRouter } from "@tanstack/react-router"
import { Button } from "@/components/animate-ui/components/buttons/button"
import { useEffect, useRef, useState } from "react"
import { AnimateIcon } from "@/components/animate-ui/icons/icon";
import { Play } from "@/components/animate-ui/icons/play";
import { Pause } from "@/components/animate-ui/icons/pause";
import { RotateCcw } from "@/components/animate-ui/icons/rotate-ccw";


function useInterval(callback, delay) {
  const savedRef = useRef<() => void>(() => {});
  useEffect(() => {
    savedRef.current = callback;
  }, [callback]);
  useEffect(() => {
    if (delay == null) return;
    const id = setInterval(() => savedRef.current?.(), delay);
    return () => clearInterval(id);
  }, [delay]);
}

function formatTime(sec) {
  const m = Math.floor(sec / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(sec % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

export const Route = createFileRoute("/")({
  component: Home,
})

function Home() {
  const [secondsLeft, setSecondsLeft] = useState(25*60);
  const [running, setRunning] = useState(false)

  function toggle() {
    setRunning((r) => !r)
  }

  function reset() {
    setRunning(false);
    setSecondsLeft(25*60);
  }

  useInterval(
    () => {
      if (!running) return;
      setSecondsLeft((s) => {
        if (s <= 1) {
          return 0;
        }
        return s - 1;
      });
    },
    running ? 1000 : null
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-600 to-slate-900">
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10"></div>
      <div className="relative max-w-5xl mx-auto">
        <div className="flex items-center justify-center gap-6 mb-6">
          <span className="text-gray-300">POMODORO</span>
        </div>
      </div>

      <section className="relative py-20 px-6 text-center overflow-hidden">
        <div className="text-6xl font-mono">{formatTime(secondsLeft)}</div>
        <div>
        {running ? (
          <Button onClick={toggle} variant={"default"} >
            Pause
            <AnimateIcon animateOnHover>
              <Pause />
            </AnimateIcon>
          </Button>
        ) : (
          <Button onClick={toggle} variant={"secondary"}>
          Start
          <AnimateIcon animate loop loopDelay={700}>
            <Play />
          </AnimateIcon>
        </Button>
        )}
        </div>
        <div>
          <Button onClick={reset} variant={"ghost"}>
            Reset
            <RotateCcw animateOnHover />
          </Button>
        </div>
      </section>
    </div>
  )
}
