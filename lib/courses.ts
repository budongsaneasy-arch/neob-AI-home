import "server-only";

export type Course = {
  id: string;
  title: string;
  progress: number; // 0~100
};

// 임시 수강 데이터입니다. 실제 서비스에서는 DB로 교체합니다.
// 키는 로그인 후 session.user.id 값("kakao:12345", "google:67890" 형태)입니다.
const ENROLLMENTS: Record<string, Course[]> = {};

// 데모용: 등록되지 않은 사용자에게 보여줄 기본 강의 (DB 연결 전까지)
const DEMO_COURSES: Course[] = [
  { id: "ai-basics", title: "AI 입문: 업무에 바로 쓰는 생성형 AI", progress: 40 },
  { id: "prompt", title: "프롬프트 작성 실전", progress: 0 },
];

export async function getMyCourses(userId: string): Promise<Course[]> {
  return ENROLLMENTS[userId] ?? DEMO_COURSES;
}
