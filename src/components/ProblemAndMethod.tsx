import { AlertCircle, BookOpenCheck, Check, Compass, Sparkles } from 'lucide-react';
import {
  LEARNING_METHODS,
  METHOD_STEPS,
  PROBLEM_CASES,
  TRUST_METRICS,
} from '../data/funnelData';

const METHOD_ICONS = [BookOpenCheck, Compass, Sparkles];

export default function ProblemAndMethod() {
  return (
    <>
      {/* 핵심 시스템 지표 띠 (먹색 배경) */}
      <section className="bg-brand-ink py-10 text-white sm:py-12" aria-label="진 국어 연구소 핵심 시스템">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
            {TRUST_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="border-l-2 border-brand-yellow/80 pl-4 sm:pl-5"
              >
                <p className="text-xl font-black tracking-tight text-brand-yellow sm:text-2xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm font-bold text-white sm:text-base">{metric.label}</p>
                <p className="mt-0.5 text-xs text-white/65">{metric.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 연구소 철학: 국어 공부는 모든 공부의 시작 */}
      <section id="problem" className="scroll-mt-20 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-brand-crimson-soft px-4 py-1.5 text-xs font-extrabold text-brand-crimson sm:text-sm">
              국어 공부는 모든 공부의 시작
            </span>
            <h2 className="mt-4 text-2xl font-black leading-tight text-brand-ink sm:text-4xl">
              열심히 해도 성적이 잘 오르지 않는다면,
              <br />
              <span className="text-brand-crimson">국어 능력에 해답</span>이 있습니다.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-muted">
              국어를 잘 하는 학생은 <strong className="font-bold text-brand-ink">생각하는 힘</strong>이
              다르기 때문입니다. 우리 아이가 아래 고민을 겪고 있지 않나요?
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PROBLEM_CASES.map((item) => (
              <article
                key={item.tag}
                className="flex flex-col justify-between rounded-3xl border border-brand-line bg-brand-paper p-6 transition-all hover:-translate-y-1 hover:border-brand-crimson/40 hover:shadow-card sm:p-7"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-brand-crimson shadow-sm">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {item.tag}
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold leading-snug text-brand-ink sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-muted">{item.symptom}</p>
                </div>

                <div className="mt-6 rounded-2xl border border-brand-crimson/15 bg-white p-4">
                  <p className="text-xs font-extrabold text-brand-crimson">진 국어 연구소의 해답</p>
                  <p className="mt-1.5 text-sm font-semibold leading-relaxed text-brand-ink-soft">
                    {item.rootCause}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* 진짜 국어를 연구하는 진 국어 연구소만의 3대 학습방법 배너 */}
          <div className="mt-12 overflow-hidden rounded-3xl border-2 border-brand-ink bg-brand-yellow p-6 shadow-card sm:p-9">
            <div className="text-center">
              <span className="inline-block rounded-full bg-brand-ink px-4 py-1 text-xs font-extrabold text-brand-yellow">
                진짜 국어를 연구하는
              </span>
              <h3 className="mt-3 text-xl font-black text-brand-ink sm:text-2xl">
                진 국어 연구소만의 3대 맞춤 학습방법
              </h3>
            </div>

            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {LEARNING_METHODS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-brand-ink/15 bg-white p-5 shadow-sm"
                >
                  <span className="inline-block rounded-lg bg-brand-crimson-soft px-2.5 py-1 text-xs font-extrabold text-brand-crimson">
                    {item.step}
                  </span>
                  <p className="mt-3 text-base font-black leading-snug text-brand-ink sm:text-lg">
                    {item.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-brand-muted sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 진 국어 연구소는 이렇게 다릅니다! 3대 영역 핵심 수업 */}
      <section id="method" className="scroll-mt-20 bg-brand-paper py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white px-4 py-1.5 text-xs font-extrabold text-brand-crimson sm:text-sm">
                <img src="/assets/symbol-bold-default.svg" alt="" aria-hidden="true" className="h-3.5 w-auto" />
                &ldquo;진 국어 연구소는 이렇게 다릅니다!&rdquo;
              </span>
              <h2 className="mt-4 text-2xl font-black leading-tight text-brand-ink sm:text-4xl">
                문학 기본기부터 비문학 구조분석,
                <br />
                원리 중심 문법까지 빈틈없이 완성합니다.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-brand-muted sm:text-base">
              일반 학원의 일방적 진도 나가기가 아닙니다. 학생 눈높이에 맞춰 이해될 때까지
              차근차근 설명하고, 오답 선지를 끝까지 함께 짚어줍니다.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {METHOD_STEPS.map((step, index) => {
              const Icon = METHOD_ICONS[index];
              return (
                <div
                  key={step.step}
                  className="relative flex flex-col justify-between rounded-3xl border border-brand-line bg-white p-7 shadow-card"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-xl bg-brand-ink px-3.5 py-1.5 text-xs font-extrabold text-brand-yellow">
                        {step.step}
                      </span>
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-yellow-soft text-brand-crimson">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-black text-brand-ink sm:text-2xl">{step.title}</h3>
                    <p className="mt-1.5 text-sm font-bold leading-snug text-brand-crimson">
                      {step.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-brand-muted">{step.description}</p>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-brand-line pt-5">
                    {step.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm font-semibold text-brand-ink-soft">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-yellow/40 text-brand-crimson">
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
