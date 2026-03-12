import { useState } from "react";

const VIDEOS = [
  { src: "/videos/edge-bg.mp4", label: "Edge (current default)", desc: "The original Edge Esmeralda background" },
  { src: "/videos/slow-clouds-bg.mp4", label: "Slow Clouds (generated)", desc: "AI-generated slow drifting clouds" },
  { src: "/videos/golden-waves-bg.mp4", label: "Golden Waves", desc: "Sunset ocean waves rolling onto golden sand" },
  { src: "/videos/sunny-meadow-bg.mp4", label: "Sunny Meadow", desc: "Sunlit grass swaying in a warm breeze, golden hour" },
  { src: "/videos/sunset-clouds-bg.mp4", label: "Sunset Clouds", desc: "Painterly warm sunset sky with soft pink & gold tones" },
  { src: "/videos/cosmic-drift-bg.mp4", label: "Cosmic Drift", desc: "Stylized outer space nebula with warm golden stars" },
  { src: "/videos/sunshine-bg.mp4", label: "Sunshine", desc: "Warm sunshine rays filtering through soft white clouds" },
  { src: "/videos/cloud-bg.mp4", label: "Cloud BG (original)", desc: "Original cloud background video" },
];

const Backgrounds = () => {
  const [fullscreen, setFullscreen] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-2">
          Background Options
        </h1>
        <p className="text-white/50 mb-10">
          Click any video to preview fullscreen. These are candidates for the homepage background.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VIDEOS.map((v) => (
            <div
              key={v.src}
              className="border border-white/10 bg-white/5 p-4 cursor-pointer hover:bg-white/10 transition-all group"
              onClick={() => setFullscreen(v.src)}
            >
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full aspect-video object-cover mb-3"
              >
                <source src={v.src} type="video/mp4" />
              </video>
              <h3 className="text-lg font-bold uppercase tracking-tight">{v.label}</h3>
              <p className="text-white/50 text-sm">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen preview overlay */}
      {fullscreen && (
        <div
          className="fixed inset-0 z-50 bg-black cursor-pointer flex items-center justify-center"
          onClick={() => setFullscreen(null)}
        >
          <video
            key={fullscreen}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={fullscreen} type="video/mp4" />
          </video>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 text-sm font-medium uppercase tracking-wide">
            Click anywhere to close
          </div>
        </div>
      )}
    </div>
  );
};

export default Backgrounds;
