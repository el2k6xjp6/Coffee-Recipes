"use client";

import { useEffect, useRef, useState } from "react";
import { useTimer, useWakeLock } from "@/hooks/useTimer";
import type { Recipe } from "@/types/recipes";
import { ProgressBar } from "./ProgressBar";
import { FeedbackPicker } from "./BrewFeedback";
import { useTranslations } from "next-intl";
import {
  ArrowLeft,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { BREW_STEP_TYPES, SWITCH_STATUS } from "@/constants/recipes";
import {
  formatTime,
  getTotalTime,
  getTotalWater,
  scaleWater,
} from "@/utils/recipe";

/** 短促提示音 + 震動（AudioContext 需在使用者點擊後建立） */
function cue(ctx: AudioContext | null, times = 1) {
  // 瀏覽器只允許使用者互動過的頁面震動
  if (
    typeof navigator !== "undefined" &&
    "vibrate" in navigator &&
    (navigator.userActivation?.hasBeenActive ?? true)
  ) {
    navigator.vibrate(times > 1 ? [150, 100, 150] : 150);
  }
  if (!ctx) return;
  for (let i = 0; i < times; i++) {
    const start = ctx.currentTime + i * 0.22;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.18, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.18);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.2);
  }
}

export default function BrewTimer({
  recipe,
  coffee,
  onExit,
}: {
  recipe: Recipe;
  coffee: number;
  onExit: () => void;
}) {
  const t = useTranslations();
  const tTimer = useTranslations("Timer");

  const [started, setStarted] = useState(false);
  // 開始前 3 秒倒數：讓使用者有時間放下手機、拿起手沖壺
  const [countdown, setCountdown] = useState<number | null>(null);
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stopCountdown = () => {
    if (countdownRef.current) clearInterval(countdownRef.current);
    countdownRef.current = null;
    setCountdown(null);
  };
  useEffect(
    () => () => {
      if (countdownRef.current) clearInterval(countdownRef.current);
    },
    [],
  );
  const [soundOn, setSoundOn] = useState(true);
  const audioRef = useRef<AudioContext | null>(null);
  const totalDuration = getTotalTime(recipe);

  // 完成後自動停止：timer 只在「已開始且未完成」時運作
  const [doneLatch, setDoneLatch] = useState(false);
  const isActive = started && !doneLatch;
  const { seconds, reset } = useTimer(isActive);
  const isDone = seconds >= totalDuration;
  if (isDone && !doneLatch) setDoneLatch(true);
  useWakeLock(isActive);

  const currentStepIndex = Math.max(
    0,
    recipe.steps.findLastIndex((step) => seconds >= step.startAt),
  );
  const currentStep = recipe.steps[currentStepIndex];
  const nextStep = recipe.steps[currentStepIndex + 1];

  const stepEnd = nextStep ? nextStep.startAt : totalDuration;
  const stepProgress = Math.min(
    ((seconds - currentStep.startAt) /
      Math.max(1, stepEnd - currentStep.startAt)) *
      100,
    100,
  );
  const totalProgress = Math.min((seconds / totalDuration) * 100, 100);

  const displayTemp = currentStep.temp ?? recipe.temp;
  const isLowTemp = displayTemp < recipe.temp;
  const targetWater = scaleWater(recipe, currentStep.targetWater, coffee);
  const prevWater =
    currentStepIndex > 0
      ? scaleWater(
          recipe,
          recipe.steps[currentStepIndex - 1].targetWater,
          coffee,
        )
      : 0;
  const pourDelta = targetWater - prevWater;
  const totalWater = getTotalWater(recipe, coffee);
  const isPouring = pourDelta > 0 && currentStep.type !== BREW_STEP_TYPES.WAIT;

  // 注水時間窗（只有出處明確寫出的食譜才有 pourUntil）
  const pourUntil = isPouring ? currentStep.pourUntil : undefined;
  const pourWindowOpen = pourUntil !== undefined && seconds < pourUntil;
  const pourFinished = pourUntil !== undefined && seconds >= pourUntil;
  const pourWindowProgress =
    pourUntil !== undefined
      ? Math.min(
          ((seconds - currentStep.startAt) /
            (pourUntil - currentStep.startAt)) *
            100,
          100,
        )
      : 0;

  // 換步驟時提示
  const lastStepRef = useRef(currentStepIndex);
  useEffect(() => {
    if (currentStepIndex === lastStepRef.current) return;
    lastStepRef.current = currentStepIndex;
    if (isActive && soundOn) cue(audioRef.current);
  }, [currentStepIndex, isActive, soundOn]);

  // 注水時間到，提示停止注水
  const lastPourEndRef = useRef<number | null>(null);
  useEffect(() => {
    if (!pourFinished || pourUntil === lastPourEndRef.current) return;
    lastPourEndRef.current = pourUntil ?? null;
    if (isActive && soundOn) cue(audioRef.current);
  }, [pourFinished, pourUntil, isActive, soundOn]);

  // 完成時提示
  useEffect(() => {
    if (doneLatch && soundOn) cue(audioRef.current, 2);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doneLatch]);

  const toggle = () => {
    if (isDone) return;
    // 在使用者點擊時建立 / 喚醒 AudioContext，行動裝置才會出聲
    if (
      !audioRef.current &&
      typeof window !== "undefined" &&
      "AudioContext" in window
    ) {
      audioRef.current = new AudioContext();
    }
    audioRef.current?.resume();

    // 倒數中再按一次：跳過倒數，立即開始
    if (countdown !== null) {
      stopCountdown();
      setStarted(true);
      return;
    }
    // 第一次開始才倒數；暫停後繼續則直接開始
    if (!started && seconds === 0) {
      setCountdown(3);
      if (soundOn) cue(audioRef.current);
      let remaining = 3;
      countdownRef.current = setInterval(() => {
        remaining -= 1;
        if (remaining > 0) {
          setCountdown(remaining);
          if (soundOn) cue(audioRef.current);
        } else {
          stopCountdown();
          setStarted(true);
        }
      }, 1000);
      return;
    }
    setStarted((a) => !a);
  };

  const restart = () => {
    stopCountdown();
    setStarted(false);
    setDoneLatch(false);
    reset();
    lastStepRef.current = 0;
    lastPourEndRef.current = null;
  };

  const typeLabel =
    currentStep.type === BREW_STEP_TYPES.BLOOM
      ? tTimer("type_bloom")
      : currentStep.type === BREW_STEP_TYPES.WAIT
        ? tTimer("type_wait")
        : tTimer("type_pour");

  return (
    <div className="relative flex min-h-dvh flex-col bg-zinc-950 text-white">
      <div className="fixed top-0 left-0 z-50 w-full">
        <ProgressBar
          progress={totalProgress}
          colorClass="bg-amber-500"
          heightClass="h-[3px]"
        />
      </div>

      {/* 頂部 */}
      <header className="mx-auto flex w-full max-w-md items-center justify-between px-5 pt-6">
        <button
          onClick={onExit}
          aria-label={tTimer("back")}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:text-white"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="min-w-0 px-3 text-center">
          <p className="truncate text-sm font-bold text-zinc-200">
            {t(recipe.nameKey)}
          </p>
          <p className="text-[11px] text-zinc-500 tabular-nums">
            {coffee}g · {totalWater}g
          </p>
        </div>
        <button
          onClick={() => setSoundOn((s) => !s)}
          aria-label={soundOn ? tTimer("sound_on") : tTimer("sound_off")}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:text-white"
        >
          {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
      </header>

      {/* 步驟軌道 */}
      <div className="flex items-center justify-center gap-1.5 px-6 pt-6">
        {recipe.steps.map((_, i) => (
          <div
            key={i}
            className={`h-1 rounded-full transition-all duration-500 ${
              isDone || i < currentStepIndex
                ? "w-4 bg-amber-500/60"
                : i === currentStepIndex
                  ? "w-8 bg-amber-400"
                  : "w-4 bg-zinc-800"
            }`}
          />
        ))}
      </div>

      {/* 主要資訊 */}
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-6 py-6 text-center">
        {countdown !== null ? (
          <div aria-live="assertive">
            <p className="text-sm font-semibold text-zinc-400">
              {tTimer("get_ready")}
            </p>
            <p
              key={countdown}
              className="mt-2 animate-pulse text-[9rem] leading-none font-black text-amber-400 tabular-nums"
            >
              {countdown}
            </p>
          </div>
        ) : isDone ? (
          <>
            <p className="text-5xl" aria-hidden="true">
              ☕
            </p>
            <p className="mt-4 text-2xl font-black">{tTimer("done")}</p>
            <p className="mt-2 text-sm text-zinc-500 tabular-nums">
              {formatTime(seconds)}
            </p>
            <FeedbackPicker recipe={recipe} />
          </>
        ) : (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full bg-zinc-800/80 px-3.5 py-1.5 text-[11px] font-black tracking-widest text-zinc-300 uppercase">
                {typeLabel}
              </span>
              {currentStep.switch && (
                <span
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-black ${
                    currentStep.switch === SWITCH_STATUS.OPEN
                      ? "bg-green-500/10 text-green-400"
                      : "bg-orange-500/10 text-orange-400"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 animate-pulse rounded-full ${
                      currentStep.switch === SWITCH_STATUS.OPEN
                        ? "bg-green-400"
                        : "bg-orange-400"
                    }`}
                  />
                  {t(
                    currentStep.switch === SWITCH_STATUS.OPEN
                      ? "common.switch_open"
                      : "common.switch_closed",
                  )}
                </span>
              )}
            </div>

            <p className="text-sm font-semibold text-zinc-500">
              {isPouring && !pourFinished ? tTimer("pour_to") : tTimer("hold")}
            </p>
            <div className="flex items-end gap-1.5">
              <span className="text-[6.5rem] leading-none font-black tracking-tighter text-white tabular-nums">
                {targetWater}
              </span>
              <span className="mb-3 text-2xl font-bold text-zinc-500">g</span>
            </div>
            <p className="mt-2 text-sm text-zinc-500 tabular-nums">
              {isPouring && !pourFinished && (
                <span className="mr-2 rounded-md bg-amber-500/10 px-2 py-0.5 font-bold text-amber-400">
                  {tTimer("this_pour")} +{pourDelta}g
                </span>
              )}
              {tTimer("of_total", { total: totalWater })}
            </p>

            {/* 注水時間窗：倒數 + 進度條 */}
            {pourWindowOpen && (
              <div className="mt-4 w-44">
                <p className="text-sm font-bold text-amber-400 tabular-nums">
                  {tTimer("pour_within", {
                    time: formatTime(pourUntil! - seconds),
                  })}
                </p>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-amber-400 transition-all duration-300 ease-linear"
                    style={{ width: `${pourWindowProgress}%` }}
                  />
                </div>
              </div>
            )}
            {pourFinished && (
              <p className="mt-4 text-sm font-semibold text-green-400">
                {tTimer("pour_done")}
              </p>
            )}

            <p className="mt-6 text-lg font-semibold text-zinc-200">
              {t(currentStep.noteKey)}
            </p>
            <p
              className={`mt-2 text-sm font-semibold tabular-nums ${
                isLowTemp ? "text-cyan-400" : "text-orange-400"
              }`}
            >
              {displayTemp}°C
            </p>
          </>
        )}
      </main>

      {/* 底部控制區 */}
      <div className="mx-auto w-full max-w-md px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-zinc-900/70 backdrop-blur-xl">
          <div className="flex items-center justify-between px-5 pt-4">
            <span className="font-mono text-4xl font-black tabular-nums">
              {formatTime(seconds)}
            </span>
            {nextStep && !isDone ? (
              <div className="min-w-0 text-right">
                <p className="text-[11px] font-bold tracking-widest text-zinc-500 uppercase">
                  {tTimer("next")} ·{" "}
                  <span className="text-amber-400 tabular-nums">
                    {tTimer("next_in", {
                      time: formatTime(nextStep.startAt - seconds),
                    })}
                  </span>
                </p>
                <p className="truncate text-sm text-zinc-400">
                  {t(nextStep.noteKey)}
                </p>
              </div>
            ) : (
              !isActive &&
              seconds === 0 && (
                <p className="text-right text-xs text-zinc-500">
                  {tTimer("ready")}
                </p>
              )
            )}
          </div>

          <div className="px-5 pt-3">
            <ProgressBar
              progress={isDone ? 100 : stepProgress}
              colorClass="bg-amber-500"
              heightClass="h-1"
            />
          </div>

          <div className="grid grid-cols-4 gap-2.5 p-4">
            {isDone ? (
              <button
                onClick={restart}
                className="col-span-4 flex items-center justify-center gap-2 rounded-2xl bg-white py-4 font-black text-zinc-950 active:scale-[0.98]"
              >
                <RotateCcw size={18} />
                {tTimer("restart")}
              </button>
            ) : (
              <>
                <button
                  onClick={toggle}
                  className={`col-span-3 flex items-center justify-center gap-2.5 rounded-2xl py-4 text-base font-black transition-all active:scale-[0.98] ${
                    isActive
                      ? "border border-zinc-700 bg-zinc-800/80 text-zinc-200"
                      : "bg-white text-zinc-950 shadow-[0_0_24px_rgba(255,255,255,0.1)]"
                  }`}
                >
                  {isActive ? (
                    <Pause fill="currentColor" size={18} />
                  ) : (
                    <Play fill="currentColor" size={18} />
                  )}
                  {countdown !== null
                    ? tTimer("start_now")
                    : isActive
                      ? t("common.pause")
                      : t("common.start_brew")}
                </button>
                <button
                  onClick={restart}
                  aria-label={tTimer("restart")}
                  className="flex items-center justify-center rounded-2xl border border-zinc-800 text-zinc-400 transition-colors hover:text-white active:scale-[0.98]"
                >
                  <RotateCcw size={18} />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
