"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { generateRandomParagraph, calculateWPM, calculateAccuracy } from "@/lib/typing-engine";
import { ChevronDown, RotateCcw } from "lucide-react";

export default function TypingTestPage() {
  const [testText, setTestText] = useState("");
  const [userInput, setUserInput] = useState("");
  const [isActive, setIsActive] = useState(false);
  const [duration, setDuration] = useState(60);
  const [timeLeft, setTimeLeft] = useState(60);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [testCompleted, setTestCompleted] = useState(false);
  const [durationDropdown, setDurationDropdown] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Generate initial test text
  useEffect(() => {
    setTestText(generateRandomParagraph());
  }, []);

  // Timer logic
  useEffect(() => {
    if (!isActive || timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  // Handle test completion
  useEffect(() => {
    if (timeLeft === 0 && isActive) {
      handleTestComplete();
    }
  }, [timeLeft, isActive]);

  // Calculate WPM and accuracy in real-time
  useEffect(() => {
    if (isActive && userInput) {
      const elapsedSeconds = duration - timeLeft;
      const calculatedWpm = calculateWPM(userInput.length, elapsedSeconds);
      const calculatedAccuracy = calculateAccuracy(
        userInput.split("").filter((char, i) => char === testText[i]).length,
        userInput.length
      );

      setWpm(calculatedWpm);
      setAccuracy(calculatedAccuracy);
    }
  }, [userInput, isActive, duration, timeLeft, testText]);

  const handleStart = () => {
    setUserInput("");
    setIsActive(true);
    setTimeLeft(duration);
    setTestCompleted(false);
    setWpm(0);
    setAccuracy(100);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleTestComplete = () => {
    setIsActive(false);
    setTestCompleted(true);

    // Save test result (would call API here)
    const testResult = {
      wpm: Math.round(wpm * 100) / 100,
      accuracy: Math.round(accuracy * 100) / 100,
      duration,
      totalKeystrokes: userInput.length,
      correctKeystrokes: userInput.split("").filter((char, i) => char === testText[i]).length,
      errors: userInput.split("").filter((char, i) => char !== testText[i]).length,
      rawText: userInput,
    };

    console.log("Test completed:", testResult);
  };

  const handleReset = () => {
    setUserInput("");
    setIsActive(false);
    setTimeLeft(duration);
    setWpm(0);
    setAccuracy(100);
    setTestCompleted(false);
    setTestText(generateRandomParagraph());
  };

  const getCharacterColor = (index: number) => {
    if (index >= userInput.length) return "text-gray-500";
    return userInput[index] === testText[index] ? "text-green-400" : "text-red-400";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto max-w-4xl"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
            Typing Speed Test
          </h1>
          <p className="text-gray-400">Test your typing skills and track your progress</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/30 text-center">
            <div className="text-3xl font-bold text-blue-400">{Math.round(wpm)}</div>
            <div className="text-sm text-gray-400 mt-1">WPM</div>
          </Card>
          <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/30 text-center">
            <div className="text-3xl font-bold text-green-400">{Math.round(accuracy)}%</div>
            <div className="text-sm text-gray-400 mt-1">Accuracy</div>
          </Card>
          <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/30 text-center">
            <div className="text-3xl font-bold text-purple-400">{timeLeft}s</div>
            <div className="text-sm text-gray-400 mt-1">Time Left</div>
          </Card>
        </div>

        {/* Duration Selector */}
        {!isActive && !testCompleted && (
          <div className="mb-8 flex justify-center gap-2">
            <div className="relative">
              <Button
                variant="outline"
                onClick={() => setDurationDropdown(!durationDropdown)}
                className="gap-2"
              >
                {duration}s <ChevronDown size={16} />
              </Button>
              {durationDropdown && (
                <div className="absolute top-full mt-2 bg-slate-800 border border-slate-700 rounded-lg shadow-lg z-10">
                  {[15, 30, 60, 120].map((d) => (
                    <button
                      key={d}
                      onClick={() => {
                        setDuration(d);
                        setTimeLeft(d);
                        setDurationDropdown(false);
                      }}
                      className="block w-full text-left px-4 py-2 hover:bg-blue-500/20 text-gray-300 hover:text-white transition"
                    >
                      {d}s
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Test Text Display */}
        <Card variant="elevated" className="bg-slate-800/50 border-slate-700 mb-8 p-8">
          <div className="font-mono text-lg leading-relaxed text-gray-300 select-none">
            {testText.split("").map((char, i) => (
              <span key={i} className={getCharacterColor(i)}>
                {char}
              </span>
            ))}
          </div>
        </Card>

        {/* Input Area */}
        <div className="mb-8">
          <textarea
            ref={inputRef}
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onFocus={handleStart}
            disabled={testCompleted}
            placeholder="Click here and start typing..."
            className="w-full h-32 bg-slate-800 border border-slate-700 rounded-lg p-4 text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 font-mono"
          />
        </div>

        {/* Results */}
        {testCompleted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-lg p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Test Results</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div>
                <div className="text-3xl font-bold text-blue-400">{Math.round(wpm)}</div>
                <div className="text-sm text-gray-400">WPM</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-400">{Math.round(accuracy)}%</div>
                <div className="text-sm text-gray-400">Accuracy</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400">{userInput.length}</div>
                <div className="text-sm text-gray-400">Characters</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-400">
                  {userInput.split("").filter((char, i) => char !== testText[i]).length}
                </div>
                <div className="text-sm text-gray-400">Errors</div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Actions */}
        <div className="flex gap-4 justify-center">
          {!isActive && (
            <Button onClick={handleStart} size="lg">
              {testCompleted ? "Try Again" : "Start Test"}
            </Button>
          )}
          {isActive && (
            <Button variant="outline" onClick={() => setIsActive(false)} size="lg">
              Finish
            </Button>
          )}
          <Button
            variant="secondary"
            onClick={handleReset}
            size="lg"
            className="gap-2"
          >
            <RotateCcw size={18} />
            Reset
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
