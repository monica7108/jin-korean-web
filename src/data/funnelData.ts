export const CONTACT_INFO = {
  phone: '010-4115-9834',
  phoneHref: 'tel:010-4115-9834',
  smsHref: 'sms:010-4115-9834',
  kakaoRoomName: '진국어연구소 상담실',
  kakaoOpenChatUrl: 'https://open.kakao.com/o/sxAHJtZi',
  sheetsWebAppUrl:
    'https://script.google.com/macros/s/AKfycbzEEzxUehyfR_BeD1e5H-CEk3Bt-RjudJ_lhkQJ-R2SDpiz-MTTKEX-ADFaLDp-1vOk9w/exec',
  visitHours: '11:00 ~ 16:00',
  inquiryNotice: '상담문의 상시 환영',
} as const;

export interface TrustMetric {
  value: string;
  label: string;
  sub: string;
}

export interface StudyHabit {
  title: string;
  desc: string;
}

export interface LearningMethod {
  step: string;
  title: string;
  desc: string;
}

export interface ProblemCase {
  tag: string;
  title: string;
  symptom: string;
  rootCause: string;
}

export interface MethodStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
}

export interface MiddleDailyCurriculum {
  grade: string;
  composition: string[];
  goal: string;
  detail: string;
}

export interface HighSchoolPillar {
  badge: string;
  title: string;
  description: string;
}

export interface DiagnosticOption {
  id: string;
  label: string;
  detail: string;
}

export interface DiagnosticQuestion {
  id: 'grade' | 'weakArea' | 'symptom' | 'goal';
  stepLabel: string;
  question: string;
  helper: string;
  options: DiagnosticOption[];
}

export interface DiagnosticResult {
  typeTitle: string;
  typeBadge: string;
  summary: string;
  recommendedTrack: string;
  prescriptions: string[];
  gradeLabel: string;
  weakAreaLabel: string;
  goalLabel: string;
}

export interface CurriculumTrack {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  target: string;
  summary: string;
  schedule: string;
  textbook: string;
  highlights: string[];
  weeklyFlow: { day: string; content: string }[];
}

export interface SurveyQuoteCard {
  category: string;
  highlight: string;
  quote: string;
}

