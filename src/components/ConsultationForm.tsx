import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Gift,
  Loader2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CONTACT_INFO, type DiagnosticResult } from '../data/funnelData';

interface ConsultationFormProps {
  diagnosticResult: DiagnosticResult | null;
  selectedTrackLabel: string | null;
}

const GRADE_OPTIONS = ['중학교 1 ~ 3학년', '고등학교 1학년', '고등학교 2학년', '고3 · 수험생'];
const METHOD_OPTIONS = [
  `방문 상담 (${CONTACT_INFO.visitHours})`,
  '카카오톡 채팅 상담',
  '전화 맞춤 상담',
];

export default function ConsultationForm({
  diagnosticResult,
  selectedTrackLabel,
}: ConsultationFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [grade, setGrade] = useState('고등학교 1학년');
  const [consultMethod, setConsultMethod] = useState(METHOD_OPTIONS[0]);
  const [memo, setMemo] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    code: string;
    savedToSheet: boolean;
  } | null>(null);

  useEffect(() => {
    if (diagnosticResult) {
      setGrade(diagnosticResult.gradeLabel);
      setMemo(
        `[자가진단 결과] ${diagnosticResult.typeTitle} / 보완 영역: ${diagnosticResult.weakAreaLabel} / 추천 과정: ${diagnosticResult.recommendedTrack}`
      );
      setSubmittedReceipt(null);
    }
  }, [diagnosticResult]);

  useEffect(() => {
    if (selectedTrackLabel) {
      setMemo((prev) =>
        prev.includes(selectedTrackLabel)
          ? prev
          : `[관심 과정] ${selectedTrackLabel} 수업 및 맞춤 학습 상담 문의`
      );
      setSubmittedReceipt(null);
    }
  }, [selectedTrackLabel]);

  const formatPhone = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 3) return digits;
    if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
    return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
  };

  const buildKakaoSummaryMessage = (receiptCode?: string) =>
    [
      '안녕하세요! 진국어연구소 상담예약 신청드립니다.',
      receiptCode ? `· 접수번호: ${receiptCode}` : '',
      `· 성함: ${name.trim()}`,
      `· 연락처: ${phone.trim()}`,
      `· 학생 학년: ${grade}`,
      `· 희망 상담 방식: ${consultMethod}`,
      memo.trim() ? `· 문의 내용: ${memo.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!name.trim()) {
      setError('학생 또는 학부모님 성함을 입력해 주세요.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('연락받으실 휴대폰 번호를 정확히 입력해 주세요.');
      return;
    }
    if (!agreed) {
      setError('상담 접수를 위해 개인정보 수집 및 이용에 동의해 주세요.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    const now = new Date();
    const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
      now.getDate()
    ).padStart(2, '0')}`;
    const localCode = `진-${ymd}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    // 오픈채팅방 붙여넣기용 메시지 클립보드 복사
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(buildKakaoSummaryMessage(localCode)).catch(() => {});
    }

    const endpoint =
      (import.meta.env.VITE_SHEETS_WEBAPP_URL as string | undefined)?.trim() ||
      CONTACT_INFO.sheetsWebAppUrl;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          // text/plain으로 전송하여 브라우저 CORS 사전요청(OPTIONS) 차단 방지
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          receiptCode: localCode,
          name: name.trim(),
          phone: phone.trim(),
          grade,
          consultMethod,
          memo: memo.trim(),
          diagnosticType: diagnosticResult?.typeTitle || '-',
          recommendedTrack: diagnosticResult?.recommendedTrack || selectedTrackLabel || '-',
        }),
      });

      let finalCode = localCode;
      let savedOk = response.ok;

      try {
        const data = (await response.json()) as { ok?: boolean; receiptCode?: string };
        if (data && typeof data.ok === 'boolean') {
          savedOk = data.ok;
        }
        if (data?.receiptCode) {
          finalCode = data.receiptCode;
        }
      } catch {
        // 리다이렉트 또는 불투명 응답 시에도 HTTP 성공이면 저장 완료 처리
      }

      setSubmittedReceipt({ code: finalCode, savedToSheet: savedOk });
      window.open(CONTACT_INFO.kakaoOpenChatUrl, '_blank', 'noopener,noreferrer');
    } catch {
      // 네트워크 제한 환경에서도 no-cors 백업 전송 시도 후 카카오톡 연결 보장
      try {
        await fetch(endpoint, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            receiptCode: localCode,
            name: name.trim(),
            phone: phone.trim(),
            grade,
            consultMethod,
            memo: memo.trim(),
            diagnosticType: diagnosticResult?.typeTitle || '-',
            recommendedTrack: diagnosticResult?.recommendedTrack || selectedTrackLabel || '-',
          }),
        });
        setSubmittedReceipt({ code: localCode, savedToSheet: true });
      } catch {
        setSubmittedReceipt({ code: localCode, savedToSheet: false });
      }
      window.open(CONTACT_INFO.kakaoOpenChatUrl, '_blank', 'noopener,noreferrer');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="reserve"
      className="relative scroll-mt-20 overflow-hidden bg-brand-yellow py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* 왼쪽: 브랜드 노랑 배경 로고 + 상담 안내 */}
          <div className="lg:col-span-5">
            <img
              src="/assets/logo-horizontal-yellow.svg"
              alt="진 국어 연구소 — 진짜 국어를 연구하다"
              className="h-11 w-auto sm:h-12"
            />

            <h2 className="mt-6 text-3xl font-black leading-tight text-brand-ink sm:text-4xl">
              상담창구에 정보를 남겨주시면
              <br />
              카카오톡 상담실로 연결됩니다.
            </h2>
            <p className="mt-4 text-base font-semibold leading-relaxed text-brand-ink/85">
              입력하신 상담 정보는 연구소 상담 시스템에 안전하게 접수되며, 즉시 카카오톡 오픈채팅{' '}
              <strong className="font-black text-brand-crimson">
                『{CONTACT_INFO.kakaoRoomName}』
              </strong>
              이 실행됩니다.
            </p>

            {/* 상담 시 제공 내용 3가지 */}
            <div className="mt-7 space-y-3">
              {[
                {
                  title: '상담을 통한 개인별 맞춤 학습 계획 수립',
                  desc: '학생의 현재 국어 고민과 목표에 맞춘 1:1 공부 방향 제시',
                },
                {
                  title: '약점 보완 주 1~2회 집중 클리닉 설계',
                  desc: '문학·비문학·문법 중 부족한 영역을 기초부터 채우는 맞춤 관리',
                },
                {
                  title: '자체 제작 「날마다 교재」 · 학교별 기출 안내',
                  desc: '학년별 일일 교재 구성과 내신·평가원 기출 학습 시스템 직접 확인',
                },
              ].map((benefit) => (
                <div
                  key={benefit.title}
                  className="flex items-start gap-3 rounded-2xl border border-brand-ink/15 bg-white/80 p-4 backdrop-blur-sm"
                >
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-brand-crimson text-white">
                    <Gift className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-extrabold text-brand-ink">{benefit.title}</p>
                    <p className="mt-0.5 text-xs font-medium text-brand-ink-soft">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* 연구소 방문상담 시간 및 오픈채팅 직통 안내 */}
            <div className="mt-7 rounded-2xl border-2 border-brand-ink bg-white p-5">
              <div className="space-y-2.5 text-sm font-bold text-brand-ink">
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-brand-crimson" />
                  <span>방문상담 가능시간 · {CONTACT_INFO.visitHours}</span>
                </p>
                <p className="flex items-center gap-2 tabular-nums">
                  <Phone className="h-4 w-4 shrink-0 text-brand-crimson" />
                  <span>
                    유선 {CONTACT_INFO.inquiryNotice} ·{' '}
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="underline decoration-brand-crimson underline-offset-4"
                    >
                      {CONTACT_INFO.phone}
                    </a>
                  </span>
                </p>
              </div>

              <a
                href={CONTACT_INFO.kakaoOpenChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-ink px-4 py-3 text-xs font-extrabold text-brand-yellow transition-colors hover:bg-brand-ink-soft sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                {CONTACT_INFO.kakaoRoomName} 오픈채팅 바로 열기
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* 오른쪽: 구글 시트 자동 저장 + 카카오톡 오픈채팅 연결 상담창구 */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border-2 border-brand-ink bg-white p-6 shadow-editorial sm:p-9">
              {submittedReceipt ? (
                <div className="animate-fade-in-up py-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-yellow-soft text-brand-crimson">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <span className="mt-5 inline-block rounded-full bg-brand-ink px-4 py-1 text-xs font-extrabold text-brand-yellow">
                    접수 번호 · {submittedReceipt.code}
                  </span>
                  <h3 className="mt-4 text-2xl font-black text-brand-ink sm:text-3xl">
                    {name}님의 상담 정보가
                    <br />
                    {submittedReceipt.savedToSheet
                      ? '정상적으로 저장되었습니다!'
                      : '정리되었습니다!'}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                    신청 내용이 클립보드에도 복사되었습니다. 카카오톡 창이 자동으로 열리지 않았다면 아래
                    버튼을 눌러 <strong className="text-brand-ink">『{CONTACT_INFO.kakaoRoomName}』</strong>
                    로 입장해 주세요.
                  </p>

                  <div className="mx-auto mt-6 max-w-md rounded-2xl border border-brand-line bg-brand-paper p-4 text-left text-sm">
                    <p className="font-bold text-brand-ink">저장된 상담 정보 요약</p>
                    <ul className="mt-2 space-y-1 text-xs text-brand-ink-soft sm:text-sm">
                      <li>· 성함 / 연락처: {name} ({phone})</li>
                      <li>· 학생 학년: {grade}</li>
                      <li>· 희망 상담 방식: {consultMethod}</li>
                      {memo && <li>· 문의 내용: {memo}</li>}
                    </ul>
                  </div>

                  <div className="mx-auto mt-6 max-w-md space-y-2.5">
                    <a
                      href={CONTACT_INFO.kakaoOpenChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-crimson px-6 py-4 text-base font-black text-white shadow-cta transition-all hover:bg-brand-crimson-hover"
                    >
                      <MessageCircle className="h-5 w-5 text-brand-yellow" />
                      {CONTACT_INFO.kakaoRoomName} 카카오톡 오픈채팅 시작하기
                      <ArrowUpRight className="h-5 w-5" />
                    </a>
                    <p className="text-xs font-semibold text-brand-muted">
                      링크를 선택하면 카카오톡이 실행됩니다.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedReceipt(null);
                      setName('');
                      setPhone('');
                      setMemo('');
                    }}
                    className="mt-5 inline-flex items-center justify-center rounded-xl border border-brand-line bg-white px-5 py-2.5 text-xs font-bold text-brand-muted hover:bg-brand-paper hover:text-brand-ink"
                  >
                    새로운 상담 신청 작성하기
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-center justify-between border-b border-brand-line pb-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-yellow px-3 py-1 text-xs font-black text-brand-ink">
                        <MessageCircle className="h-3.5 w-3.5 text-brand-crimson" />
                        진국어연구소 공식 상담창구
                      </span>
                      <h3 className="mt-2 text-xl font-black text-brand-ink sm:text-2xl">
                        맞춤 상담예약 신청서
                      </h3>
                    </div>
                    <img
                      src="/assets/symbol-bold-default.svg"
                      alt=""
                      aria-hidden="true"
                      className="h-9 w-auto"
                    />
                  </div>

                  {diagnosticResult && (
                    <div className="flex items-start gap-2.5 rounded-2xl border border-brand-crimson/25 bg-brand-crimson-soft/70 p-3.5 text-xs font-bold text-brand-crimson sm:text-sm">
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>
                        30초 자가진단 결과(<strong>{diagnosticResult.typeTitle}</strong>)가 자동으로
                        연동되었습니다.
                      </span>
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="student-name" className="block text-sm font-extrabold text-brand-ink">
                        학생 또는 학부모님 성함 <span className="text-brand-crimson">*</span>
                      </label>
                      <input
                        id="student-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="예: 김진국 (중3 학부모)"
                        disabled={isSubmitting}
                        className="mt-2 w-full rounded-xl border border-brand-line bg-brand-paper px-4 py-3.5 text-sm font-medium text-brand-ink placeholder:text-brand-muted/70 focus:border-brand-crimson focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-crimson/15 disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label htmlFor="student-phone" className="block text-sm font-extrabold text-brand-ink">
                        연락받으실 휴대폰 번호 <span className="text-brand-crimson">*</span>
                      </label>
                      <input
                        id="student-phone"
                        type="tel"
                        inputMode="numeric"
                        value={phone}
                        onChange={(e) => setPhone(formatPhone(e.target.value))}
                        placeholder="010-0000-0000"
                        disabled={isSubmitting}
                        className="mt-2 w-full rounded-xl border border-brand-line bg-brand-paper px-4 py-3.5 text-sm font-medium text-brand-ink tabular-nums placeholder:text-brand-muted/70 focus:border-brand-crimson focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-crimson/15 disabled:opacity-60"
                      />
                    </div>
                  </div>

                  {/* 학년 선택 버튼 */}
                  <div>
                    <span className="block text-sm font-extrabold text-brand-ink">
                      학생 학년 <span className="text-brand-crimson">*</span>
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {GRADE_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          disabled={isSubmitting}
                          onClick={() => setGrade(option)}
                          className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                            grade === option
                              ? 'border-brand-ink bg-brand-ink text-brand-yellow'
                              : 'border-brand-line bg-brand-paper text-brand-ink-soft hover:border-brand-ink/40'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 상담 방식 선택 */}
                  <div>
                    <span className="block text-sm font-extrabold text-brand-ink">희망 상담 방식</span>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">
                      {METHOD_OPTIONS.map((method) => (
                        <button
                          key={method}
                          type="button"
                          disabled={isSubmitting}
                          onClick={() => setConsultMethod(method)}
                          className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-all ${
                            consultMethod === method
                              ? 'border-brand-crimson bg-brand-crimson-soft text-brand-crimson'
                              : 'border-brand-line bg-brand-paper text-brand-ink-soft hover:border-brand-crimson/40'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 고민 메모 */}
                  <div>
                    <label htmlFor="consult-memo" className="block text-sm font-extrabold text-brand-ink">
                      현재 국어 고민 또는 궁금한 점 (선택)
                    </label>
                    <textarea
                      id="consult-memo"
                      rows={3}
                      value={memo}
                      disabled={isSubmitting}
                      onChange={(e) => setMemo(e.target.value)}
                      placeholder="예: 중등 날마다 교재 수업 방식이나 방문상담 가능한 요일이 궁금합니다."
                      className="mt-2 w-full resize-none rounded-xl border border-brand-line bg-brand-paper px-4 py-3 text-sm font-medium text-brand-ink placeholder:text-brand-muted/70 focus:border-brand-crimson focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-crimson/15 disabled:opacity-60"
                    />
                  </div>

                  {/* 동의 체크 */}
                  <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-brand-paper p-3.5 text-xs text-brand-ink-soft">
                    <input
                      type="checkbox"
                      checked={agreed}
                      disabled={isSubmitting}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-brand-line accent-brand-crimson"
                    />
                    <span>
                      맞춤 학습 상담 접수를 위한 개인정보(성함, 연락처, 학년) 수집·이용에 동의합니다.
                      (상담 안내 목적 외 절대 사용하지 않습니다.)
                    </span>
                  </label>

                  {error && (
                    <p role="alert" className="text-sm font-bold text-brand-crimson">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-crimson px-6 py-4 text-base font-black text-white shadow-cta transition-all hover:bg-brand-crimson-hover active:scale-[0.99] disabled:cursor-wait disabled:opacity-80 sm:text-lg"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin text-brand-yellow" />
                        상담 정보를 저장하고 있습니다...
                      </>
                    ) : (
                      <>
                        <MessageCircle className="h-5 w-5 text-brand-yellow" />
                        상담 신청 접수 및 카카오톡 상담실 연결하기
                        <ArrowUpRight className="h-5 w-5" />
                      </>
                    )}
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-brand-muted">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-brand-crimson" />
                    신청 시 정보가 자동 접수되며 카카오톡 『{CONTACT_INFO.kakaoRoomName}』이 실행됩니다.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
