import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  MessageCircle,
  NotebookPen,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { CONTACT_INFO, STUDY_HABITS } from '../data/funnelData';

interface HeroSectionProps {
  onStartDiagnostic: () => void;
  onNavigateReserve: () => void;
}

const HABIT_ICONS = [NotebookPen, UserCheck, MessageCircle, BookOpen];

export default function HeroSection({ onStartDiagnostic, onNavigateReserve }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-brand-paper bg-manuscript-grid pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pt-20">
      {/* 은은한 브랜드 진노랑 광원 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-yellow/25 blur-3xl sm:h-[28rem] sm:w-[28rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-brand-crimson/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* 왼쪽 핵심 메시지 & 퍼널 진입 CTA */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-crimson/20 bg-white px-4 py-1.5 shadow-sm">
              <img
                src="/assets/symbol-bold-default.svg"
                alt=""
                aria-hidden="true"
                className="h-4 w-auto"
              />
              <span className="text-xs font-bold tracking-tight text-brand-crimson sm:text-sm">
                진짜 국어를 연구하는 · 국어 공부 습관을 이끄는 진 국어 연구소
              </span>
            </div>

            <h1 className="mt-6 text-[2.1rem] font-black leading-[1.22] tracking-tight text-brand-ink sm:text-[2.85rem] lg:text-[3.3rem]">
              국어 공부는 모든 공부의 시작,
              <br />
              <span className="highlight-yellow">생각하는 힘</span>이 달라야
              <br />
              성적이 오릅니다.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.75] text-brand-muted sm:text-lg">
              열심히 해도 성적이 잘 오르지 않는다면,{' '}
              <strong className="font-bold text-brand-ink">국어 능력에 해답</strong>이 있습니다.
              진 국어 연구소는{' '}
              <strong className="font-bold text-brand-ink">개인별 맞춤 학습 계획</strong>과{' '}
              <strong className="font-bold text-brand-ink">약점 보완 주 1~2회 집중 클리닉</strong>,
              자체 제작 <strong className="font-bold text-brand-ink">「날마다 교재」</strong>로
              스스로 읽고 생각하는 진짜 실력을 키웁니다.
            </p>

            {/* 이중 전환 버튼 */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onNavigateReserve}
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-crimson px-7 py-4 text-base font-extrabold text-white shadow-cta transition-all hover:bg-brand-crimson-hover active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5 text-brand-yellow" />
                상담예약 신청하기
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={onStartDiagnostic}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-brand-ink bg-white px-6 py-4 text-base font-extrabold text-brand-ink transition-all hover:bg-brand-ink hover:text-white active:scale-[0.98]"
              >
                <Sparkles className="h-5 w-5 text-brand-crimson" />
                30초 국어 약점 자가진단
              </button>
            </div>

            {/* 신뢰 체크포인트 */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-semibold text-brand-ink-soft">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-crimson" />
                상담 신청 시 『{CONTACT_INFO.kakaoRoomName}』 바로 연결
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-crimson" />
                방문상담 {CONTACT_INFO.visitHours} · {CONTACT_INFO.inquiryNotice}
              </span>
            </div>
          </div>

          {/* 오른쪽 에디토리얼 비주얼: 진 국어 연구소는 이렇게 다릅니다! */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* 뒤쪽 진노랑 포인트 카드 */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl bg-brand-yellow sm:-bottom-4 sm:-right-4"
              />

              {/* 메인 습관 시스템 카드 */}
              <div className="relative overflow-hidden rounded-3xl border-2 border-brand-ink bg-white p-6 shadow-editorial sm:p-7">
                {/* 워터마크 심볼 */}
                <img
                  src="/assets/symbol-thin-default.svg"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-6 -right-6 h-36 w-auto opacity-[0.06]"
                />

                {/* 카드 상단 바 */}
                <div className="flex items-center justify-between border-b border-brand-line pb-4">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/assets/symbol-bold-default.svg"
                      alt=""
                      aria-hidden="true"
                      className="h-8 w-auto"
                    />
                    <div>
                      <p className="text-xs font-bold text-brand-crimson">
                        국어 공부 습관을 이끄는 연구소
                      </p>
                      <p className="text-sm font-extrabold text-brand-ink">
                        &ldquo;진 국어 연구소는 이렇게 다릅니다!&rdquo;
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-brand-crimson-soft px-3 py-1 text-xs font-extrabold text-brand-crimson">
                    4대 공부 습관
                  </span>
                </div>

                {/* 4대 국어 공부 습관 그리드 */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {STUDY_HABITS.map((habit, idx) => {
                    const Icon = HABIT_ICONS[idx];
                    return (
                      <div
                        key={habit.title}
                        className="rounded-2xl border border-brand-line bg-brand-paper p-3.5 transition-colors hover:border-brand-crimson/40"
                      >
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-brand-yellow text-brand-ink">
                          <Icon className="h-4 w-4 stroke-[2.2]" />
                        </span>
                        <p className="mt-2.5 text-sm font-extrabold text-brand-ink">{habit.title}</p>
                        <p className="mt-1 text-xs leading-snug text-brand-muted">{habit.desc}</p>
                      </div>
                    );
                  })}
                </div>

                {/* 3대 수업 핵심 태그 */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-brand-crimson/20 bg-brand-crimson-soft/50 px-3 py-2.5 text-xs font-extrabold text-brand-crimson">
                  <span>탄탄한 문학 기본기</span>
                  <span aria-hidden="true">·</span>
                  <span>비문학 구조분석</span>
                  <span aria-hidden="true">·</span>
                  <span>원리 중심 문법수업</span>
                </div>

                {/* 하단 카카오톡 오픈채팅 직통 배너 */}
                <a
                  href={CONTACT_INFO.kakaoOpenChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center justify-between rounded-2xl bg-brand-ink px-4 py-3.5 text-white transition-colors hover:bg-brand-ink-soft"
                >
                  <div>
                    <p className="text-[11px] font-semibold text-brand-yellow">
                      카카오톡 오픈채팅 · 링크 선택 시 바로 실행
                    </p>
                    <p className="mt-0.5 text-sm font-extrabold">
                      {CONTACT_INFO.kakaoRoomName} 바로가기
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-yellow text-brand-ink">
                    <MessageCircle className="h-4 w-4 stroke-[2.5]" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
