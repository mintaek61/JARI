import { Utterances } from '@/components/Utterances';

export const metadata = {
  title: 'guestbook',
  description: '방문자 여러분의 메시지를 남겨주세요.',
};

export default function GuestbookPage() {
  return (
    <section className="space-y-4">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">Guestbook</h1>
        <p className="text-muted-foreground">
          방문해 주셔서 감사합니다. GitHub 계정으로 로그인하여 자유롭게 메시지를 남겨주세요.
        </p>
      </div>

      <hr className="mt-6 border-border" />

      <div className="min-h-[300px]">
        <Utterances label="guestbook" />
      </div>
    </section>
  );
}
