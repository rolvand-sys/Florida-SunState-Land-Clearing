import { CheckCircle2, ExternalLink, Facebook, MessageSquareHeart, Quote, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';

const GOOGLE_PROFILE_URL = 'https://share.google/LFOh9vesyZHaT6hum';
const FACEBOOK_URL = 'https://www.facebook.com/p/Florida-SunState-Land-Clearing-Services--61587091002766/';

export function ReviewsSection() {
  const { language } = useLanguage();
  const { cms } = useCms();
  const sec = cms.sections.reviews;
  const biz = cms.business;
  const reviews = cms.reviews;

  const hasReviews = Array.isArray(reviews) && reviews.length > 0;
  const reviewCount = biz.googleReviewCount || (hasReviews ? reviews.length : 0);
  const rating = biz.googleRating || 5.0;

  return (
    <section
      id="reviews"
      className="wood-grain-band text-[#F5F4F0] py-16 sm:py-22 border-b border-[#69714C]/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-semibold text-[var(--cv-accent)]">
              {sec.kicker[language]}
            </p>
            <h2
              className="font-display text-4xl sm:text-6xl tracking-wide text-white leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              {sec.title[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#F5F4F0]/80 leading-relaxed">
              {sec.subtitle[language]}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-[var(--cv-dark-card)] border border-[#69714C]/45 rounded-xl px-5 py-4 shrink-0">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                {hasReviews ? (
                  <>
                    <span className="font-display text-3xl text-white leading-none tabular-nums">
                      {rating.toFixed(1)}
                    </span>
                    <div className="flex items-center gap-0.5 text-[var(--cv-accent)]" aria-label={`${rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="flex items-center gap-2 text-[var(--cv-accent)]">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span className="font-display text-xl text-white leading-none">
                      {language === 'es' ? 'Perfil Verificado' : 'Verified Business'}
                    </span>
                  </div>
                )}
              </div>
              <p className="text-xs font-mono text-[#F5F4F0]/75">
                {hasReviews
                  ? language === 'es'
                    ? `${reviewCount} reseñas verificadas en Google`
                    : `${reviewCount} verified Google reviews`
                  : language === 'es'
                    ? 'FL LLC #L26000042397 · Hudson, FL'
                    : 'FL LLC #L26000042397 · Hudson, FL'}
              </p>
            </div>
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-[#191D1A] px-4 py-2.5 text-xs font-bold transition-colors whitespace-nowrap"
            >
              <span>
                {hasReviews
                  ? language === 'es'
                    ? 'Ver en Google'
                    : 'View on Google'
                  : language === 'es'
                    ? 'Dejar Reseña'
                    : 'Review on Google'}
              </span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {hasReviews ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {reviews.map((review) => {
              const text = language === 'es' ? review.textEs : review.textEn;
              const date = language === 'es' ? review.dateEs : review.dateEn;
              const safeRating = Math.min(5, Math.max(1, Math.round(review.rating || 5)));

              return (
                <article
                  key={review.id}
                  className="bg-[var(--cv-dark-card)]/95 border border-[#69714C]/40 rounded-xl p-5 flex flex-col justify-between gap-4 shadow-sm"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="flex items-center gap-0.5 text-[var(--cv-accent)]"
                        aria-label={`${safeRating} out of 5 stars`}
                      >
                        {Array.from({ length: safeRating }).map((_, idx) => (
                          <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                      <Quote className="w-4 h-4 text-[#A9B7A0]/65 shrink-0" aria-hidden="true" />
                    </div>

                    <p className="text-sm text-[#F5F4F0]/92 leading-relaxed">
                      “{text}”
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-white/10">
                    <div className="flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-white truncate">
                          {review.author}
                        </p>
                        <p className="text-xs text-[#F5F4F0]/65 truncate">
                          {review.location}
                        </p>
                      </div>
                      <span className="text-[11px] font-mono text-[var(--cv-accent)]/90 shrink-0">
                        {date}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-[var(--cv-dark-card)]/95 border border-[#69714C]/45 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-11 h-11 rounded-lg bg-[#69714C]/35 border border-[#A9B7A0]/35 flex items-center justify-center shrink-0">
                <MessageSquareHeart className="w-5 h-5 text-[var(--cv-accent)]" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-2xl text-white">
                  {language === 'es'
                    ? '¿Trabajaste con nosotros recientemente?'
                    : 'Recently worked with Florida SunState?'}
                </h3>
                <p className="text-sm text-[#F5F4F0]/80 leading-relaxed">
                  {language === 'es'
                    ? 'Somos una empresa activa registrada en Florida (Sunbiz #L26000042397) sirviendo Pasco, Hernando y Hillsborough. Tu reseña en Google o Facebook ayuda a otros propietarios a conocernos.'
                    : 'We are a newly registered, active Florida LLC (Sunbiz #L26000042397) serving Pasco, Hernando & Hillsborough Counties. Your honest review on Google or Facebook helps local property owners find reliable clearing.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 hover:border-[var(--cv-accent)] text-white hover:text-[var(--cv-accent)] px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
                <span>{language === 'es' ? 'Seguir en Facebook' : 'Follow on Facebook'}</span>
              </a>
              <a
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-[#191D1A] px-4 py-2.5 text-xs font-bold transition-colors whitespace-nowrap"
              >
                <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>{language === 'es' ? 'Opinar en Google' : 'Leave a Google Review'}</span>
              </a>
            </div>
          </div>
        )}

        <p className="text-xs sm:text-sm text-[#F5F4F0]/75 text-center">
          {sec.leaveReviewNote[language]}
        </p>
      </div>
    </section>
  );
}
