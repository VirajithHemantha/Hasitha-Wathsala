import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Calendar, Clock, ChevronDown, Heart, Volume2, Phone, Navigation } from "lucide-react";
import { INVITATION, getGuestFromLocation } from "./invitation";

const backgroundMusic = "/ssstik.io_1797677216910.mp3";
// Apps Script web app (code.gs) that saves RSVPs to the couple's Google Sheet.
const googleScriptUrl: string = "https://script.google.com/macros/s/AKfycbxXcVh2OrKaJozF0lO8b5P6Hp3KMdRyOg8mwYH4wxqUGx5yiREstewKXE81-vFMu2Gl/exec";

const INTRO_VIDEO = encodeURI("/snaptik_7647974644514917652_v3 (online-video-cutter.com).mp4");

const bg = (file: string) => encodeURI(`/bg/${file}`);
const BG = {
  hero: bg("blank invitation background in deep maroon.jpg"),
  countdown: bg("download (47).jpg"),
  details: bg("download (46).jpg"),
  location: bg("download (49).jpg"),
  rsvp: bg("دعوه زفاف❣️.jpg"),
  footer: bg("download (48).jpg"),
};

/* ---------- Decorative building blocks ---------- */

function BgSection({
  id,
  image,
  zoom = 1,
  overlay = "from-[#1a0306]/60 via-[#1a0306]/30 to-[#1a0306]/70",
  className = "",
  children,
}: {
  id?: string;
  image: string;
  zoom?: number;
  overlay?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`relative w-full overflow-hidden bg-[#1a0306] ${className}`}>
      {/* soft blurred fill for wide screens */}
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center scale-125 blur-2xl opacity-70"
        style={{ backgroundImage: `url("${image}")` }}
      />
      {/* crisp portrait artwork, centred */}
      <div
        aria-hidden
        className="absolute inset-y-0 left-1/2 w-full md:w-auto md:aspect-[9/16] h-full bg-cover bg-center art-mask"
        style={{ backgroundImage: `url("${image}")`, transform: `translateX(-50%) scale(${zoom})` }}
      />
      <div aria-hidden className={`absolute inset-0 bg-gradient-to-b ${overlay} pointer-events-none`} />
      <div aria-hidden className="absolute inset-0 vignette pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </section>
  );
}

function Flourish({ className = "", width = 180 }: { className?: string; width?: number }) {
  return (
    <svg width={width} height={width * 0.12} viewBox="0 0 200 24" fill="none" className={className} aria-hidden>
      <defs>
        <linearGradient id="fl-g" x1="0" x2="200" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#E9C77B" stopOpacity="0" />
          <stop offset="0.5" stopColor="#F3D9A0" />
          <stop offset="1" stopColor="#E9C77B" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 12 H78" stroke="url(#fl-g)" strokeWidth="0.8" />
      <path d="M122 12 H200" stroke="url(#fl-g)" strokeWidth="0.8" />
      <path d="M80 12 C88 4, 94 4, 100 12 C106 20, 112 20, 120 12" stroke="#E9C77B" strokeWidth="0.8" fill="none" />
      <path d="M80 12 C88 20, 94 20, 100 12 C106 4, 112 4, 120 12" stroke="#E9C77B" strokeWidth="0.8" fill="none" />
      <path d="M100 6 L103 12 L100 18 L97 12 Z" fill="#F3D9A0" />
      <circle cx="74" cy="12" r="1.4" fill="#E9C77B" />
      <circle cx="126" cy="12" r="1.4" fill="#E9C77B" />
    </svg>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-cinzel text-[10px] md:text-xs tracking-[0.5em] uppercase text-[#F3D9A0]/90">{children}</p>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1 }}
      className="flex flex-col items-center text-center gap-3 mb-10 md:mb-14"
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-script text-6xl md:text-8xl gold-text leading-[1.15] px-2">{title}</h2>
      <Flourish />
    </motion.div>
  );
}

/** Framed translucent card with gold corner brackets */
function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative glass-card rounded-[28px] ${className}`}>
      <div className="absolute inset-2 rounded-[22px] border border-[#E9C77B]/20 pointer-events-none" />
      {["top-3 left-3 border-t border-l", "top-3 right-3 border-t border-r", "bottom-3 left-3 border-b border-l", "bottom-3 right-3 border-b border-r"].map((pos) => (
        <span key={pos} className={`absolute w-6 h-6 border-[#E9C77B]/70 ${pos}`} />
      ))}
      <div className="relative">{children}</div>
    </div>
  );
}

