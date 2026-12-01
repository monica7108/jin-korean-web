/**
 * 진 국어 연구소 웹사이트 상담창구 -> Google Sheets 자동 저장 + Gmail 즉시 알림 스크립트
 * (clasp으로 배포 및 관리)
 */

const SHEET_NAME = '상담신청내역';
const NOTIFY_EMAIL = 'monica7108@gmail.com';
const KAKAO_OPENCHAT_URL = 'https://open.kakao.com/o/sxAHJtZi';

const HEADERS = [
  '접수일시',
  '접수번호',
  '성함',
  '연락처',
  '학생학년',
  '희망상담방식',
  '문의내용',
  '자가진단유형',
  '추천과정',
  '상담상태',
  '원장님메모',
];

/**
 * 시트가 없거나 헤더가 비어 있으면 시트와 서식을 자동 초기화합니다.
 */
function ensureSheetInitialized() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME, 0);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);

    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange
      .setBackground('#1B1512')
      .setFontColor('#FEBF0F')
      .setFontWeight('bold')
      .setHorizontalAlignment('center')
      .setVerticalAlignment('middle');

    sheet.setRowHeight(1, 36);
    sheet.setFrozenRows(1);

    const widths = [155, 130, 110, 135, 135, 165, 320, 190, 210, 115, 220];
    widths.forEach((w, idx) => {
      sheet.setColumnWidth(idx + 1, w);
    });

    // 연락처 열(4번째 열) 앞자리 0 유실 방지를 위해 텍스트 서식 지정
    sheet.getRange('D2:D1000').setNumberFormat('@');

    // 상담상태 열(10번째 열) 드롭다운 규칙 설정
    const statusRule = SpreadsheetApp.newDataValidation()
      .requireValueInList(['신규접수', '카톡상담중', '방문예약확정', '상담완료', '등록완료'], true)
      .setAllowInvalid(true)
      .build();
    sheet.getRange('J2:J1000').setDataValidation(statusRule);
  }

  return sheet;
}

/**
 * 초기 권한 승인(스프레드시트 + 이메일 발송) 및 테스트 메일 발송 함수
 * 스크립트 편집기에서 이 함수를 선택하고 [실행]을 누르면 권한 승인 후 테스트 메일이 발송됩니다.
 */
function authorizeAndTestEmail() {
  const sheet = ensureSheetInitialized();
  const now = Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss');

  sendConsultationEmail({
    timestamp: now,
    receiptCode: '진-알림설정확인',
    name: '알림 설정 테스트',
    phone: '010-4115-9834',
    grade: '중학교 1 ~ 3학년',
    consultMethod: '방문 상담 (11:00 ~ 16:00)',
    memo: 'Gmail 실시간 알림 연동이 정상적으로 설정되었습니다.',
    diagnosticType: '날마다 교재 · 공부 습관 정착형',
    recommendedTrack: '중등부 「날마다 교재」 학년별 과정',
    spreadsheetUrl: sheet.getParent().getUrl(),
  });

  return 'Gmail 알림 설정 및 테스트 메일 발송 완료 -> ' + NOTIFY_EMAIL;
}

/**
 * 기존 호환용 시트 초기화 함수
 */
function setupSheet() {
  const sheet = ensureSheetInitialized();
  return '시트 초기화 완료: ' + sheet.getParent().getUrl();
}

/**
 * 상태 확인용 GET 핸들러
 */
function doGet() {
  const sheet = ensureSheetInitialized();
  return jsonResponse({
    ok: true,
    service: '진국어연구소 상담창구 Google Sheets + Gmail 알림 웹앱',
    notifyEmail: NOTIFY_EMAIL,
    sheetName: sheet.getName(),
    spreadsheetUrl: sheet.getParent().getUrl(),
  });
}

/**
 * 웹사이트 상담창구 폼 제출 수신 POST 핸들러
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const payload = parsePayload(e);
    const name = String(payload.name || '').trim();
    const phone = String(payload.phone || '').trim();

    if (!name || !phone) {
      return jsonResponse({
        ok: false,
        error: '성함과 연락처는 필수 항목입니다.',
      });
    }

    const sheet = ensureSheetInitialized();
    const spreadsheetUrl = sheet.getParent().getUrl();
    const now = new Date();
    const timestamp = Utilities.formatDate(now, 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss');
    const datePart = Utilities.formatDate(now, 'Asia/Seoul', 'yyyyMMdd');
    const receiptCode =
      String(payload.receiptCode || '').trim() ||
      '진-' + datePart + '-' + String(Math.floor(1000 + Math.random() * 9000));

    const grade = String(payload.grade || '-').trim();
    const consultMethod = String(payload.consultMethod || '-').trim();
    const memo = String(payload.memo || '-').trim();
    const diagnosticType = String(payload.diagnosticType || '-').trim();
    const recommendedTrack = String(payload.recommendedTrack || '-').trim();

    const rowData = [
      timestamp,
      receiptCode,
      name,
      phone,
      grade,
      consultMethod,
      memo,
      diagnosticType,
      recommendedTrack,
      '신규접수',
      '',
    ];

    sheet.appendRow(rowData);

    const lastRow = sheet.getLastRow();
    sheet.getRange(lastRow, 4).setNumberFormat('@').setValue(phone);
    sheet.getRange(lastRow, 1, 1, HEADERS.length).setVerticalAlignment('middle');

    let emailSent = false;
    let emailError = '';
    try {
      sendConsultationEmail({
        timestamp: timestamp,
        receiptCode: receiptCode,
        name: name,
        phone: phone,
        grade: grade,
        consultMethod: consultMethod,
        memo: memo,
        diagnosticType: diagnosticType,
        recommendedTrack: recommendedTrack,
        spreadsheetUrl: spreadsheetUrl,
      });
      emailSent = true;
    } catch (mailErr) {
      emailError = mailErr && mailErr.message ? mailErr.message : String(mailErr);
    }

    return jsonResponse({
      ok: true,
      receiptCode: receiptCode,
      timestamp: timestamp,
      emailSent: emailSent,
      emailError: emailError || undefined,
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : String(err),
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * 신규 상담 신청 내용을 원장님 Gmail로 발송합니다.
 */
