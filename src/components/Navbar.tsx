import { useState } from 'react';
import { Menu, X, ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/funnelData';

interface NavbarProps {
  onNavigateReserve: () => void;
}

const NAV_LINKS = [
  { href: '#problem', label: '연구소 철학' },
  { href: '#method', label: '차별화된 수업' },
  { href: '#curriculum', label: '중등·고등 과정' },
  { href: '#diagnostic', label: '30초 자가진단' },
  { href: '#reviews', label: '재원생 후기' },
  { href: '#faq', label: '자주 묻는 질문' },
];

export default function Navbar({ onNavigateReserve }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-line/80 bg-brand-paper/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex items-center gap-2 focus:outline-none"
          aria-label="진 국어 연구소 홈으로 이동"
        >
          <img
            src="/assets/logo-horizontal-default.svg"
            alt="진 국어 연구소 — 진짜 국어를 연구하다"
            className="h-9 w-auto sm:h-10"
          />
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="주요 메뉴">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[15px] font-semibold text-brand-ink-soft transition-colors hover:text-brand-crimson"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={CONTACT_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-xl border border-brand-line bg-white px-3.5 py-2.5 text-sm font-bold text-brand-ink tabular-nums transition-all hover:border-brand-ink/40 hover:bg-brand-paper-warm"
          >
            <Phone className="h-3.5 w-3.5 text-brand-crimson" />
            {CONTACT_INFO.phone}
          </a>
          <button
            type="button"
            onClick={onNavigateReserve}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-crimson px-5 py-2.5 text-sm font-bold text-white shadow-cta transition-all hover:bg-brand-crimson-hover active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4 text-brand-yellow" />
            상담예약 신청
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-brand-line bg-white p-2 text-brand-ink lg:hidden"
          aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-brand-line bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="모바일 메뉴">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-[15px] font-semibold text-brand-ink transition-colors hover:bg-brand-paper"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={CONTACT_INFO.phoneHref}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-brand-ink/20 bg-brand-paper py-3 text-sm font-bold text-brand-ink tabular-nums"
            >
              <Phone className="h-4 w-4 text-brand-crimson" />
              전화 문의
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateReserve();
              }}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-brand-crimson py-3 text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4 text-brand-yellow" />
              상담예약 신청
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
