import { Layout } from '@/components/Layout';
import { Utterances } from '@/components/Utterances';
import { siteMetadata } from '@/constants/site-metadata';

export default function GuestbookPage() {
  const repo = siteMetadata.comments.utterances.repo;

  return (
    <Layout>
      <div>
        <h1 className="text-2xl font-bold text-[#0F1010] mb-2">방명록</h1>
          <p className="text-gray-600 mb-8">
            반가워요! 자유롭게 방명록을 작성해주세요 :)
          </p>
          <Utterances
            repo={repo}
            issueTerm="pathname"
            label="guestbook"
          />
      </div>
    </Layout>
  );
}