function sendConsultationEmail(info) {
  const subject =
    '[진국어연구소 상담신청] ' +
    info.name +
    ' (' +
    info.grade +
    ' · ' +
    info.consultMethod +
    ')';

  const plainBody = [
    '[진 국어 연구소 신규 상담신청 알림]',
    '',
    '· 접수일시: ' + info.timestamp,
    '· 접수번호: ' + info.receiptCode,
    '· 성함: ' + info.name,
    '· 연락처: ' + info.phone,
    '· 학생학년: ' + info.grade,
    '· 희망상담방식: ' + info.consultMethod,
    '· 자가진단유형: ' + info.diagnosticType,
    '· 추천과정: ' + info.recommendedTrack,
    '· 문의내용: ' + (info.memo || '-'),
    '',
    '▶ 상담신청 구글 시트 열기: ' + info.spreadsheetUrl,
    '▶ 진국어연구소 상담실 오픈채팅: ' + KAKAO_OPENCHAT_URL,
  ].join('\n');

  const htmlBody =
    '<div style="font-family:Pretendard,-apple-system,BlinkMacSystemFont,\'Malgun Gothic\',sans-serif;max-width:600px;margin:0 auto;border:2px solid #1B1512;border-radius:16px;overflow:hidden;background:#FFFFFF;">' +
    '<div style="background:#1B1512;padding:20px 24px;">' +
    '<span style="display:inline-block;background:#FEBF0F;color:#1B1512;font-size:12px;font-weight:800;padding:4px 10px;border-radius:999px;">신규 상담예약 접수</span>' +
    '<h2 style="margin:10px 0 0;color:#FFFFFF;font-size:20px;font-weight:800;">' +
    escapeHtml(info.name) +
    '님의 상담 신청이 도착했습니다.</h2>' +
    '</div>' +
    '<div style="padding:24px;background:#FAF7F2;">' +
    '<table style="width:100%;border-collapse:collapse;background:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #E6DDD0;">' +
    buildRow('접수번호', info.receiptCode) +
    buildRow('접수일시', info.timestamp) +
    buildRow('성함', info.name) +
    buildRow(
      '연락처',
      '<a href="tel:' +
        escapeHtml(info.phone) +
        '" style="color:#6C0D0D;font-weight:800;text-decoration:underline;">' +
        escapeHtml(info.phone) +
        '</a>',
      true
    ) +
    buildRow('학생 학년', info.grade) +
    buildRow('희망 상담 방식', info.consultMethod) +
    buildRow('자가진단 유형', info.diagnosticType) +
    buildRow('추천/관심 과정', info.recommendedTrack) +
    buildRow('문의 내용', info.memo || '-') +
    '</table>' +
    '<div style="margin-top:20px;text-align:center;">' +
    '<a href="' +
    info.spreadsheetUrl +
    '" style="display:inline-block;margin:4px;padding:12px 20px;background:#1B1512;color:#FEBF0F;font-weight:800;font-size:14px;text-decoration:none;border-radius:10px;">구글 시트 상담DB 열기</a>' +
    '<a href="' +
    KAKAO_OPENCHAT_URL +
    '" style="display:inline-block;margin:4px;padding:12px 20px;background:#6C0D0D;color:#FFFFFF;font-weight:800;font-size:14px;text-decoration:none;border-radius:10px;">카카오톡 상담실 열기</a>' +
    '</div>' +
    '</div>' +
    '</div>';

  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    name: '진국어연구소 상담창구',
    subject: subject,
    body: plainBody,
    htmlBody: htmlBody,
  });
}

function buildRow(label, value, isRawHtml) {
  const safeVal = isRawHtml ? value : escapeHtml(String(value || '-'));
  return (
    '<tr>' +
    '<th style="width:130px;padding:11px 14px;text-align:left;background:#F3EDE3;border-bottom:1px solid #E6DDD0;font-size:13px;color:#3A312C;">' +
    escapeHtml(label) +
    '</th>' +
    '<td style="padding:11px 14px;border-bottom:1px solid #E6DDD0;font-size:14px;color:#1B1512;white-space:pre-line;">' +
    safeVal +
    '</td>' +
    '</tr>'
  );
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parsePayload(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (_) {
      // form-urlencoded fallback below
    }
  }
  return (e && e.parameter) || {};
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
