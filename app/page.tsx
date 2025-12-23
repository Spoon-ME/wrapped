"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronRight, Heart, Music, Sparkles, Calendar, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

const slides = [
  {
    id: "intro",
    type: "intro",
    title: "Merry Christmas, Eva",
    subtitle: "Your 2025 Wrapped",
    description: "A year of music, memories, and moments together",
  },
  {
    id: "stats",
    type: "stats",
    title: "Your Year in Music",
    stats: [
      { label: "Minutes Listened", value: "47,832", icon: Clock },
      { label: "Laughes Together", value: "Endless", icon: Music },
      { label: "Top Genre", value: "Eternal Love", icon: Sparkles },
      { label: "Days Together", value: "592", icon: Calendar },
    ],
    image: "/images/image3.jpg",
  },
  {
    id: "top-genre",
    type: "vibe",
    title: "Your Top Genre",
    vibe: "Eternal Love",
    description: "For the times I have follen for you are uncountable",
    moods: [],
  },
  {
    id: "top-songs",
    type: "top-songs",
    title: "Your Top Songs",
    songs: [
      { name: "Rainey Tapestry", artist: "Lamp", plays: "428" },
      { name: "Mrs. Magic", artist: "Strawberry Guy", plays: "389" },
      { name: "Eva", artist: "Piero Piccioni", plays: "347" },
    ],
    image: "/images/image1.jpg",
  },
  {
    id: "top-song",
    type: "song",
    title: "Your #1 Song",
    songName: "Rainey Tapestry",
    artist: "Lamp",
    plays: "428 plays",
    description: "You played this 428 times this year",
    spotifyUri: "spotify:track:3INsIMe6Ap6EJ2xXgt9NB8",
    image: "/images/lamp.jpeg",
  },
  {
    id: "top-artist",
    type: "artist",
    title: "Your Top Artist",
    artistName: "Aarav Mazumder",
    description: "You spent 14232 hours listening",
    fact: "That's 592 full days of pure magic",
    image: "/images/image5.jpg",
  },
  {
    id: "vibe",
    type: "vibe",
    title: "Your Music Vibe",
    vibe: "Eternal and everlasting togetherness",
    description: "Your music taste reflects a love that transcends time",
    moods: ["Eternal", "Romantic", "Timeless", "Together"],
  },
  {
    id: "message",
    type: "message",
    title: "To My Love",
    message:
      "Every song, every moment, every memory this year has been better with you. Here's to many more years of discovering love and life together.",
    from: "Forever yours",
    image: "/images/image.png",
  },
]

