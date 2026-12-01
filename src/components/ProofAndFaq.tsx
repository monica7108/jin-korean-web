import { useState } from 'react';
import { ChevronDown, Heart, MessageSquareQuote, Quote, Sparkles } from 'lucide-react';
import {
  FAQ_ITEMS,
  STUDENT_SURVEY_Q1,
  STUDENT_SURVEY_TAGS,
  TEACHER_STRENGTHS_9,
} from '../data/funnelData';

export default function ProofAndFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* 진 국어에 대해 물었다: 실제 재원생 설문 후기 */}
      <section id="reviews" className="scroll-mt-20 bg-brand-paper py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-crimson-soft px-4 py-1.5 text-xs font-extrabold text-brand-crimson sm:text-sm">
              <MessageSquareQuote className="h-4 w-4" />
              진 국어에 대해 물었다 · 재원생 실제 설문
            </span>
            <h2 className="mt-4 text-2xl font-black leading-tight text-brand-ink sm:text-4xl">
              수업을 직접 들은 학생들이 말하는
              <br />
              진 국어 연구소의 진짜 모습
            </h2>
            <p className="mt-3 text-base text-brand-muted">
              꾸며낸 홍보 문구가 아닌, 재원생들이 직접 적어준 생생한 답변입니다.
            </p>
          </div>

          {/* 질문 1: 국어과 수업에서 가장 좋았던 점은 무엇인가요? */}
          <div className="mt-12">
            <div className="inline-flex items-center gap-2 rounded-2xl bg-brand-ink px-4 py-2 text-xs font-extrabold text-brand-yellow sm:text-sm">
              <span>Q1.</span>
              <span>국어과 수업에서 가장 좋았던 점은 무엇인가요?</span>
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {STUDENT_SURVEY_Q1.map((item) => (
                <article
                  key={item.highlight}
                  className="flex flex-col justify-between rounded-3xl border border-brand-line bg-white p-6 shadow-card sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg bg-brand-yellow-soft px-3 py-1 text-xs font-extrabold text-brand-ink">
                        {item.category}
                      </span>
                      <Quote className="h-6 w-6 shrink-0 text-brand-yellow" />
                    </div>
                    <h3 className="mt-4 text-lg font-black text-brand-crimson sm:text-xl">
                      {item.highlight}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-brand-ink-soft sm:text-[15px]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* 한 줄 답변 모음 태그 */}
            <div className="mt-5 flex flex-wrap gap-2.5">
              {STUDENT_SURVEY_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand-line bg-white px-4 py-2 text-xs font-bold text-brand-ink shadow-sm sm:text-sm"
                >
                  <Sparkles className="h-3.5 w-3.5 text-brand-crimson" />
                  &ldquo;{tag}&rdquo;
                </span>
              ))}
            </div>
          </div>

          {/* 질문 2: 국어 쌤만의 장점이 있나요? */}
          <div className="mt-14 rounded-3xl border-2 border-brand-ink bg-white p-6 shadow-editorial sm:p-9">
            <div className="flex flex-col justify-between gap-4 border-b border-brand-line pb-6 md:flex-row md:items-end">
              <div>
                <div className="inline-flex items-center gap-2 rounded-2xl bg-brand-crimson px-4 py-1.5 text-xs font-extrabold text-white sm:text-sm">
                  <Heart className="h-3.5 w-3.5 fill-current" />
                  <span>Q2. 국어 쌤만의 장점이 있나요?</span>
                </div>
                <h3 className="mt-3 text-xl font-black text-brand-ink sm:text-2xl">
                  &ldquo;학원가 일반 국어학원과 다르다는 점! 믿고 다닐 수 있어요.&rdquo;
                </h3>
              </div>
              <p className="max-w-md rounded-2xl bg-brand-yellow-soft/75 px-4 py-3 text-xs font-bold leading-relaxed text-brand-ink sm:text-sm">
                &ldquo;오답에 대해 함께 고민하고 꼼꼼하게 설명해 주셔서 문제를 이해하는 데 큰 도움이 돼요!&rdquo;
              </p>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TEACHER_STRENGTHS_9.map((item) => (
                <div
                  key={item.num}
                  className="rounded-2xl border border-brand-line bg-brand-paper p-4 transition-colors hover:border-brand-crimson/40"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-brand-ink text-xs font-black text-brand-yellow tabular-nums">
                    {item.num}
                  </span>
                  <p className="mt-2.5 text-sm font-extrabold leading-snug text-brand-ink">
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 자주 묻는 질문 */}
      <section id="faq" className="scroll-mt-20 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-brand-yellow-soft px-4 py-1.5 text-xs font-extrabold text-brand-ink sm:text-sm">
              자주 묻는 질문
            </span>
            <h2 className="mt-4 text-2xl font-black leading-tight text-brand-ink sm:text-4xl">
              상담 전 가장 많이 물어보시는
              <br />
              내용을 모았습니다.
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen ? 'border-brand-crimson/40 bg-brand-paper' : 'border-brand-line bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="text-base font-extrabold text-brand-ink sm:text-[17px]">
                      <span className="mr-2 text-brand-crimson">문.</span>
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brand-crimson transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-brand-line/70 px-5 pb-5 pt-4 text-sm leading-relaxed text-brand-ink-soft sm:px-6 sm:text-[15px]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
