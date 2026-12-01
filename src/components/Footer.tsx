import { ArrowRight, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { CONTACT_INFO } from '../data/funnelData';

interface FooterProps {
  onStartDiagnostic: () => void;
  onNavigateReserve: () => void;
}

export default function Footer({ onStartDiagnostic, onNavigateReserve }: FooterProps) {
  return (
    <>
      <footer className="bg-brand-ink pb-24 pt-14 text-white lg:pb-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-10 md:flex-row md:items-start">
            <div className="max-w-sm">
              <img
                src="/assets/logo-horizontal-dark.svg"
                alt="진 국어 연구소 — 진짜 국어를 연구하다"
                className="h-10 w-auto"
              />
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                국어 공부는 모든 공부의 시작입니다. 나만의 필기 노트, 자기주도 지문해석,
                자체 제작 「날마다 교재」, 주 1~2회 집중 클리닉으로 생각하는 힘을 키웁니다.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 text-sm sm:gap-14">
              <div>
                <p className="font-extrabold text-brand-yellow">바로가기</p>
                <ul className="mt-3 space-y-2.5 text-white/75">
                  <li>
                    <a href="#problem" className="hover:text-white">
                      연구소 철학
                    </a>
                  </li>
                  <li>
                    <a href="#method" className="hover:text-white">
                      차별화된 수업
                    </a>
                  </li>
                  <li>
                    <a href="#curriculum" className="hover:text-white">
                      중등·고등 과정
                    </a>
                  </li>
                  <li>
                    <a href="#reviews" className="hover:text-white">
                      재원생 후기
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-extrabold text-brand-yellow">상담예약 및 문의</p>
                <ul className="mt-3 space-y-2.5 text-white/75">
                  <li>
                    <a
                      href={CONTACT_INFO.kakaoOpenChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-extrabold text-brand-yellow hover:underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      {CONTACT_INFO.kakaoRoomName} (오픈채팅)
                    </a>
                  </li>
                  <li>방문상담 가능시간 · {CONTACT_INFO.visitHours}</li>
                  <li>전화 · 문자 {CONTACT_INFO.inquiryNotice}</li>
                  <li className="pt-0.5 font-bold text-white tabular-nums">
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="inline-flex items-center gap-1.5 hover:text-brand-yellow"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {CONTACT_INFO.phone}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col justify-between gap-3 text-xs text-white/50 sm:flex-row sm:items-center">
            <p>
              상호명: 진 국어 연구소 · 카카오톡 오픈채팅: {CONTACT_INFO.kakaoRoomName} · 전화:{' '}
              {CONTACT_INFO.phone}
            </p>
            <p>© 진 국어 연구소. 모든 권리 보유.</p>
          </div>
        </div>
      </footer>

      {/* 모바일 하단 고정 전환 바 */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-line bg-white/95 px-3 py-2.5 shadow-[0_-8px_24px_rgba(27,21,18,0.1)] backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <a
            href={CONTACT_INFO.phoneHref}
            aria-label="전화 상담 연결"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-ink bg-brand-yellow text-brand-ink active:scale-[0.98]"
          >
            <Phone className="h-4 w-4 stroke-[2.5]" />
          </a>
          <button
            type="button"
            onClick={onStartDiagnostic}
            className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-brand-ink bg-brand-paper py-3 text-xs font-extrabold text-brand-ink active:scale-[0.98] sm:text-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-crimson" />
            30초 자가진단
          </button>
          <button
            type="button"
            onClick={onNavigateReserve}
            className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-brand-crimson py-3 text-xs font-extrabold text-white shadow-cta active:scale-[0.98] sm:text-sm"
          >
            <MessageCircle className="h-3.5 w-3.5 text-brand-yellow" />
            상담예약 신청
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </>
  );
}