export interface TeacherStrengthItem {
  num: number;
  title: string;
  detail: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const TRUST_METRICS: TrustMetric[] = [
  {
    value: '날마다 교재',
    label: '자체 제작 일일 국어 훈련',
    sub: '전국 학교 기출 반영 · 매일 국어 공부 습관 완성',
  },
  {
    value: '주 1~2회',
    label: '약점 보완 집중 클리닉',
    sub: '일주일치 오답 선지를 하나하나 짚는 밀착 지도',
  },
  {
    value: '10개년+',
    label: '평가원 · 내신 기출 분석',
    sub: '각 학교 기출 시험지 및 평가원 10년 기출 정복',
  },
  {
    value: '상시 질문',
    label: '개인별 맞춤 학습 관리',
    sub: '방문상담 11:00~16:00 · 상담문의 상시 환영',
  },
];

export const STUDY_HABITS: StudyHabit[] = [
  {
    title: '나만의 필기 노트',
    desc: '배운 개념과 지문 핵심을 스스로 정리하며 머릿속에 구조화합니다.',
  },
  {
    title: '자기주도 지문해석',
    desc: '선생님 풀이만 받아 적지 않고 스스로 근거를 찾아 읽는 힘을 기릅니다.',
  },
  {
    title: '상시 질문 가능',
    desc: '혼자서는 왜 틀렸는지 이해 못 한 선지까지 질문으로 끝까지 해결합니다.',
  },
  {
    title: '날마다 교재',
    desc: '진 국어 연구소 자체 제작 교재로 매일매일 흔들림 없는 국어 습관을 만듭니다.',
  },
];

export const LEARNING_METHODS: LearningMethod[] = [
  {
    step: '맞춤 설계 01',
    title: '상담을 통한 개인별 맞춤 학습 계획',
    desc: '학생마다 다른 취약 영역과 공부 속도를 파악해 가장 효과적인 개별 학습 로드맵을 세웁니다.',
  },
  {
    step: '밀착 보완 02',
    title: '약점 보완 주 1~2회 집중 클리닉',
    desc: '모르는 문제가 나와도 기초부터 차근차근, 모든 오답 선지를 함께 고민하며 약점을 메웁니다.',
  },
  {
    step: '자체 교재 03',
    title: '전국 학교 기출 반영 자체 제작 교재',
    desc: '풍부한 독서·문학·문법 자료와 전국 학교 기출을 반영한 자체 교재로 실전력을 끌어올립니다.',
  },
];

export const PROBLEM_CASES: ProblemCase[] = [
  {
    tag: '고민 하나 · 공부 습관 부재',
    title: '열심히 공부해도 성적이 잘 오르지 않아 막막합니다',
    symptom: '여러 과목 학원을 다니고 문제집을 풀어도 시험 결과는 늘 제자리에 머무릅니다.',
    rootCause: '모든 공부의 시작인 국어 독해력과 스스로 생각하는 힘이 아직 잡히지 않았기 때문입니다.',
  },
  {
    tag: '고민 둘 · 비문학 · 문학 독해',
    title: '모르는 시나 낯선 비문학 지문이 나오면 당황합니다',
    symptom: '익숙한 교과서 지문은 괜찮지만 처음 보는 작품과 긴 독서 지문에서는 핵심을 놓칩니다.',
    rootCause: '탄탄한 문학 기본기와 어떤 지문도 스스로 쪼개 읽는 비문학 구조분석 훈련이 필요합니다.',
  },
  {
    tag: '고민 셋 · 문법 · 오답 반복',
    title: '헷갈리는 문법과 선지 함정에서 자꾸 같은 실수를 합니다',
    symptom: '단순 암기로 외운 문법은 금방 잊어버리고, 왜 틀렸는지 모른 채 넘어간 유형을 또 틀립니다.',
    rootCause: '원리 중심의 문법 반복 학습과 오답 선지를 끝까지 짚어주는 1:1 피드백이 없었기 때문입니다.',
  },
];

export const METHOD_STEPS: MethodStep[] = [
  {
    step: '핵심 수업 01',
    title: '탄탄한 문학 기본기',
    subtitle: '방대한 문학 작품을 아우를 수 있는 탄탄한 문학 기초 쌓기',
    description:
      '모르는 시와 낯선 소설도 함께 읽으며 작품 전체의 흐름과 핵심 주제를 단번에 꿰뚫는 기준을 세웁니다. 배경지식과 역사적 맥락까지 엮어 깊이 있는 감상력을 길러줍니다.',
    points: [
      '작품 제목과 상황만으로 전체 맥락을 잡는 해석 틀 정립',
      '독서·문학별 기출문제를 주제별로 모아 집중 풀이',
      '중등 문학 기초부터 고등 내신·평가원 연계 작품까지 완성',
    ],
  },
  {
    step: '핵심 수업 02',
    title: '비문학 구조분석',
    subtitle: '어떤 지문이 나와도 분석할 수 있도록, 근본적 독해력 키우기',
    description:
      '빠르지 않은 속도로 차근차근 이해를 도우며, 글의 구조를 스스로 분석해 읽는 자기주도 지문해석 습관을 완성합니다. 지문을 보는 눈 자체가 달라져 실력 향상이 눈에 보입니다.',
    points: [
      '「날마다 교재」로 매일 비문학 풀고 일주일치 오답 완벽 점검',
      '나만의 필기 노트로 문단 핵심과 논리 구조 직접 정리',
      '모든 오답 선지를 하나하나 짚어 아는 것과 모르는 것 명확히 구분',
    ],
  },
  {
    step: '핵심 수업 03',
    title: '원리 중심 문법수업',
    subtitle: '암기식 문법 공부가 아닌, 다양한 문제를 통한 문법 원리의 이해와 적용',
    description:
      '무작정 외우는 문법이 아니라 원리를 이해하고 기억에 오래 남도록 쉽게 풀어 설명합니다. 꾸준한 반복 학습으로 모의고사와 내신의 약점이던 문법을 가장 든든한 전략 영역으로 바꿉니다.',
    points: [
      '헷갈리는 문법 개념을 깔끔하고 이해하기 쉽게 구조화',
      '다양한 실전·기출 문제 적용과 반복 학습으로 약점 완전 극복',
      '상시 질문을 통해 막히는 문법 원리를 즉각 1:1 해결',
    ],
  },
];

export const MIDDLE_DAILY_BOOKS: MiddleDailyCurriculum[] = [
  {
    grade: '중 1',
    composition: ['독서 2일', '문학 2일', '문법 1일'],
    goal: '국어 기초 쌓기 훈련',
    detail: '매일 꾸준히 읽고 푸는 습관을 들이며 독서·문학·문법의 첫 단추를 탄탄하게 끼웁니다.',
  },
  {
    grade: '중 2',
    composition: ['독서 2일', '문학 2일', '문법 2일'],
    goal: '내신 대비 & 심화 맛보기',
    detail: '문법 비중을 주 2일로 확대해 학교 내신 고득점은 물론 심화 개념까지 자연스럽게 연결합니다.',
  },
  {
    grade: '중 3',
    composition: ['독서 2일', '문학 2일', '문법 2일'],
    goal: '고등 국어 완벽 대비',
    detail: '고등 수준의 독서·문학·문법 실전 훈련과 함께 주변 고등학교 진학(고입) 정보까지 든든히 대비합니다.',
  },
];

export const HIGH_SCHOOL_PILLARS: HighSchoolPillar[] = [
  {
    badge: '고등 핵심 01',
    title: '철저한 모의 분석',
    description: '모의고사 기출을 꼼꼼하고 철저하게 분석하여 흔들리지 않는 문제 해결 능력을 키웁니다.',
  },
  {
    badge: '고등 핵심 02',
    title: '꼼꼼한 내신 대비',
    description: '각 학교 기출 시험지로 내신 출제 경향을 꼼꼼하게 대비하여 실질적인 성적 향상을 이룹니다.',
  },
  {
    badge: '고등 핵심 03',
    title: '평가원 10년 기출',
    description: '수능 평가원 기출 지문을 10개년 이상 깊이 있게 공부하여 수능 국어의 본질에 대비합니다.',
  },
  {
    badge: '고등 핵심 04',
    title: '수능 실전 감각',
    description: '매주마다 고3은 실전 모의고사 훈련을 통해 시험장에서 통하는 수능 실전 감각을 기릅니다.',
  },
];

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'grade',
    stepLabel: '1단계 · 현재 학년',
    question: '학생의 현재 학년을 선택해 주세요.',
    helper: '학년에 맞춰 중등부 「날마다 교재」 과정 또는 고등부 내신·수능 과정이 안내됩니다.',
    options: [
      { id: 'middle', label: '중학교 1 ~ 3학년', detail: '「날마다 교재」 매일 국어 습관 및 고등 완벽 대비' },
      { id: 'high1', label: '고등학교 1학년', detail: '학교별 기출 내신 대비 및 모의고사 분석 기본기' },
      { id: 'high2', label: '고등학교 2학년', detail: '꼼꼼한 내신 향상 및 평가원 10년 기출 본격 학습' },
      { id: 'high3', label: '고3 · 수험생', detail: '평가원 10년 기출 완성 및 매주 실전 모의고사 훈련' },
    ],
  },
  {
    id: 'weakArea',
    stepLabel: '2단계 · 취약 영역',
    question: '현재 가장 보완하고 싶은 국어 영역은 무엇인가요?',
    helper: '가장 고민되는 영역을 선택하시면 맞춤 학습 처방을 안내해 드립니다.',
    options: [
      { id: 'reading', label: '비문학 (독서 구조분석)', detail: '긴 지문을 스스로 요약·분석하는 근본 독해력 부족' },
      { id: 'literature', label: '문학 (현대·고전 기본기)', detail: '모르는 시·소설 해석과 방대한 작품 정리가 막막함' },
      { id: 'grammar', label: '문법 (원리 이해·적용)', detail: '외워도 헷갈리는 문법 개념과 변형 문제 오답 반복' },
      { id: 'habit', label: '공부 습관 · 오답 정리', detail: '꾸준히 풀지 못하거나 왜 틀렸는지 모른 채 넘어감' },
    ],
  },
  {
    id: 'symptom',
    stepLabel: '3단계 · 학습 고민',
    question: '평소 국어를 공부하거나 시험 볼 때 어떤 점이 가장 힘든가요?',
    helper: '학생의 현재 모습과 가장 가까운 항목을 골라 주세요.',
    options: [
      { id: 'wrong_choices', label: '혼자서는 왜 틀렸는지 이유를 모르겠다', detail: '해설지를 봐도 헷갈리는 선지가 계속 남음' },
      { id: 'no_routine', label: '매일 꾸준히 국어 공부하는 습관이 안 잡힌다', detail: '시험 기간에만 벼락치기로 공부해 실력이 안 쌓임' },
      { id: 'naesin_mock_gap', label: '학교 내신과 모의고사 모두 체계적인 자료가 필요하다', detail: '학교 기출 분석과 평가원 기출 정리가 동시에 필요함' },
      { id: 'slow_base', label: '기초가 부족해 학원 진도를 따라가기 부담스럽다', detail: '차근차근 눈높이에 맞춰 설명해 주는 관리가 필요함' },
    ],
  },
  {
    id: 'goal',
    stepLabel: '4단계 · 희망 목표',
    question: '진 국어 연구소와 함께 이루고 싶은 가장 큰 목표는 무엇인가요?',
    helper: '상담 시 선택하신 목표를 바탕으로 개인별 맞춤 학습 계획을 세워드립니다.',
    options: [
      { id: 'daily_habit', label: '매일 공부하는 진짜 국어 습관 만들기', detail: '나만의 필기 노트와 날마다 교재로 사고력 정립' },
      { id: 'top_naesin', label: '우리 학교 내신 성적 확실한 향상', detail: '각 학교 기출 시험지 분석과 꼼꼼한 시험 대비' },
      { id: 'suneung_master', label: '모의고사 · 수능 흔들리지 않는 실력 완성', detail: '평가원 10개년 기출 분석과 실전 감각 체화' },
      { id: 'grammar_clinic', label: '주 1~2회 집중 클리닉으로 약점 완전 극복', detail: '문법·비문학 등 취약 파트를 기초부터 완벽 보완' },
    ],
  },
];

