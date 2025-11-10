"use client";

import { Bot, Mail, Send, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function TestAgentPage() {
  const fullText = "Hey, read my emails and give me a summary for a day.";

  // Start with animation state, check localStorage after mount
  const [skipAnimation, setSkipAnimation] = useState(false);
  const [visibleBubbles, setVisibleBubbles] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [typingComplete, setTypingComplete] = useState(false);
  const [showArchestraTile, setShowArchestraTile] = useState(false);
  const [showArchestraTile2, setShowArchestraTile2] = useState(false);

  // Check localStorage after mount to avoid hydration mismatch
  useEffect(() => {
    const animated = localStorage.getItem("testAgentPageAnimated") === "true";
    if (animated) {
      // Immediately show everything without animation
      setSkipAnimation(true);
      setVisibleBubbles(3);
      setTypedText(fullText);
      setTypingComplete(true);
      setShowArchestraTile(true);
      setShowArchestraTile2(true);
    }
  }, []);

  useEffect(() => {
    // Skip animation if already played
    if (skipAnimation) return;

    // Show first bubble after 500ms
    const timer1 = setTimeout(() => setVisibleBubbles(1), 500);

    return () => clearTimeout(timer1);
  }, [skipAnimation]);

  useEffect(() => {
    // Skip animation if already played
    if (skipAnimation) return;

    if (visibleBubbles >= 1 && !typingComplete) {
      let currentIndex = typedText.length;
      const typingInterval = setInterval(() => {
        if (currentIndex <= fullText.length) {
          setTypedText(fullText.slice(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(typingInterval);
          setTypingComplete(true);
        }
      }, 30);

      return () => clearInterval(typingInterval);
    }
  }, [visibleBubbles, typedText.length, skipAnimation, typingComplete]);

  useEffect(() => {
    // Skip animation if already played
    if (skipAnimation) return;

    if (typingComplete) {
      // Show subsequent bubbles after typing is complete
      const timers = [
        setTimeout(() => setVisibleBubbles(2), 500),
        setTimeout(() => setVisibleBubbles(3), 1500),
        setTimeout(() => {
          setShowArchestraTile2(true);
          setShowArchestraTile(true);
          // Mark animation as complete and save to localStorage
          localStorage.setItem("testAgentPageAnimated", "true");
        }, 2200), // Show both Archestra tiles after all chat bubbles
      ];

      return () => timers.forEach(clearTimeout);
    }
  }, [typingComplete, skipAnimation]);

  return (
    <div className="flex flex-col gap-8 items-center h-full w-full pt-[10vh] px-4"></div>
  );
}
