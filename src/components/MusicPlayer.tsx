import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Genesis (AI Mix)",
    artist: "NeuralNet Audio",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "6:12"
  },
  {
    id: 2,
    title: "Cybernetic Dreams",
    artist: "DeepMind Synth",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "7:05"
  },
  {
    id: 3,
    title: "Quantum Overdrive",
    artist: "GPT-Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "5:44"
  }
];

export default function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrack]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
    }
  };

  const track = TRACKS[currentTrack];

  return (
    <div className="w-full max-w-md p-6 bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-fuchsia-500/30 shadow-[0_0_30px_rgba(232,121,249,0.15)] flex flex-col gap-4">
      <audio
        ref={audioRef}
        src={track.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />
      
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-lg bg-gray-800 border border-fuchsia-500/50 flex items-center justify-center shadow-[0_0_15px_rgba(232,121,249,0.3)] relative overflow-hidden shrink-0">
          <Music className="text-fuchsia-400 z-10" size={24} />
          {isPlaying && (
            <div className="absolute inset-0 bg-fuchsia-500/20 animate-pulse" />
          )}
        </div>
        <div className="flex-1 overflow-hidden">
          <h3 className="text-fuchsia-300 font-bold truncate drop-shadow-[0_0_5px_rgba(232,121,249,0.8)]">
            {track.title}
          </h3>
          <p className="text-cyan-400/70 text-sm font-mono truncate">
            {track.artist}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div 
        className="h-2 bg-gray-800 rounded-full cursor-pointer relative overflow-hidden group"
        onClick={handleProgressClick}
      >
        <div 
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 shadow-[0_0_10px_rgba(232,121,249,0.8)] transition-all duration-100 ease-linear group-hover:from-cyan-400 group-hover:to-fuchsia-400"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-4">
          <button 
            onClick={prevTrack}
            className="text-gray-400 hover:text-cyan-300 transition-colors hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
          >
            <SkipBack size={24} />
          </button>
          <button 
            onClick={togglePlay}
            className="w-12 h-12 rounded-full bg-fuchsia-500/20 border border-fuchsia-400 flex items-center justify-center text-fuchsia-300 hover:bg-fuchsia-500/40 hover:shadow-[0_0_20px_rgba(232,121,249,0.5)] transition-all"
          >
            {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
          </button>
          <button 
            onClick={nextTrack}
            className="text-gray-400 hover:text-cyan-300 transition-colors hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
          >
            <SkipForward size={24} />
          </button>
        </div>

        <div className="flex items-center gap-2 group">
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="text-gray-400 hover:text-fuchsia-300 transition-colors"
          >
            {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              if (parseFloat(e.target.value) > 0) setIsMuted(false);
            }}
            className="w-20 sm:w-24 h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-fuchsia-500 opacity-50 group-hover:opacity-100 transition-opacity"
          />
        </div>
      </div>
    </div>
  );
}
