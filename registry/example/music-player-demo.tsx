import React from "react";
import { MusicPlayer } from "@/registry/ui/music-player";
import type { Track } from "@/registry/ui/music-player";

export default function MusicPlayerCardsDemo() {
  const queue: Track[] = [
    {
      id: "1",
      title: "Starboy",
      artist: "The Weeknd",
      album: "Starboy",
      artwork: "/assets/images/music-player/cover.jpg",
      duration: 267,
      url: "/assets/audio/song.mp3",
    },
    {
      id: "2",
      title: "Believer",
      artist: "Imagine Dragons",
      album: "Evolve",
      artwork: "/assets/images/music-player/cover2.jpg",
      duration: 190,
      url: "/assets/audio/song2.mp3",
    },
  ];

  return (
    <div className="flex flex-col items-center w-full relative">
      <div className="flex flex-col w-full max-w-sm">
        {/* Like a song for the heart's burst. The bars, waveform and glow read
            the audio, and the accent comes from each cover. */}
        <MusicPlayer
          currentTrack={queue[0]}
          queue={queue}
          currentIndex={0}
          autoPlay={false}
          className="rounded-xl"
        />
      </div>
    </div>
  );
}
