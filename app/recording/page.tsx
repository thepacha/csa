"use client";

import { useAudioRecorder } from "@/hooks/useAudioRecorder";
import Link from "next/link";
import { useState } from "react";

export default function RecordingPage() {
  const [state, controls] = useAudioRecorder();
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [transcription, setTranscription] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleTranscribe = async () => {
    if (!state.audioBlob) return;

    setIsTranscribing(true);
    setError(null);
    setTranscription(null);

    try {
      const formData = new FormData();
      formData.append("audio", state.audioBlob, "recording.webm");

      const response = await fetch("/api/transcribe", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Transcription failed");
      }

      const data = await response.json();
      setTranscription(data.text);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to transcribe audio");
      console.error("Transcription error:", err);
    } finally {
      setIsTranscribing(false);
    }
  };

  const handleNewRecording = () => {
    controls.resetRecording();
    setTranscription(null);
    setError(null);
  };

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center gap-2"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mt-4">
            Voice Recording Studio
          </h1>
          <p className="text-gray-600 mt-2">
            Record your voice and get AI-powered transcription
          </p>
        </div>

        {/* Recording Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          {/* Visualization */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div
                className={`w-48 h-48 rounded-full flex items-center justify-center transition-all ${
                  state.isRecording && !state.isPaused
                    ? "bg-red-100 animate-pulse"
                    : "bg-gray-100"
                }`}
              >
                <div
                  className={`w-32 h-32 rounded-full flex items-center justify-center ${
                    state.isRecording && !state.isPaused
                      ? "bg-red-500"
                      : "bg-gray-300"
                  }`}
                >
                  <svg
                    className="w-16 h-16 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Timer */}
          <div className="text-center mb-8">
            <div className="text-5xl font-mono font-bold text-gray-900">
              {formatTime(state.recordingTime)}
            </div>
            <div className="text-sm text-gray-500 mt-2">
              {state.isRecording
                ? state.isPaused
                  ? "Paused"
                  : "Recording..."
                : state.audioBlob
                ? "Recording Complete"
                : "Ready to Record"}
            </div>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4 mb-6">
            {!state.isRecording && !state.audioBlob && (
              <button
                onClick={controls.startRecording}
                className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                    clipRule="evenodd"
                  />
                </svg>
                Start Recording
              </button>
            )}

            {state.isRecording && !state.isPaused && (
              <>
                <button
                  onClick={controls.pauseRecording}
                  className="px-6 py-4 bg-yellow-500 text-white font-semibold rounded-full hover:bg-yellow-600 transition-all shadow-lg"
                >
                  Pause
                </button>
                <button
                  onClick={controls.stopRecording}
                  className="px-6 py-4 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 transition-all shadow-lg"
                >
                  Stop
                </button>
              </>
            )}

            {state.isRecording && state.isPaused && (
              <>
                <button
                  onClick={controls.resumeRecording}
                  className="px-6 py-4 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition-all shadow-lg"
                >
                  Resume
                </button>
                <button
                  onClick={controls.stopRecording}
                  className="px-6 py-4 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 transition-all shadow-lg"
                >
                  Stop
                </button>
              </>
            )}

            {state.audioBlob && (
              <button
                onClick={handleNewRecording}
                className="px-6 py-4 bg-gray-600 text-white font-semibold rounded-full hover:bg-gray-700 transition-all shadow-lg"
              >
                New Recording
              </button>
            )}
          </div>

          {/* Audio Player */}
          {state.audioUrl && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Playback
              </h3>
              <audio controls src={state.audioUrl} className="w-full" />
            </div>
          )}
        </div>

        {/* Transcription Section */}
        {state.audioBlob && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Transcription
            </h2>

            {!transcription && !isTranscribing && (
              <div className="text-center py-8">
                <p className="text-gray-600 mb-4">
                  Ready to transcribe your recording
                </p>
                <button
                  onClick={handleTranscribe}
                  className="px-8 py-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-all shadow-lg hover:shadow-xl"
                >
                  Transcribe Audio
                </button>
              </div>
            )}

            {isTranscribing && (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mb-4"></div>
                <p className="text-gray-600">Transcribing your audio...</p>
              </div>
            )}

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700">
                  <strong>Error:</strong> {error}
                </p>
              </div>
            )}

            {transcription && (
              <div className="space-y-4">
                <div className="p-6 bg-gray-50 rounded-lg">
                  <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                    {transcription}
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => navigator.clipboard.writeText(transcription)}
                    className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Copy to Clipboard
                  </button>
                  <button
                    onClick={handleTranscribe}
                    className="px-6 py-2 bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    Retry Transcription
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Instructions */}
        <div className="mt-6 p-6 bg-blue-50 rounded-lg border border-blue-100">
          <h3 className="font-semibold text-blue-900 mb-2">How to use:</h3>
          <ol className="list-decimal list-inside space-y-1 text-blue-800 text-sm">
            <li>Click &quot;Start Recording&quot; to begin capturing audio</li>
            <li>Speak clearly into your microphone</li>
            <li>Click &quot;Stop&quot; when finished, or &quot;Pause&quot; to temporarily stop</li>
            <li>Review your recording using the audio player</li>
            <li>Click &quot;Transcribe Audio&quot; to get AI-powered transcription</li>
          </ol>
        </div>
      </div>
    </main>
  );
}
