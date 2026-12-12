import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Lightbulb, Moon, Pause, Play, Sun } from 'lucide-react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { HERO_MOTION_VIDEO, IMAGES, STUDIO_INFO, STUDIO_METRICS } from '../data/studioData';
import { SectionId } from './Navbar';

interface HomeSectionProps {
  heroReady: boolean;
  onNavigate: (id: SectionId) => void;
}

const STUDIO_PILLARS = [
  { num: '01', label: 'Architecture & Planning' },
  { num: '02', label: 'Bespoke Interior Design' },
  { num: '03', label: 'Photoreal 3D Visualization' },
];

export const HomeSection: React.FC<HomeSectionProps> = ({ heroReady, onNavigate }) => {
  const heroTrackRef = useRef<HTMLDivElement | null>(null);
  const panoramaRef = useRef<HTMLDivElement | null>(null);
  const proofRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [proofVisible, setProofVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Light ON = Night View (illuminated architecture), Light OFF = Day View (bright clear daylight)
  const [lightsOn, setLightsOn] = useState(false);

  // Pointer-driven 3D parallax motion values
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 20, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 20, mass: 0.6 });

  // Scroll-driven sticky 3D parallax across the 165vh hero track
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroTrackRef,
    offset: ['start start', 'end end'],
  });

  const smoothScroll = useSpring(heroScroll, { stiffness: 110, damping: 24, mass: 0.45 });

  // Distinct multi-plane scroll parallax speeds (unmistakably visible on scroll)
  const bgGridY = useTransform(smoothScroll, [0, 1], [0, -120]);
  const bgGlowScale = useTransform(smoothScroll, [0, 1], [1, 1.22]);

  const leftCopyY = useTransform(smoothScroll, [0, 1], [0, -78]);
  const leftCopyOpacity = useTransform(smoothScroll, [0, 0.85, 1], [1, 1, 0.82]);

  // Curved 3D video showcase frame: lifts, zooms slightly, and rotates smoothly in 3D as you scroll
  const frameScrollY = useTransform(smoothScroll, [0, 1], [18, -72]);
  const frameScrollScale = useTransform(smoothScroll, [0, 1], [0.97, 1.07]);
  const frameScrollRotateY = useTransform(smoothScroll, [0, 1], [-5, 6]);
  const frameScrollRotateX = useTransform(smoothScroll, [0, 1], [3, -3.5]);

  // Pointer 3D tilt combined with scroll 3D perspective
  const pointerRotateY = useTransform(smoothX, [-0.5, 0.5], [-6.5, 6.5]);
  const pointerRotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const combinedRotateY = useTransform(
    [pointerRotateY, frameScrollRotateY],
    ([px, sx]: number[]) => px + sx
  );
  const combinedRotateX = useTransform(
    [pointerRotateX, frameScrollRotateX],
    ([py, sy]: number[]) => py + sy
  );

  // Foreground depth accents moving faster on scroll for real 3D separation
  const accentTopY = useTransform(smoothScroll, [0, 1], [32, -110]);
  const accentBottomY = useTransform(smoothScroll, [0, 1], [48, -95]);
  const scrollRailScaleY = useTransform(smoothScroll, [0, 1], [0.1, 1]);

  // Scroll-driven panorama parallax below proof stats
  const { scrollYProgress: panoramaScroll } = useScroll({
    target: panoramaRef,
    offset: ['start end', 'end start'],
  });
  const panoramaImgY = useTransform(panoramaScroll, [0, 1], ['-18%', '18%']);
  const panoramaImgScale = useTransform(panoramaScroll, [0, 1], [1.16, 1.04]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches && videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    const node = proofRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setProofVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const toggleLights = () => {
    setLightsOn((prev) => !prev);
  };

  const toggleVideoPlayback = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section id="home" className="relative scroll-mt-0">
      {/* AWARD-WINNING STICKY 3D PARALLAX HERO STAGE */}
      <div
        ref={heroTrackRef}
        className="relative lg:h-[160vh] w-full bg-[#13100E] text-[#F4EFE8]"
      >
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative lg:sticky lg:top-0 min-h-screen lg:h-screen w-full overflow-hidden flex items-center bg-[#13100E]"
        >
          {/* DEPTH LAYER 0: Architectural Drafting Grid + Dynamic Ambient Lighting Aura */}
          <motion.div
            aria-hidden="true"
            style={reducedMotion ? undefined : { y: bgGridY }}
            className="pointer-events-none absolute -inset-x-0 -top-24 -bottom-40"
          >
            <div
              className="w-full h-full opacity-100"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(244,239,232,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,239,232,0.035) 1px, transparent 1px)',
                backgroundSize: '72px 72px',
              }}
            />
          </motion.div>

          {/* Subtle Warm Architectural Glow behind the Curved 3D Frame (intensifies warmly when Lights ON / Night View) */}
          <motion.div
            aria-hidden="true"
            style={reducedMotion ? undefined : { scale: bgGlowScale }}
            className="pointer-events-none absolute inset-0 transition-opacity duration-700"
          >
            <div
              className="absolute right-[4%] top-[12%] w-[560px] h-[560px] rounded-full blur-[130px] transition-all duration-700"
              style={{
                background: lightsOn
                  ? 'radial-gradient(circle, rgba(232,117,58,0.28) 0%, rgba(192,90,40,0.1) 48%, transparent 74%)'
                  : 'radial-gradient(circle, rgba(237,227,216,0.14) 0%, rgba(224,107,53,0.08) 48%, transparent 74%)',
              }}
            />
          </motion.div>

          {/* Main 2-Column Hero Layout */}
          <div className="relative z-10 w-full max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14 pt-28 pb-16 lg:pt-20 lg:pb-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
              {/* DEPTH LAYER 1: Left Unified Bold Typography & Studio Positioning */}
              <motion.div
                style={reducedMotion ? undefined : { y: leftCopyY, opacity: leftCopyOpacity }}
                className="lg:col-span-6 relative z-20"
              >
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Burnt-Orange Architectural Accent Lead-in */}
                  <div className="flex items-center gap-3 mb-5">
                    <span className="w-8 h-[2px] bg-[#E06B35]" aria-hidden="true" />
                    <p className="text-[12.5px] sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#E06B35]">
                      {STUDIO_INFO.tagline} · Bengaluru
                    </p>
                  </div>

                  {/* UNIFIED SINGLE-FONT BOLD DISPLAY HEADLINE: Jain Creation Studios */}
                  <h1 className="text-[clamp(2.85rem,5.6vw,4.95rem)] font-semibold leading-[1.01] tracking-[-0.035em] text-[#F4EFE8] text-balance mb-6">
                    Jain Creation
                    <br />
                    Studios<span className="text-[#E06B35]">.</span>
                  </h1>

                  {/* Lead Designer & 3D Visualizer Line */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14px] sm:text-[15px] font-medium text-[#F4EFE8] mb-5">
                    <span>{STUDIO_INFO.engineerName}</span>
                    <span className="text-[#E06B35]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#F4EFE8]/68 font-normal">
                      {STUDIO_INFO.engineerTitle}
                    </span>
                  </div>

                  <p className="text-[15px] sm:text-[16px] leading-[1.68] text-[#F4EFE8]/68 max-w-[490px] mb-9">
                    Bespoke residential villas, contemporary commercial architecture, tactile
                    interiors, and photorealistic 3D visualizations crafted with Vastu precision
                    and timeless material honesty.
                  </p>

                  {/* Primary & Secondary Action Buttons */}
                  <div className="flex flex-wrap items-center gap-4 sm:gap-5 mb-10">
                    <button
                      type="button"
                      onClick={() => onNavigate('projects')}
                      className="inline-flex items-center gap-2.5 bg-[#E06B35] text-[#13100E] hover:bg-[#EB7840] px-6 py-3.5 rounded-[10px] text-[13.5px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_12px_30px_rgba(224,107,53,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EFE8]"
                    >
                      <span>Explore Projects</span>
                      <ArrowDownRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[10px] bg-[#1E1916] text-[#F4EFE8] border border-[#F4EFE8]/16 hover:border-[#E06B35]/60 hover:bg-[#251F1B] text-[13.5px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E06B35]"
                    >
                      <span>Book Consultation</span>
                    </button>
                  </div>

                  {/* Editorial 3-Pillar Strip */}
                  <div className="pt-6 border-t border-[#F4EFE8]/12 grid grid-cols-3 gap-4 max-w-[500px]">
                    {STUDIO_PILLARS.map((pillar) => (
                      <div key={pillar.num}>
                        <div className="text-[11px] font-mono-tech text-[#E06B35] font-medium">
                          {pillar.num}
                        </div>
                        <div className="mt-1 text-[12.5px] font-medium text-[#F4EFE8]/85 leading-snug">
                          {pillar.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>

              {/* DEPTH LAYER 2: Sculpted Curved-Corner Interactive 3D Elevation Frame with Day/Night Light Switch */}
              <div className="lg:col-span-6 relative flex items-center justify-center">
                <div className="relative w-full max-w-[540px] lg:max-w-[570px]">
                  {/* Foreground Parallax Elevation Tag (moves faster on scroll for unmistakable 3D depth) */}
                  <motion.div
                    aria-hidden="true"
                    style={reducedMotion ? undefined : { y: accentTopY }}
                    className="hidden sm:flex absolute -top-5 -left-6 z-30 items-center gap-2.5 bg-[#1B1714]/94 backdrop-blur-md border border-[#E06B35]/40 rounded-[12px] px-3.5 py-2 shadow-[0_16px_34px_rgba(0,0,0,0.45)] pointer-events-none"
                  >
                    <span className="w-4 h-[1.5px] bg-[#E06B35]" aria-hidden="true" />
                    <span className="text-[11px] font-mono-tech tracking-[0.16em] uppercase text-[#F4EFE8]">
                      3D Interactive Elevation
                    </span>
                  </motion.div>

                  {/* Curved-Corner 3D Tilting & Scroll-Parallax Frame */}
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.95 }}
                    animate={
                      heroReady
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0, y: 24, scale: 0.95 }
                    }
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
                    style={
                      reducedMotion
                        ? undefined
                        : {
                            transformPerspective: 1400,
                            rotateX: combinedRotateX,
                            rotateY: combinedRotateY,
                            y: frameScrollY,
                            scale: frameScrollScale,
                          }
                    }
                    className={`relative p-[3px] rounded-[28px] transition-all duration-700 ${
                      lightsOn
                        ? 'bg-gradient-to-br from-[#E8753A]/75 via-[#F4EFE8]/20 to-[#E06B35]/45 shadow-[0_32px_90px_rgba(224,107,53,0.28)]'
                        : 'bg-gradient-to-br from-[#F4EFE8]/28 via-[#E06B35]/35 to-[#F4EFE8]/12 shadow-[0_32px_80px_rgba(0,0,0,0.58)]'
                    }`}
                  >
                    {/* Clickable Video Canvas inside Curved-Corner Frame */}
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={toggleLights}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggleLights();
                        }
                      }}
                      aria-label={
                        lightsOn
                          ? 'Night View active with lights on. Click to switch lights off for Day View.'
                          : 'Day View active with lights off. Click to switch lights on for Night View.'
                      }
                      className="relative aspect-[4/4.6] sm:aspect-[4/4.4] max-h-[650px] w-full rounded-[25px] overflow-hidden bg-[#1A1613] cursor-pointer group select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E06B35]"
                    >
                      {/* Base Architectural 3D Motion Video */}
                      {!videoFailed ? (
                        <video
                          ref={videoRef}
                          src={HERO_MOTION_VIDEO}
                          poster={IMAGES.heroVilla}
                          autoPlay={!reducedMotion}
                          loop
                          muted
                          playsInline
                          preload="auto"
                          onError={() => setVideoFailed(true)}
                          className="w-full h-full object-cover object-[54%_50%] scale-[1.04] transition-all duration-700 ease-out"
                          style={{
                            filter: lightsOn
                              ? 'brightness(0.62) contrast(1.32) saturate(1.24)'
                              : 'brightness(1.03) contrast(1.04) saturate(1.03)',
                          }}
                        />
                      ) : (
                        <img
                          src={IMAGES.heroVilla}
                          alt="Modern architectural residence 3D elevation"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-all duration-700"
                          style={{
                            filter: lightsOn
                              ? 'brightness(0.66) contrast(1.28) saturate(1.2)'
                              : 'brightness(1.04) contrast(1.02)',
                          }}
                        />
                      )}

                      {/* NIGHT VIEW ATMOSPHERIC LIGHTING LAYERS (Smooth 700ms transition when Lights ON) */}
                      {/* 1. Deep Twilight Night Sky & Architectural Shadow Envelope */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                          lightsOn ? 'opacity-100' : 'opacity-0'
                        }`}
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(10,16,34,0.74) 0%, rgba(15,21,42,0.44) 38%, rgba(16,18,28,0.52) 74%, rgba(10,11,18,0.82) 100%)',
                          mixBlendMode: 'multiply',
                        }}
                      />

                      {/* 2. Deep Indigo Evening Vignette framing the illuminated villa */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                          lightsOn ? 'opacity-100' : 'opacity-0'
                        }`}
                        style={{
                          background:
                            'radial-gradient(ellipse 66% 62% at 52% 48%, rgba(12,18,36,0.08) 0%, rgba(11,16,32,0.58) 72%, rgba(7,10,20,0.86) 100%)',
                        }}
                      />

                      {/* 3. Warm Architectural Interior Lights (3-level golden glow inside glazed floors & stepped plinth) */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                          lightsOn ? 'opacity-100' : 'opacity-0'
                        }`}
                        style={{
                          background:
                            'radial-gradient(ellipse 28% 18% at 54% 37%, rgba(255,186,88,0.55) 0%, rgba(255,148,54,0.22) 52%, transparent 82%), radial-gradient(ellipse 30% 16% at 50% 56%, rgba(255,172,72,0.5) 0%, rgba(242,126,42,0.18) 54%, transparent 84%), radial-gradient(ellipse 36% 14% at 52% 76%, rgba(255,196,112,0.42) 0%, rgba(232,124,48,0.14) 55%, transparent 85%)',
                          mixBlendMode: 'screen',
                        }}
                      />

                      {/* 4. Crisp Rim Highlights so Building Geometry Stays Super Clear at Night */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                          lightsOn ? 'opacity-100' : 'opacity-0'
                        }`}
                        style={{
                          background:
                            'radial-gradient(circle at 52% 46%, rgba(255,212,148,0.24) 0%, transparent 56%)',
                          mixBlendMode: 'color-dodge',
                        }}
                      />

                      {/* Subtle Top Brand Plate inside Curved Frame */}
                      <div className="pointer-events-none absolute top-4 left-4 bg-[#13100E]/82 backdrop-blur-md border border-[#F4EFE8]/14 rounded-[10px] px-3.5 py-2">
                        <div className="text-[10px] font-mono-tech tracking-[0.18em] uppercase text-[#E06B35]">
                          {lightsOn ? 'Night Illumination' : 'Daylight Study'}
                        </div>
                        <div className="text-[12px] font-semibold text-[#F4EFE8] tracking-tight">
                          {STUDIO_INFO.firmName}
                        </div>
                      </div>

                      {/* Bottom Controls Bar ON THE VIDEO: Light ON/OFF Switch + Play/Pause */}
                      <div className="absolute inset-x-4 bottom-4 z-20 flex items-center justify-between gap-3">
                        {/* Primary Light ON / OFF Toggle Button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleLights();
                          }}
                          aria-pressed={lightsOn}
                          className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full text-[12.5px] font-semibold transition-all duration-300 cursor-pointer border shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E06B35] ${
                            lightsOn
                              ? 'bg-[#E06B35] text-[#13100E] border-[#F4A261] shadow-[0_8px_24px_rgba(224,107,53,0.45)]'
                              : 'bg-[#13100E]/88 backdrop-blur-md text-[#F4EFE8] border-[#F4EFE8]/22 hover:border-[#E06B35]'
                          }`}
                        >
                          {lightsOn ? (
                            <Moon className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <Sun className="w-3.5 h-3.5 text-[#E06B35] shrink-0" />
                          )}
                          <span className="whitespace-nowrap">
                            {lightsOn ? 'Lights ON · Night View' : 'Lights OFF · Day View'}
                          </span>
                          <Lightbulb
                            className={`w-3.5 h-3.5 shrink-0 ${
                              lightsOn ? 'fill-[#13100E]' : 'text-[#F4EFE8]/60'
                            }`}
                          />
                        </button>

                        {!videoFailed && (
                          <button
                            type="button"
                            onClick={toggleVideoPlayback}
                            aria-label={isPlaying ? 'Pause 3D elevation animation' : 'Play 3D elevation animation'}
                            className="w-10 h-10 rounded-full bg-[#13100E]/86 backdrop-blur-md text-[#F4EFE8] border border-[#F4EFE8]/20 hover:border-[#E06B35] hover:text-[#E06B35] flex items-center justify-center transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E06B35]"
                          >
                            {isPlaying ? (
                              <Pause className="w-3.5 h-3.5" />
                            ) : (
                              <Play className="w-3.5 h-3.5 ml-0.5" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>

                  {/* Foreground Bottom-Right Hint Chip moving at faster parallax speed */}
                  <motion.div
                    aria-hidden="true"
                    style={reducedMotion ? undefined : { y: accentBottomY }}
                    className="hidden sm:flex absolute -bottom-5 -right-5 z-30 items-center gap-2 bg-[#1B1714]/94 backdrop-blur-md border border-[#F4EFE8]/14 rounded-[12px] px-3.5 py-2 shadow-[0_16px_34px_rgba(0,0,0,0.45)] pointer-events-none"
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-[#E06B35]" />
                    <span className="text-[11px] text-[#F4EFE8]/82">
                      Click frame to switch Day / Night
                    </span>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>

          {/* Right-Edge Vertical Scroll Parallax Indicator */}
          <div
            aria-hidden="true"
            className="hidden lg:flex flex-col items-center gap-2.5 absolute right-5 top-1/2 -translate-y-1/2 z-20 pointer-events-none"
          >
            <span className="text-[9.5px] font-mono-tech tracking-[0.18em] text-[#F4EFE8]/45">
              SCROLL
            </span>
            <div className="relative w-[2px] h-28 bg-[#F4EFE8]/14 overflow-hidden">
              <motion.div
                style={reducedMotion ? undefined : { scaleY: scrollRailScaleY }}
                className="w-full h-full bg-[#E06B35] origin-top"
              />
            </div>
            <span className="text-[9.5px] font-mono-tech tracking-[0.18em] text-[#E06B35]">
              3D
            </span>
          </div>
        </div>
      </div>

      {/* DARK ARCHITECTURAL PROOF BAND */}
      <div
        ref={proofRef}
        className={`bg-[#13100E] text-[#F4EFE8] border-t border-[#F4EFE8]/10 py-20 sm:py-24 lg:py-28 ${
          proofVisible ? 'reveal-in' : ''
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12">
            <h2 className="text-[clamp(2rem,4.2vw,3.85rem)] font-medium leading-[1.06] tracking-[-0.03em] max-w-[660px] text-balance">
              <span className="reveal-line">
                <span className="reveal-line-inner">Designed with precision,</span>
              </span>
              <span className="reveal-line">
                <span className="reveal-line-inner text-[#F4EFE8]/55">
                  built and standing <span className="text-[#E06B35]">today.</span>
                </span>
              </span>
            </h2>

            <p className="fade-up-item text-[14.5px] sm:text-[15px] leading-[1.65] text-[#F4EFE8]/64 max-w-[400px]">
              Led by {STUDIO_INFO.engineerName} ({STUDIO_INFO.engineerTitle}), {STUDIO_INFO.firmName}{' '}
              unites architectural planning, interior design, and 3D visualization under one roof
              for residential and commercial sites across Bengaluru.
            </p>
          </div>

          {/* 4-column studio metrics grid */}
          <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 border border-[#F4EFE8]/14 rounded-[14px] overflow-hidden bg-[#191512]">
            {STUDIO_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                style={{ transitionDelay: `${idx * 70 + 100}ms` }}
                className={`fade-up-item p-6 sm:p-8 ${
                  idx > 0 ? 'lg:border-l lg:border-[#F4EFE8]/14' : ''
                } ${idx % 2 === 1 ? 'border-l border-[#F4EFE8]/14 lg:border-l' : ''} ${
                  idx >= 2 ? 'border-t border-[#F4EFE8]/14 lg:border-t-0' : ''
                }`}
              >
                <div className="text-[26px] sm:text-[34px] font-semibold tracking-[-0.02em] text-[#F4EFE8] tabular-nums">
                  {metric.value}
                </div>
                <div className="mt-2 text-[11px] sm:text-[11.5px] tracking-[0.2em] uppercase text-[#E06B35]/85">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* DRAMATIC SCROLL-PARALLAX ARCHITECTURAL PANORAMA BRIDGE */}
      <div
        ref={panoramaRef}
        className="relative h-[44vh] sm:h-[54vh] lg:h-[60vh] w-full overflow-hidden bg-[#1A1614] border-t border-[#F4EFE8]/10"
      >
        <motion.div
          style={reducedMotion ? undefined : { y: panoramaImgY, scale: panoramaImgScale }}
          className="absolute -inset-y-[20%] inset-x-0"
        >
          <img
            src={IMAGES.heroVilla}
            alt="Aranya Courtyard Villa architectural dusk panorama"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[64%_50%]"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(19,16,14,0.78) 0%, rgba(19,16,14,0.28) 54%, rgba(19,16,14,0.22) 100%), linear-gradient(0deg, rgba(19,16,14,0.78) 0%, rgba(19,16,14,0) 52%)',
          }}
        />

        <div className="relative z-10 h-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col justify-end pb-10 sm:pb-14">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-6 h-[2px] bg-[#E06B35]" aria-hidden="true" />
            <p className="text-[11px] font-mono-tech tracking-[0.24em] uppercase text-[#E06B35]">
              {STUDIO_INFO.firmName} · Indiranagar, Bengaluru
            </p>
          </div>
          <p className="text-[clamp(1.5rem,3.2vw,2.65rem)] font-semibold tracking-[-0.025em] text-[#F4EFE8] max-w-[580px] leading-tight">
            Crafted proportions that age with quiet permanence.
          </p>
        </div>
      </div>
    </section>
  );
};
