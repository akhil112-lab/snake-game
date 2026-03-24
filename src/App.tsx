/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-hidden relative font-sans selection:bg-fuchsia-500/30">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyan-600/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-600/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute top-[40%] left-[40%] w-[20%] h-[20%] bg-blue-600/10 blur-[100px] rounded-full mix-blend-screen" />
        
        {/* Grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col">
        <header className="flex justify-center items-center mb-8">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 drop-shadow-[0_0_15px_rgba(232,121,249,0.5)]">
            NEON<span className="text-white">SNAKE</span>
          </h1>
        </header>

        <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
          <div className="w-full lg:w-auto flex justify-center order-2 lg:order-1">
            <MusicPlayer />
          </div>
          
          <div className="w-full lg:w-auto flex justify-center order-1 lg:order-2">
            <SnakeGame />
          </div>
        </main>
        
        <footer className="mt-8 text-center text-gray-500 font-mono text-sm">
          <p>AI Studio Build // Cyberpunk Edition</p>
        </footer>
      </div>
    </div>
  );
}