export function buildDiagnosticResult(answers: Record<string, string>): DiagnosticResult {
  const gradeMap: Record<string, string> = {
    middle: '중학교 1 ~ 3학년',
    high1: '고등학교 1학년',
    high2: '고등학교 2학년',
    high3: '고3 · 수험생',
  };
  const weakMap: Record<string, string> = {
    reading: '비문학 구조분석',
    literature: '탄탄한 문학 기본기',
    grammar: '원리 중심 문법',
    habit: '국어 공부 습관 · 오답 관리',
  };
  const goalMap: Record<string, string> = {
    daily_habit: '매일 국어 공부 습관 완성',
    top_naesin: '학교 기출 기반 내신 향상',
    suneung_master: '평가원 기출 · 수능 실전 완성',
    grammar_clinic: '주 1~2회 집중 약점 클리닉',
  };

  const grade = answers.grade || 'high1';
  const weak = answers.weakArea || 'reading';
  const symptom = answers.symptom || 'wrong_choices';
  const goal = answers.goal || 'top_naesin';

  let recommendedTrack = '고등부 내신 · 모의 통합 과정';
  if (grade === 'middle') recommendedTrack = '중등부 「날마다 교재」 학년별 과정';
  else if (grade === 'high3') recommendedTrack = '고3 평가원 기출 · 수능 실전 과정';
  else if (goal === 'grammar_clinic' || symptom === 'slow_base') {
    recommendedTrack = '정규 수업 + 주 1~2회 약점 보완 집중 클리닉';
  }

  if (weak === 'grammar') {
    return {
      typeTitle: '원리 중심 문법 반복 완성형',
      typeBadge: '맞춤 진단 · 문법 원리 이해 & 반복 적용 필요',
      summary:
        '무작정 외우는 암기식 문법 때문에 문제에 적용할 때 자꾸 흔들리는 상태입니다. 원리를 이해하기 쉽게 정리하고 다양한 기출·변형 문제로 반복 학습하면 모의고사와 내신에서 가장 든든한 효자 영역이 됩니다.',
      recommendedTrack,
      prescriptions: [
        '암기식이 아닌 원리 이해 중심 문법 개념 정리 및 나만의 필기 노트 작성',
        '전국 학교 기출 및 모의고사 문법 문항 반복 훈련으로 약점 완전 제거',
        '주 1~2회 집중 클리닉과 상시 질문으로 헷갈리는 선지 1:1 완벽 점검',
      ],
      gradeLabel: gradeMap[grade],
      weakAreaLabel: weakMap[weak],
      goalLabel: goalMap[goal],
    };
  }

  if (weak === 'literature') {
    return {
      typeTitle: '문학 기본기 · 자기주도 감상형',
      typeBadge: '맞춤 진단 · 탄탄한 문학 기초 구축 필요',
      summary:
        '모르는 시나 낯선 문학 작품이 나왔을 때 스스로 읽어내는 기준이 부족한 상태입니다. 작품을 함께 읽으며 전체 흐름을 꿰뚫는 문학 기본기를 쌓고 기출 작품을 갈래별로 정리하면 어떤 지문도 두렵지 않게 됩니다.',
      recommendedTrack,
      prescriptions: [
        '방대한 문학 작품을 아우르는 탄탄한 문학 기초 및 핵심 개념어 정리',
        '독서·문학별 기출문제를 모아서 풀며 출제 포인트 체화',
        '학교별 내신 기출 시험지 철저 분석 및 서술형·선택지 정밀 대비',
      ],
      gradeLabel: gradeMap[grade],
      weakAreaLabel: weakMap[weak],
      goalLabel: goalMap[goal],
    };
  }

  if (grade === 'middle' || symptom === 'no_routine' || weak === 'habit') {
    return {
      typeTitle: '날마다 교재 · 공부 습관 정착형',
      typeBadge: '맞춤 진단 · 매일 국어 루틴 & 생각하는 힘 기르기',
      summary:
        '국어는 벼락치기가 아닌 매일의 공부 습관이 성적을 결정합니다. 자체 제작 「날마다 교재」와 나만의 필기 노트로 매일 독서·문학·문법을 균형 있게 훈련하면 생각하는 힘 자체가 달라집니다.',
      recommendedTrack,
      prescriptions: [
        '자체 제작 「날마다 교재」로 매일 분량 학습 후 일주일치 오답 꼼꼼히 점검',
        '자기주도 지문해석 훈련과 나만의 필기 노트로 스스로 읽는 힘 기르기',
        '상담을 통한 개인별 맞춤 학습 계획 수립 및 세심한 진도·독려 관리',
      ],
      gradeLabel: gradeMap[grade],
      weakAreaLabel: weakMap[weak],
      goalLabel: goalMap[goal],
    };
  }

  return {
    typeTitle: '비문학 구조분석 · 선지 완전 해부형',
    typeBadge: '맞춤 진단 · 근본 독해력 & 오답 선지 정밀 교정',
    summary:
      '지문을 감으로 읽거나 틀린 문제의 이유를 정확히 짚지 못해 성적이 정체되어 있습니다. 어떤 지문이 나와도 스스로 쪼개 읽는 비문학 구조분석과 모든 오답 선지를 하나하나 짚어주는 클리닉으로 확실한 성적 반등을 만듭니다.',
    recommendedTrack,
    prescriptions: [
      '비문학 매일 풀이 루틴 + 자기주도 지문해석으로 근본적 독해력 강화',
      '평가원 10개년 이상 기출 및 모의고사 철저 분석으로 문제 해결력 배양',
      '혼자서는 이해 못 한 오답 선지까지 모두 짚어주는 1:1 상시 질문·클리닉',
    ],
    gradeLabel: gradeMap[grade],
    weakAreaLabel: weakMap[weak],
    goalLabel: goalMap[goal],
  };
}

