import { Layout } from '@/components/Layout';
import { MainBanner } from '@/components/MainBanner';
import { Bio } from '@/components/Bio';
import { Timestamps } from '@/components/Timestamps';
import { siteMetadata } from '@/constants/site-metadata';
import type { Timestamp } from '@/constants/site-metadata';

export default function AboutPage() {
  const { timestamps } = siteMetadata;

  const stampsByCategory = timestamps.reduce<Record<string, Timestamp[]>>(
    (acc, cur) => ({
      ...acc,
      [cur.category]: [...(acc[cur.category] || []), cur],
    }),
    {}
  );

  return (
    <Layout activeSection="about">
      <MainBanner />
      <div className="space-y-16">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">소개</h2>
            <Bio />
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">경력 · 활동</h2>
            <Timestamps stamps={stampsByCategory} />
          </section>
      </div>
    </Layout>
  );
}
