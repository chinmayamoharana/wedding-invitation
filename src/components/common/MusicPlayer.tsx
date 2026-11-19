import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthCtxRef = useRef<AudioContext | null>(null);
  const synthOscsRef = useRef<OscillatorNode[]>([]);
  const synthGainRef = useRef<GainNode | null>(null);

  // Initialize Web Audio API ambient drone fallback
  const startSynthDrone = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!synthCtxRef.current) {
        synthCtxRef.current = new AudioCtx();
      }

      const ctx = synthCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Master gain
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.06, ctx.currentTime);
      masterGain.connect(ctx.destination);
      synthGainRef.current = masterGain;

      // Traditional Indian Sa-Pa drone frequencies (C#3 fundamental: ~138.59 Hz, G#3: ~207.65 Hz)
      const freqs = [138.59, 207.65, 277.18];
      synthOscsRef.current = freqs.map((f, i) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = i === 1 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        oscGain.gain.setValueAtTime(0.4 / (i + 1), ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(masterGain);
        osc.start();
        return osc;
      });
    } catch (e) {
      console.warn('Web Audio drone fallback could not start', e);
    }
  }, []);

  const stopSynthDrone = useCallback(() => {
    try {
      synthOscsRef.current.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore
        }
      });
      synthOscsRef.current = [];
    } catch {
      // ignore
    }
  }, []);

  // Handle Play/Pause toggle
  const togglePlay = async () => {
    if (isPlaying) {
      if (audioRef.current && !audioError) {
        audioRef.current.pause();
      }
      stopSynthDrone();
      setIsPlaying(false);
    } else {
      if (audioRef.current && !audioError) {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (err) {
          console.warn('Standard audio element play failed, engaging ambient raga synthesizer', err);
          setAudioError(true);
          startSynthDrone();
          setIsPlaying(true);
        }
      } else {
        startSynthDrone();
        setIsPlaying(true);
      }
    }
  };

  // Handle Mute toggle
  const toggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);

    if (audioRef.current) {
      audioRef.current.muted = newMuted;
    }

    if (synthGainRef.current && synthCtxRef.current) {
      synthGainRef.current.gain.setValueAtTime(
        newMuted ? 0 : 0.06,
        synthCtxRef.current.currentTime
      );
    }
  };

  useEffect(() => {
    return () => {
      stopSynthDrone();
      if (synthCtxRef.current && synthCtxRef.current.state !== 'closed') {
        synthCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopSynthDrone]);

  return (
    <div className="fixed bottom-4 left-3 xs:left-4 sm:bottom-6 sm:left-6 z-40 flex items-center">
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        src={weddingConfig.music.audioUrl}
        loop
        preload="metadata"
        onError={() => {
          setAudioError(true);
        }}
      />

      {/* Main Floating Music Widget */}
      <div className="relative flex items-center bg-card-paper/95 backdrop-blur-md border border-gold-antique/60 rounded-full shadow-royal px-2.5 py-1.5 transition-all duration-300">
        {/* Animated Sound Wave Bars (visible when playing) */}
        {isPlaying && (
          <div className="flex items-center space-x-0.5 mr-2 px-1">
            <span className="w-1 bg-gold h-3 animate-[pulse_0.8s_ease-in-out_infinite] rounded-full" />
            <span className="w-1 bg-maroon h-4 animate-[pulse_0.6s_ease-in-out_infinite_0.2s] rounded-full" />
            <span className="w-1 bg-gold-deep h-2 animate-[pulse_0.9s_ease-in-out_infinite_0.4s] rounded-full" />
          </div>
        )}

        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className="p-2 rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-deep text-maroon-dark hover:brightness-110 active:scale-95 transition-all shadow-xs"
          aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
          title={isPlaying ? 'Pause Music' : 'Play Music'}
        >
          {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
        </button>

        {/* Music Info Label (hover or expanded) */}
        <div
          className="cursor-pointer ml-2 mr-1 hidden sm:flex flex-col text-left select-none max-w-[130px] overflow-hidden"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span className="text-[11px] font-royal font-semibold text-maroon truncate">
            {weddingConfig.music.title.split('—')[0]}
          </span>
          <span className="text-[9px] text-royalText-muted truncate">
            {isPlaying ? (isMuted ? 'Muted' : 'Playing') : 'Shehnai & Sitar'}
          </span>
        </div>

        {/* Mute/Unmute Button */}
        {isPlaying && (
          <button
            onClick={toggleMute}
            className="p-1.5 ml-1 rounded-full text-royalText hover:text-maroon hover:bg-gold-light/30 transition-colors"
            aria-label={isMuted ? 'Unmute music' : 'Mute music'}
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-maroon-light" /> : <Volume2 className="w-4 h-4 text-gold-deep" />}
          </button>
        )}
      </div>
    </div>
  );
};