export const CURRICULUM_TRACKS: CurriculumTrack[] = [
  {
    id: 'middle',
    tabLabel: '중등부 · 날마다 교재',
    badge: '중1 · 중2 · 중3 학년별 맞춤',
    title: '자체 제작 「날마다 교재」로 매일매일 진짜 국어 실력을 키우는 중등 과정',
    target: '올바른 국어 공부 습관을 잡고 중등 내신부터 고등 국어·고입까지 탄탄히 대비하려는 중학생',
    summary:
      '국어 공부는 모든 공부의 시작입니다. 진 국어 연구소 자체 제작 「날마다 교재」로 독서·문학·문법을 학년별 주간 루틴에 맞춰 매일 공부하고, 일주일치 오답을 선생님과 꼼꼼하게 해결합니다.',
    schedule: '정규 수업 + 매일 「날마다 교재」 학습 + 주 1~2회 약점 보완 클리닉',
    textbook: '진 국어 연구소 자체 제작 「날마다 교재」 (중1·중2·중3 학년별 전용)',
    highlights: [
      '중1 (독서 2일 · 문학 2일 · 문법 1일): 탄탄한 국어 기초 쌓기 훈련',
      '중2 (독서 2일 · 문학 2일 · 문법 2일): 학교 내신 대비 & 심화 맛보기',
      '중3 (독서 2일 · 문학 2일 · 문법 2일): 고등 국어 완벽 대비 및 주변 고교 진학 정보 안내',
    ],
    weeklyFlow: [
      { day: '매일 루틴', content: '자체 제작 「날마다 교재」로 독서·문학·문법 자기주도 지문해석' },
      { day: '정규 수업', content: '탄탄한 문학 기본기 · 비문학 구조분석 · 원리 중심 문법 수업 및 나만의 필기 노트 정리' },
      { day: '오답 클리닉', content: '일주일치 풀이 오답 선지를 하나하나 짚으며 아는 것과 모르는 것 완벽 구분' },
    ],
  },
  {
    id: 'high12',
    tabLabel: '고등부 내신 · 모의 통합',
    badge: '고등학교 1 · 2학년',
    title: '각 학교 기출 기반 꼼꼼한 내신 대비와 철저한 모의고사 분석',
    target: '학교 내신 성적 향상과 수능 평가원 기출 독해력을 동시에 완성하려는 고1·고2',
    summary:
      '평소에는 모의고사 및 수능 평가원 10개년 기출 지문을 깊이 있게 분석해 문제 해결 능력을 키우고, 내신 기간에는 각 학교 기출 시험지와 출제 경향을 반영한 자체 교재로 빈틈없이 성적을 끌어올립니다.',
    schedule: '고등 정규 수업 + 약점 보완 주 1~2회 집중 클리닉 + 상시 질문',
    textbook: '전국·각 학교 기출 반영 자체 제작 교재 + 평가원 10개년 영역별 기출집',
    highlights: [
      '꼼꼼한 내신 대비: 각 학교 기출 시험지 철저 분석으로 실질적인 성적 향상 달성',
      '철저한 모의 분석: 독서·문학 기출을 갈래별로 모아 풀며 출제 원리 체화',
      '원리 중심 문법 반복학습: 헷갈리는 문법 개념을 완벽히 정리해 내신·모의 약점 해결',
    ],
    weeklyFlow: [
      { day: '평상시 (모의·기출)', content: '모의고사 및 평가원 기출 비문학 구조분석 · 문학 기본기 · 문법 원리 적용' },
      { day: '내신 집중 기간', content: '각 학교 기출 시험지 분석 및 학교별 맞춤 변형 자료 집중 풀이' },
      { day: '1:1 약점 클리닉', content: '개인별 취약 파트 보완 및 모든 오답 선지 이유 정밀 점검' },
    ],
  },
  {
    id: 'high3',
    tabLabel: '고3 수능 실전 과정',
    badge: '고3 · 수험생',
    title: '평가원 10년 기출 완성과 매주 실전 모의고사로 다지는 수능 경쟁력',
    target: '수능 평가원 기출을 완벽히 꿰뚫고 매주 실전 감각을 극대화하려는 고3 수험생',
    summary:
      '수능 평가원 기출 지문을 10개년 이상 철저하게 공부하여 어떤 고난도 지문에도 흔들리지 않는 본질적 독해력을 다지고, 매주 실전 모의고사 훈련으로 시험장 운영 감각을 완성합니다.',
    schedule: '고3 정규 수업 + 매주 실전 모의고사 훈련 + 1:1 오답 선지 클리닉',
    textbook: '수능 평가원 10개년+ 기출 분석서 · 주간 실전 모의고사 자체 자료',
    highlights: [
      '평가원 10년 기출: 10개년 이상 평가원 기출 지문과 선지 논리 완벽 분석',
      '수능 실전 감각: 매주 실전 모의고사 응시로 시간 배분과 실전 감각 극대화',
      '약점 제로 반복 훈련: 문법·고난도 비문학·낯선 문학 등 개인별 약점 집중 보완',
    ],
    weeklyFlow: [
      { day: '매주 실전 모의', content: '실전 모의고사 풀이로 시간 관리 및 수능 실전 감각 훈련' },
      { day: '평가원 10년 분석', content: '평가원 기출 지문 구조 해부 및 매력적 오답 선지 패턴 총정리' },
      { day: '개별 오답 상담', content: '틀린 문항을 함께 고민하고 완벽히 이해할 때까지 1:1 밀착 코칭' },
    ],
  },
  {
    id: 'clinic',
    tabLabel: '주 1~2회 집중 클리닉',
    badge: '개인별 맞춤 약점 보완',
    title: '모르는 문제를 기초부터 차근차근 해결하는 1:1 밀착 클리닉',
    target: '특정 영역(문법·비문학·문학)이 유독 약하거나 일반 학원식 진도가 버거운 학생',
    summary:
      '상담을 통해 수립한 개인별 맞춤 학습 계획을 바탕으로 주 1~2회 집중 클리닉을 진행합니다. 많이 틀리고 모르는 게 나와도 격려하며 기초부터 체계적으로 천천히 알려주어 스스로 문제를 해결하는 힘을 길러줍니다.',
    schedule: '주 1~2회 개인별 맞춤 시간 조율 + 상시 질의응답',
    textbook: '학생 수준별 맞춤 자체 제작 프린트 · 영역별 기출 보완 자료',
    highlights: [
      '오답 문제의 모든 선지를 하나하나 짚어 내가 아는 것과 모르는 것을 정확히 파악',
      '빠르지 않은 속도로 학생 눈높이에 맞춰 이해될 때까지 친절하고 꼼꼼한 설명',
      '학생 일정에 맞춘 친절한 시간 조율과 지치지 않게 이끌어주는 따뜻한 밀착 관리',
    ],
    weeklyFlow: [
      { day: '맞춤 진단 상담', content: '방문·전화 상담을 통해 현재 국어 약점 진단 및 개인별 학습 계획 수립' },
      { day: '기초~심화 코칭', content: '취약 영역 개념 재정립 및 쉬운 암기법·구조 독해법 단계별 지도' },
      { day: '선지 완전 정복', content: '유사 문항에서 다시 틀리지 않도록 모든 선지의 정오 근거 직접 확인' },
    ],
  },
];

