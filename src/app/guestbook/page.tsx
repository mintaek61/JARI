import { Utterances } from '@/components/Utterances';

export default function GuestbookPage() {
  return (
    <div className="space-y-12">
      <section className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Guestbook</h1>
        <p className="text-muted-foreground">
          방문해 주셔서 감사합니다. GitHub 계정으로 로그인하여 메시지를 남겨주세요.
        </p>
      </section>

      <section className="min-h-[300px]">
        <Utterances label="guestbook" />
      </section>

      <section className="text-sm text-muted-foreground border-t border-border pt-8">
        <p>
          이 방명록은 GitHub Issues 기반의{' '}
          <a
            href="https://utteranc.es"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-foreground transition-colors"
          >
            Utterances
          </a>
          를 사용합니다. 포스트 댓글과는 별도의 스레드입니다.
        </p>
      </section>
    </div>
  );
}
