import { useState, useEffect } from 'react';
import {
  CheckCircle2,
  HeartHandshake,
  MessageSquarePlus,
  Quote,
  Star,
  UserCheck,
  X,
} from 'lucide-react';
import {
  collection,
  query,
  where,
  limit,
  getDocs,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import type { Translations } from '../lib/i18n';
import { INITIAL_CURATED_TESTIMONIALS } from '../lib/schedule';

interface PublicTestimonial {
  id: string;
  authorName: string;
  treatment: string;
  rating: number;
  comment: string;
  dateLabel?: string;
}

export function TestimonialsSection({ t }: { t: Translations }) {
  const [items, setItems] = useState<PublicTestimonial[]>(INITIAL_CURATED_TESTIMONIALS);
  const [showForm, setShowForm] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [treatment, setTreatment] = useState(t.services.items.consultation.title);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    let active = true;
    async function loadApproved() {
      try {
        const q = query(
          collection(db, 'testimonials'),
          where('approved', '==', true),
          limit(12)
        );
        const snap = await getDocs(q);
        if (!active) return;
        if (!snap.empty) {
          const loaded: PublicTestimonial[] = snap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              authorName: String(data.authorName || ''),
              treatment: String(data.treatment || ''),
              rating: Number(data.rating || 5),
              comment: String(data.comment || ''),
            };
          });
          setItems(loaded);
        }
      } catch {
        // Fallback smoothly to curated testimonials when offline or before rules deploy
      }
    }
    loadApproved();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmittedMsg('');
    if (authorName.trim().length < 2 || comment.trim().length < 10) {
      setErrorMsg('Preencha seu nome e escreva ao menos 10 caracteres no depoimento.');
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'testimonials'), {
        authorName: authorName.trim().slice(0, 100),
        treatment: treatment.trim().slice(0, 80),
        comment: comment.trim().slice(0, 600),
        rating: Math.max(1, Math.min(5, Math.round(rating))),
        approved: false,
        createdAt: serverTimestamp(),
      });
      setAuthorName('');
      setComment('');
      setRating(5);
      setSubmittedMsg(t.testimonials.reviewSuccess);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'testimonials');
      } catch {
        // Logged structured error
      }
      setErrorMsg('Não foi possível enviar seu depoimento agora. Tente novamente mais tarde.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="depoimentos"
      className="py-20 md:py-24 bg-white dark:bg-[#0B1E2D] border-t border-[#0B3954]/8 dark:border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#B89242] mb-3">
              <HeartHandshake className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{t.testimonials.kicker}</span>
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#0B3954] dark:text-white leading-tight text-balance">
              {t.testimonials.title}
            </h2>
            <p className="mt-3 text-sm md:text-base text-[#1F2937]/75 dark:text-[#CBD9E4]">
              {t.testimonials.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowForm((v) => !v);
              setSubmittedMsg('');
              setErrorMsg('');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#0B3954]/20 dark:border-white/20 text-[#0B3954] dark:text-white hover:border-[#087E8B] hover:text-[#087E8B] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showForm ? <X className="w-4 h-4" /> : <MessageSquarePlus className="w-4 h-4" />}
            {t.testimonials.leaveReviewBtn}
          </button>
        </div>

        {/* Optional Submit Review Form */}
        {showForm && (
          <div className="mb-12 bg-[#F5F5F5] dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-2xl p-6 md:p-8 max-w-2xl">
            <h3 className="text-lg font-semibold text-[#0B3954] dark:text-white mb-4">
              {t.testimonials.formTitle}
            </h3>

            {submittedMsg ? (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-[#087E8B]/10 text-[#0B3954] dark:text-[#BFD7EA] text-sm">
                <CheckCircle2 className="w-5 h-5 text-[#087E8B] shrink-0" />
                <span>{submittedMsg}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMsg && (
                  <p className="text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/40 px-3 py-2 rounded-lg">
                    {errorMsg}
                  </p>
                )}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3954] dark:text-[#BFD7EA] mb-1">
                      {t.testimonials.authorLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#0B3954]/20 dark:border-white/15 bg-white dark:bg-[#081520] text-sm text-[#1F2937] dark:text-white outline-none focus:border-[#087E8B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3954] dark:text-[#BFD7EA] mb-1">
                      {t.testimonials.treatmentLabel}
                    </label>
                    <input
                      type="text"
                      maxLength={80}
                      value={treatment}
                      onChange={(e) => setTreatment(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#0B3954]/20 dark:border-white/15 bg-white dark:bg-[#081520] text-sm text-[#1F2937] dark:text-white outline-none focus:border-[#087E8B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B3954] dark:text-[#BFD7EA] mb-1">
                    {t.testimonials.ratingLabel}
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        aria-label={`${star} estrelas`}
                        className="p-1 cursor-pointer"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= rating
                              ? 'fill-[#B89242] text-[#B89242]'
                              : 'text-[#1F2937]/25 dark:text-white/25'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B3954] dark:text-[#BFD7EA] mb-1">
                    {t.testimonials.commentLabel} *
                  </label>
                  <textarea
                    rows={3}
                    required
                    maxLength={600}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#0B3954]/20 dark:border-white/15 bg-white dark:bg-[#081520] text-sm text-[#1F2937] dark:text-white outline-none focus:border-[#087E8B] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-sm font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? '...' : t.testimonials.submitReview}
                </button>
              </form>
            )}
          </div>
        )}

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between bg-[#F4F9FC] dark:bg-[#0F2333] border border-[#0B3954]/8 dark:border-white/10 rounded-2xl p-6 md:p-7"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-0.5" aria-label={`${item.rating} de 5 estrelas`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < item.rating
                            ? 'fill-[#B89242] text-[#B89242]'
                            : 'text-[#1F2937]/20 dark:text-white/20'
                        }`}
                      />
                    ))}
                  </div>
                  <Quote
                    className="w-4 h-4 text-[#087E8B]/40 dark:text-[#D4B46A]/45 shrink-0"
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-sm text-[#1F2937]/85 dark:text-[#E5EDF2] leading-relaxed">
                  “{item.comment}”
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#0B3954]/10 dark:border-white/10">
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B3954] dark:text-white">
                  <UserCheck
                    className="w-3.5 h-3.5 text-[#087E8B] dark:text-[#D4B46A] shrink-0"
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                  <span>{item.authorName}</span>
                </p>
                <p className="text-xs text-[#1F2937]/60 dark:text-[#BFD7EA] mt-0.5">
                  {item.treatment}
                  {item.dateLabel ? ` · ${item.dateLabel}` : ` · ${t.testimonials.verifiedPatient}`}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
