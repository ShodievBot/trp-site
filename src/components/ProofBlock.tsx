import { pick, type LocaleMap, type Locale } from '@/lib/i18n';
import { publishedArticles, reviews } from '@/content/proof';

const labels = {
  uz: {
    kicker: 'Natijalar',
    articles: 'Bizning yordamimizda chiqqan maqolalar',
    reviews: 'Mualliflar fikri',
    open: 'Maqolani ochish',
  },
  ru: {
    kicker: 'Результаты',
    articles: 'Статьи, вышедшие с нашей помощью',
    reviews: 'Отзывы авторов',
    open: 'Открыть статью',
  },
  en: {
    kicker: 'Results',
    articles: 'Articles published with our support',
    reviews: 'What authors say',
    open: 'Open article',
  },
} satisfies LocaleMap<Record<string, string>>;

export function ProofBlock({ locale }: { locale: Locale }) {
  if (publishedArticles.length === 0 && reviews.length === 0) return null;
  const l = pick(labels, locale);
  const lang = locale === 'ru' || locale === 'kk' ? 'ru' : locale === 'uz' ? 'uz' : 'en';

  return (
    <section className="premiumSection proofSection">
      {publishedArticles.length > 0 && (
        <>
          <div className="premiumSectionHeader">
            <div>
              <p className="sectionKicker">{l.kicker}</p>
              <h2>{l.articles}</h2>
            </div>
          </div>
          <ul className="proofArticles">
            {publishedArticles.map((a) => (
              <li key={a.url}>
                <span className="proofIndex">{a.index}</span>
                <a href={a.url} target="_blank" rel="noopener noreferrer">
                  {a.title}
                </a>
                <span className="proofJournal">
                  {a.journal}, {a.year}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}

      {reviews.length > 0 && (
        <>
          <div className="premiumSectionHeader proofReviewsHeader">
            <div>
              <h2>{l.reviews}</h2>
            </div>
          </div>
          <div className="proofReviews">
            {reviews.map((r) => (
              <figure key={r.name} className="proofReview">
                <blockquote>{r.text[lang]}</blockquote>
                <figcaption>
                  <strong>{r.name}</strong>
                  <span>{r.role[lang]}</span>
                  {r.articleUrl && (
                    <a href={r.articleUrl} target="_blank" rel="noopener noreferrer">
                      {l.open}
                    </a>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
