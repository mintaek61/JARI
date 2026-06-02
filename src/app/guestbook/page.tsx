import { Utterances } from '@/components/Utterances';

export default function GuestbookPage() {
  return (
    <section className="space-y-4">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">Guestbook</h1>
        <p className="text-muted-foreground">
          방문해 주셔서 감사합니다. GitHub 계정으로 로그인하여 자유롭게 메시지를 남겨주세요.
        </p>
      </div>

      <p className="text-xs text-muted-foreground">
        ※ 이 방명록은 GitHub Issues 기반의{' '}
        <a
          href="https://utteranc.es"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-foreground transition-colors"
        >
          Utterances
        </a>
        를 사용합니다.
      </p>

      <hr className="mt-6 border-border" />

      <div className="min-h-[300px]">
        <Utterances label="guestbook" />
      </div>
    </section>
  );
}