export const STUDENT_SURVEY_Q1: SurveyQuoteCard[] = [
  {
    category: '문법 완전 정복 · 풍부한 자료',
    highlight: '약점이던 문법을 걱정 없게 완성!',
    quote:
      '풍부한 자료로 탄탄히 실력을 쌓을 수 있었고 문법을 계속 반복학습 시켜주셔서 모의고사에서 약점이었던 문법 부분을 걱정 없게 완성할 수 있다는 점에서 가장 좋았다.',
  },
  {
    category: '비문학 · 문법 명쾌한 정리',
    highlight: '빠르지 않은 속도로 깔끔하게 이해!',
    quote:
      '헷갈렸던 비문학이나 문법들을 재밌고 깔끔하게 정리할 수 있었고 빠르지 않은 속도로 이해를 도와주시는 게 너무 좋았다♥',
  },
  {
    category: '매일 비문학 · 주간 오답 루틴',
    highlight: '지문을 보는 눈 자체가 달라집니다',
    quote:
      '비문학 매일 풀고 가서 일주일치 오답하는 거요! 기출문제를 독서/문학별로 모아서 풀어볼 수 있어서 좋았고, 국어 지문을 보는 게 달라져서 실력이 는다는 게 보입니다.',
  },
  {
    category: '함께 읽는 문학 · 사고력 향상',
    highlight: '모르는 시도 함께 읽으며 사고하는 힘!',
    quote:
      '많은 문제를 풀 수 있어서 좋았고 모르는 시를 같이 읽으면서 이해할 수 있어서 좋았다. 핵심적인 문법 수업 및 문학, 비문학 독해 능력 향상을 위한 자료 제공과 사고하는 능력 기르기!',
  },
];

