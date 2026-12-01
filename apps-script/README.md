# 진 국어 연구소 상담창구 — Google Sheets 자동 저장 & Gmail 실시간 알림 (Apps Script + clasp)

웹사이트 하단 상담창구(`#reserve`)에 입력된 상담 신청 데이터를 Google Sheets에 자동으로 기록하고, 동시에 원장님 Gmail(`monica7108@gmail.com`)로 즉시 알림 메일을 발송하는 Google Apps Script 프로젝트입니다.

## 연동 리소스 정보

- **구글 스프레드시트 (`진국어연구소 상담신청 DB`)**:
  https://docs.google.com/spreadsheets/d/1wxHVtSLlFPis-GfrpHuTQozfiWLWbpXq3diX2de-C58/edit
- **Apps Script 편집기**:
  https://script.google.com/d/1Lj1oJYQUIcYXtptCUl5K7nmYREVZEQ4kqTlW99-9xyThxtr7sqSDovp6/edit
- **시트 탭 이름**: `상담신청내역` (최초 실행 시 헤더·열 너비·상담상태 드롭다운 자동 생성)

## 저장 컬럼 구성

1. `접수일시` (Asia/Seoul `yyyy-MM-dd HH:mm:ss`)
2. `접수번호` (`진-YYYYMMDD-XXXX`)
3. `성함`
4. `연락처` (앞자리 `0` 유실 방지 텍스트 서식 자동 적용)
5. `학생학년`
6. `희망상담방식`
7. `문의내용`
8. `자가진단유형`
9. `추천과정`
10. `상담상태` (`신규접수` / `카톡상담중` / `방문예약확정` / `상담완료` / `등록완료`)
11. `원장님메모`

## clasp 수정 및 재배포 명령어

```bash
cd apps-script
clasp push --force
clasp deploy -i AKfycbzEEzxUehyfR_BeD1e5H-CEk3Bt-RjudJ_lhkQJ-R2SDpiz-MTTKEX-ADFaLDp-1vOk9w -d "업데이트 설명"
```
