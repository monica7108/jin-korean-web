import { useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  Users,
} from 'lucide-react';
import {
  CURRICULUM_TRACKS,
  HIGH_SCHOOL_PILLARS,
  MIDDLE_DAILY_BOOKS,
} from '../data/funnelData';

interface CurriculumSectionProps {
  onSelectTrackForConsult: (trackTitle: string) => void;
}

export default function CurriculumSection({ onSelectTrackForConsult }: CurriculumSectionProps) {
  const [activeId, setActiveId] = useState(CURRICULUM_TRACKS[0].id);
  const current = CURRICULUM_TRACKS.find((t) => t.id === activeId) ?? CURRICULUM_TRACKS[0];

  return (
    <section id="curriculum" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-yellow-soft px-4 py-1.5 text-xs font-extrabold text-brand-ink sm:text-sm">
            중등부 「날마다 교재」 · 고등부 내신 &amp; 수능 안내
          </span>
          <h2 className="mt-4 text-2xl font-black leading-tight text-brand-ink sm:text-4xl">
            매일 쌓이는 국어 습관부터
            <br />
            학교별 내신·평가원 10년 기출까지
          </h2>
          <p className="mt-3 text-base text-brand-muted">
            상담을 통한 개인별 맞춤 학습 계획과 주 1~2회 약점 보완 집중 클리닉이 함께 진행됩니다.
          </p>
        </div>

        {/* 한눈에 보는 중등부 날마다 교재 & 고등부 4대 수업 안내 */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* 중등부 날마다 교재 학년별 커리큘럼 */}
          <div className="flex flex-col justify-between rounded-3xl border-2 border-brand-ink bg-brand-yellow-soft/60 p-6 shadow-card sm:p-8 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-ink px-3.5 py-1 text-xs font-extrabold text-brand-yellow">
                  <BookOpen className="h-3.5 w-3.5" />
                  진짜 국어 실력을 키우는 자체 제작
                </span>
                <span className="text-xs font-extrabold text-brand-crimson">중등부 전용 일일 루틴</span>
              </div>
              <h3 className="mt-4 text-2xl font-black text-brand-ink">
                중등부 「날마다 교재」 학년별 커리큘럼
              </h3>
              <p className="mt-1.5 text-sm font-medium text-brand-muted">
                진 국어 연구소 자체 제작 교재로 매일매일 꾸준히 국어 공부 습관을 완성합니다.
              </p>

              <div className="mt-6 grid gap-3.5 sm:grid-cols-3">
                {MIDDLE_DAILY_BOOKS.map((book) => (
                  <div
                    key={book.grade}
                    className="flex flex-col justify-between rounded-2xl border border-brand-ink/15 bg-white p-4 shadow-sm"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-brand-crimson px-3 py-1 text-xs font-black text-white">
                        {book.grade}
                      </span>
                      <ul className="mt-3 space-y-1 border-b border-brand-line pb-3 text-sm font-extrabold text-brand-ink">
                        {book.composition.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <p className="mt-3 text-xs font-extrabold leading-snug text-brand-crimson sm:text-[13px]">
                      {book.goal}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectTrackForConsult('중등부 · 날마다 교재')}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-ink px-5 py-3.5 text-sm font-extrabold text-brand-yellow transition-colors hover:bg-brand-ink-soft"
            >
              <MessageCircle className="h-4 w-4" />
              중등부 「날마다 교재」 상담예약 신청
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* 고등부 수업 안내 4대 핵심 */}
          <div className="flex flex-col justify-between rounded-3xl border-2 border-brand-ink bg-brand-ink p-6 text-white shadow-card sm:p-8 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-yellow px-3.5 py-1 text-xs font-black text-brand-ink">
                  <GraduationCap className="h-3.5 w-3.5" />
                  진 국어 연구소 고등부 수업 안내
                </span>
                <span className="text-xs font-bold text-brand-yellow">고1 · 고2 · 고3</span>
              </div>
              <h3 className="mt-4 text-2xl font-black text-white">
                학교별 내신부터 수능 평가원 10년 기출까지
              </h3>
              <p className="mt-1.5 text-sm text-white/75">
                각 학교 기출 시험지 분석과 평가원 기출 학습으로 내신과 수능을 함께 잡습니다.
              </p>

              <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {HIGH_SCHOOL_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-white/15 bg-white/5 p-4"
                  >
                    <span className="inline-block rounded-md bg-brand-yellow/20 px-2 py-0.5 text-[11px] font-extrabold text-brand-yellow">
                      {pillar.badge}
                    </span>
                    <p className="mt-2 text-base font-black text-white">{pillar.title}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectTrackForConsult('고등부 내신 · 수능 과정')}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-yellow px-5 py-3.5 text-sm font-black text-brand-ink transition-colors hover:bg-brand-yellow-deep"
            >
              <MessageCircle className="h-4 w-4 text-brand-crimson" />
              고등부 내신 · 수능 상담예약 신청
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 과정별 세부 프로그램 탭 */}
        <div className="mt-16">
          <div className="text-center">
            <h3 className="text-xl font-black text-brand-ink sm:text-2xl">
              과정별 세부 운영 안내
            </h3>
            <p className="mt-1.5 text-sm text-brand-muted">
              관심 있는 과정을 선택해 수업 교재와 주간 관리 흐름을 확인해 보세요.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="수업 과정 선택"
            className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3"
          >
            {CURRICULUM_TRACKS.map((track) => {
              const isSelected = track.id === activeId;
              return (
                <button
                  key={track.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(track.id)}
                  className={`rounded-2xl border px-4 py-3.5 text-sm font-extrabold transition-all sm:text-base ${
                    isSelected
                      ? 'border-brand-ink bg-brand-ink text-brand-yellow shadow-card'
                      : 'border-brand-line bg-brand-paper text-brand-ink-soft hover:border-brand-ink/40 hover:bg-brand-paper-warm'
                  }`}
                >
                  {track.tabLabel}
                </button>
              );
            })}
          </div>

          {/* 선택된 과정 상세 카드 */}
          <div
            key={current.id}
            role="tabpanel"
            className="animate-fade-in-up mt-7 overflow-hidden rounded-3xl border border-brand-line bg-brand-paper shadow-editorial"
          >
            <div className="grid lg:grid-cols-12">
              {/* 왼쪽 과정 핵심 설명 */}
              <div className="p-6 sm:p-9 lg:col-span-7">
                <span className="inline-block rounded-full bg-brand-crimson px-3.5 py-1 text-xs font-extrabold text-white">
                  {current.badge}
                </span>
                <h4 className="mt-4 text-2xl font-black leading-snug text-brand-ink sm:text-[1.7rem]">
                  {current.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                  {current.summary}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-brand-line bg-white p-4">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-brand-crimson">
                      <Users className="h-4 w-4" />
                      추천 대상
                    </div>
                    <p className="mt-1.5 text-sm font-semibold leading-snug text-brand-ink">
                      {current.target}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-brand-line bg-white p-4">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-brand-crimson">
                      <BookMarked className="h-4 w-4" />
                      수업 교재 및 자료
                    </div>
                    <p className="mt-1.5 text-sm font-semibold leading-snug text-brand-ink">
                      {current.textbook}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5">
                  {current.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm font-semibold text-brand-ink-soft sm:text-[15px]">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 오른쪽 주간 운영 흐름 & 바로 상담창구 이동 */}
              <div className="flex flex-col justify-between bg-brand-ink p-6 text-white sm:p-9 lg:col-span-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-extrabold text-brand-yellow">
                    <CalendarClock className="h-4 w-4" />
                    수업 · 오답 관리 시스템
                  </div>
                  <p className="mt-2 text-sm font-semibold text-white/85">{current.schedule}</p>

                  <div className="mt-6 space-y-3.5">
                    {current.weeklyFlow.map((flow, idx) => (
                      <div
                        key={flow.day}
                        className="rounded-2xl border border-white/10 bg-white/5 p-4"
                      >
                        <div className="flex items-center gap-2">
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-yellow text-xs font-black text-brand-ink">
                            {idx + 1}
                          </span>
                          <span className="text-xs font-extrabold text-brand-yellow">{flow.day}</span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-white/90">{flow.content}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTrackForConsult(current.tabLabel)}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-yellow px-6 py-4 text-sm font-black text-brand-ink transition-all hover:bg-brand-yellow-deep active:scale-[0.98] sm:text-base"
                >
                  <MessageCircle className="h-4 w-4 text-brand-crimson" />
                  &lsquo;{current.tabLabel}&rsquo; 상담예약 신청
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
