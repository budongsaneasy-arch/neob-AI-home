export const metadata = { title: "개인정보처리방침" };

// 구글·카카오 로그인 앱 게시에 필요한 공개 개인정보처리방침입니다.
// 수집 항목이나 보관 방식이 바뀌면(예: 회원 DB 도입, 결제 추가) 이 페이지도 함께 고칩니다.
const EFFECTIVE_DATE = "2026년 11월 28일";
const CONTACT_EMAIL = "budongsaneasy@gmail.com";

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-16 text-ink">
      <h1 className="mb-2 text-3xl font-bold">개인정보처리방침</h1>
      <p className="mb-10 text-sm text-ink-soft">시행일: {EFFECTIVE_DATE}</p>

      <div className="space-y-10 leading-relaxed">
        <p>
          네오비비즈아카데미(이하 &ldquo;회사&rdquo;)는 네오비 AI 아카데미 홈페이지(이하
          &ldquo;서비스&rdquo;)를 이용하는 분의 개인정보를 소중히 다루며, 「개인정보 보호법」 등
          관련 법령을 지킵니다.
        </p>

        <section>
          <h2 className="mb-3 text-xl font-bold">1. 수집하는 개인정보 항목</h2>
          <p className="mb-2">
            회사는 회원가입 절차 없이 카카오 또는 구글 계정으로 로그인할 때 아래 정보만 받습니다.
          </p>
          <ul className="list-disc space-y-1 pl-6">
            <li>카카오 로그인: 회원번호, 닉네임, 프로필 사진</li>
            <li>구글 로그인: 계정 고유 ID, 이름, 이메일 주소, 프로필 사진</li>
          </ul>
          <p className="mt-2">비밀번호는 회사가 받거나 보관하지 않습니다.</p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold">2. 이용 목적</h2>
          <ul className="list-disc space-y-1 pl-6">
            <li>로그인한 사용자 확인 및 &ldquo;내 강의실&rdquo; 제공</li>
            <li>화면에 이름 표시 등 서비스 이용 편의 제공</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold">3. 보관 방법과 기간</h2>
          <p>
            로그인 정보는 회사 서버의 데이터베이스에 저장하지 않고, 사용자의 브라우저에 암호화된
            로그인 쿠키로만 보관됩니다. 로그아웃하거나 쿠키가 만료되면(최대 30일) 삭제됩니다.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold">4. 제3자 제공 및 처리 위탁</h2>
          <p className="mb-2">회사는 개인정보를 제3자에게 판매하거나 제공하지 않습니다.</p>
          <p>서비스 운영을 위해 아래 업체의 서비스를 이용합니다.</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Vercel Inc.: 웹사이트 호스팅 (미국 소재 서버)</li>
            <li>카카오, Google: 로그인 인증</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold">5. 이용자의 권리</h2>
          <p>
            언제든지 로그아웃하여 로그인 정보를 삭제할 수 있습니다. 카카오 또는 구글 계정 설정에서
            &ldquo;연결된 서비스&rdquo; 해제로 정보 제공을 중단할 수 있으며, 아래 연락처로 열람·삭제를
            요청할 수 있습니다.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold">6. 문의처</h2>
          <p>
            개인정보 관련 문의: 네오비비즈아카데미,{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand underline">
              {CONTACT_EMAIL}
            </a>
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold">7. 방침 변경</h2>
          <p>이 방침이 바뀌면 시행 7일 전에 이 페이지를 통해 알립니다.</p>
        </section>
      </div>
    </main>
  );
}
