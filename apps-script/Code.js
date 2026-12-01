/**
 * 진 국어 연구소 웹사이트 상담창구 -> Google Sheets 자동 저장 스크립트
 * (clasp으로 배포 및 관리)
 */

const SHEET_NAME = '상담신청내역';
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
 * 초기 권한 승인 및 시트 세팅용 수동 실행 함수
 */
function setupSheet() {
  const sheet = ensureSheetInitialized();
  return '시트 초기화 완료: ' + sheet.getParent().getUrl();
}

/**
 * 상태 확인 및 최초 시트 초기화용 GET 핸들러
 */
function doGet() {
  const sheet = ensureSheetInitialized();
  return jsonResponse({
    ok: true,
    service: '진국어연구소 상담창구 Google Sheets 연동 웹앱',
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
    const now = new Date();
    const timestamp = Utilities.formatDate(now, 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss');
    const datePart = Utilities.formatDate(now, 'Asia/Seoul', 'yyyyMMdd');
    const receiptCode =
      String(payload.receiptCode || '').trim() ||
      '진-' + datePart + '-' + String(Math.floor(1000 + Math.random() * 9000));

    const rowData = [
      timestamp,
      receiptCode,
      name,
      phone,
      String(payload.grade || '').trim(),
      String(payload.consultMethod || '').trim(),
      String(payload.memo || '').trim(),
      String(payload.diagnosticType || '-').trim(),
      String(payload.recommendedTrack || '-').trim(),
      '신규접수',
      '',
    ];

    sheet.appendRow(rowData);

    const lastRow = sheet.getLastRow();
    sheet.getRange(lastRow, 4).setNumberFormat('@').setValue(phone);
    sheet.getRange(lastRow, 1, 1, HEADERS.length).setVerticalAlignment('middle');

    return jsonResponse({
      ok: true,
      receiptCode: receiptCode,
      timestamp: timestamp,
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