function GoldDust({ count = 18 }: { count?: number }) {
  const [specks] = useState(() =>
    Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 2.5 + 1,
      duration: Math.random() * 10 + 12,
      delay: Math.random() * 12,
    }))
  );
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
      {specks.map((s) => (
        <motion.span
          key={s.id}
          className="absolute bottom-0 rounded-full bg-[#F3D9A0] shadow-[0_0_8px_2px_rgba(243,217,160,0.6)]"
          style={{ left: `${s.left}%`, width: s.size, height: s.size }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: "-100vh", opacity: [0, 0.9, 0.6, 0] }}
          transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}

/* ---------- Countdown ---------- */

function CountdownTimer() {
  const targetDate = new Date(INVITATION.date.countdownTarget).getTime();
  const [timeLeft, setTimeLeft] = useState(Math.max(0, targetDate - Date.now()));

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(Math.max(0, targetDate - Date.now())), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const stats = [
    { label: "Days", value: Math.floor(timeLeft / 86400000) },
    { label: "Hours", value: Math.floor((timeLeft % 86400000) / 3600000) },
    { label: "Minutes", value: Math.floor((timeLeft % 3600000) / 60000) },
    { label: "Seconds", value: Math.floor((timeLeft % 60000) / 1000) },
  ];

  return (
    <div className="flex items-stretch justify-center w-full">
      {stats.map((stat, i) => (
        <React.Fragment key={stat.label}>
          {i > 0 && <div className="w-px self-stretch my-3 bg-gradient-to-b from-transparent via-[#E9C77B]/60 to-transparent" />}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.8 }}
            className="flex-1 flex flex-col items-center py-2 min-w-0"
          >
            <span className="font-serif text-4xl sm:text-5xl md:text-7xl font-light gold-text tabular-nums lining-nums leading-[1.4]">
              {stat.value.toString().padStart(2, "0")}
            </span>
            <span className="mt-1 font-cinzel text-[8px] sm:text-[10px] tracking-[0.35em] uppercase text-[#F6E7D8]/80">
              {stat.label}
            </span>
          </motion.div>
        </React.Fragment>
      ))}
    </div>
  );
}

/* ---------- Page ---------- */