export default function EvaMusicWrapped() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [direction, setDirection] = useState<"forward" | "backward">("forward")
  const [showConfetti, setShowConfetti] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const currentSlideData = slides[currentSlide]

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setDirection("forward")
      setCurrentSlide(currentSlide + 1)
    } else if (currentSlide === slides.length - 1) {
      // Show confetti on last slide
      setShowConfetti(true)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setDirection("backward")
      setCurrentSlide(currentSlide - 1)
    }
  }

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide()
      if (e.key === "ArrowLeft") prevSlide()
    }

    window.addEventListener("keydown", handleKeyPress)
    
    // Auto-play audio on page load
    if (audioRef.current) {
      audioRef.current.volume = 0.5
      audioRef.current.play().catch((err) => {
        console.log("Audio autoplay failed, will retry on interaction:", err)
      })
    }

    return () => {
      window.removeEventListener("keydown", handleKeyPress)
    }
  }, [currentSlide])

  return (
    <>
      {/* Background Music */}
      <audio
        ref={audioRef}
        src="/SpotiDownloader.com - It's Beginning to Look a Lot like Christmas - Michael Bublé.mp3"
        loop
        autoPlay
      />

      {/* Confetti and Snow Effect */}
      {showConfetti && (
        <>
          {/* Snowflakes */}
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={`snow-${i}`}
              style={{
                position: "fixed",
                top: "-20px",
                left: `${Math.random() * 100}%`,
                fontSize: "24px",
                color: "white",
                textShadow: "0 0 10px rgba(255, 255, 255, 0.8)",
                animation: `fall-snow ${3 + Math.random() * 5}s linear ${Math.random() * 2}s infinite`,
                pointerEvents: "none",
                zIndex: 9999,
              }}
            >
              ❄
            </div>
          ))}

          {/* Confetti pieces */}
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={`confetti-${i}`}
              style={{
                position: "fixed",
                top: "-10px",
                left: `${Math.random() * 100}%`,
                width: `${5 + Math.random() * 5}px`,
                height: `${5 + Math.random() * 5}px`,
                backgroundColor: ["#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#FF6B9D", "#FFB4B4", "#FFE66D", "#95E1D3"][Math.floor(Math.random() * 8)],
                borderRadius: Math.random() > 0.5 ? "50%" : "0%",
                animation: i % 2 === 0 ? `confetti-fall ${3 + Math.random() * 4}s linear ${Math.random() * 2}s infinite` : `confetti-slide ${3 + Math.random() * 4}s linear ${Math.random() * 2}s infinite`,
                pointerEvents: "none",
                zIndex: 9999,
              }}
            />
          ))}
        </>
      )}

      <main className="h-screen w-screen bg-gradient-to-br from-amber-950 via-red-950 to-orange-950 flex items-center justify-center p-3 sm:p-4 overflow-hidden relative">
      {/* Background Decorative Elements - Warm Fireplace Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-48 sm:w-72 h-48 sm:h-72 bg-orange-600/30 rounded-full blur-3xl animate-pulse duration-7000"></div>
        <div className="absolute bottom-10 right-10 w-64 sm:w-96 h-64 sm:h-96 bg-red-600/25 rounded-full blur-3xl animate-pulse duration-8000 delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-48 sm:w-64 h-48 sm:h-64 bg-yellow-600/20 rounded-full blur-2xl animate-pulse duration-9000 delay-2000"></div>
      </div>

      <div className="w-full max-w-sm sm:max-w-md mx-auto relative z-10 h-full flex flex-col">
        {/* Slide Container */}
        <div className="relative flex-1 flex flex-col">
          <Card
            key={currentSlideData.id}
            className={cn(
              "p-3 sm:p-5 md:p-8 h-full flex flex-col justify-between shadow-2xl border-4 border-amber-600/60 animate-in backdrop-blur-sm bg-gradient-to-br from-amber-900/95 via-orange-900/90 to-red-900/95",
              direction === "forward"
                ? "slide-in-from-right-full fade-in duration-500"
                : "slide-in-from-left-full fade-in duration-500",
            )}
          >
            {/* Intro Slide */}
            {currentSlideData.type === "intro" && (
              <div className="flex flex-col items-center justify-center flex-1 text-center space-y-3 sm:space-y-6">
                {/* Decorative stars around image */}
                <div className="relative w-40 sm:w-56 h-48 sm:h-64">
                  {/* Floating decorative elements */}
                  <div className="absolute -top-4 sm:-top-6 -left-4 sm:-left-6 w-8 sm:w-12 h-8 sm:h-12 text-primary/30 animate-bounce duration-3000 text-base sm:text-2xl">✨</div>
                  <div className="absolute -top-2 sm:-top-4 -right-6 sm:-right-8 w-8 sm:w-10 h-8 sm:h-10 text-primary/25 animate-bounce duration-4000 delay-500 text-sm sm:text-lg">💝</div>
                  <div className="absolute -bottom-4 sm:-bottom-6 -right-2 sm:-right-4 w-8 sm:w-12 h-8 sm:h-12 text-primary/20 animate-bounce duration-3500 delay-1000 text-base sm:text-2xl">✨</div>
                  <div className="absolute -bottom-2 sm:-bottom-4 -left-4 sm:-left-6 w-8 sm:w-10 h-8 sm:h-10 text-primary/25 animate-bounce duration-4500 delay-700 text-sm sm:text-lg">🎵</div>

                  {/* Image with Shaped Border */}
                  <div className="relative w-full h-full animate-in zoom-in duration-700">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 to-amber-600/10 rounded-3xl transform -rotate-6 animate-pulse"></div>
                    <div className="absolute inset-0 bg-gradient-to-tl from-red-500/20 to-transparent rounded-3xl transform rotate-3 animate-pulse duration-3000 delay-500"></div>
                    <div className="relative w-full h-full rounded-3xl overflow-hidden border-4 border-amber-400 shadow-2xl hover:shadow-3xl transition-all duration-300">
                      <img
                        src="/images/image2.jpg"
                        alt="Eva"
                        className="w-full h-full object-cover animate-in zoom-in-150 duration-1000"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                    <div className="absolute -bottom-2 sm:-bottom-3 -right-2 sm:-right-3 w-12 sm:w-20 h-12 sm:h-20 bg-orange-500/40 rounded-full blur-2xl animate-pulse duration-4000"></div>
                    <div className="absolute -top-2 sm:-top-3 -left-2 sm:-left-3 w-10 sm:w-16 h-10 sm:h-16 bg-red-500/30 rounded-full blur-xl animate-pulse duration-3000 delay-500"></div>
                  </div>
                </div>

                <div className="space-y-2 sm:space-y-4 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
                  <h1 className="font-serif text-3xl sm:text-5xl font-bold text-balance text-amber-100 drop-shadow-lg">{currentSlideData.title}</h1>
                  <div className="h-1 w-12 sm:w-16 bg-gradient-to-r from-amber-400/40 via-orange-400/60 to-amber-400/40 mx-auto rounded-full"></div>
                  <p className="text-lg sm:text-2xl font-medium text-amber-50">{currentSlideData.subtitle}</p>
                  <p className="text-xs sm:text-lg text-amber-100/70 leading-relaxed">{currentSlideData.description}</p>
                </div>
              </div>
            )}

            {/* Stats Slide */}
            {currentSlideData.type === "stats" && (
              <div className="flex flex-col flex-1 space-y-2 sm:space-y-4">
                <div className="animate-in fade-in slide-in-from-top-6 duration-700">
                  <h2 className="font-serif text-xl sm:text-3xl font-bold text-center text-balance text-amber-100 drop-shadow-lg">
                    {currentSlideData.title}
                  </h2>
                  <div className="flex justify-center mt-1 sm:mt-2">
                    <div className="h-0.5 sm:h-1 w-12 sm:w-16 bg-gradient-to-r from-transparent via-orange-400/60 to-transparent rounded-full"></div>
                  </div>
                </div>

                {currentSlideData.image && (
                  <div className="flex justify-center animate-in zoom-in duration-700 delay-100">
                    <div className="relative w-20 sm:w-32 h-20 sm:h-32">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full animate-pulse"></div>
                      <div className="absolute inset-2 rounded-full overflow-hidden border-3 border-amber-400/30 shadow-xl">
                        <img
                          src={currentSlideData.image || "/placeholder.svg"}
                          alt="Eva"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent"></div>
                      </div>
                      <div className="absolute -inset-1.5 rounded-full border-2 border-amber-400/20 animate-spin duration-8000" style={{animationDirection: 'reverse'}}></div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-1.5 sm:gap-2 flex-1">
                  {currentSlideData.stats?.map((stat, idx) => (
                    <Card
                      key={idx}
                      className={cn(
                        "p-1.5 sm:p-3 flex flex-col items-center justify-center text-center space-y-0.5 sm:space-y-1 bg-gradient-to-br from-orange-600/40 to-red-600/30 border-2 border-orange-500/60 animate-in fade-in slide-in-from-bottom-4 hover:shadow-md transition-all duration-300 cursor-default",
                        `delay-${100 + idx * 100}`,
                      )}
                    >
                      <div className="p-1 sm:p-1.5 bg-amber-400/20 rounded-full animate-pulse">
                        <stat.icon className="w-3 sm:w-4 h-3 sm:h-4 text-amber-300" />
                      </div>
                      <p className="text-lg sm:text-3xl font-bold bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent leading-tight">{stat.value}</p>
                      <p className="text-xs sm:text-sm font-medium text-amber-100/80 uppercase tracking-tight line-clamp-1 text-center leading-tight">{stat.label}</p>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Top Genre Slide */}
            {currentSlideData.type === "vibe" && currentSlideData.id === "top-genre" && (
              <div className="flex flex-col flex-1 space-y-12">
                <div className="animate-in fade-in slide-in-from-top-6 duration-700">
                  <h2 className="font-serif text-4xl font-bold text-center text-balance text-amber-100 drop-shadow-lg">
                    {currentSlideData.title}
                  </h2>
                  <div className="flex justify-center mt-3">
                    <div className="h-1 w-20 bg-gradient-to-r from-transparent via-orange-400/60 to-transparent rounded-full"></div>
                  </div>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center space-y-8">
                  {/* Decorative elements */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-20 left-4 text-amber-400/40 text-4xl animate-bounce duration-4000">♪</div>
                    <div className="absolute bottom-20 right-4 text-orange-400/40 text-4xl animate-bounce duration-3000 delay-1000">♫</div>
                  </div>

                  <div className="relative text-center space-y-6 z-10">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-orange-500/20 to-red-500/20 flex items-center justify-center mx-auto animate-in zoom-in duration-700">
                      <div className="w-28 h-28 rounded-full border-4 border-orange-400/40 flex items-center justify-center animate-pulse">
                        <Sparkles className="w-12 h-12 text-amber-300" />
                      </div>
                    </div>
                    <h3 className="text-4xl font-bold text-amber-100 drop-shadow-sm">{currentSlideData.vibe}</h3>
                    <p className="text-lg text-amber-100/70 text-balance leading-relaxed italic">{currentSlideData.description}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Top Songs Slide */}
            {currentSlideData.type === "top-songs" && (
              <div className="flex flex-col flex-1 space-y-8">
                <div className="animate-in fade-in slide-in-from-top-6 duration-700">
                  <h2 className="font-serif text-4xl font-bold text-center text-balance text-amber-100 drop-shadow-lg">
                    {currentSlideData.title}
                  </h2>
                  <div className="flex justify-center mt-3">
                    <div className="h-1 w-20 bg-gradient-to-r from-transparent via-orange-400/60 to-transparent rounded-full"></div>
                  </div>
                </div>

                {currentSlideData.image && (
                  <div className="flex justify-center animate-in zoom-in duration-700 delay-100">
                    <div className="relative w-44 h-44">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 to-red-500/10 rounded-3xl animate-pulse"></div>
                      <div className="relative w-full h-full rounded-3xl overflow-hidden border-4 border-orange-500/50 shadow-2xl">
                        <img
                          src={currentSlideData.image || "/placeholder.svg"}
                          alt="Songs"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex-1 flex flex-col justify-center space-y-3">
                  {currentSlideData.songs?.map((song, idx) => (
                    <Card
                      key={idx}
                      className={cn(
                        "p-5 bg-gradient-to-r from-orange-600/40 to-red-600/30 border-2 border-orange-500/50 hover:from-orange-600/50 hover:to-red-600/40 hover:shadow-lg hover:scale-102 transition-all duration-300 animate-in fade-in slide-in-from-left-4 group cursor-default",
                        `delay-${100 + idx * 150}`,
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-3xl font-bold bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent w-10 text-center group-hover:scale-125 transition-transform">#{idx + 1}</div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-bold text-amber-50 truncate group-hover:text-amber-200 transition-colors">{song.name}</h3>
                          <p className="text-sm text-amber-100/70 truncate">{song.artist}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-sm font-bold text-amber-300 bg-amber-500/20 px-3 py-1 rounded-full">{song.plays}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Song Slide */}
            {currentSlideData.type === "song" && (
              <div className="flex flex-col items-center justify-center flex-1 space-y-8">
                <div className="animate-in fade-in slide-in-from-top-6 duration-700">
                  <h2 className="font-serif text-4xl font-bold text-center text-balance text-amber-100 drop-shadow-lg">
                    {currentSlideData.title}
                  </h2>
                  <div className="flex justify-center mt-3">
                    <div className="h-1 w-20 bg-gradient-to-r from-transparent via-orange-400/60 to-transparent rounded-full"></div>
                  </div>
                </div>

                {currentSlideData.image ? (
                  <div className="relative w-56 h-56 animate-in zoom-in duration-700 delay-100">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 to-amber-600/10 rounded-3xl transform -rotate-6 animate-pulse"></div>
                    <div className="absolute inset-0 bg-gradient-to-tl from-red-500/20 to-transparent rounded-3xl transform rotate-3 animate-pulse duration-3000 delay-500"></div>
                    <div className="relative w-full h-full rounded-3xl overflow-hidden border-4 border-orange-400 shadow-2xl hover:shadow-3xl transition-shadow">
                      <img
                        src={currentSlideData.image}
                        alt="Song"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                    <div className="absolute -inset-3 rounded-3xl border-2 border-orange-400/30 animate-spin duration-8000" style={{animationDirection: 'reverse'}}></div>
                    <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-orange-500/40 rounded-full blur-xl animate-pulse duration-4000"></div>
                  </div>
                ) : (
                  <div className="w-56 h-56 rounded-3xl bg-gradient-to-br from-orange-600/30 to-red-600/10 flex items-center justify-center animate-in zoom-in duration-700 border-4 border-orange-400/20 shadow-2xl">
                    <Music className="w-28 h-28 text-orange-400/60" />
                  </div>
                )}

                <div className="text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                  <h3 className="text-4xl font-bold text-amber-100 drop-shadow-sm">{currentSlideData.songName}</h3>
                  <div className="h-1 w-12 bg-gradient-to-r from-orange-400/40 via-orange-400/60 to-orange-400/40 mx-auto rounded-full"></div>
                  <p className="text-xl text-amber-100/70">{currentSlideData.artist}</p>
                  <div className="inline-block bg-orange-600/30 border-2 border-orange-500/50 px-6 py-2 rounded-full">
                    <p className="text-lg font-bold text-amber-300">{currentSlideData.plays}</p>
                  </div>
                </div>

                {currentSlideData.spotifyUri && (
                  <Button
                    size="lg"
                    className="mt-4 bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500"
                    onClick={() =>
                      window.open(
                        `https://open.spotify.com/track/${currentSlideData.spotifyUri?.split(":")[2]}`,
                        "_blank",
                      )
                    }
                  >
                    <Music className="w-5 h-5 mr-2" />
                    Play on Spotify
                  </Button>
                )}
              </div>
            )}

            {/* Artist Slide */}
            {currentSlideData.type === "artist" && (
              <div className="flex flex-col items-center justify-center flex-1 space-y-8">
                <div className="animate-in fade-in slide-in-from-top-6 duration-700">
                  <h2 className="font-serif text-4xl font-bold text-center text-balance text-amber-100 drop-shadow-lg">
                    {currentSlideData.title}
                  </h2>
                  <div className="flex justify-center mt-3">
                    <div className="h-1 w-20 bg-gradient-to-r from-transparent via-orange-400/60 to-transparent rounded-full"></div>
                  </div>
                </div>

                {currentSlideData.image ? (
                  <div className="relative w-64 h-64 animate-in zoom-in duration-700 delay-100">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 via-red-500/20 to-amber-600/20 rounded-full animate-pulse" />
                    <div className="absolute inset-0 bg-gradient-to-tl from-red-500/20 to-transparent rounded-full animate-pulse duration-3000 delay-500" />
                    <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-amber-400/40 shadow-2xl hover:shadow-3xl transition-shadow">
                      <img
                        src={currentSlideData.image || "/placeholder.svg"}
                        alt="Artist"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent"></div>
                    </div>
                    <div className="absolute -inset-4 rounded-full border-2 border-amber-400/30 animate-spin duration-8000" style={{animationDirection: 'reverse'}}></div>
                    <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-500/30 rounded-full blur-2xl animate-pulse duration-4000"></div>
                    <div className="absolute -top-6 -left-6 w-24 h-24 bg-red-500/25 rounded-full blur-xl animate-pulse duration-3000 delay-500"></div>
                  </div>
                ) : (
                  <div className="w-64 h-64 rounded-full bg-gradient-to-br from-orange-600 via-red-600 to-amber-600/30 flex items-center justify-center animate-in zoom-in duration-700 border-4 border-amber-400/30 shadow-2xl">
                    <div className="w-60 h-60 rounded-full bg-gradient-to-br from-amber-900/95 via-orange-900/90 to-red-900/95 flex items-center justify-center">
                      <Sparkles className="w-24 h-24 text-amber-300" />
                    </div>
                  </div>
                )}

                <div className="text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                  <h3 className="text-4xl font-bold text-amber-100 drop-shadow-sm">{currentSlideData.artistName}</h3>
                  <div className="h-1 w-12 bg-gradient-to-r from-orange-400/40 via-orange-400/60 to-orange-400/40 mx-auto rounded-full"></div>
                  <p className="text-lg text-amber-100/70 leading-relaxed">{currentSlideData.description}</p>
                  <div className="pt-2">
                    <p className="text-base font-bold text-amber-300 italic bg-orange-600/30 px-4 py-2 rounded-full inline-block">{currentSlideData.fact}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Vibe Slide */}
            {currentSlideData.type === "vibe" && currentSlideData.id === "vibe" && (
              <div className="flex flex-col flex-1 space-y-10">
                <div className="animate-in fade-in slide-in-from-top-6 duration-700">
                  <h2 className="font-serif text-4xl font-bold text-center text-balance text-amber-100 drop-shadow-lg">
                    {currentSlideData.title}
                  </h2>
                  <div className="flex justify-center mt-3">
                    <div className="h-1 w-20 bg-gradient-to-r from-transparent via-orange-400/60 to-transparent rounded-full"></div>
                  </div>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center space-y-8">
                  {/* Decorative floating elements */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-20 right-6 text-amber-400/40 text-5xl animate-bounce duration-3000">♪</div>
                    <div className="absolute bottom-24 left-6 text-orange-400/40 text-5xl animate-bounce duration-4000 delay-1000">♫</div>
                  </div>

                  <div className="text-center space-y-6 z-10">
                    <h3 className="text-4xl font-bold text-amber-100 drop-shadow-sm leading-relaxed">{currentSlideData.vibe}</h3>
                    <p className="text-lg text-amber-100/70 text-balance leading-relaxed italic">{currentSlideData.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-3 justify-center max-w-sm">
                    {currentSlideData.moods?.map((mood, idx) => (
                      <div
                        key={idx}
                        className={cn(
                          "px-6 py-3 rounded-full bg-gradient-to-r from-orange-600/40 to-red-600/30 text-amber-100 font-bold border border-orange-500/50 animate-in fade-in slide-in-from-bottom-4 hover:shadow-lg hover:scale-110 transition-all duration-300 cursor-default",
                          `delay-${100 + idx * 150}`,
                        )}
                      >
                        {mood}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Message Slide */}
            {currentSlideData.type === "message" && (
              <div className="flex flex-col items-center justify-center flex-1 space-y-8 text-center">
                {/* Floating hearts */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-8 left-8 text-red-400/50 text-3xl animate-bounce duration-3000">♥</div>
                  <div className="absolute top-12 right-8 text-orange-400/45 text-2xl animate-bounce duration-4000 delay-500">♥</div>
                  <div className="absolute bottom-16 left-10 text-amber-400/40 text-2xl animate-bounce duration-3500 delay-700">♥</div>
                </div>

                <div className="animate-in fade-in slide-in-from-top-6 duration-700 z-10">
                  <Heart className="w-20 h-20 text-amber-300 fill-amber-300 animate-pulse drop-shadow-lg" />
                  <h2 className="font-serif text-4xl font-bold text-balance text-amber-100 mt-4 drop-shadow-lg">{currentSlideData.title}</h2>
                  <div className="flex justify-center mt-3">
                    <div className="h-1 w-20 bg-gradient-to-r from-transparent via-orange-400/60 to-transparent rounded-full"></div>
                  </div>
                </div>

                {currentSlideData.image && (
                  <div className="animate-in zoom-in duration-700 delay-100">
                    <div className="grid grid-cols-2 gap-3 w-64 h-64">
                      {[1, 2, 3, 4].map((num, idx) => (
                        <div
                          key={idx}
                          className={cn(
                            "rounded-2xl overflow-hidden border-3 border-amber-400/40 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4",
                            `delay-${200 + idx * 150}`,
                          )}
                        >
                          <img
                            src={`/images/image${num}.jpg`}
                            alt={`Memory ${num}`}
                            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500 z-10 max-w-sm">
                  <p className="text-lg leading-relaxed text-amber-50 text-balance drop-shadow-sm">{currentSlideData.message}</p>
                  <div className="pt-2">
                    <p className="text-xl text-amber-300 font-bold italic bg-orange-600/30 px-6 py-3 rounded-full inline-block">{currentSlideData.from}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between pt-4 sm:pt-8 border-t border-amber-600/30 gap-2 sm:gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={prevSlide}
                disabled={currentSlide === 0}
                className="text-xs sm:text-sm text-amber-100/60 hover:text-amber-100 hover:bg-orange-600/20 transition-all duration-300 disabled:opacity-30 px-2 sm:px-4"
              >
                ← <span className="hidden sm:inline">Back</span>
              </Button>

              <div className="flex gap-1 sm:gap-2">
                {slides.map((_, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "rounded-full transition-all duration-500 cursor-pointer hover:bg-orange-500/40",
                      idx === currentSlide ? "bg-gradient-to-r from-amber-400 to-orange-400 w-6 sm:w-8 h-2 sm:h-2.5 shadow-lg" : "bg-amber-600/30 w-1.5 sm:w-2 h-1.5 sm:h-2 hover:w-2 sm:hover:w-3 hover:h-2 sm:hover:h-3",
                    )}
                  />
                ))}
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={nextSlide}
                disabled={currentSlide === slides.length - 1}
                className="text-xs sm:text-sm text-amber-100 hover:bg-orange-600/20 transition-all duration-300 disabled:opacity-30 disabled:text-amber-100/60 px-2 sm:px-4"
              >
                <span className="hidden sm:inline">{currentSlide === slides.length - 1 ? "End" : "Next"}</span>
                <span className="sm:hidden">{currentSlide === slides.length - 1 ? "✓" : "→"}</span>
                <ChevronRight className="w-3 sm:w-4 h-3 sm:h-4 ml-0 sm:ml-1" />
              </Button>
            </div>
          </Card>
        </div>

        {/* Progress Text with decorative line */}
        <div className="text-center mt-6 space-y-2">
          <div className="h-0.5 bg-gradient-to-r from-transparent via-orange-500/40 to-transparent rounded-full"></div>
          <p className="text-sm font-medium text-amber-100/70">
            Slide <span className="text-amber-300 font-bold">{currentSlide + 1}</span> of <span className="text-amber-300 font-bold">{slides.length}</span>
          </p>
        </div>
      </div>
    </main>
    </>
  )
}
