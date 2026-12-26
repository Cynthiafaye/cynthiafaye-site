import { faqJsonLd } from '@/app/lib/seo';

// Visible FAQ (accordion) + matching FAQPage structured data for search engines and AI assistants.
export default function FaqList({ faq, url, variant = 'light' }: { faq: { q: string; a: string }[]; url: string; variant?: 'light' | 'candy' }) {
  return (
    <div className={`cf-faq cf-faq-${variant}`}>
      {faq.map((f, i) => (
        <details key={i} className="cf-faq-item">
          <summary>
            <span>{f.q}</span>
            <span className="cf-faq-icon" aria-hidden="true">&#10022;</span>
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faq, url)) }} />
    </div>
  );
}