export const STUDENT_SURVEY_TAGS: string[] = [
  '사고하는 능력 기르기',
  '개념을 잘 가르쳐 주신다',
  '선생님이 너무 친절하셔여♥♥',
  '문법 위주 설명이 알아듣기 쉬웠다',
  '독서/문학별 기출 모아 풀기',
  '암기를 쉽게 해주시고 꼼꼼히 챙겨주신다',
  '학원가 국어학원과 다르다는 점!',
  '자료가 엄청 많으시고 거의 다 꿰뚫고 계신다!',
];

export const TEACHER_STRENGTHS_9: TeacherStrengthItem[] = [
  {
    num: 1,
    title: '혼내기보다 기초부터 차근차근 격려하는 수업',
    detail: '많이 틀리고 모르는 게 나와도 기초부터 다시 천천히 알려주시고 늘 좋은 말씀으로 자신감을 북돋아 주십니다.',
  },
  {
    num: 2,
    title: '오답 선지를 모두 짚어 재오답을 막는 정밀 해설',
    detail: '혼자서는 왜 틀렸는지 이해 못 한 문제도 선지를 모두 짚어주셔서 다음번 유사 문항에서 오답이 확실히 줄어듭니다.',
  },
  {
    num: 3,
    title: '일반 학원은 절대 따라올 수 없는 밀착 관리',
    detail: '대형 학원가 국어학원과 달리 학생 한 명 한 명을 끝까지 책임지는 세심한 관리로 믿고 다닐 수 있습니다.',
  },
  {
    num: 4,
    title: '주변 고등학교에 대한 풍부한 고입 정보력',
    detail: '지역 내 고등학교 내신 특징과 진학 정보가 풍부하셔서 중학생·학부모님의 고입 걱정이 크게 줄어듭니다.',
  },
  {
    num: 5,
    title: '제목만 봐도 맥락이 잡히는 명쾌한 문학 강의',
    detail: '방대한 자료를 거의 다 꿰뚫고 계셔서 문학은 제목만 보시고도 전체적인 핵심 흐름을 시원하게 짚어주십니다.',
  },
  {
    num: 6,
    title: '역사 흐름과 일상 상식까지 넓혀주는 깊이 있는 수업',
    detail: '고전·현대 작품 배경이 되는 역사 흐름을 머리에 각인시켜 주시고, 시험을 넘어 상식과 교양을 아우르는 수업을 해주십니다.',
  },
  {
    num: 7,
    title: '지치지 않게 챙겨주시는 유쾌하고 따뜻한 분위기',
    detail: '너그럽고 유쾌하신 데다 수업 때 지루하거나 힘들지 않게 가끔 먹을거리도 챙겨주셔서 즐겁게 공부할 수 있습니다.',
  },
  {
    num: 8,
    title: '학생 일정을 배려하는 친절한 시간 조정',
    detail: '학교 일정이나 부득이한 시간 조정에도 늘 친절히 맞춰주셔서 학부모님과 학생 모두 편안하게 학습을 이어갑니다.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '상담 예약 및 방문상담 가능 시간은 어떻게 되나요?',
    answer:
      '모든 상담예약 신청은 카카오톡 오픈채팅 『진국어연구소 상담실』을 통해 언제든 편하게 시작하실 수 있으며, 전화·문자 문의(010-4115-9834)도 상시 환영합니다! 연구소 직접 방문상담 가능 시간은 11:00 ~ 16:00이며, 미리 오픈채팅으로 남겨주시면 기다리시지 않도록 편한 시간으로 안내해 드립니다.',
  },
  {
    question: '자체 제작 「날마다 교재」는 어떤 교재인가요?',
    answer:
      '매일매일 꾸준히 국어 공부하는 습관을 길러주는 진 국어 연구소만의 자체 제작 일일 교재입니다. 특히 중등부는 학년별 목표에 맞춰 중1(독서 2일·문학 2일·문법 1일 — 국어 기초 쌓기 훈련), 중2(독서 2일·문학 2일·문법 2일 — 내신 대비 & 심화 맛보기), 중3(독서 2일·문학 2일·문법 2일 — 고등 국어 완벽 대비) 커리큘럼으로 체계적으로 운영됩니다.',
  },
  {
    question: '고등부 내신 대비와 수능·모의고사 준비는 어떻게 진행되나요?',
    answer:
      '고등부는 각 학교 기출 시험지를 꼼꼼하게 분석해 학교별 내신 성적 향상을 이끌며, 평소에는 모의고사 기출 철저 분석과 수능 평가원 10개년 이상 기출 지문 학습으로 근본적인 문제 해결력을 다집니다. 특히 고3은 매주 실전 모의고사를 통해 수능 실전 감각을 기릅니다.',
  },
  {
    question: '국어 기초가 많이 부족하거나 문법·비문학이 약한 학생도 따라갈 수 있나요?',
    answer:
      '네, 물론입니다. 모른다고 다그치기보다 기초부터 차근차근 빠르지 않은 속도로 이해를 도와드리며, 주 1~2회 약점 보완 집중 클리닉과 상시 질문을 통해 틀린 문제의 모든 선지를 함께 고민하고 짚어줍니다. 특히 어렵게 느끼는 문법도 원리 이해와 반복 학습으로 확실히 완성해 드립니다.',
  },
  {
    question: '일반 국어학원과 비교해 진 국어 연구소만의 가장 큰 차이점은 무엇인가요?',
    answer:
      '단순히 문제 풀이만 주입하는 수업이 아니라 ① 나만의 필기 노트 ② 자기주도 지문해석 ③ 상시 질문 가능 ④ 자체 제작 날마다 교재로 학생 스스로 생각하는 힘과 국어 공부 습관을 완성합니다. 학원은 따라올 수 없는 꼼꼼한 밀착 관리와 풍부한 주변 고등학교 진학(고입) 정보까지 함께 챙겨드립니다.',
  },
];
