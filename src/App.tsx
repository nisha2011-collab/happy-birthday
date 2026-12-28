/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Cloud,
  Heart,
  Music,
  Pause,
  Play,
  Sparkles,
  Sun,
  Smile,
  Volume2,
  Wind,
} from 'lucide-react';
import { FairyLights } from './components/FairyLights';
import { BotanicalDecor } from './components/BotanicalDecor';
import { FloatingBalloons } from './components/FloatingBalloons';
import { BirthdayCake } from './components/BirthdayCake';
import { CelebrationCanvas, type CelebrationHandle } from './components/CelebrationCanvas';
import { playBirthdayTune, playCelebrationChime, stopBirthdayTune } from './lib/audio';

type ChapterNumber = 1 | 2 | 3 | 4;

interface BirthdayNote {
  id: number;
  label: string;
  body: string;
  icon: typeof Cloud;
}

const BIRTHDAY_NOTES: BirthdayNote[] = [
  {
    id: 0,
    label: 'When life feels heavy',
    body: "Take a breath. You don't have to figure everything out today. One step at a time is enough. Sending you the biggest virtual hug. 🫂",
    icon: Cloud,
  },
  {
    id: 1,
    label: 'When you doubt yourself',
    body: "Please don't forget how much you have to offer. You are growing, learning and doing better than you sometimes give yourself credit for. 🌷",
    icon: Sun,
  },
  {
    id: 2,
    label: 'When you need a smile',
    body: 'Remember the silly little things that make you laugh. I hope today gives you at least a hundred reasons to grin. 😄',
    icon: Smile,
  },
  {
    id: 3,
    label: 'For your new year',
    body: 'May your next trip around the sun be full of new memories, peaceful days, exciting chances and people who treat your heart gently. ✨',
    icon: Sparkles,
  },
];

const CHAPTER_META: Array<{ num: ChapterNumber; label: string }> = [
  { num: 1, label: 'Reminder' },
  { num: 2, label: 'Notes' },
  { num: 3, label: 'Cake' },
  { num: 4, label: 'Letter' },
];

const FRIENDS = [
  { id: 'mouni', name: 'Mouni', accent: '💗' },
  { id: 'nisha', name: 'Nisha', accent: '🌷' },
  { id: 'firuu', name: 'Firuu', accent: '🎉' },
];

