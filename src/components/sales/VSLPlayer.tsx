import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const VSLPlayer = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // Garante que o vídeo comece tocando mudo (autoplay com som é bloqueado pelos navegadores)
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {
      // Se o navegador ainda assim bloquear, o overlay já cobre o vídeo
    });
  }, []);

  // Sincroniza estado de play/pause e mute
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onVolume = () => setIsMuted(v.muted);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("volumechange", onVolume);
    return () => {
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("volumechange", onVolume);
    };
  }, []);

  // Bloqueia menu de contexto (impede "salvar vídeo", etc.)
  const blockContextMenu = (e: React.MouseEvent) => e.preventDefault();

  const handleStart = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.muted = false;
    v.volume = 1;
    v.play().catch(() => {});
    setStarted(true);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted && v.volume === 0) v.volume = 1;
  };

  return (
    <div
      className="relative w-full aspect-video rounded-2xl overflow-hidden bg-walnut shadow-[var(--shadow-deep)] select-none"
      onContextMenu={blockContextMenu}
    >
      <video
        ref={videoRef}
        src="/video-hero.mp4"
        poster="/video-hero-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        playsInline
        muted
        autoPlay
        preload="metadata"
        controls={false}
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback nofullscreen"
        onContextMenu={blockContextMenu}
      />

      {!started && (
        <button
          onClick={handleStart}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 sm:gap-4 group cursor-pointer pt-12 sm:pt-0"
          aria-label="Ativar som do vídeo"
        >
          {/* Escurecido para destacar o overlay */}
          <span className="absolute inset-0 bg-walnut/55 backdrop-blur-[2px] transition-opacity duration-300 group-hover:bg-walnut/45" />

          {/* Aviso topo - vídeo já começou */}
          <span className="absolute top-2 sm:top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 sm:gap-2 bg-[hsl(0_78%_52%)] text-cream px-2.5 py-1 sm:px-4 sm:py-2 rounded-full text-[10px] sm:text-sm font-medium uppercase tracking-wider shadow-lg animate-soft-pulse whitespace-nowrap">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-cream animate-pulse" />
            Seu vídeo já começou
          </span>

          {/* Botão play central */}
          <span className="relative w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-cream/95 flex items-center justify-center shadow-[var(--shadow-glow)] transition-transform duration-500 group-hover:scale-110">
            <Volume2 className="w-7 h-7 sm:w-10 sm:h-10 text-walnut ml-0.5" />
          </span>

          <span className="relative text-cream font-display text-base sm:text-2xl text-center px-6 max-w-md text-balance leading-snug">
            Clique para ouvir o vídeo
          </span>
          <span className="relative text-cream/75 text-[11px] sm:text-sm text-center px-6 max-w-sm">
            Aumente o volume do seu aparelho
          </span>
        </button>
      )}

      {/* Controles minimalistas após iniciar: somente play/pause e volume */}
      {started && (
        <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pausar vídeo" : "Reproduzir vídeo"}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-walnut/70 hover:bg-walnut/90 backdrop-blur-md text-cream flex items-center justify-center transition-colors shadow-md"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-cream" />
            ) : (
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-cream ml-0.5" />
            )}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Ativar som" : "Silenciar"}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-walnut/70 hover:bg-walnut/90 backdrop-blur-md text-cream flex items-center justify-center transition-colors shadow-md"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 sm:w-5 sm:h-5" />
            ) : (
              <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default VSLPlayer;
