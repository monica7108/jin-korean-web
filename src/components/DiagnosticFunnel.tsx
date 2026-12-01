import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  buildDiagnosticResult,
  CONTACT_INFO,
  DIAGNOSTIC_QUESTIONS,
  type DiagnosticResult,
} from '../data/funnelData';

interface DiagnosticFunnelProps {
  onApplyResult: (result: DiagnosticResult) => void;
}

export default function DiagnosticFunnel({ onApplyResult }: DiagnosticFunnelProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  const currentQuestion = DIAGNOSTIC_QUESTIONS[stepIndex];
  const progressPercent = result
    ? 100
    : Math.round(((stepIndex + 1) / DIAGNOSTIC_QUESTIONS.length) * 100);

  const handleSelectOption = (optionId: string) => {
    const nextAnswers = { ...answers, [currentQuestion.id]: optionId };
    setAnswers(nextAnswers);

    if (stepIndex < DIAGNOSTIC_QUESTIONS.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setResult(buildDiagnosticResult(nextAnswers));
    }
  };

  const handleBack = () => {
    if (result) {
      setResult(null);
      setStepIndex(DIAGNOSTIC_QUESTIONS.length - 1);
    } else if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setStepIndex(0);
    setResult(null);
  };

  return (
    <section
      id="diagnostic"
      className="relative scroll-mt-20 overflow-hidden bg-brand-ink py-16 text-white sm:py-24"
    >
      {/* 배경 심볼 워터마크 */}
      <img
        src="/assets/symbol-thin-white.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-10 h-72 w-auto opacity-[0.04] sm:h-96"
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-yellow px-4 py-1.5 text-xs font-black text-brand-ink sm:text-sm">
            <Sparkles className="h-4 w-4 text-brand-crimson" />
            30초 무료 국어 약점 자가진단
          </span>
          <h2 className="mt-4 text-2xl font-black leading-tight text-white sm:text-4xl">
            4개의 질문으로 우리 아이에게 꼭 맞는
            <br className="sm:hidden" /> 국어 학습법을 확인해 보세요.
          </h2>
          <p className="mt-3 text-sm text-white/70 sm:text-base">
            진단을 마치면 결과가 상담창구에 자동 반영되며, 접수 후 카카오톡 『{CONTACT_INFO.kakaoRoomName}』로 연결됩니다.
          </p>
        </div>

        {/* 인터랙티브 진단 카드 */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-white/15 bg-white text-brand-ink shadow-editorial">
          {/* 상단 진행률 바 */}
          <div className="border-b border-brand-line bg-brand-paper px-6 py-4 sm:px-8">
            <div className="flex items-center justify-between text-xs font-extrabold sm:text-sm">
              <span className="text-brand-crimson">
                {result ? '맞춤 진단 완료' : currentQuestion.stepLabel}
              </span>
              <span className="tabular-nums text-brand-muted">
                {result
                  ? '4 / 4 완료'
                  : `${stepIndex + 1} / ${DIAGNOSTIC_QUESTIONS.length} 단계`}
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-brand-line">
              <div
                className="h-full rounded-full bg-brand-crimson transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* 질문 화면 또는 결과 화면 */}
          {!result ? (
            <div key={currentQuestion.id} className="animate-fade-in-up p-6 sm:p-9">
              <h3 className="text-xl font-black leading-snug text-brand-ink sm:text-2xl">
                {currentQuestion.question}
              </h3>
              <p className="mt-2 text-sm text-brand-muted">{currentQuestion.helper}</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {currentQuestion.options.map((option) => {
                  const isPicked = answers[currentQuestion.id] === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleSelectOption(option.id)}
                      className={`group flex flex-col items-start rounded-2xl border-2 p-5 text-left transition-all active:scale-[0.99] ${
                        isPicked
                          ? 'border-brand-crimson bg-brand-crimson-soft/60'
                          : 'border-brand-line bg-white hover:border-brand-crimson/60 hover:bg-brand-paper'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-base font-extrabold text-brand-ink group-hover:text-brand-crimson">
                          {option.label}
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-brand-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand-crimson" />
                      </div>
                      <span className="mt-1.5 text-xs leading-relaxed text-brand-muted sm:text-sm">
                        {option.detail}
                      </span>
                    </button>
                  );
                })}
              </div>

              {stepIndex > 0 && (
                <div className="mt-6 flex items-center justify-between border-t border-brand-line pt-5">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-muted transition-colors hover:text-brand-ink"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    이전 질문으로
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-muted hover:text-brand-crimson"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    처음부터 다시
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="animate-fade-in-up p-6 sm:p-9">
              {/* 결과 상단 요약 */}
              <div className="flex flex-col justify-between gap-5 rounded-2xl border-2 border-brand-yellow bg-brand-yellow-soft/65 p-5 sm:flex-row sm:items-center sm:p-6">
                <div>
                  <span className="inline-block rounded-full bg-brand-crimson px-3 py-1 text-xs font-extrabold text-white">
                    {result.typeBadge}
                  </span>
                  <h3 className="mt-3 text-2xl font-black text-brand-ink sm:text-3xl">
                    {result.typeTitle}
                  </h3>
                  <p className="mt-2 text-xs font-bold text-brand-ink-soft sm:text-sm">
                    {result.gradeLabel} · 보완 영역: {result.weakAreaLabel} · 목표: {result.goalLabel}
                  </p>
                </div>
                <img
                  src="/assets/logo-vertical-default.svg"
                  alt="진 국어 연구소"
                  className="hidden h-20 w-auto shrink-0 sm:block"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-brand-ink-soft sm:text-base">
                {result.summary}
              </p>

              {/* 맞춤 처방 3가지 */}
              <div className="mt-6 rounded-2xl border border-brand-line bg-brand-paper p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-black text-brand-ink sm:text-base">
                    진 국어 연구소 맞춤 학습 처방
                  </p>
                  <span className="rounded-lg bg-brand-ink px-3 py-1 text-xs font-bold text-brand-yellow">
                    추천 과정: {result.recommendedTrack}
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {result.prescriptions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm font-semibold text-brand-ink">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 상담창구 연동 버튼 */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => onApplyResult(result)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-brand-crimson px-6 py-4 text-base font-extrabold text-white shadow-cta transition-all hover:bg-brand-crimson-hover active:scale-[0.98]"
                >
                  <MessageCircle className="h-5 w-5 text-brand-yellow" />
                  이 진단 결과로 상담예약 신청하기
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-brand-line bg-white px-5 py-4 text-sm font-bold text-brand-muted transition-colors hover:border-brand-ink/40 hover:text-brand-ink"
                >
                  <RotateCcw className="h-4 w-4" />
                  다시 진단하기
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