export default function App() {
  const [started, setStarted] = useState(false);
  const [chapter, setChapter] = useState<ChapterNumber>(1);
  const [openedNotes, setOpenedNotes] = useState<Set<number>>(() => new Set());
  const [activeNote, setActiveNote] = useState<number | null>(null);
  const [cakeWasCut, setCakeWasCut] = useState(false);
  const [cheeringIndices, setCheeringIndices] = useState<number[]>([]);
  const [wishWasMade, setWishWasMade] = useState(false);
  const [isPlayingSong, setIsPlayingSong] = useState(false);
  const [songStatus, setSongStatus] = useState(
    'A little original birthday melody, made for this moment.'
  );
  const [finalCelebration, setFinalCelebration] = useState(false);

  const celebrationRef = useRef<CelebrationHandle | null>(null);
  const cheerTimersRef = useRef<number[]>([]);
  const endSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      stopBirthdayTune();
      cheerTimersRef.current.forEach((id) => window.clearTimeout(id));
      cheerTimersRef.current = [];
    };
  }, []);

  const progressPercent = finalCelebration && chapter === 4
    ? 100
    : chapter === 4
      ? 90
      : chapter === 3
        ? 65
        : chapter === 2
          ? 40
          : 15;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStart = () => {
    setStarted(true);
    setChapter(1);
    celebrationRef.current?.confetti(55);
    celebrationRef.current?.partyPoppers(1);
    scrollToTop();
  };

  const goToChapter = (next: ChapterNumber) => {
    setChapter(next);
    scrollToTop();
  };

  const handleRevealNote = (noteId: number) => {
    setActiveNote(noteId);
    setOpenedNotes((prev) => {
      const copy = new Set(prev);
      copy.add(noteId);
      return copy;
    });
  };

  const handleToggleSong = () => {
    if (isPlayingSong) {
      stopBirthdayTune();
      setIsPlayingSong(false);
      setSongStatus('Paused — tap play anytime to hear the melody again.');
      return;
    }

    const ok = playBirthdayTune(() => {
      setIsPlayingSong(false);
      setSongStatus('Hope that little melody made you smile. 🎶');
    });

    if (ok) {
      setIsPlayingSong(true);
      setSongStatus('Playing a tiny birthday tune for Potti… 🎶');
    } else {
      setIsPlayingSong(false);
      setSongStatus('Your browser could not play audio right now, but the celebration goes on! 💗');
    }
  };

  const handleCutCake = () => {
    if (cakeWasCut) return;
    setCakeWasCut(true);

    // Staggered cheer bounce for Mouni, Nisha, and Firuu
    FRIENDS.forEach((_, idx) => {
      const timerId = window.setTimeout(() => {
        setCheeringIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
      }, idx * 180);
      cheerTimersRef.current.push(timerId);
    });

    const ok = playBirthdayTune(() => {
      setIsPlayingSong(false);
      setSongStatus('Hope that little melody made you smile. 🎶');
    });
    if (ok) {
      setIsPlayingSong(true);
      setSongStatus('Playing a tiny birthday tune for Potti… 🎶');
    }

    celebrationRef.current?.confetti(140);
    celebrationRef.current?.partyPoppers(3);
  };

  const handleMakeWish = () => {
    if (wishWasMade) return;
    setWishWasMade(true);
    playCelebrationChime();
    celebrationRef.current?.confetti(95);
    celebrationRef.current?.partyPoppers(2);
  };

  const handleFinalCelebrate = () => {
    setFinalCelebration(true);
    playCelebrationChime();
    celebrationRef.current?.grandCelebration();

    window.setTimeout(() => {
      endSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 180);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Confetti & Dual-Side Party Popper Physics Canvas */}
      <CelebrationCanvas ref={celebrationRef} />

      {/* Ambient Pastel Balloons & Sparkles */}
      <FloatingBalloons />

      {/* Top Golden Crystal Fairy Lights & Hanging Vine */}
      <FairyLights />

      {/* Bottom Corner Leafy Botanicals */}
      <BotanicalDecor />

      {/* Main Content Container */}
      <main className="relative z-20 mx-auto flex min-h-screen w-full max-w-[720px] flex-col px-4 pt-24 pb-20 sm:px-6 sm:pt-36 md:pt-40">
        {!started ? (
          /* HERO / COVER */
          <section
            id="welcome"
            className="animate-fade-rise flex flex-1 flex-col items-center justify-center py-6 text-center sm:py-10"
          >
            <div className="animate-soft-float mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#e8b4c8]/70 bg-white/80 text-[#c24b7c] shadow-[0_8px_24px_rgba(205,120,145,0.16)]">
              <Heart className="h-6 w-6 fill-[#f6c9da]" strokeWidth={1.7} />
            </div>

            <p className="mb-4 text-[11px] font-medium tracking-[0.22em] text-[#9b6a7f] uppercase">
              A tiny corner of the internet, just for you
            </p>

            <h1 className="font-display text-balance mb-5 text-[clamp(3rem,12vw,4.9rem)] leading-[1.02] font-medium tracking-[-0.015em] text-[#b4406e]">
              Happy Birthday,
              <br />
              Potti!
            </h1>

            <p className="mb-8 max-w-[44ch] text-[16px] leading-[1.75] text-[#6d4657] sm:text-[17px]">
              Even though we&apos;re miles apart, I wanted to make sure a little piece of your day
              feels extra special.
            </p>

            <button
              type="button"
              onClick={handleStart}
              className="cta-primary inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-[15px] font-medium whitespace-nowrap"
            >
              <span>Open your little surprise</span>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </button>

            <p className="mt-6 text-[13px] text-[#926c7d]">
              P.S. Take your time. This was made with lots of affection.
            </p>

            {/* Quiet ornamental hairline divider */}
            <div className="mt-8 flex items-center gap-3 text-xs text-[#c78aa0]" aria-hidden="true">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#dfb0c2]" />
              <span>✦</span>
              <span>♡</span>
              <span>✦</span>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#dfb0c2]" />
            </div>
          </section>
        ) : (
          /* INTERACTIVE CHAPTER JOURNEY */
          <div id="journey" className="flex flex-1 flex-col">
            {/* Compact Chapter Navigation & Progress */}
            <nav
              aria-label="Birthday chapters"
              className="mb-6 rounded-2xl border border-[#e9c8d5]/70 bg-white/75 px-4 py-3 shadow-[0_6px_24px_rgba(132,62,92,0.06)] backdrop-blur-md"
            >
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto">
                  {CHAPTER_META.map((item) => {
                    const isActive = item.num === chapter;
                    return (
                      <button
                        key={item.num}
                        type="button"
                        onClick={() => goToChapter(item.num)}
                        className={`interactive-focus inline-flex min-h-[34px] shrink-0 items-center rounded-full px-2.5 py-1 text-[12px] font-medium whitespace-nowrap transition-colors sm:px-3 ${
                          isActive
                            ? 'bg-[#b84270] text-white shadow-sm'
                            : 'text-[#875e70] hover:bg-[#fceaf1] hover:text-[#a93c68]'
                        }`}
                      >
                        {item.num}. {item.label}
                      </button>
                    );
                  })}
                </div>
                <span className="shrink-0 text-[12px] font-medium tabular-nums text-[#8e6778]">
                  {progressPercent}%
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#f3dbe4]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#d46791] via-[#e48ca5] to-[#e9b65c] transition-all duration-500 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </nav>

            {/* CHAPTER 1 */}
            {chapter === 1 && (
              <section
                key="chapter1"
                id="chapter1"
                className="stationery-card animate-fade-rise rounded-[28px] px-6 py-8 sm:px-10 sm:py-11"
              >
                <p className="mb-3 text-[11px] font-medium tracking-[0.2em] text-[#a36b81] uppercase">
                  Chapter one · a little reminder
                </p>

                <h2 className="font-display text-balance mb-6 text-[clamp(2rem,6vw,2.65rem)] leading-[1.12] font-medium text-[#b4406e]">
                  Distance is just distance. ♡
                </h2>

                <div className="space-y-4 text-[16px] leading-[1.8] text-[#5e3848] sm:text-[17px]">
                  <p>
                    It&apos;s funny how someone can live so far away and still find a place in your
                    everyday life.
                  </p>
                  <p>
                    Through a screen, random messages, silly conversations and little check-ins,
                    you&apos;ve become someone I&apos;m genuinely glad I got to know.
                  </p>
                  <p>
                    Today, I hope you feel celebrated—not just because it&apos;s your birthday, but
                    because you deserve to feel appreciated on ordinary days too.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0d8e2] pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setStarted(false);
                      scrollToTop();
                    }}
                    className="cta-secondary inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-5 py-2.5 text-[14px] font-medium whitespace-nowrap"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Cover</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => goToChapter(2)}
                    className="cta-primary inline-flex min-h-[46px] items-center gap-2 rounded-full px-7 py-3 text-[15px] font-medium whitespace-nowrap"
                  >
                    <span>Keep going ♡</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </section>
            )}

            {/* CHAPTER 2 */}
            {chapter === 2 && (
              <section
                key="chapter2"
                id="chapter2"
                className="stationery-card animate-fade-rise rounded-[28px] px-6 py-8 sm:px-10 sm:py-10"
              >
                <p className="mb-3 text-[11px] font-medium tracking-[0.2em] text-[#a36b81] uppercase">
                  Chapter two · tiny things that matter
                </p>

                <h2 className="font-display text-balance mb-2 text-[clamp(1.95rem,6vw,2.6rem)] leading-[1.12] font-medium text-[#b4406e]">
                  Little birthday reminders 🌷
                </h2>

                <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-[14px] text-[#7e5567]">
                  <p>Tap each one. They&apos;re all for you.</p>
                  <span className="text-[12px] font-medium tabular-nums text-[#9a6f82]">
                    {openedNotes.size} of 4 notes opened
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:gap-3.5">
                  {BIRTHDAY_NOTES.map((note) => {
                    const Icon = note.icon;
                    const isOpened = openedNotes.has(note.id);
                    const isSelected = activeNote === note.id;

                    return (
                      <button
                        key={note.id}
                        type="button"
                        onClick={() => handleRevealNote(note.id)}
                        className={`interactive-focus flex min-h-[104px] flex-col items-center justify-center gap-2.5 rounded-2xl border px-4 py-5 text-center transition-all duration-200 ${
                          isSelected
                            ? 'border-[#cf6e94] bg-[#fceaf1] text-[#9e335f] shadow-[0_6px_18px_rgba(184,66,112,0.12)]'
                            : isOpened
                              ? 'border-[#e7bfd0] bg-[#fff2f7] text-[#a3456b]'
                              : 'border-[#f0d3de] bg-[#fff8fb] text-[#8f4c68] hover:-translate-y-0.5 hover:border-[#dfa4bc] hover:bg-[#fff0f6]'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <Icon className="h-5 w-5 text-[#c95b87]" strokeWidth={1.7} aria-hidden="true" />
                          {isOpened && (
                            <Check className="h-3.5 w-3.5 text-[#a3456b]" strokeWidth={2.4} aria-hidden="true" />
                          )}
                        </div>
                        <span className="text-[14px] leading-snug font-medium">{note.label}</span>
                      </button>
                    );
                  })}
                </div>

                {activeNote !== null && (
                  <div
                    key={activeNote}
                    className="animate-fade-rise mt-5 rounded-2xl border border-[#f2d6e2] bg-[#fff6f9] p-5 text-[15.5px] leading-[1.78] text-[#5c3646]"
                  >
                    <p className="mb-1.5 text-[12px] font-medium text-[#b4406e]">
                      {BIRTHDAY_NOTES[activeNote].label}
                    </p>
                    <p>{BIRTHDAY_NOTES[activeNote].body}</p>
                  </div>
                )}

                <p className="mt-5 text-[13px] text-[#926b7c]">
                  Every note is a little hug sent through your phone.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0d8e2] pt-6">
                  <button
                    type="button"
                    onClick={() => goToChapter(1)}
                    className="cta-secondary inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-5 py-2.5 text-[14px] font-medium whitespace-nowrap"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => goToChapter(3)}
                    className="cta-primary inline-flex min-h-[46px] items-center gap-2 rounded-full px-7 py-3 text-[15px] font-medium whitespace-nowrap"
                  >
                    <span>One more thing…</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </section>
            )}

            {/* CHAPTER 3 */}
            {chapter === 3 && (
              <section
                key="chapter3"
                id="chapter3"
                className="stationery-card animate-fade-rise rounded-[28px] px-6 py-8 sm:px-10 sm:py-10"
              >
                <div className="text-center">
                  <p className="mb-3 text-[11px] font-medium tracking-[0.2em] text-[#a36b81] uppercase">
                    Chapter three · make a wish
                  </p>

                  <h2 className="font-display text-balance mb-3 text-[clamp(1.95rem,6vw,2.6rem)] leading-[1.12] font-medium text-[#b4406e]">
                    A cake, just for you 🎂
                  </h2>

                  <p className="mx-auto mb-5 max-w-[42ch] text-[15.5px] leading-[1.7] text-[#6d4657]">
                    Your birthday squad has arrived! Mouni, Nisha and Firuu are here to celebrate
                    with you. 🥳
                  </p>

                  {/* Cheering squad */}
                  <div className="mb-2 flex flex-wrap items-center justify-center gap-2.5">
                    {FRIENDS.map((friend, idx) => (
                      <span
                        key={friend.id}
                        className={`inline-flex items-center gap-1.5 rounded-full border border-[#edc4d5] bg-[#fff4f8] px-4 py-1.5 text-[14px] font-medium text-[#8d3f60] transition-transform ${
                          cheeringIndices.includes(idx) ? 'animate-cheer border-[#d88aa9] bg-[#fde6ef]' : ''
                        }`}
                      >
                        <span>{friend.name}</span>
                        <span aria-hidden="true">{friend.accent}</span>
                      </span>
                    ))}
                  </div>

                  <p className="mb-6 text-[13.5px] text-[#8c6173]">
                    {cakeWasCut
                      ? 'Mouni, Nisha and Firuu are cheering — cake for everyone! 🎉'
                      : 'The whole squad is cheering for you! 🥳'}
                  </p>
                </div>

                {/* Cake stage */}
                <div className="mb-6 rounded-2xl border border-[#f2dce5] bg-gradient-to-b from-[#fff7fa] to-[#fffaf4] px-4 py-5 text-center">
                  <BirthdayCake cakeWasCut={cakeWasCut} wishWasMade={wishWasMade} />

                  <p className="mx-auto mt-2 max-w-[40ch] text-[14.5px] leading-[1.68] text-[#86546a]">
                    {cakeWasCut
                      ? 'YAYYY! Cake officially cut! A big virtual slice for Potti and the whole gang! 💗'
                      : wishWasMade
                        ? 'Wish sent to the universe. May it find its way to you. ✨'
                        : 'Make a wish, gather your friends, and cut your birthday cake together!'}
                  </p>
                </div>

                {/* Primary Cake Actions */}
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleCutCake}
                    disabled={cakeWasCut}
                    className="cta-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-medium whitespace-nowrap disabled:cursor-default disabled:opacity-75"
                  >
                    <span>{cakeWasCut ? 'Cake cut! Sending hugs 🫂' : 'Cut the cake together! 🍰'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleMakeWish}
                    disabled={wishWasMade}
                    className="cta-secondary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 text-[14.5px] font-medium whitespace-nowrap disabled:cursor-default disabled:opacity-75"
                  >
                    <Wind className="h-4 w-4" aria-hidden="true" />
                    <span>{wishWasMade ? 'Wish sent! 💗' : 'I made my wish!'}</span>
                  </button>
                </div>

                {/* Birthday melody control */}
                <div className="mt-5 flex flex-col items-center gap-2 text-center">
                  <button
                    type="button"
                    onClick={handleToggleSong}
                    className="cta-secondary inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-medium whitespace-nowrap"
                  >
                    {isPlayingSong ? (
                      <>
                        <Pause className="h-4 w-4" aria-hidden="true" />
                        <span>Pause melody</span>
                        <span className="ml-0.5 inline-flex items-end gap-0.5 h-3" aria-hidden="true">
                          <span className="animate-eq-bar w-0.5 h-full rounded-full bg-[#b84270]" />
                          <span
                            className="animate-eq-bar w-0.5 h-full rounded-full bg-[#d66892]"
                            style={{ animationDelay: '0.2s' }}
                          />
                          <span
                            className="animate-eq-bar w-0.5 h-full rounded-full bg-[#e3a845]"
                            style={{ animationDelay: '0.4s' }}
                          />
                        </span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" aria-hidden="true" />
                        <span>Play birthday tune</span>
                        <Music className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <p className="inline-flex items-center gap-1.5 text-[12px] text-[#956f81]">
                    <Volume2 className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                    <span>{songStatus}</span>
                  </p>
                </div>

                {wishWasMade && (
                  <div className="animate-fade-rise mt-5 rounded-2xl border border-[#f2d6e2] bg-[#fff5f9] p-5 text-center text-[15px] leading-[1.78] text-[#5e3848]">
                    May this year bring you soft mornings, unexpected happiness, good people, brave
                    new beginnings and countless reasons to smile. ♡
                  </div>
                )}

                <p className="mt-5 text-center text-[12px] text-[#9a7586]">
                  An online celebration — the friends&apos; names are part of this surprise, not a
                  live group call.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0d8e2] pt-6">
                  <button
                    type="button"
                    onClick={() => goToChapter(2)}
                    className="cta-secondary inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-5 py-2.5 text-[14px] font-medium whitespace-nowrap"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => goToChapter(4)}
                    className="cta-primary inline-flex min-h-[46px] items-center gap-2 rounded-full px-7 py-3 text-[15px] font-medium whitespace-nowrap"
                  >
                    <span>Read your final message</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </section>
            )}

            {/* CHAPTER 4 — TELUGU LETTER */}
            {chapter === 4 && (
              <section
                key="chapter4"
                id="chapter4"
                className="stationery-card animate-fade-rise rounded-[28px] px-6 py-8 sm:px-10 sm:py-11"
              >
                <p className="font-telugu mb-3 text-[13px] font-medium text-[#a36b81]">
                  చివరి పేజీ · కానీ చివరి కోరిక కాదు
                </p>

                <h2 className="font-telugu text-balance mb-6 text-[clamp(1.75rem,5.5vw,2.2rem)] leading-[1.35] font-semibold text-[#b4406e]">
                  డియర్ పొట్టి, 💗
                </h2>

                <div className="font-telugu space-y-5 text-[15.5px] leading-[1.95] text-[#553040] sm:text-[16.5px]">
                  <p>
                    నీ జీవితంలో రాబోయే ఈ కొత్త అధ్యాయం ఎలా ఉంటుందో నాకు తెలియదు. కానీ అది నీకు
                    మరింత ఆనందాన్ని, ప్రశాంతతను, ఎన్నో అందమైన జ్ఞాపకాలను తీసుకురావాలని మనస్ఫూర్తిగా
                    కోరుకుంటున్నాను.
                  </p>

                  <p>
                    నువ్వు ఎప్పుడూ ఇలాగే మనస్ఫూర్తిగా నవ్వుతూ, ఎన్నో కలలు కంటూ, వాటిని నిజం
                    చేసుకునే ధైర్యంతో ముందుకు సాగాలి. ఒక్కోసారి నీకు నువ్వు ఎవరికీ కనిపించడం
                    లేదనిపించినా, నీ ఉనికి కూడా ఎవరికో ఒకరి రోజును అందంగా మార్చగలదని మర్చిపోకు.
                    నువ్వు ఎంత ప్రత్యేకమైన వ్యక్తివో ఎప్పుడూ గుర్తుంచుకో.
                  </p>

                  <p>
                    మనం ఎంత దూరంలో ఉన్నా, నా ఆన్‌లైన్ ప్రపంచంలో ఒక అందమైన భాగమైనందుకు థాంక్యూ. నీ
                    పుట్టినరోజున నీ దగ్గర ఉండి కేక్ తినిపించలేకపోవచ్చు, నిన్ను హగ్ చేసుకోలేకపోవచ్చు.
                    కానీ నా మనసు నిండా ఉన్న ప్రేమతో ఈ చిన్న వర్చువల్ హగ్‌ను నీకు పంపిస్తున్నాను. 🫂
                  </p>

                  <p className="rounded-2xl border border-[#f2d8e3] bg-[#fff6f9] p-4 sm:p-5">
                    <strong className="font-semibold text-[#a53864]">
                      మరోసారి పుట్టినరోజు శుభాకాంక్షలు పొట్టి! 💗
                    </strong>
                    <br />
                    ఈరోజే కాదు, ఎప్పుడూ నీ సంతోషం కోసం మనస్ఫూర్తిగా కోరుకునే వాళ్లలో నేను కూడా
                    ఒకరిని. ♡
                  </p>
                </div>

                {/* Reliable final celebration button */}
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    id="celebrateButton"
                    onClick={handleFinalCelebrate}
                    className="cta-primary font-telugu inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-medium"
                  >
                    <span>
                      {finalCelebration
                        ? 'మళ్లీ సెలబ్రేట్ చేద్దాం 🎉'
                        : 'ఇంకోసారి ప్రేమతో సెలబ్రేట్ చేద్దాం 🎉'}
                    </span>
                  </button>
                </div>

                {finalCelebration && (
                  <div
                    id="end"
                    ref={endSectionRef}
                    className="animate-fade-rise mt-6 rounded-2xl border border-[#f2cfbe] bg-gradient-to-br from-[#fff5f9] via-[#fffaf2] to-[#f8effb] p-6 text-center"
                  >
                    <p className="mb-3 text-xl tracking-[0.2em]" aria-hidden="true">
                      💗✨💗
                    </p>
                    <p className="font-telugu text-[15.5px] leading-[1.95] text-[#5c3445] sm:text-[16.5px]">
                      నువ్వు ఎంతో విలువైన వ్యక్తివి. నువ్వు ప్రేమించబడుతున్నావు. నువ్వు సెలబ్రేట్
                      చేసుకోదగిన వ్యక్తివి. ఈరోజు నీ రోజు కాబట్టి ప్రపంచం ఇంకాస్త అందంగా ఉంది. 💗
                    </p>
                  </div>
                )}

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0d8e2] pt-6">
                  <button
                    type="button"
                    onClick={() => goToChapter(3)}
                    className="cta-secondary inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-5 py-2.5 text-[14px] font-medium whitespace-nowrap"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back to cake</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setStarted(false);
                      scrollToTop();
                    }}
                    className="cta-secondary inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-5 py-2.5 text-[14px] font-medium whitespace-nowrap"
                  >
                    <Heart className="h-4 w-4 text-[#c24b7c]" aria-hidden="true" />
                    <span>Back to cover</span>
                  </button>
                </div>
              </section>
            )}
          </div>
        )}

        <footer className="mt-auto pt-10 text-center text-[13px] leading-relaxed text-[#967081]">
          Made with a little screen, a lot of heart, and a whole lot of birthday love. ♡
        </footer>
      </main>
    </div>
  );
}
