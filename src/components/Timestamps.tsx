import type { Timestamp } from '@/constants/site-metadata';

interface TimestampsProps {
  stamps: Record<string, Timestamp[]>;
}

export function Timestamps({ stamps }: TimestampsProps) {
  return (
    <div className="space-y-12">
      {Object.entries(stamps).map(([category, items]) => (
        <div key={category}>
          <h3 className="text-xl font-bold text-gray-900 mb-6">{category}</h3>
          <div className="space-y-6">
            {items.map((item, i) => (
              <div
                key={i}
                className="border-l-4 border-purple-500 pl-6 py-2"
              >
                <h4 className="font-semibold text-gray-900">{item.kr}</h4>
                <p className="text-gray-500 text-sm">{item.date}</p>
                <p className="text-gray-700 mt-1">{item.info}</p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-purple-600 hover:underline mt-2 inline-block"
                  >
                    링크 →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