export default function WeddingInvitation() {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const guestDisplayName = getGuestFromLocation(window.location);
  // The RSVP name is filled in from the guest's personal link; they can still edit it.
  const [rsvpForm, setRsvpForm] = useState({ name: guestDisplayName, guests: "1", wish: "" });
  const [rsvpStatus, setRsvpStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const introVideoRef = React.useRef<HTMLVideoElement>(null);

  const hasGuestInfo = !!guestDisplayName;
  const getGreeting = () => `Dear ${guestDisplayName}`;

  const submitToGoogleSheet = async (payload: Record<string, string>) => {
    if (!googleScriptUrl) throw new Error("googleScriptUrl is not set");
    const response = await fetch(googleScriptUrl, {
      method: "POST",
      body: new URLSearchParams(payload),
    });
    if (!response.ok) throw new Error("Request failed");
    const result = await response.json();
    if (!result.ok) throw new Error(result.message || "Request failed");
  };

  const handleRsvpSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!rsvpForm.name.trim()) {
      setRsvpStatus("error");
      return;
    }
    setRsvpStatus("sending");
    try {
      await submitToGoogleSheet({
        action: "rsvp",
        name: rsvpForm.name.trim(),
        guests: rsvpForm.guests,
        wish: rsvpForm.wish.trim(),
      });
      setRsvpStatus("success");
      setRsvpForm({ name: guestDisplayName, guests: "1", wish: "" });
    } catch {
      setRsvpStatus("error");
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const [hasAttemptedAutoplay, setHasAttemptedAutoplay] = useState(false);

  useEffect(() => {
    if (isOpened && !isPlaying && !hasAttemptedAutoplay && audioRef.current) {
      setHasAttemptedAutoplay(true);
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          const playOnInteraction = () => {
            audioRef.current
              ?.play()
              .then(() => {
                setIsPlaying(true);
                window.removeEventListener("click", playOnInteraction);
              })
              .catch(() => {});
          };
          window.addEventListener("click", playOnInteraction);
        });
    }
  }, [isOpened, isPlaying, hasAttemptedAutoplay]);

  const attending = rsvpForm.guests !== "0";

  return (
    <main
      className={`h-[100dvh] w-full bg-[#1a0306] transition-all duration-1000 ${
        isOpened ? "overflow-y-auto overflow-x-hidden" : "overflow-hidden flex items-center justify-center"
      } relative font-montserrat scroll-smooth`}
    >
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="video-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.2 } }}
            className="fixed inset-0 z-[100] bg-[#1a0306] flex items-center justify-center overflow-hidden"
          >
            <video
              ref={introVideoRef}
              src={INTRO_VIDEO}
              muted
              playsInline
              preload="auto"
              className={`w-full h-full object-cover transition-all duration-[1500ms] ease-out ${
                !hasStarted ? "scale-105 brightness-[0.55]" : "scale-100 brightness-100"
              }`}
              onEnded={() => setTimeout(() => setIsOpened(true), 1500)}
              onError={() => setIsOpened(true)}
            />

            <AnimatePresence>
              {!hasStarted && (
                <motion.div
                  key="seal-gate"
                  exit={{ opacity: 0, transition: { duration: 0.9 } }}
                  className="absolute inset-0 z-[120] flex flex-col items-center justify-between py-16 px-4 text-center"
                >
                  {/* Top: guest name */}
                  <motion.div
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.3 }}
                    className="flex flex-col items-center"
                  >
                    {hasGuestInfo && (
                      <p className="font-script text-4xl md:text-5xl gold-text leading-[1.3] px-2">{getGreeting()}</p>
                    )}
                  </motion.div>

                  {/* Middle: gold wax seal */}
                  <motion.button
                    type="button"
                    aria-label="Touch the seal to open the invitation"
                    initial={{ opacity: 0, scale: 0.6, rotate: -15 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 1.6, rotate: 20, transition: { duration: 0.9, ease: "easeIn" } }}
                    transition={{ duration: 1.2, delay: 0.6, type: "spring", stiffness: 70 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => {
                      setHasStarted(true);
                      if (introVideoRef.current) {
                        introVideoRef.current.currentTime = 0;
                        introVideoRef.current.play().catch(() => setIsOpened(true));
                      }
                      audioRef.current?.play().then(() => setIsPlaying(true)).catch(() => {});
                    }}
                    className="relative cursor-pointer outline-none"
                  >
                    {/* pulsing halo */}
                    <motion.span
                      aria-hidden
                      className="absolute inset-0 rounded-full bg-[#E9C77B]/40 blur-2xl"
                      animate={{ scale: [0.9, 1.25, 0.9], opacity: [0.5, 0.15, 0.5] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <img
                      src="/gold_seal.webp"
                      alt=""
                      draggable={false}
                      className="relative w-28 md:w-36 h-auto select-none drop-shadow-[0_14px_30px_rgba(0,0,0,0.65)]"
                    />
                  </motion.button>

                  {/* Bottom: hint */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.6, duration: 1 }}
                    className="flex flex-col items-center gap-3"
                  >
                    <motion.p
                      animate={{ opacity: [0.55, 1, 0.55] }}
                      transition={{ duration: 2.4, repeat: Infinity }}
                      className="font-cinzel text-[11px] md:text-xs tracking-[0.5em] uppercase text-[#F3D9A0]"
                    >
                      Touch the seal
                    </motion.p>
                    <Flourish width={140} />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {hasStarted && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setIsOpened(true)}
                className="absolute bottom-10 right-10 z-[110] px-8 py-3 bg-black/10 backdrop-blur-md text-white text-[10px] uppercase tracking-[0.4em] rounded-full border border-white/20 hover:bg-black/20 transition-all font-bold"
              >
                Skip Intro
              </motion.button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="website-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="relative z-20 w-full text-[#F6E7D8]"
          >
            {/* ============ HERO ============ */}
            <BgSection image={BG.hero} overlay="from-[#1a0306]/10 via-[#1a0306]/25 to-[#1a0306]/80" className="min-h-[100dvh]">
              <GoldDust />
              <div className="min-h-[100dvh] w-full max-w-lg mx-auto px-6 pt-[30vh] pb-24 flex flex-col items-center justify-center text-center">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1 }}>
                  <Eyebrow>The Homecoming of</Eyebrow>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  transition={{ delay: 0.6, duration: 1.6, ease: "easeOut" }}
                  className="flex flex-col items-center my-6"
                >
                  <h1 className="font-script text-7xl md:text-8xl gold-text leading-[1.1] drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)] px-3">
                    {INVITATION.couple.groom}
                  </h1>
                  <span className="font-serif italic text-3xl md:text-4xl text-[#F6E7D8]/90 my-1">and</span>
                  <h1 className="font-script text-7xl md:text-8xl gold-text leading-[1.1] drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)] px-3">
                    {INVITATION.couple.bride}
                  </h1>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4, duration: 1 }}
                  className="flex flex-col items-center gap-5"
                >
                  <Flourish width={200} />
                  <p className="font-serif text-2xl md:text-3xl tracking-[0.25em] text-[#F6E7D8]">
                    {INVITATION.date.displayNumeric}
                  </p>
                  <p className="font-serif italic text-base md:text-lg text-[#F6E7D8]/85 max-w-xs leading-relaxed">
                    {hasGuestInfo ? (
                      <>
                        We cordially invite <span className="text-[#F3D9A0]">{guestDisplayName}</span> to celebrate our special day with us.
                      </>
                    ) : (
                      "Together with our families, we invite you to share in our joy."
                    )}
                  </p>
                </motion.div>

                <motion.a
                  href="#countdown"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.2, duration: 1 }}
                  className="mt-12 flex flex-col items-center gap-2 text-[#F3D9A0]/80 hover:text-[#F3D9A0] transition-colors"
                >
                  <span className="font-cinzel text-[9px] tracking-[0.5em] uppercase">Scroll</span>
                  <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                    <ChevronDown className="w-4 h-4" />
                  </motion.span>
                </motion.a>
              </div>
            </BgSection>

            {/* ============ COUNTDOWN ============ */}
            <BgSection id="countdown" image={BG.countdown} zoom={1.12} overlay="from-[#1a0306]/40 via-transparent to-[#1a0306]/60">
              <div className="w-full max-w-2xl mx-auto px-5 py-28 md:py-40 flex flex-col items-center">
                <SectionTitle eyebrow="Counting down to" title="Our Special Day" />
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="w-full"
                >
                  <GlassCard className="px-4 py-10 md:px-10 md:py-14">
                    <CountdownTimer />
                  </GlassCard>
                </motion.div>
                <p className="mt-10 font-serif italic text-lg text-[#F6E7D8]/80 text-center">
                  Every moment brings us closer to forever.
                </p>
              </div>
            </BgSection>

            {/* ============ DETAILS ============ */}
            <BgSection image={BG.details} overlay="from-[#1a0306]/30 via-[#1a0306]/25 to-[#1a0306]/75">
              <div className="w-full max-w-xl mx-auto px-5 pt-72 pb-28 md:pt-40 md:pb-40 flex flex-col items-center text-center">
                <SectionTitle eyebrow="With the blessings of our parents" title="The Celebration" />

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="w-full"
                >
                  <GlassCard className="px-6 py-10 md:px-12 md:py-14">
                    <div className="grid gap-8">
                      <div>
                        <p className="font-cinzel text-[10px] tracking-[0.45em] uppercase text-[#F3D9A0]/80 mb-3">Son of</p>
                        {INVITATION.parents.groom.map((l) => (
                          <p key={l} className="font-serif text-lg md:text-xl text-[#F6E7D8]">{l}</p>
                        ))}
                      </div>
                      <div className="flex items-center justify-center gap-4">
                        <span className="h-px w-12 bg-[#E9C77B]/50" />
                        <Heart className="w-4 h-4 text-[#E9C77B]" fill="#E9C77B" />
                        <span className="h-px w-12 bg-[#E9C77B]/50" />
                      </div>
                      <div>
                        <p className="font-cinzel text-[10px] tracking-[0.45em] uppercase text-[#F3D9A0]/80 mb-3">Daughter of</p>
                        {INVITATION.parents.bride.map((l) => (
                          <p key={l} className="font-serif text-lg md:text-xl text-[#F6E7D8]">{l}</p>
                        ))}
                      </div>
                    </div>

                    <Flourish className="mx-auto my-10" width={220} />

                    <div className="grid grid-cols-2 gap-2 md:gap-4">
                      {[
                        { icon: Calendar, label: INVITATION.date.weekday, value: INVITATION.date.displayLong },
                        { icon: Clock, label: "Evening", value: INVITATION.time.ceremony },
                      ].map(({ icon: Icon, label, value }) => (
                        <div key={label} className="flex flex-col items-center gap-3">
                          <div className="w-12 h-12 rounded-full border border-[#E9C77B]/60 flex items-center justify-center bg-[#E9C77B]/5">
                            <Icon className="w-5 h-5 text-[#E9C77B]" strokeWidth={1.4} />
                          </div>
                          <p className="font-cinzel text-[9px] tracking-[0.4em] uppercase text-[#F3D9A0]/80">{label}</p>
                          <p className="font-serif text-[clamp(0.8rem,4vw,1.125rem)] md:text-xl leading-snug whitespace-nowrap text-[#F6E7D8]">{value}</p>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                </motion.div>
              </div>
            </BgSection>

            {/* ============ LOCATION ============ */}
            <BgSection image={BG.location} overlay="from-[#1a0306]/50 via-[#1a0306]/20 to-[#1a0306]/60">
              <div className="w-full max-w-2xl mx-auto px-5 py-28 md:py-40 flex flex-col items-center text-center">
                <SectionTitle eyebrow="Where we celebrate" title="The Venue" />

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="w-full"
                >
                  <GlassCard className="p-4 md:p-6">
                    <div className="relative w-full aspect-[4/3] rounded-[20px] overflow-hidden border border-[#E9C77B]/30">
                      {/* Shown behind the map, so there is always a working link if the embed is slow or blocked. */}
                      <a
                        href={INVITATION.venue.googleMapsLink}
                        target="_blank"
                        rel="noreferrer"
                        className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#2a070c] text-center"
                      >
                        <MapPin className="w-8 h-8 text-[#E9C77B]" strokeWidth={1.4} />
                        <span className="font-serif text-xl text-[#F6E7D8]">Tap to open in Google Maps</span>
                      </a>
                      {/* No lazy loading or CSS filters here: both can leave the map blank on some phones. */}
                      <iframe
                        title="Venue map"
                        src={`https://www.google.com/maps?q=${encodeURIComponent(INVITATION.venue.mapQuery)}&z=15&hl=en&output=embed`}
                        className={`absolute inset-0 w-full h-full ${mapLoaded ? "" : "opacity-0 pointer-events-none"}`}
                        style={{ border: 0 }}
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        onLoad={() => setMapLoaded(true)}
                      />
                    </div>
                    <div className="pt-8 pb-4 flex flex-col items-center gap-2">
                      <MapPin className="w-5 h-5 text-[#E9C77B]" strokeWidth={1.4} />
                      <p className="font-serif text-3xl md:text-4xl text-[#F6E7D8]">{INVITATION.venue.name}</p>
                      <p className="font-serif italic text-xl md:text-2xl text-[#F3D9A0]">{INVITATION.venue.hall}</p>
                      <p className="font-cinzel text-[10px] tracking-[0.5em] uppercase text-[#F3D9A0]/80">{INVITATION.venue.city}, Sri Lanka</p>
                      <a
                        href={INVITATION.venue.googleMapsLink}
                        target="_blank"
                        rel="noreferrer"
                        className="group mt-6 relative inline-flex items-center gap-3 px-8 py-3.5 rounded-full gold-button overflow-hidden"
                      >
                        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                        <Navigation className="relative w-4 h-4 text-[#3a0a10]" />
                        <span className="relative font-cinzel font-bold text-[10px] md:text-xs tracking-[0.35em] uppercase text-[#3a0a10]">Get Directions</span>
                      </a>
                    </div>
                  </GlassCard>
                </motion.div>
              </div>
            </BgSection>

            {/* ============ RSVP ============ */}
            <BgSection image={BG.rsvp} overlay="from-[#1a0306]/40 via-[#1a0306]/35 to-[#1a0306]/75">
              <div className="w-full max-w-xl mx-auto px-5 py-28 md:py-40 flex flex-col items-center">
                <SectionTitle eyebrow="Kindly respond" title="RSVP" />

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="w-full"
                >
                  <GlassCard className="px-6 py-10 md:px-12 md:py-12">
                    <form className="space-y-8" onSubmit={handleRsvpSubmit}>
                      <div>
                        <label className="block font-cinzel text-[10px] tracking-[0.4em] uppercase text-[#F3D9A0]/90 mb-2">Your Name</label>
                        <input
                          type="text"
                          placeholder="Full name"
                          value={rsvpForm.name}
                          onChange={(e) => {
                            setRsvpStatus("idle");
                            setRsvpForm((prev) => ({ ...prev, name: e.target.value }));
                          }}
                          className="w-full bg-transparent border-b border-[#E9C77B]/50 px-1 py-3 font-serif text-xl text-[#F6E7D8] placeholder:text-[#F6E7D8]/40 focus:outline-none focus:border-[#F3D9A0] transition-colors"
                          required
                        />
                      </div>

                      <div>
                        <label className="block font-cinzel text-[10px] tracking-[0.4em] uppercase text-[#F3D9A0]/90 mb-3">Will you attend?</label>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { yes: true, text: "Joyfully accept" },
                            { yes: false, text: "Regretfully decline" },
                          ].map(({ yes, text }) => {
                            const active = yes ? attending : !attending;
                            return (
                              <button
                                key={text}
                                type="button"
                                onClick={() => {
                                  setRsvpStatus("idle");
                                  setRsvpForm((prev) => ({ ...prev, guests: yes ? (prev.guests === "0" ? "1" : prev.guests) : "0" }));
                                }}
                                className={`py-4 px-2 rounded-2xl font-serif text-base md:text-lg transition-all border ${
                                  active
                                    ? "border-[#F3D9A0] bg-[#E9C77B]/15 text-[#F3D9A0] shadow-[0_0_20px_rgba(233,199,123,0.2)]"
                                    : "border-[#E9C77B]/25 text-[#F6E7D8]/70 hover:border-[#E9C77B]/60"
                                }`}
                              >
                                {text}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <AnimatePresence initial={false}>
                        {attending && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <label className="block font-cinzel text-[10px] tracking-[0.4em] uppercase text-[#F3D9A0]/90 mb-3">Number of Guests</label>
                            <div className="flex flex-wrap gap-2">
                              {["1", "2", "3", "4", "5", "6"].map((n) => (
                                <button
                                  key={n}
                                  type="button"
                                  onClick={() => {
                                    setRsvpStatus("idle");
                                    setRsvpForm((prev) => ({ ...prev, guests: n }));
                                  }}
                                  className={`w-11 h-11 rounded-full font-serif text-lg border transition-all ${
                                    rsvpForm.guests === n
                                      ? "gold-button text-[#3a0a10] border-transparent"
                                      : "border-[#E9C77B]/35 text-[#F6E7D8]/80 hover:border-[#E9C77B]"
                                  }`}
                                >
                                  {n}
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div>
                        <label htmlFor="rsvp-wish" className="block font-cinzel text-[10px] tracking-[0.4em] uppercase text-[#F3D9A0]/90 mb-3">Your Wish</label>
                        <textarea
                          id="rsvp-wish"
                          rows={4}
                          maxLength={1000}
                          placeholder="Write a wish for the couple (optional)"
                          value={rsvpForm.wish}
                          onChange={(e) => {
                            setRsvpStatus("idle");
                            setRsvpForm((prev) => ({ ...prev, wish: e.target.value }));
                          }}
                          className="w-full resize-none rounded-2xl bg-transparent border border-[#E9C77B]/35 px-4 py-3 font-serif text-lg text-[#F6E7D8] placeholder:text-[#F6E7D8]/40 focus:outline-none focus:border-[#F3D9A0] transition-colors"
                        />
                      </div>

                      {(rsvpStatus === "success" || rsvpStatus === "error") && (
                        <p className={`text-center font-serif italic text-base ${rsvpStatus === "success" ? "text-[#F3D9A0]" : "text-[#ff9b9b]"}`}>
                          {rsvpStatus === "success" ? "Thank you — your response has been received." : rsvpForm.name.trim() ? "Sorry, your response could not be sent. Please try again." : "Please enter your name and try again."}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={rsvpStatus === "sending"}
                        className="group relative w-full py-4 rounded-full gold-button overflow-hidden disabled:opacity-70"
                      >
                        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                        <span className="relative font-cinzel font-bold text-xs tracking-[0.4em] uppercase text-[#3a0a10]">
                          {rsvpStatus === "sending" ? "Sending…" : "Send Response"}
                        </span>
                      </button>
                    </form>
                  </GlassCard>
                </motion.div>

                {INVITATION.rsvpContacts.length > 0 && (
                <div className="mt-10 flex flex-col items-center gap-2 text-center">
                  <p className="font-cinzel text-[9px] tracking-[0.45em] uppercase text-[#F3D9A0]/80">Or call us</p>
                  {INVITATION.rsvpContacts.map((c) => (
                    <a key={c.phone} href={`tel:${c.phone}`} className="flex items-center gap-2 font-serif text-lg text-[#F6E7D8] hover:text-[#F3D9A0] transition-colors">
                      <Phone className="w-4 h-4 text-[#E9C77B]" />
                      {c.name} · {c.phone}
                    </a>
                  ))}
                </div>
                )}
              </div>
            </BgSection>

            {/* ============ FOOTER ============ */}
            <BgSection image={BG.footer} overlay="from-[#1a0306]/20 via-[#1a0306]/30 to-[#1a0306]/80">
              <footer className="w-full max-w-xl mx-auto px-6 py-28 md:py-36 flex flex-col items-center text-center">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="font-script text-7xl md:text-9xl gold-text leading-[1.15] px-2"
                >
                  Thank You
                </motion.h2>
                <Flourish className="my-6" width={200} />
                <p className="font-serif italic text-lg md:text-xl text-[#F6E7D8]/85 max-w-sm leading-relaxed">
                  Your presence is the greatest gift. We can’t wait to celebrate with you.
                </p>
                <p className="mt-10 font-script text-4xl gold-text">
                  {INVITATION.couple.groom} & {INVITATION.couple.bride}
                </p>

                <div className="mt-16 pt-8 border-t border-[#E9C77B]/20 w-full flex flex-col items-center gap-2">
                  <p className="font-cinzel text-[9px] tracking-[0.5em] uppercase text-[#F6E7D8]/60">
                    © 2027 {INVITATION.couple.groom} & {INVITATION.couple.bride}
                  </p>
                  <p className="text-[10px] tracking-wider text-[#F6E7D8]/55">
                    Want a website like this? Create yours with{" "}
                    <a target="_blank" rel="noreferrer" className="text-[#F3D9A0] underline underline-offset-2" href="https://wa.me/94707819074">
                      invitemint
                    </a>
                  </p>
                </div>
              </footer>
            </BgSection>

            {/* Close / replay intro */}
            <button
              onClick={() => setIsOpened(false)}
              className="fixed top-5 right-5 z-50 px-4 py-2 rounded-full bg-[#1a0306]/60 backdrop-blur-md border border-[#E9C77B]/40 text-[#F3D9A0] font-cinzel text-[9px] tracking-[0.35em] uppercase hover:bg-[#1a0306]/80 transition-colors"
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <audio ref={audioRef} src={backgroundMusic} loop />

      {/* Music toggle */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[60] bg-[#1a0306]/60 backdrop-blur-md text-[#F3D9A0] p-4 rounded-full border border-[#E9C77B]/40 shadow-[0_0_20px_rgba(233,199,123,0.2)] hover:bg-[#1a0306]/80 transition-all"
      >
        {isPlaying ? (
          <Volume2 className="w-5 h-5 md:w-6 md:h-6" />
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="md:w-6 md:h-6">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        )}
      </motion.button>
    </main>
  );
}
