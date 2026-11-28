// 강의 데이터. 지금은 예시 데이터이며, 실제 강의가 정해지면 이 파일만 바꾸면 됩니다.

export type Level = "입문" | "중급" | "실전";

export type Lesson = {
  title: string;
  minutes: number;
};

export type Course = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  level: Level;
  duration: string;
  format: string;
  price: string;
  audience: string[];
  outcomes: string[];
  curriculum: { chapter: string; lessons: Lesson[] }[];
};

export const courses: Course[] = [
  {
    slug: "ai-basics",
    title: "처음 시작하는 생성형 AI",
    summary:
      "ChatGPT, Claude 같은 생성형 AI를 처음 쓰는 분을 위해 가입부터 질문 잘하는 법까지 차근차근 익힙니다.",
    category: "AI 기초",
    level: "입문",
    duration: "총 4주 · 8강",
    format: "온라인 녹화 강의",
    price: "준비 중",
    audience: [
      "AI를 한 번도 써 보지 않은 분",
      "업무에 AI를 써 보고 싶지만 어디서 시작할지 모르는 분",
    ],
    outcomes: [
      "주요 생성형 AI 서비스의 차이를 이해합니다",
      "원하는 답을 얻는 질문(프롬프트) 작성법을 익힙니다",
      "AI 답변을 검토하고 고치는 습관을 들입니다",
    ],
    curriculum: [
      {
        chapter: "1장. 생성형 AI 이해하기",
        lessons: [
          { title: "생성형 AI란 무엇인가", minutes: 15 },
          { title: "서비스별 특징과 가입 방법", minutes: 20 },
        ],
      },
      {
        chapter: "2장. 질문 잘하는 법",
        lessons: [
          { title: "좋은 프롬프트의 구조", minutes: 25 },
          { title: "예시와 조건을 주는 방법", minutes: 20 },
        ],
      },
    ],
  },
  {
    slug: "ai-office-automation",
    title: "AI로 끝내는 문서·업무 자동화",
    summary:
      "보고서, 이메일, 엑셀 정리처럼 반복되는 사무 업무를 AI로 빠르게 처리하는 방법을 실습합니다.",
    category: "업무 활용",
    level: "중급",
    duration: "총 6주 · 12강",
    format: "온라인 녹화 강의 + 실습 자료",
    price: "준비 중",
    audience: [
      "반복 문서 작업에 시간을 많이 쓰는 직장인",
      "AI 기초를 알고 실무에 적용하고 싶은 분",
    ],
    outcomes: [
      "보고서·기획서 초안을 AI로 작성합니다",
      "엑셀 데이터 정리와 요약을 자동화합니다",
      "나만의 업무용 프롬프트 모음을 만듭니다",
    ],
    curriculum: [
      {
        chapter: "1장. 문서 작성",
        lessons: [
          { title: "보고서 초안 만들기", minutes: 30 },
          { title: "이메일·공지문 다듬기", minutes: 20 },
        ],
      },
      {
        chapter: "2장. 데이터 정리",
        lessons: [
          { title: "엑셀 표 정리와 수식 만들기", minutes: 30 },
          { title: "회의록 요약 자동화", minutes: 25 },
        ],
      },
    ],
  },
  {
    slug: "ai-marketing-content",
    title: "AI 마케팅 콘텐츠 제작",
    summary:
      "블로그 글, SNS 게시물, 홍보 이미지를 AI로 기획하고 만드는 과정을 처음부터 끝까지 따라 합니다.",
    category: "마케팅",
    level: "실전",
    duration: "총 6주 · 10강",
    format: "온라인 녹화 강의 + 과제 피드백",
    price: "준비 중",
    audience: [
      "사업장 홍보를 직접 하는 대표님",
      "콘텐츠 제작 시간을 줄이고 싶은 마케터",
    ],
    outcomes: [
      "타깃 고객에 맞춘 콘텐츠 기획서를 만듭니다",
      "블로그·SNS 글을 AI와 함께 작성합니다",
      "AI 이미지 도구로 홍보 이미지를 만듭니다",
    ],
    curriculum: [
      {
        chapter: "1장. 콘텐츠 기획",
        lessons: [
          { title: "고객과 메시지 정하기", minutes: 25 },
          { title: "한 달 콘텐츠 일정 짜기", minutes: 20 },
        ],
      },
      {
        chapter: "2장. 제작과 게시",
        lessons: [
          { title: "블로그 글 작성 실습", minutes: 35 },
          { title: "홍보 이미지 만들기", minutes: 30 },
        ],
      },
    ],
  },
];

export function getCourse(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}

export function totalMinutes(course: Course): number {
  return course.curriculum
    .flatMap((chapter) => chapter.lessons)
    .reduce((sum, lesson) => sum + lesson.minutes, 0);
}
